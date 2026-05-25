// Word-timed Quran recitation via api.quran.com v4.
//
// Each ayah comes back with an audio URL and a `segments` array.
// Segment shape: [segmentIndex, wordPosition, startMs, endMs]
// We use segmentIndex (0-based) as the word index in the rendered
// ayah, ignoring wordPosition (which is 1-based from quran.com).

// Map from app's reciter id → quran.com recitation id.
// quran.com recitation ids: https://api.quran.com/api/v4/resources/recitations
const RECITATION_ID: Record<string, number> = {
  alafasy: 7,        // Mishary Rashid al-Afasy
  sudais: 3,         // Abdul-Rahman al-Sudais (Mawsuly stream)
  husary: 5,         // Mahmoud Khalil al-Husary
  'abdul-basit': 1,  // Abdul Basit Murattal
  minshawi: 4,       // Muhammad Siddiq al-Minshawi
  hudhaify: 2,       // Hudhaify (close approximation; quran.com id 2)
};

const AUDIO_CDN = 'https://verses.quran.com/';
const cache = new Map<string, TimedAyah>();

export interface TimedSegment {
  /** 0-based word index — matches the order we render words on screen */
  wordIndex: number;
  startMs: number;
  endMs: number;
}

export interface TimedAyah {
  audioUrl: string;
  segments: TimedSegment[];
}

export async function fetchTimedAudio(
  reciterId: string,
  surah: number,
  ayah: number,
): Promise<TimedAyah | null> {
  const recitation = RECITATION_ID[reciterId] ?? 7; // default Alafasy
  const key = `${recitation}:${surah}:${ayah}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const url =
    `https://api.quran.com/api/v4/recitations/${recitation}/by_ayah/${surah}:${ayah}` +
    `?fields=audio_url,segments`;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const data = await res.json();
    const af = (data?.audio_files || [])[0];
    if (!af?.url) return null;

    const audioUrl = af.url.startsWith('http') ? af.url : `${AUDIO_CDN}${af.url}`;
    const rawSegs: any[][] = af.segments || [];
    // quran.com returns timestamps as numbers for some reciters
    // (Alafasy) and as strings for others (Sudais: "50", "980"), so
    // coerce uniformly. Previously the string-typed values silently
    // became 0, so highlighting never matched for Sudais.
    const toMs = (v: any): number => {
      const n = typeof v === 'number' ? v : parseInt(String(v), 10);
      return Number.isFinite(n) ? n : 0;
    };
    const segments: TimedSegment[] = rawSegs.map((seg, i) => ({
      wordIndex: i,
      startMs: toMs(seg[2]),
      endMs:   toMs(seg[3]),
    }));

    const result: TimedAyah = { audioUrl, segments };
    cache.set(key, result);
    return result;
  } catch {
    return null;
  }
}

export function activeWordIndex(segments: TimedSegment[], positionMs: number): number {
  for (let i = 0; i < segments.length; i++) {
    if (positionMs >= segments[i].startMs && positionMs <= segments[i].endMs) return i;
  }
  return -1;
}
