import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';

interface FastDay {
  date: string;
  type: 'ramadan' | 'monday' | 'thursday' | 'whiteDays' | 'other';
  completed: boolean;
  intention?: string;
}

const FAST_TYPES = [
  { id: 'ramadan', label: 'Ramadan', icon: '🌙', color: '#C9A84C' },
  { id: 'monday', label: 'Monday', icon: '📅', color: '#4AE87A' },
  { id: 'thursday', label: 'Thursday', icon: '📅', color: '#5AE8C9' },
  { id: 'whiteDays', label: 'White Days', icon: '🌕', color: '#E8D85A' },
  { id: 'other', label: 'Other', icon: '⭐', color: '#8B5AE8' },
];

const FAST_TIPS = [
  'Make niyyah (intention) before Fajr for a valid fast.',
  'The Prophet ﷺ said: "Whoever fasts in Ramadan with faith and seeking reward, his previous sins will be forgiven." (Bukhari)',
  'Break your fast with dates and water, following the Sunnah.',
  'The White Days are the 13th, 14th, and 15th of every Islamic month.',
  'Fasting Monday and Thursday is from the Sunnah of the Prophet ﷺ.',
  '"Every deed of the son of Adam is multiplied... except fasting, for it is for Me and I will reward it." (Hadith Qudsi)',
];

