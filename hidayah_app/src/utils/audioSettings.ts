import AsyncStorage from '@react-native-async-storage/async-storage';
import { RECITERS, Reciter } from '../data/reciters';

const KEY = 'audio_settings';

export interface AudioSettings {
  reciterId: string;
}

const DEFAULTS: AudioSettings = { reciterId: 'alafasy' };

export async function getAudioSettings(): Promise<AudioSettings> {
  try {
    const s = await AsyncStorage.getItem(KEY);
    if (!s) return DEFAULTS;
    return { ...DEFAULTS, ...JSON.parse(s) };
  } catch { return DEFAULTS; }
}

export async function saveAudioSettings(s: AudioSettings): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

export function getSelectedReciter(reciterId: string): Reciter {
  return RECITERS.find(r => r.id === reciterId) || RECITERS[0];
}
