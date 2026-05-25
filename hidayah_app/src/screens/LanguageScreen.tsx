import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { getLocale, setLocale, t, SupportedLocale } from '../utils/i18n';

const LANGUAGES: { id: SupportedLocale; label: string; nativeLabel: string; rtl: boolean }[] = [
  { id: 'en', label: 'English', nativeLabel: 'English', rtl: false },
  { id: 'ar', label: 'Arabic',  nativeLabel: 'العربية', rtl: true },
  { id: 'ur', label: 'Urdu',    nativeLabel: 'اردو',    rtl: true },
];

export default function LanguageScreen({ navigation }: any) {
  const [current, setCurrent] = useState<SupportedLocale>('en');

  useEffect(() => { (async () => setCurrent(await getLocale()))(); }, []);

  async function choose(id: SupportedLocale) {
    if (id === current) return;
    const { requiresReload } = await setLocale(id);
    setCurrent(id);
    if (requiresReload) {
      Alert.alert(
        'Restart needed',
        Platform.OS === 'web'
          ? 'Refresh the page (Cmd+R / Ctrl+R) for the right-to-left layout to take effect.'
          : 'Close and reopen the app for the right-to-left layout to take effect.',
      );
    }
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('common.language')}</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.list}>
          {LANGUAGES.map(l => {
            const active = current === l.id;
            return (
              <TouchableOpacity
                key={l.id}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => choose(l.id)}
                activeOpacity={0.85}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowLabel, active && styles.rowLabelActive]}>{l.label}</Text>
                  <Text style={styles.rowNative}>{l.nativeLabel}{l.rtl ? ' · RTL' : ''}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.note}>
          UI labels (tabs, navigation titles, tile names) translate immediately.
          Qur'an Arabic text and scholar-curated content (verse translations,
          hadith, stories) remain in their original language.
        </Text>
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
  list: { padding: spacing.md, gap: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
  },
  rowActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: colors.textMuted,
    alignItems: 'center', justifyContent: 'center',
  },
  radioActive: { borderColor: colors.gold },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.gold },
  rowLabel: { fontSize: 15, color: colors.textPrimary, fontWeight: '600' },
  rowLabelActive: { color: colors.gold },
  rowNative: { fontSize: 13, color: colors.textArabic, marginTop: 2 },
  note: { fontSize: 11, color: colors.textMuted, padding: spacing.md, fontStyle: 'italic' },
});
