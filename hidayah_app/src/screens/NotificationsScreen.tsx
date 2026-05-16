import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { colors, spacing, radius } from '../theme';
import {
  getNotificationSettings, saveNotificationSettings,
  requestNotificationPermission, NotificationSettings, PrayerKey,
  ADHAN_URLS,
} from '../utils/notifications';

const PRAYERS: { key: PrayerKey; icon: string; label: string; hint: string }[] = [
  { key: 'Fajr',    icon: '🌙', label: 'Fajr',    hint: 'Dawn prayer · special Fajr adhan' },
  { key: 'Dhuhr',   icon: '☀️', label: 'Dhuhr',   hint: 'Midday prayer' },
  { key: 'Asr',     icon: '🌤️', label: 'Asr',     hint: 'Afternoon prayer' },
  { key: 'Maghrib', icon: '🌆', label: 'Maghrib', hint: 'Sunset prayer · time for iftar in Ramadan' },
  { key: 'Isha',    icon: '🌙', label: 'Isha',    hint: 'Night prayer' },
  { key: 'Qiyam',   icon: '✨', label: 'Qiyam',   hint: 'Last third of the night · Tahajjud time' },
];

export default function NotificationsScreen({ navigation }: any) {
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [permissionOk, setPermissionOk] = useState(false);
  const [previewing, setPreviewing] = useState<'fajr' | 'general' | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [webAudio, setWebAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    (async () => {
      setSettings(await getNotificationSettings());
      // Probe permission without prompting
      if (Platform.OS === 'web') {
        setPermissionOk(typeof window !== 'undefined' && 'Notification' in window && window.Notification.permission === 'granted');
      }
    })();
    return () => { stopPreview(); };
  }, []);

  async function update(patch: Partial<NotificationSettings>) {
    if (!settings) return;
    const next: NotificationSettings = {
      ...settings, ...patch,
      enabled: { ...settings.enabled, ...(patch.enabled || {}) },
    };
    setSettings(next);
    await saveNotificationSettings(next);
  }

  async function togglePrayer(key: PrayerKey, value: boolean) {
    if (value) {
      const ok = await requestNotificationPermission();
      setPermissionOk(ok);
      if (!ok) {
        Alert.alert(
          'Permission needed',
          Platform.OS === 'web'
            ? 'Enable browser notifications in your site settings to receive prayer alerts.'
            : 'Allow notifications in your device settings to receive prayer alerts.',
        );
        return;
      }
    }
    if (settings) await update({ enabled: { ...settings.enabled, [key]: value } });
  }

  async function stopPreview() {
    try {
      if (webAudio) { webAudio.pause(); setWebAudio(null); }
      if (sound) { await sound.unloadAsync(); setSound(null); }
    } catch {}
    setPreviewing(null);
  }

  async function preview(kind: 'fajr' | 'general') {
    if (previewing === kind) { await stopPreview(); return; }
    await stopPreview();
    const url = kind === 'fajr' ? ADHAN_URLS.fajr : ADHAN_URLS.general;
    try {
      if (Platform.OS === 'web') {
        const audio = new window.Audio(url);
        audio.onended = () => setPreviewing(null);
        audio.onerror = () => setPreviewing(null);
        setWebAudio(audio);
        await audio.play();
      } else {
        const { sound: s } = await Audio.Sound.createAsync({ uri: url });
        setSound(s);
        s.setOnPlaybackStatusUpdate((st: any) => { if (st.didJustFinish) setPreviewing(null); });
        await s.playAsync();
      }
      setPreviewing(kind);
    } catch {
      setPreviewing(null);
    }
  }

  if (!settings) return null;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Prayer Notifications</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Permission banner */}
          {!permissionOk && (
            <TouchableOpacity
              style={styles.permBanner}
              onPress={async () => setPermissionOk(await requestNotificationPermission())}
            >
              <Ionicons name="notifications-outline" size={20} color={colors.gold} />
              <Text style={styles.permText}>
                Tap to allow notifications so you receive prayer alerts.
              </Text>
            </TouchableOpacity>
          )}

          {/* Per-prayer toggles */}
          <Text style={styles.sectionLabel}>Prayer Alerts</Text>
          <Text style={styles.sectionHint}>
            Choose which prayer times you want to be notified for.
          </Text>
          <View style={styles.card}>
            {PRAYERS.map((p, i) => (
              <View key={p.key} style={[styles.row, i < PRAYERS.length - 1 && styles.rowDivider]}>
                <Text style={styles.rowIcon}>{p.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowLabel}>{p.label}</Text>
                  <Text style={styles.rowHint}>{p.hint}</Text>
                </View>
                <Switch
                  value={!!settings.enabled[p.key]}
                  onValueChange={v => togglePrayer(p.key, v)}
                  trackColor={{ false: colors.border, true: colors.gold + '66' }}
                  thumbColor={settings.enabled[p.key] ? colors.gold : colors.textMuted}
                />
              </View>
            ))}
          </View>

          {/* Adhan sound */}
          <Text style={[styles.sectionLabel, { marginTop: spacing.lg }]}>Adhan Sound</Text>
          <Text style={styles.sectionHint}>
            When the app is open at a prayer time, play the adhan recitation.
          </Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.rowIcon}>🔊</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowLabel}>Play adhan in-app</Text>
                <Text style={styles.rowHint}>Uses Al-Haram recitation</Text>
              </View>
              <Switch
                value={settings.adhanSound}
                onValueChange={v => update({ adhanSound: v })}
                trackColor={{ false: colors.border, true: colors.gold + '66' }}
                thumbColor={settings.adhanSound ? colors.gold : colors.textMuted}
              />
            </View>
          </View>

          {/* Preview */}
          <Text style={[styles.sectionLabel, { marginTop: spacing.lg }]}>Preview Adhan</Text>
          <View style={styles.previewRow}>
            <TouchableOpacity
              style={[styles.previewBtn, previewing === 'fajr' && styles.previewBtnActive]}
              onPress={() => preview('fajr')}
            >
              <Ionicons
                name={previewing === 'fajr' ? 'pause-circle' : 'play-circle'}
                size={22} color={colors.gold}
              />
              <Text style={styles.previewText}>Fajr adhan</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.previewBtn, previewing === 'general' && styles.previewBtnActive]}
              onPress={() => preview('general')}
            >
              <Ionicons
                name={previewing === 'general' ? 'pause-circle' : 'play-circle'}
                size={22} color={colors.gold}
              />
              <Text style={styles.previewText}>Other prayers</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>
            {Platform.OS === 'web'
              ? 'Web: alerts fire while the app tab is open. For background alerts, use the iOS/Android app.'
              : 'Alerts are scheduled for today\'s prayer times. They refresh whenever you open the Prayer tab.'}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: 12,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 32 },
  permBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.gold + '15', borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  permText: { flex: 1, fontSize: 13, color: colors.textPrimary, lineHeight: 18 },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  sectionHint: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.sm, lineHeight: 18 },
  card: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: spacing.md, paddingVertical: 12,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: { fontSize: 22, width: 28, textAlign: 'center' },
  rowLabel: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  rowHint: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  previewRow: { flexDirection: 'row', gap: spacing.sm },
  previewBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.bgCard, borderRadius: radius.full,
    paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: colors.border,
  },
  previewBtnActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  previewText: { fontSize: 13, color: colors.textPrimary, fontWeight: '600' },
  footer: { fontSize: 11, color: colors.textMuted, fontStyle: 'italic', marginTop: spacing.md, textAlign: 'center', lineHeight: 18 },
});
