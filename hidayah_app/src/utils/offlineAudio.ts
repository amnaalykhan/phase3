// Per-surah audio download manager.
//
// Files are saved under <documentDir>/hidayah_audio/<reciterId>/<NNN_AAA>.mp3
// where NNN is the zero-padded surah number and AAA is the zero-padded ayah.
// SurahScreen.playAyah() checks the local file first; if missing, falls
// back to the network URL.

import { Platform } from 'react-native';
// SDK 54+ moved the classic file API (documentDirectory, downloadAsync,
// getInfoAsync, makeDirectoryAsync, deleteAsync) into the
// `expo-file-system/legacy` subpath. The main module now exports a new
// class-based File / Directory / Paths API instead. Importing the
// legacy module keeps this util working without a rewrite. The new API
// can come later if we need streaming downloads.
import * as FileSystem from 'expo-file-system/legacy';
import { buildAyahAudioUrl, Reciter, RECITERS } from '../data/reciters';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUB = 'hidayah_audio';

// Number of ayahs per surah (Quran is fixed) — used to know how many
// files to download per surah.
export const SURAH_AYAH_COUNTS = [
  7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,
  98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,
  85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,
  11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,
  25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,
  5,4,5,6,
];

function pad(n: number, w: number) { return n.toString().padStart(w, '0'); }

function root(): string | null {
  const docDir = FileSystem.documentDirectory;
  if (!docDir) return null;
  return docDir.endsWith('/') ? `${docDir}${SUB}` : `${docDir}/${SUB}`;
}

function reciterDir(reciterId: string): string | null {
  const r = root();
  return r ? `${r}/${reciterId}` : null;
}

export function localAyahPath(reciterId: string, surah: number, ayah: number): string | null {
  const dir = reciterDir(reciterId);
  if (!dir) return null;
  return `${dir}/${pad(surah, 3)}_${pad(ayah, 3)}.mp3`;
}

async function ensureDir(dir: string) {
  try {
    const info: any = await (FileSystem as any).getInfoAsync(dir);
    if (!info?.exists) {
      await (FileSystem as any).makeDirectoryAsync(dir, { intermediates: true });
    }
  } catch {}
}

export async function isAyahCached(reciterId: string, surah: number, ayah: number): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const p = localAyahPath(reciterId, surah, ayah);
  if (!p) return false;
  try {
    const info: any = await (FileSystem as any).getInfoAsync(p);
    return !!info?.exists;
  } catch { return false; }
}

export interface SurahDownloadProgress {
  done: number;
  total: number;
  bytes: number;
}

export async function downloadSurah(
  reciter: Reciter,
  surahNumber: number,
  onProgress?: (p: SurahDownloadProgress) => void,
  abortRef?: { aborted: boolean },
): Promise<void> {
  if (Platform.OS === 'web') throw new Error('Offline downloads are only available on iOS/Android.');
  const dir = reciterDir(reciter.id);
  if (!dir) throw new Error('No writable document directory.');
  await ensureDir(dir);

  const total = SURAH_AYAH_COUNTS[surahNumber - 1];
  let bytes = 0;
  for (let ayah = 1; ayah <= total; ayah++) {
    if (abortRef?.aborted) throw new Error('aborted');
    const dest = localAyahPath(reciter.id, surahNumber, ayah)!;
    const info: any = await (FileSystem as any).getInfoAsync(dest);
    if (!info?.exists) {
      const url = buildAyahAudioUrl(reciter, surahNumber, ayah);
      try {
        const res: any = await (FileSystem as any).downloadAsync(url, dest);
        bytes += res?.headers?.['Content-Length'] ? Number(res.headers['Content-Length']) : 0;
      } catch {
        // skip individual failures — user can retry later
      }
    } else {
      bytes += info.size || 0;
    }
    onProgress?.({ done: ayah, total, bytes });
  }

  // Record this download so the offline screen can list it.
  await markSurahDownloaded(reciter.id, surahNumber);
}

const INDEX_KEY = 'offline_audio_index';

interface OfflineIndex {
  [reciterId: string]: number[];
}

async function readIndex(): Promise<OfflineIndex> {
  try {
    const raw = await AsyncStorage.getItem(INDEX_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

async function writeIndex(idx: OfflineIndex): Promise<void> {
  await AsyncStorage.setItem(INDEX_KEY, JSON.stringify(idx));
}

export async function markSurahDownloaded(reciterId: string, surah: number): Promise<void> {
  const idx = await readIndex();
  const cur = new Set(idx[reciterId] || []);
  cur.add(surah);
  idx[reciterId] = Array.from(cur).sort((a, b) => a - b);
  await writeIndex(idx);
}

export async function unmarkSurah(reciterId: string, surah: number): Promise<void> {
  const idx = await readIndex();
  idx[reciterId] = (idx[reciterId] || []).filter(s => s !== surah);
  await writeIndex(idx);
}

export async function listDownloadedSurahs(): Promise<{ reciterId: string; surahs: number[] }[]> {
  const idx = await readIndex();
  return Object.entries(idx).map(([reciterId, surahs]) => ({ reciterId, surahs }));
}

export async function deleteSurah(reciterId: string, surahNumber: number): Promise<void> {
  if (Platform.OS === 'web') return;
  const total = SURAH_AYAH_COUNTS[surahNumber - 1];
  for (let ayah = 1; ayah <= total; ayah++) {
    const p = localAyahPath(reciterId, surahNumber, ayah);
    if (!p) continue;
    try { await (FileSystem as any).deleteAsync(p, { idempotent: true }); } catch {}
  }
  await unmarkSurah(reciterId, surahNumber);
}

export async function getSurahSizeBytes(reciterId: string, surahNumber: number): Promise<number> {
  if (Platform.OS === 'web') return 0;
  const total = SURAH_AYAH_COUNTS[surahNumber - 1];
  let sum = 0;
  for (let ayah = 1; ayah <= total; ayah++) {
    const p = localAyahPath(reciterId, surahNumber, ayah);
    if (!p) continue;
    try {
      const info: any = await (FileSystem as any).getInfoAsync(p);
      if (info?.exists) sum += info.size || 0;
    } catch {}
  }
  return sum;
}

export function getReciterById(id: string): Reciter {
  return RECITERS.find(r => r.id === id) || RECITERS[0];
}