export default function FastingScreen({ navigation }: any) {
  const [todayFast, setTodayFast] = useState<FastDay | null>(null);
  const [history, setHistory] = useState<FastDay[]>([]);
  const [selectedType, setSelectedType] = useState<FastDay['type']>('monday');
  const [tipIndex] = useState(Math.floor(Math.random() * FAST_TIPS.length));
  const today = new Date().toDateString();

  useEffect(() => { loadFasts(); }, []);

  async function loadFasts() {
    try {
      await secureStorage.migrate('fasting_history');
      const stored = await secureStorage.getItem('fasting_history');
      const all: FastDay[] = stored ? JSON.parse(stored) : [];
      const todayEntry = all.find(f => f.date === today) || null;
      setTodayFast(todayEntry);
      setHistory(all.filter(f => f.date !== today).slice(-30).reverse());
    } catch {}
  }

  async function saveFast(fast: FastDay) {
    try {
      const stored = await secureStorage.getItem('fasting_history');
      const all: FastDay[] = stored ? JSON.parse(stored) : [];
      const idx = all.findIndex(f => f.date === fast.date);
      if (idx >= 0) all[idx] = fast;
      else all.push(fast);
      await secureStorage.setItem('fasting_history', JSON.stringify(all));
    } catch {}
  }

  async function startFast() {
    const fast: FastDay = { date: today, type: selectedType, completed: false };
    setTodayFast(fast);
    await saveFast(fast);
  }

  async function completeFast() {
    if (!todayFast) return;
    const updated = { ...todayFast, completed: true };
    setTodayFast(updated);
    await saveFast(updated);
  }

  async function cancelFast() {
    Alert.alert('Cancel Fast', 'Remove today\'s fast record?', [
      { text: 'No' },
      {
        text: 'Yes', style: 'destructive',
        onPress: async () => {
          const stored = await secureStorage.getItem('fasting_history');
          const all: FastDay[] = stored ? JSON.parse(stored) : [];
          const filtered = all.filter(f => f.date !== today);
          await secureStorage.setItem('fasting_history', JSON.stringify(filtered));
          setTodayFast(null);
          loadFasts();
        },
      },
    ]);
  }

  const totalFasts = [...history, ...(todayFast ? [todayFast] : [])].length;
  const completedFasts = [...history, ...(todayFast ? [todayFast] : [])].filter(f => f.completed).length;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fasting Tracker</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{completedFasts}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{totalFasts}</Text>
              <Text style={styles.statLabel}>Recorded</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{totalFasts > 0 ? Math.round((completedFasts / totalFasts) * 100) : 0}%</Text>
              <Text style={styles.statLabel}>Success Rate</Text>
            </View>
          </View>

          {/* Today */}
          <Text style={styles.sectionTitle}>Today</Text>
          {!todayFast ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Record a Fast</Text>
              <View style={styles.typeGrid}>
                {FAST_TYPES.map(t => (
                  <TouchableOpacity
                    key={t.id}
                    style={[styles.typeBtn, selectedType === t.id && { backgroundColor: t.color + '22', borderColor: t.color }]}
                    onPress={() => setSelectedType(t.id as FastDay['type'])}
                  >
                    <Text style={styles.typeIcon}>{t.icon}</Text>
                    <Text style={[styles.typeLabel, selectedType === t.id && { color: t.color }]}>{t.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.startBtn} onPress={startFast}>
                <Text style={styles.startBtnText}>🌙 Start Fast</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.activeRow}>
                <View>
                  <Text style={styles.activeLabel}>
                    {FAST_TYPES.find(t => t.id === todayFast.type)?.icon}{' '}
                    {FAST_TYPES.find(t => t.id === todayFast.type)?.label} Fast
                  </Text>
                  <Text style={styles.activeStatus}>
                    {todayFast.completed ? '✅ Completed' : '🌙 In Progress'}
                  </Text>
                </View>
                <TouchableOpacity onPress={cancelFast}>
                  <Ionicons name="close-circle-outline" size={22} color={colors.textMuted} />
                </TouchableOpacity>
              </View>
              {!todayFast.completed && (
                <TouchableOpacity style={styles.completeBtn} onPress={completeFast}>
                  <Text style={styles.completeBtnText}>✅ Mark as Complete (Iftar)</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Tip */}
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>{FAST_TIPS[tipIndex]}</Text>
          </View>

          {/* History */}
          {history.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Recent History</Text>
              {history.slice(0, 10).map((f, i) => (
                <View key={i} style={styles.historyRow}>
                  <Text style={styles.historyDate}>{new Date(f.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
                  <View style={styles.historyMeta}>
                    <Text style={styles.historyType}>{FAST_TYPES.find(t => t.id === f.type)?.icon} {FAST_TYPES.find(t => t.id === f.type)?.label}</Text>
                    <Text style={[styles.historyStatus, f.completed ? styles.statusDone : styles.statusMissed]}>
                      {f.completed ? 'Completed' : 'Recorded'}
                    </Text>
                  </View>
                </View>
              ))}
            </>
          )}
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
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md, marginTop: spacing.sm },
  statBox: {
    flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border,
  },
  statNum: { fontSize: 24, fontWeight: '700', color: colors.gold },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm, marginTop: spacing.sm },
  card: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, gap: 12,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeBtn: {
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  typeIcon: { fontSize: 14 },
  typeLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
  startBtn: {
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingVertical: 12, alignItems: 'center',
  },
  startBtnText: { color: colors.bg, fontWeight: '700', fontSize: 15 },
  activeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  activeLabel: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  activeStatus: { fontSize: 13, color: colors.textSecondary },
  completeBtn: {
    backgroundColor: '#4AE87A22', borderRadius: radius.full,
    paddingVertical: 10, alignItems: 'center',
    borderWidth: 1, borderColor: '#4AE87A',
  },
  completeBtnText: { color: '#4AE87A', fontWeight: '700' },
  tipCard: {
    flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start',
    backgroundColor: '#1A3A25', borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.border,
  },
  tipIcon: { fontSize: 18 },
  tipText: { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
  historyRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  historyDate: { fontSize: 13, color: colors.textSecondary },
  historyMeta: { alignItems: 'flex-end', gap: 2 },
  historyType: { fontSize: 12, color: colors.textSecondary },
  historyStatus: { fontSize: 11, fontWeight: '600' },
  statusDone: { color: '#4AE87A' },
  statusMissed: { color: colors.gold },
});
