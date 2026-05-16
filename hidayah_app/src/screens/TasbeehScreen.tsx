import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Vibration } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../theme';

const DHIKR_PRESETS = [
  { label: 'SubhanAllah', arabic: 'سُبْحَانَ اللَّهِ', meaning: 'Glory be to Allah', target: 33, color: '#4AE87A' },
  { label: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', meaning: 'All praise be to Allah', target: 33, color: '#C9A84C' },
  { label: 'Allahu Akbar', arabic: 'اللَّهُ أَكْبَرُ', meaning: 'Allah is the Greatest', target: 34, color: '#E8895A' },
  { label: 'La ilaha illallah', arabic: 'لَا إِلَهَ إِلَّا اللَّهُ', meaning: 'There is no god but Allah', target: 100, color: '#5AE8C9' },
  { label: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّهَ', meaning: 'I seek forgiveness from Allah', target: 100, color: '#8B5AE8' },
  { label: 'Salawat', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', meaning: 'Blessings on the Prophet ﷺ', target: 100, color: '#5A9BE8' },
  { label: 'La hawla', arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', meaning: 'There is no power except with Allah', target: 33, color: '#E85A8B' },
  { label: 'SubhanAllahi wa bihamdihi', arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', meaning: 'Glory and praise be to Allah', target: 100, color: '#5AE87A' },
];

export default function TasbeehScreen({ navigation }: any) {
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const ringAnim = useRef(new Animated.Value(0)).current;

  const current = DHIKR_PRESETS[selected];
  const progress = Math.min(count / current.target, 1);
  const completed = Math.floor(count / current.target);

  useEffect(() => { loadStats(); }, []);

  async function loadStats() {
    try {
      const s = await AsyncStorage.getItem('tasbeeh_total');
      if (s) setTotalSessions(parseInt(s));
    } catch {}
  }

  function tap() {
    setCount(prev => {
      const next = prev + 1;
      if (next % current.target === 0) {
        Vibration.vibrate(200);
        saveSession(next);
      } else {
        Vibration.vibrate(30);
      }
      return next;
    });
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
    Animated.sequence([
      Animated.timing(ringAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(ringAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
  }

  async function saveSession(c: number) {
    try {
      const t = totalSessions + Math.floor(c / current.target);
      await AsyncStorage.setItem('tasbeeh_total', t.toString());
      setTotalSessions(t);
    } catch {}
  }

  function reset() {
    setCount(0);
    ringAnim.setValue(0);
  }

  function selectDhikr(i: number) {
    setSelected(i);
    setCount(0);
  }

  const circumference = 2 * Math.PI * 90;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Tasbeeh Counter</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Dhikr selector */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetScroll} contentContainerStyle={{ paddingHorizontal: spacing.md, gap: 8 }}>
            {DHIKR_PRESETS.map((d, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.presetChip, selected === i && { backgroundColor: d.color + '33', borderColor: d.color }]}
                onPress={() => selectDhikr(i)}
              >
                <Text style={[styles.presetChipText, selected === i && { color: d.color }]}>{d.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Arabic text */}
          <View style={styles.arabicBox}>
            <Text style={styles.arabicText}>{current.arabic}</Text>
            <Text style={styles.meaningText}>{current.meaning}</Text>
          </View>

          {/* Counter circle */}
          <View style={styles.counterWrapper}>
            <Animated.View style={[styles.ringContainer, { transform: [{ scale: ringAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) }] }]}>
              <View style={[styles.progressRing, { borderColor: current.color + '33' }]}>
                <View style={[styles.progressFill, {
                  borderColor: current.color,
                  borderTopColor: progress > 0 ? current.color : 'transparent',
                  transform: [{ rotate: `${progress * 360}deg` }],
                }]} />
              </View>
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <TouchableOpacity style={[styles.counterBtn, { backgroundColor: current.color + '22', borderColor: current.color }]} onPress={tap} activeOpacity={0.85}>
                  <Text style={[styles.countNumber, { color: current.color }]}>{count % current.target || (count > 0 && count % current.target === 0 ? current.target : 0)}</Text>
                  <Text style={styles.targetText}>of {current.target}</Text>
                  {completed > 0 && <Text style={styles.completedBadge}>×{completed}</Text>}
                </TouchableOpacity>
              </Animated.View>
            </Animated.View>

            <TouchableOpacity style={styles.resetBtn} onPress={reset}>
              <Ionicons name="refresh" size={18} color={colors.textMuted} />
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{count}</Text>
              <Text style={styles.statLabel}>Total Count</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{completed}</Text>
              <Text style={styles.statLabel}>Sets Done</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalSessions}</Text>
              <Text style={styles.statLabel}>Lifetime</Text>
            </View>
          </View>

          <Text style={styles.tapHint}>Tap the circle to count · Vibrates at each set</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  presetScroll: { marginBottom: spacing.md, marginTop: spacing.xs, flexGrow: 0, maxHeight: 40 },
  presetChip: { backgroundColor: colors.bgCard, borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: colors.border },
  presetChipText: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
  arabicBox: { alignItems: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
  arabicText: { fontSize: 28, color: colors.textArabic, textAlign: 'center', lineHeight: 48, marginBottom: 8 },
  meaningText: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', fontStyle: 'italic' },
  counterWrapper: { alignItems: 'center', paddingVertical: spacing.lg },
  ringContainer: { alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  progressRing: { width: 220, height: 220, borderRadius: 110, borderWidth: 6, alignItems: 'center', justifyContent: 'center', position: 'absolute' },
  progressFill: { width: 220, height: 220, borderRadius: 110, borderWidth: 6, position: 'absolute', borderRightColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: 'transparent' },
  counterBtn: { width: 200, height: 200, borderRadius: 100, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  countNumber: { fontSize: 64, fontWeight: '700', lineHeight: 72 },
  targetText: { fontSize: 14, color: colors.textMuted },
  completedBadge: { fontSize: 12, color: colors.gold, fontWeight: '700', marginTop: 4 },
  resetBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 16 },
  resetText: { fontSize: 13, color: colors.textMuted },
  statsRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.sm, marginBottom: spacing.md },
  statBox: { flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md, padding: spacing.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statNumber: { fontSize: 24, fontWeight: '700', color: colors.gold },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  tapHint: { textAlign: 'center', fontSize: 11, color: colors.textMuted, marginBottom: spacing.lg },
});
