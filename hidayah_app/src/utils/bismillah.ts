// Helpers for handling the "Bismillah ar-Rahman ar-Raheem" prefix.
//
// Almost every surah's first ayah in the Uthmani text begins with the
// Bismillah, but the recitation audio for most reciters skips it
// (Bismillah is its own opening, recited separately before the surah).
//
// That mismatch makes our word-by-word highlighter run 4 words ahead
// of the audio. Fix: detect when an ayah starts with Bismillah, render
// it as its own line above the verse, and pass the trimmed text to
// the highlighter so word indices match the audio segments.

export const BISMILLAH_DISPLAY = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

// Strip Arabic diacritics + normalise the various alif forms so we
// can match Bismillah robustly across mushaf editions.
function normalize(s: string): string {
  return s
    .replace(/[ً-ْٰٓ-ٟۖ-ۭ]/g, '')  // tashkeel, sukun, dagger alif, etc.
    .replace(/[ٱأإآ]/g, 'ا')                  // various alifs → bare alif
    .replace(/\s+/g, ' ')
    .trim();
}

export function startsWithBismillah(arabicText: string): boolean {
  const norm = normalize(arabicText);
  // Words must match: بسم الله الرحم?ن الرحيم (allow dagger-alif variant)
  // Use a literal char-class instead of regex to keep this binding tight.
  return /^بسم\s+الله\s+الرحم[نى]ن?\s+الرحيم(\b|\s)/.test(norm) ||
         /^بسم\s+الله\s+الرحمن\s+الرحيم(\b|\s)/.test(norm);
}

// Returns the verse text with the first 4 words (Bismillah) removed.
export function stripBismillah(arabicText: string): string {
  const words = arabicText.trim().split(/\s+/);
  return words.slice(4).join(' ');
}

// Surah 9 (At-Tawbah) has no Bismillah at all. Surah 1 (Al-Fatihah)
// has Bismillah AS its first ayah — we keep it inline there.
export function ayahHasSeparableBismillah(surahNumber: number, ayahNumber: number, text: string): boolean {
  if (ayahNumber !== 1) return false;
  if (surahNumber === 1 || surahNumber === 9) return false;
  return startsWithBismillah(text);
}
