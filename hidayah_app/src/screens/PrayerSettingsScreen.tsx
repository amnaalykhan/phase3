import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import {
  CALC_METHODS, PrayerSettings, DEFAULT_SETTINGS,
  getPrayerSettings, savePrayerSettings,
} from '../utils/prayerSettings';

const MADHABS = [
  {
    key: 'Shafi' as const,
    label: 'Standard (Shafi\'i / Maliki / Hanbali)',
    description: 'Asr starts when an object\'s shadow equals its own length. Followed by the majority of Sunni schools.',
  },
  {
    key: 'Hanafi' as const,
    label: 'Hanafi',
    description: 'Asr starts when an object\'s shadow is twice its own length. Followed by the Hanafi school (South & Central Asia, Turkey).',
  },
];

export default function PrayerSettingsScreen({ navigation }: any) {
  const [settings, setSettings] = useState<PrayerSettings>(DEFAULT_SETTINGS);

  useEffect(() => { (async () => setSettings(await getPrayerSettings()))(); }, []);

  async function update(patch: Partial<PrayerSettings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    await savePrayerSettings(next);
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Prayer Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Madhab — controls Asr time */}
          <Text style={styles.sectionLabel}>Juristic Method (Madhab)</Text>
          <Text style={styles.sectionHint}>
            Controls when Asr begins. Follow the school of fiqh you observe.
          </Text>
          {MADHABS.map(m => {
            const active = settings.madhab === m.key;
            return (
              <TouchableOpacity
                key={m.key}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => update({ madhab: m.key })}
                activeOpacity={0.85}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowTitle, active && styles.rowTitleActive]}>{m.label}</Text>
                  <Text style={styles.rowDesc}>{m.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Calculation method — Fajr/Isha angles */}
          <Text style={[styles.sectionLabel, { marginTop: spacing.lg }]}>Calculation Method</Text>
          <Text style={styles.sectionHint}>
            Determines Fajr and Isha angles. Pick the convention your local mosque uses.
          </Text>
          {CALC_METHODS.map(m => {
            const active = settings.methodKey === m.key;
            return (
              <TouchableOpacity
                key={m.key}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => update({ methodKey: m.key })}
                activeOpacity={0.85}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowTitle, active && styles.rowTitleActive]}>{m.label}</Text>
                  <Text style={styles.rowDesc}>{m.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <Text style={styles.footer}>
            Settings apply on your next visit to the Prayer screen.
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
  sectionLabel: { fontSize: 13, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  sectionHint: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.sm, lineHeight: 18 },
  row: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  rowActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: colors.textMuted,
    alignItems: 'center', justifyContent: 'center', marginTop: 2,
  },
  radioActive: { borderColor: colors.gold },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.gold },
  rowTitle: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  rowTitleActive: { color: colors.gold },
  rowDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
  footer: { fontSize: 11, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md, fontStyle: 'italic' },
});
