// The six major sunni hadith collections + supplementary works.
// Data source: fawazahmed0/hadith-api on jsDelivr (a mirror of sunnah.com).
// All editions are English-translated. To extend to Arabic later, swap
// the `slug` prefix from "eng-" to "ara-" — same shape, different language.

export interface HadithCollection {
  id: string;        // url slug used by the API (eng-bukhari, eng-muslim, etc.)
  name: string;      // english display name
  arabicName: string;
  description: string;
  totalHadiths: number;  // approximate, for label
  color: string;     // brand colour
}

export const HADITH_COLLECTIONS: HadithCollection[] = [
  {
    id: 'eng-bukhari',
    name: 'Sahih al-Bukhari',
    arabicName: 'صحيح البخاري',
    description: 'The most authentic collection of hadith. Compiled by Imam Muhammad al-Bukhari (810–870 CE).',
    totalHadiths: 7563,
    color: '#C9A84C',
  },
  {
    id: 'eng-muslim',
    name: 'Sahih Muslim',
    arabicName: 'صحيح مسلم',
    description: 'Second only to Bukhari in authenticity. Compiled by Imam Muslim ibn al-Hajjaj (817–875 CE).',
    totalHadiths: 7563,
    color: '#4AE87A',
  },
  {
    id: 'eng-abudawud',
    name: 'Sunan Abu Dawud',
    arabicName: 'سنن أبي داود',
    description: 'Focused on hadiths used to derive Islamic law. Compiled by Abu Dawud al-Sijistani (817–889 CE).',
    totalHadiths: 5274,
    color: '#5AE8C9',
  },
  {
    id: 'eng-tirmidhi',
    name: 'Jami` at-Tirmidhi',
    arabicName: 'جامع الترمذي',
    description: 'Known for evaluating each hadith\'s authenticity. By Abu Isa al-Tirmidhi (824–892 CE).',
    totalHadiths: 3956,
    color: '#5A9BE8',
  },
  {
    id: 'eng-nasai',
    name: "Sunan an-Nasa'i",
    arabicName: 'سنن النسائي',
    description: 'Smallest of the six but very strict in authenticity. By Imam an-Nasa\'i (829–915 CE).',
    totalHadiths: 5761,
    color: '#8B5AE8',
  },
  {
    id: 'eng-ibnmajah',
    name: 'Sunan Ibn Majah',
    arabicName: 'سنن ابن ماجه',
    description: 'Sixth of the canonical Six. Compiled by Ibn Majah al-Qazwini (824–887 CE).',
    totalHadiths: 4341,
    color: '#E8895A',
  },
  {
    id: 'eng-nawawi40',
    name: "Imam an-Nawawi's 40 Hadith",
    arabicName: 'الأربعون النووية',
    description: 'A famous collection of 42 foundational hadiths. By Imam an-Nawawi (1233–1277 CE).',
    totalHadiths: 42,
    color: '#E85A8B',
  },
  {
    id: 'eng-qudsi40',
    name: '40 Hadith Qudsi',
    arabicName: 'الأحاديث القدسية',
    description: '40 divine sayings — hadiths where the Prophet ﷺ relays the words of Allah directly.',
    totalHadiths: 40,
    color: '#E8D85A',
  },
];

export const HADITH_BASE_URL = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';
