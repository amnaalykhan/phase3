import AsyncStorage from '@react-native-async-storage/async-storage';
import { CalculationMethod, Madhab, CalculationParameters } from 'adhan';

const KEY = 'prayer_settings';

export type MadhabKey = 'Shafi' | 'Hanafi';

export interface CalcMethodOption {
  key: string;
  label: string;
  description: string;
  build: () => CalculationParameters;
}

export const CALC_METHODS: CalcMethodOption[] = [
  { key: 'MuslimWorldLeague', label: 'Muslim World League', description: 'Default global standard. Used by most apps and mosques worldwide.', build: () => CalculationMethod.MuslimWorldLeague() },
  { key: 'Egyptian',          label: 'Egyptian',            description: 'Egyptian General Authority of Survey. Common in Africa and parts of the Middle East.', build: () => CalculationMethod.Egyptian() },
  { key: 'Karachi',           label: 'Karachi',             description: 'University of Islamic Sciences, Karachi. Used in Pakistan, India, Bangladesh, Afghanistan.', build: () => CalculationMethod.Karachi() },
  { key: 'UmmAlQura',         label: 'Umm al-Qura',         description: 'Used in Saudi Arabia. 90-minute Isha after Maghrib (120 min in Ramadan).', build: () => CalculationMethod.UmmAlQura() },
  { key: 'Dubai',             label: 'Dubai',               description: 'Used by Dubai, UAE.', build: () => CalculationMethod.Dubai() },
  { key: 'Qatar',             label: 'Qatar',               description: 'Modified Umm al-Qura with 18° Fajr.', build: () => CalculationMethod.Qatar() },
  { key: 'Kuwait',            label: 'Kuwait',              description: 'Used in Kuwait.', build: () => CalculationMethod.Kuwait() },
  { key: 'MoonsightingCommittee', label: 'Moonsighting Committee', description: 'Moonsighting Committee Worldwide (Shaykh Hamza Yusuf).', build: () => CalculationMethod.MoonsightingCommittee() },
  { key: 'NorthAmerica',      label: 'ISNA (North America)', description: 'Islamic Society of North America. Common in USA and Canada.', build: () => CalculationMethod.NorthAmerica() },
  { key: 'Singapore',         label: 'Singapore',           description: 'Majlis Ugama Islam Singapura.', build: () => CalculationMethod.Singapore() },
  { key: 'Turkey',            label: 'Turkey (Diyanet)',    description: 'Diyanet İşleri Başkanlığı.', build: () => CalculationMethod.Turkey() },
  { key: 'Tehran',            label: 'Tehran',              description: 'Institute of Geophysics, Tehran.', build: () => CalculationMethod.Tehran() },
];

export interface PrayerSettings {
  methodKey: string;
  madhab: MadhabKey;
}

export const DEFAULT_SETTINGS: PrayerSettings = {
  methodKey: 'MuslimWorldLeague',
  madhab: 'Shafi',
};

export async function getPrayerSettings(): Promise<PrayerSettings> {
  try {
    const s = await AsyncStorage.getItem(KEY);
    if (!s) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(s) };
  } catch { return DEFAULT_SETTINGS; }
}

export async function savePrayerSettings(s: PrayerSettings): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

export function buildParams(settings: PrayerSettings): CalculationParameters {
  const method = CALC_METHODS.find(m => m.key === settings.methodKey) || CALC_METHODS[0];
  const params = method.build();
  params.madhab = settings.madhab === 'Hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  return params;
}
