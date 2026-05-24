// Fetch + cache hadith collection data from the Fawazahmed0 jsDelivr mirror.
//
// Strategy: a full collection JSON is 1-5 MB. We fetch it once on first
// access for that collection and cache it in AsyncStorage. Subsequent
// browsing is local and instant. We never re-download unless the user
// pulls-to-refresh.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { HADITH_BASE_URL } from '../data/hadithCollections';

export interface Hadith {
  hadithnumber: number;
  arabicnumber: number;
  text: string;
  grades: { name: string; grade: string }[];
  reference: { book: number; hadith: number };
}

export interface HadithSectionDetail {
  hadithnumber_first: number;
  hadithnumber_last: number;
  arabicnumber_first: number;
  arabicnumber_last: number;
}

export interface HadithCollectionData {
  metadata: {
    name: string;
    sections: Record<string, string>;            // chapter id -> chapter name
    section_details?: Record<string, HadithSectionDetail>;
  };
  hadiths: Hadith[];
}

const CACHE_PREFIX = 'hadith_cache_';
const CACHE_TS_PREFIX = 'hadith_cache_ts_';

export async function fetchCollection(
  id: string,
  force = false,
): Promise<HadithCollectionData> {
  const cacheKey = CACHE_PREFIX + id;

  if (!force) {
    try {
      const cached = await AsyncStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
  }

  const url = `${HADITH_BASE_URL}/editions/${id}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Hadith fetch failed: ${res.status}`);
  const data: HadithCollectionData = await res.json();

  // Persist for offline browsing. iOS AsyncStorage default limit is 6MB
  // per key — Bukhari (the biggest at ~5.2MB) just fits. If we ever
  // outgrow it we'll move to expo-file-system; not needed today.
  try {
    await AsyncStorage.setItem(cacheKey, JSON.stringify(data));
    await AsyncStorage.setItem(CACHE_TS_PREFIX + id, Date.now().toString());
  } catch {}

  return data;
}

export async function clearCollectionCache(id: string): Promise<void> {
  await AsyncStorage.removeItem(CACHE_PREFIX + id);
  await AsyncStorage.removeItem(CACHE_TS_PREFIX + id);
}

// Slice the cached collection to just the hadiths in a given chapter.
export function hadithsInSection(
  collection: HadithCollectionData,
  sectionId: string,
): Hadith[] {
  const detail = collection.metadata.section_details?.[sectionId];
  if (!detail) return [];
  const { hadithnumber_first, hadithnumber_last } = detail;
  return collection.hadiths.filter(
    h => h.hadithnumber >= hadithnumber_first && h.hadithnumber <= hadithnumber_last,
  );
}

// Convenience: get all chapters sorted by id.
export function chapterList(collection: HadithCollectionData) {
  const sections = collection.metadata.sections || {};
  return Object.entries(sections)
    .filter(([id, name]) => id !== '0' && name)  // skip the empty "0" entry
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([id, name]) => ({
      id,
      name,
      count: (() => {
        const d = collection.metadata.section_details?.[id];
        return d ? d.hadithnumber_last - d.hadithnumber_first + 1 : 0;
      })(),
    }));
}
