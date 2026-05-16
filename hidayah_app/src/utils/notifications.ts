import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

export type PrayerKey = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha' | 'Qiyam';

export interface NotificationSettings {
  enabled: Record<PrayerKey, boolean>;
  adhanSound: boolean;        // play adhan mp3 in-foreground when enabled
}

const DEFAULTS: NotificationSettings = {
  enabled: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true, Qiyam: false },
  adhanSound: true,
};

const KEY = 'notification_settings';

// Adhan audio URLs (mp3, Mishary/Al-Haram, served via jsDelivr).
export const ADHAN_URLS = {
  fajr:    'https://cdn.jsdelivr.net/gh/mohsalvi/adhan-audio@main/fajr/makkah-fajr-01.mp3',
  general: 'https://cdn.jsdelivr.net/gh/mohsalvi/adhan-audio@main/general/al-haram-01.mp3',
};

export async function getNotificationSettings(): Promise<NotificationSettings> {
  try {
    const s = await AsyncStorage.getItem(KEY);
    if (!s) return DEFAULTS;
    const parsed = JSON.parse(s);
    return {
      enabled: { ...DEFAULTS.enabled, ...(parsed.enabled || {}) },
      adhanSound: parsed.adhanSound ?? DEFAULTS.adhanSound,
    };
  } catch { return DEFAULTS; }
}

export async function saveNotificationSettings(s: NotificationSettings): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

// Ask the OS for permission. On web, falls back to the browser Notification API.
export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    if (window.Notification.permission === 'granted') return true;
    if (window.Notification.permission === 'denied') return false;
    const res = await window.Notification.requestPermission();
    return res === 'granted';
  }
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted) return true;
  const res = await Notifications.requestPermissionsAsync();
  return !!res.granted;
}

// Cancel all previously scheduled prayer notifications.
export async function cancelAllPrayerNotifications(): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    for (const n of scheduled) {
      if (n.identifier?.startsWith('prayer-')) {
        await Notifications.cancelScheduledNotificationAsync(n.identifier);
      }
    }
  } catch {}
}

// Schedule today's prayer notifications. `times` keys are PrayerKey.
export async function scheduleTodayPrayerNotifications(
  times: Partial<Record<PrayerKey, Date>>,
): Promise<number> {
  if (Platform.OS === 'web') return 0; // browser scheduling is handled live in-app

  const settings = await getNotificationSettings();
  const ok = await requestNotificationPermission();
  if (!ok) return 0;

  await cancelAllPrayerNotifications();

  let scheduled = 0;
  const now = Date.now();

  for (const [key, when] of Object.entries(times) as [PrayerKey, Date | undefined][]) {
    if (!when) continue;
    if (!settings.enabled[key]) continue;
    if (when.getTime() <= now) continue; // already passed today

    try {
      await Notifications.scheduleNotificationAsync({
        identifier: `prayer-${key}-${when.toISOString()}`,
        content: {
          title: `🕌 ${key} time`,
          body: key === 'Qiyam'
            ? 'The last third of the night has begun — a blessed time for Tahajjud and du\'a.'
            : `It is time for the ${key} prayer. Allahu Akbar.`,
          sound: 'default',
        },
        trigger: { date: when } as any,
      });
      scheduled++;
    } catch {}
  }
  return scheduled;
}

// Lightweight in-app "the prayer time just hit" check for web/foreground.
// Returns the next prayer that will fire within `lookaheadMs`, or null.
export function nextUpcomingPrayer(
  times: Partial<Record<PrayerKey, Date>>,
): { key: PrayerKey; at: Date } | null {
  const now = Date.now();
  let best: { key: PrayerKey; at: Date } | null = null;
  for (const [key, when] of Object.entries(times) as [PrayerKey, Date | undefined][]) {
    if (!when) continue;
    if (when.getTime() <= now) continue;
    if (!best || when.getTime() < best.at.getTime()) best = { key, at: when };
  }
  return best;
}
