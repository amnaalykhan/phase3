// Word-by-word Quran data via quran.com v4 API (public, no key).
// One request per ayah; cached in-memory for the session so repeated
// opens of the same ayah are instant.

export interface QuranWord {
  position: number;
  arabic: string;          // text_uthmani
  transliteration: string;
  translation: string;     // english meaning of this single word
}

const QURAN_API = 'https://api.quran.com/api/v4';
const cache = new Map<string, QuranWord[]>();

export async function fetchWords(surah: number, ayah: number): Promise<QuranWord[]> {
  const key = `${surah}:${ayah}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const url = `${QURAN_API}/verses/by_key/${key}?words=true&word_fields=text_uthmani,transliteration,translation`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Quran.com API ${res.status}`);
  const data = await res.json();

  const raw = (data?.verse?.words || []) as any[];
  // The API includes an "end" marker word per ayah — filter it out.
  const words: QuranWord[] = raw
    .filter(w => w.char_type_name === 'word')
    .map(w => ({
      position: w.position,
      arabic: w.text_uthmani || w.text || '',
      transliteration: w.transliteration?.text || '',
      translation: w.translation?.text || '',
    }));

  cache.set(key, words);
  return words;
}
