import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../theme';
import { resolveLocation } from '../utils/location';

// adhan prayer time calculation
import { Coordinates, PrayerTimes } from 'adhan';
import { getPrayerSettings, buildParams, CALC_METHODS } from '../utils/prayerSettings';

const PRAYERS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;
const PRAYER_ICONS: Record<string, string> = {
  Fajr: '🌙', Sunrise: '🌅', Dhuhr: '☀️', Asr: '🌤️', Maghrib: '🌆', Isha: '🌙',
};

function fmt(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getCurrentPrayer(times: any): string {
  const now = new Date();
  const order = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  let current = 'Isha';
  for (const p of order) {
    if (times[p.toLowerCase()] && now >= times[p.toLowerCase()]) current = p;
  }
  return current;
}

export default function PrayerScreen({ navigation }: any) {
  const [prayerTimes, setPrayerTimes] = useState<any>(null);
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [trackedPrayers, setTrackedPrayers] = useState<Record<string, boolean>>({});
  const [hijriDate, setHijriDate] = useState('');
  const [methodLabel, setMethodLabel] = useState('');
  const [madhabLabel, setMadhabLabel] = useState('');
  const today = new Date();

  useEffect(() => {
    loadPrayerTimes();
    loadTracked();
    setHijriDate(getHijriDate());
    const unsub = navigation.addListener?.('focus', () => {
      loadPrayerTimes();
      loadTracked();
    });
    return unsub;
  }, [navigation]);

  function getHijriDate(): string {
    try {
      return new Date().toLocaleDateString('en-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch { return ''; }
  }

  async function loadTracked() {
    try {
      const key = `prayers_${today.toDateString()}`;
      const stored = await AsyncStorage.getItem(key);
      if (stored) setTrackedPrayers(JSON.parse(stored));
    } catch {}
  }

  async function togglePrayer(prayer: string, val: boolean) {
    const updated = { ...trackedPrayers, [prayer]: val };
    setTrackedPrayers(updated);
    const key = `prayers_${today.toDateString()}`;
    await AsyncStorage.setItem(key, JSON.stringify(updated));
  }

  async function loadPrayerTimes() {
    try {
      setLoading(true);
      setError('');
      const loc = await resolveLocation();
      const settings = await getPrayerSettings();
      setMethodLabel(CALC_METHODS.find(m => m.key === settings.methodKey)?.label || '');
      setMadhabLabel(settings.madhab);
      const coords = new Coordinates(loc.latitude, loc.longitude);
      const params = buildParams(settings);
      const times = new PrayerTimes(coords, today, params);
      setPrayerTimes({
        Fajr: times.fajr,
        Sunrise: times.sunrise,
        Dhuhr: times.dhuhr,
        Asr: times.asr,
        Maghrib: times.maghrib,
        Isha: times.isha,
      });
      setCity(loc.city || '');
    } catch {
      setError('Set your location to get accurate prayer times.');
    } finally { setLoading(false); }
  }

  const currentPrayer = prayerTimes ? getCurrentPrayer({
    fajr: prayerTimes.Fajr, sunrise: prayerTimes.Sunrise, dhuhr: prayerTimes.Dhuhr,
    asr: prayerTimes.Asr, maghrib: prayerTimes.Maghrib, isha: prayerTimes.Isha,
  }) : '';

  const prayedCount = Object.values(trackedPrayers).filter(Boolean).length;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818', '#0A1F12']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.dateText}>{today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
              {hijriDate ? <Text style={styles.hijriText}>{hijriDate}</Text> : null}
            </View>
            <TouchableOpacity style={styles.locationBadge} onPress={() => navigation.navigate('Location')}>
              <Ionicons name="location" size={12} color={colors.gold} />
              <Text style={styles.locationText}>{city || 'Set location'}</Text>
            </TouchableOpacity>
          </View>

          {/* Prayer progress */}
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>Today's Prayers</Text>
            <View style={styles.progressDots}>
              {['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((p) => (
                <View key={p} style={[styles.progressDot, trackedPrayers[p] && styles.progressDotDone]}>
                  <Text style={[styles.progressDotText, trackedPrayers[p] && styles.progressDotTextDone]}>{p[0]}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.progressSub}>{prayedCount} of 5 prayed today</Text>
          </View>

          {/* Method banner */}
          {(methodLabel || madhabLabel) && !loading && !error && (
            <TouchableOpacity style={styles.methodBanner} onPress={() => navigation.navigate('PrayerSettings')}>
              <Ionicons name="settings-outline" size={14} color={colors.gold} />
              <Text style={styles.methodBannerText}>
                {methodLabel} · {madhabLabel} madhab
              </Text>
              <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
            </TouchableOpacity>
          )}

          {/* Prayer times */}
          {loading ? (
            <View style={styles.loadingBox}>
              <Text style={styles.loadingText}>Loading prayer times...</Text>
            </View>
          ) : error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={loadPrayerTimes}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.timesCard}>
              {PRAYERS.map((prayer) => {
                const isCurrent = prayer === currentPrayer;
                const isFard = prayer !== 'Sunrise';
                return (
                  <View key={prayer} style={[styles.prayerRow, isCurrent && styles.prayerRowActive]}>
                    <Text style={styles.prayerIcon}>{PRAYER_ICONS[prayer]}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.prayerName, isCurrent && styles.prayerNameActive]}>{prayer}</Text>
                      {isCurrent && <Text style={styles.currentBadge}>Current</Text>}
                    </View>
                    <Text style={[styles.prayerTime, isCurrent && styles.prayerTimeActive]}>
                      {prayerTimes[prayer] ? fmt(prayerTimes[prayer]) : '—'}
                    </Text>
                    {isFard && (
                      <Switch
                        value={!!trackedPrayers[prayer]}
                        onValueChange={(v) => togglePrayer(prayer, v)}
                        trackColor={{ false: colors.border, true: colors.gold + '66' }}
                        thumbColor={trackedPrayers[prayer] ? colors.gold : colors.textMuted}
                        style={{ marginLeft: 8 }}
                      />
                    )}
                  </View>
                );
              })}
            </View>
          )}

          {/* Quick tools */}
          <Text style={styles.sectionTitle}>Tools</Text>
          <View style={styles.toolsGrid}>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Qibla')}>
              <Text style={styles.toolIcon}>🧭</Text>
              <Text style={styles.toolLabel}>Qibla</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('HijriCalendar')}>
              <Text style={styles.toolIcon}>📅</Text>
              <Text style={styles.toolLabel}>Calendar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Location')}>
              <Text style={styles.toolIcon}>📍</Text>
              <Text style={styles.toolLabel}>Location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Tasbeeh')}>
              <Text style={styles.toolIcon}>📿</Text>
              <Text style={styles.toolLabel}>Tasbeeh</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.toolsGrid, { marginTop: spacing.sm }]}>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Fasting')}>
              <Text style={styles.toolIcon}>🌙</Text>
              <Text style={styles.toolLabel}>Fasting</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Duas')}>
              <Text style={styles.toolIcon}>🤲</Text>
              <Text style={styles.toolLabel}>Duas</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Journal')}>
              <Text style={styles.toolIcon}>📝</Text>
              <Text style={styles.toolLabel}>Journal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('Bookmarks')}>
              <Text style={styles.toolIcon}>🔖</Text>
              <Text style={styles.toolLabel}>Bookmarks</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCard} onPress={() => navigation.navigate('PrayerSettings')}>
              <Text style={styles.toolIcon}>⚙️</Text>
              <Text style={styles.toolLabel}>Settings</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: spacing.md, marginBottom: spacing.md },
  dateText: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  hijriText: { fontSize: 12, color: colors.gold, marginTop: 2 },
  methodBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.bgCard, borderRadius: radius.full,
    paddingHorizontal: 12, paddingVertical: 6,
    borderWidth: 1, borderColor: colors.border,
    marginBottom: spacing.sm, alignSelf: 'center',
  },
  methodBannerText: { fontSize: 11, color: colors.textSecondary, fontWeight: '600' },
  locationBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.bgCard, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border },
  locationText: { fontSize: 11, color: colors.textSecondary },
  progressCard: { backgroundColor: colors.bgCard, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  progressTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: 12 },
  progressDots: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  progressDot: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0A1F12', borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  progressDotDone: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  progressDotText: { fontSize: 10, color: colors.textMuted, fontWeight: '600' },
  progressDotTextDone: { color: colors.gold },
  progressSub: { fontSize: 12, color: colors.textMuted },
  loadingBox: { alignItems: 'center', padding: spacing.xl },
  loadingText: { color: colors.textMuted },
  errorBox: { alignItems: 'center', padding: spacing.lg, gap: 12 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  retryBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 20, paddingVertical: 8 },
  retryText: { color: colors.bg, fontWeight: '700', fontSize: 13 },
  timesCard: { backgroundColor: colors.bgCard, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, marginBottom: spacing.lg },
  prayerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 10 },
  prayerRowActive: { backgroundColor: '#C9A84C11' },
  prayerIcon: { fontSize: 20, width: 28 },
  prayerName: { fontSize: 15, color: colors.textPrimary, fontWeight: '500' },
  prayerNameActive: { color: colors.gold, fontWeight: '700' },
  currentBadge: { fontSize: 10, color: colors.gold, fontWeight: '700' },
  prayerTime: { fontSize: 15, color: colors.textSecondary, fontWeight: '500' },
  prayerTimeActive: { color: colors.gold, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm },
  toolsGrid: { flexDirection: 'row', gap: spacing.sm },
  toolCard: { flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md, padding: spacing.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border, gap: 6 },
  toolIcon: { fontSize: 28 },
  toolLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
});
