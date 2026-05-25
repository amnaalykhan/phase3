// Lightweight i18n layer — i18n-js + expo-localization.
//
// On first launch we read the device locale. Users can override via
// the language picker in More → Settings → Language. Choice is
// persisted in AsyncStorage. Switching to Arabic enables RTL (the
// app has to reload for the flip to take effect on native).

import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '../locales/en.json';
import ar from '../locales/ar.json';
import ur from '../locales/ur.json';

export type SupportedLocale = 'en' | 'ar' | 'ur';
const STORAGE_KEY = 'app_locale';

export const i18n = new I18n({ en, ar, ur });
i18n.enableFallback = true;
i18n.defaultLocale = 'en';

let initPromise: Promise<void> | null = null;

export function initI18n(): Promise<void> {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    let stored: string | null = null;
    try { stored = await AsyncStorage.getItem(STORAGE_KEY); } catch {}
    const device = (Localization.getLocales?.()[0]?.languageCode || 'en').toLowerCase();
    const chosen: SupportedLocale =
      (stored as SupportedLocale) ||
      (['ar', 'ur', 'en'].includes(device) ? (device as SupportedLocale) : 'en');
    i18n.locale = chosen;
    // Flip layout for Arabic. Urdu is RTL too.
    const shouldRtl = chosen === 'ar' || chosen === 'ur';
    if (I18nManager.isRTL !== shouldRtl) {
      try {
        I18nManager.allowRTL(shouldRtl);
        I18nManager.forceRTL(shouldRtl);
      } catch {}
    }
  })();
  return initPromise;
}

export async function setLocale(locale: SupportedLocale): Promise<{ requiresReload: boolean }> {
  await AsyncStorage.setItem(STORAGE_KEY, locale);
  i18n.locale = locale;
  const shouldRtl = locale === 'ar' || locale === 'ur';
  const requiresReload = I18nManager.isRTL !== shouldRtl;
  if (requiresReload) {
    try {
      I18nManager.allowRTL(shouldRtl);
      I18nManager.forceRTL(shouldRtl);
    } catch {}
  }
  return { requiresReload };
}

export async function getLocale(): Promise<SupportedLocale> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) return stored as SupportedLocale;
  } catch {}
  return (i18n.locale as SupportedLocale) || 'en';
}

export function t(key: string, options?: any): string {
  return i18n.t(key, options);
}
