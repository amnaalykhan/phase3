import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';

const { width } = Dimensions.get('window');
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MOOD_COLORS: Record<string, string> = {
  stressed: '#E8895A',
  confused: '#5A9BE8',
  sad: '#8B5AE8',
  okay: '#4AE87A',
  anxious: '#E85A8B',
  grateful: '#5AE8C9',
  motivated: '#E8D85A',
  lost: '#AE5AE8',
  default: '#C9A84C',
};

const MOOD_ICONS: Record<string, string> = {
  stressed: '😰',
  confused: '🤔',
  sad: '😔',
  okay: '😊',
  anxious: '😟',
  grateful: '🤲',
  motivated: '💪',
  lost: '🔍',
};

interface MoodEntry {
  mood: string;
  date: string;
  dayLabel: string;
}

export default function MoodScreen({ navigation }: any) {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [streak, setStreak] = useState(0);
  const [moodCounts, setMoodCounts] = useState<Record<string, number>>({});

  useEffect(() => { loadHistory(); }, []);

  async function loadHistory() {
    try {
      await secureStorage.migrate('mood_history');
      const stored = await secureStorage.getItem('mood_history');
      const history: MoodEntry[] = stored ? JSON.parse(stored) : generateSampleData();
      setMoodHistory(history);

      // Count moods
      const counts: Record<string, number> = {};
      history.forEach(e => {
        counts[e.mood] = (counts[e.mood] || 0) + 1;
      });
      setMoodCounts(counts);
      setStreak(Math.min(history.length, 7));
    } catch {}
  }

  function generateSampleData(): MoodEntry[] {
    const moods = ['stressed', 'okay', 'confused', 'okay', 'grateful', 'sad', 'okay'];
    const today = new Date();
    return moods.map((mood, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (6 - i));
      return {
        mood,
        date: d.toISOString().split('T')[0],
        dayLabel: DAYS[d.getDay() === 0 ? 6 : d.getDay() - 1],
      };
    });
  }

  const topMoods = Object.entries(moodCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4);

  function getInsight(): string {
    if (moodHistory.length === 0) return 'Start tracking your mood to see insights.';
    const recentMoods = moodHistory.slice(-3).map(e => e.mood);
    if (recentMoods.includes('grateful')) return "You've been feeling grateful recently — Alhamdulillah! Keep that gratitude flowing. 💚";
    if (recentMoods.includes('stressed') || recentMoods.includes('anxious')) {
      return "You've been navigating some stress. Remember: 'Verily with hardship comes ease.' Keep going. 🌿";
    }
    if (recentMoods.includes('okay')) return "You're finding your balance. Small steps daily bring big change. Keep seeking guidance. ⭐";
    return "You're showing strength by seeking guidance. Keep going! 💚";
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Your Mood Journey</Text>
            <Text style={styles.headerSub}>A week of self-awareness helps you grow.</Text>
          </View>

          {/* Streak card */}
          <View style={styles.streakCard}>
            <View style={styles.streakLeft}>
              <Text style={styles.streakFlame}>🔥</Text>
              <View>
                <Text style={styles.streakNumber}>{streak} Day</Text>
                <Text style={styles.streakLabel}>Streak</Text>
              </View>
            </View>
            <View style={styles.streakDays}>
              {DAYS.slice(0, 7).map((d, i) => {
                const entry = moodHistory[i];
                const mood = entry?.mood || null;
                return (
                  <View key={d} style={styles.streakDayCol}>
                    {mood ? (
                      <View style={[styles.streakDot, { backgroundColor: MOOD_COLORS[mood] || MOOD_COLORS.default }]}>
                        <Text style={styles.streakDotIcon}>{MOOD_ICONS[mood] || '●'}</Text>
                      </View>
                    ) : (
                      <View style={[styles.streakDot, styles.streakDotEmpty]} />
                    )}
                    <Text style={styles.streakDayLabel}>{d[0]}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Weekly chart */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>May 12 – May 18</Text>
            <View style={styles.chartCard}>
              <View style={styles.chart}>
                {moodHistory.map((entry, i) => {
                  const heights = { stressed: 60, anxious: 55, sad: 50, confused: 65, okay: 75, grateful: 90, motivated: 95 };
                  const h = (heights as any)[entry.mood] || 70;
                  return (
                    <View key={i} style={styles.chartBar}>
                      <View
                        style={[
                          styles.chartBarFill,
                          { height: h, backgroundColor: MOOD_COLORS[entry.mood] || MOOD_COLORS.default },
                        ]}
                      />
                      <Text style={styles.chartBarLabel}>{entry.dayLabel}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Mood breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <View style={styles.moodBreakdown}>
              {topMoods.map(([mood, count]) => (
                <View key={mood} style={styles.moodBreakdownRow}>
                  <View style={[styles.moodDot, { backgroundColor: MOOD_COLORS[mood] || MOOD_COLORS.default }]} />
                  <Text style={styles.moodBreakdownLabel}>{mood}</Text>
                  <Text style={styles.moodBreakdownCount}>{count} {count === 1 ? 'time' : 'times'}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* AI insight */}
          <View style={styles.insightCard}>
            <Text style={styles.insightText}>{getInsight()}</Text>
          </View>

          {/* Log mood CTA */}
          <TouchableOpacity
            style={styles.logBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <LinearGradient
              colors={[colors.gold, colors.goldLight]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.logBtnGrad}
            >
              <Ionicons name="add" size={18} color={colors.bg} />
              <Text style={styles.logBtnText}>Log Today's Mood</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 24 },

  header: { paddingTop: spacing.md, marginBottom: spacing.md },
  headerTitle: { fontSize: 22, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },

  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  streakLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  streakFlame: { fontSize: 28 },
  streakNumber: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  streakLabel: { fontSize: 11, color: colors.textMuted },
  streakDays: { flexDirection: 'row', gap: 4, flex: 1, justifyContent: 'flex-end' },
  streakDayCol: { alignItems: 'center', gap: 3 },
  streakDot: {
    width: 26, height: 26, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  streakDotEmpty: { backgroundColor: colors.bgHighlight, borderWidth: 1, borderColor: colors.border },
  streakDotIcon: { fontSize: 13 },
  streakDayLabel: { fontSize: 9, color: colors.textMuted },

  section: { marginBottom: spacing.lg },
  sectionTitle: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.sm, fontWeight: '600' },

  chartCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
  },
  chartBar: { alignItems: 'center', gap: 4, flex: 1 },
  chartBarFill: { width: 28, borderRadius: 6 },
  chartBarLabel: { fontSize: 9, color: colors.textMuted },

  moodBreakdown: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  moodBreakdownRow: { flexDirection: 'row', alignItems: 'center' },
  moodDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  moodBreakdownLabel: { flex: 1, fontSize: 13, color: colors.textPrimary, textTransform: 'capitalize' },
  moodBreakdownCount: { fontSize: 12, color: colors.textMuted },

  insightCard: {
    backgroundColor: '#1A3A25',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#2A5A35',
    marginBottom: spacing.lg,
  },
  insightText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },

  logBtn: { marginBottom: 8 },
  logBtnGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    paddingVertical: 14,
    gap: 8,
  },
  logBtnText: { fontSize: 15, fontWeight: '700', color: colors.bg },
});
