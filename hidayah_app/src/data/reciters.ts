// Quran reciters available for per-ayah audio.
// Audio URLs come from everyayah.com — the same dataset used by
// Quran.com, Tarteel, and most Islamic apps for free hosting.

export interface Reciter {
  id: string;
  name: string;
  arabicName: string;
  style: string;        // "Murattal" (recited) or "Mujawwad" (chanted)
  folder: string;       // everyayah.com subfolder
}

export const RECITERS: Reciter[] = [
  {
    id: 'alafasy',
    name: 'Mishary Rashid Al-Afasy',
    arabicName: 'مشاري بن راشد العفاسي',
    style: 'Murattal',
    folder: 'Alafasy_128kbps',
  },
  {
    id: 'sudais',
    name: 'Abdul Rahman Al-Sudais',
    arabicName: 'عبد الرحمن السديس',
    style: 'Murattal',
    folder: 'Abdurrahmaan_As-Sudais_192kbps',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    arabicName: 'محمود خليل الحصري',
    style: 'Murattal',
    folder: 'Husary_128kbps',
  },
  {
    id: 'abdul-basit',
    name: 'Abdul Basit Abdul Samad',
    arabicName: 'عبد الباسط عبد الصمد',
    style: 'Murattal',
    folder: 'Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'minshawi',
    name: 'Muhammad Siddiq Al-Minshawi',
    arabicName: 'محمد صديق المنشاوي',
    style: 'Mujawwad',
    folder: 'Minshawy_Mujawwad_192kbps',
  },
  {
    id: 'hudhaify',
    name: 'Ali bin Abdur-Rahman Al-Hudhaify',
    arabicName: 'علي بن عبد الرحمن الحذيفي',
    style: 'Murattal',
    folder: 'Hudhaify_128kbps',
  },
];

// Build the everyayah.com URL for a given reciter + verse.
export function buildAyahAudioUrl(reciter: Reciter, surah: number, ayah: number): string {
  const padded = String(surah).padStart(3, '0') + String(ayah).padStart(3, '0');
  return `https://everyayah.com/data/${reciter.folder}/${padded}.mp3`;
}
