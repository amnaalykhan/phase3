import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { t } from '../utils/i18n';

interface Tile {
  labelKey: string;     // i18n key under "tiles"
  icon: string;
  screen: string;
  color: string;
}

interface Section {
  titleKey: string;     // i18n key under "more"
  tiles: Tile[];
}

const SECTIONS: Section[] = [
  {
    titleKey: 'more.worshipTools',
    tiles: [
      { labelKey: 'tiles.qibla',    icon: '🧭', screen: 'Qibla',         color: '#4AE87A' },
      { labelKey: 'tiles.mosques',  icon: '🕌', screen: 'Mosques',       color: '#4A7FA5' },
      { labelKey: 'tiles.tasbeeh',  icon: '📿', screen: 'Tasbeeh',       color: '#5AE8C9' },
      { labelKey: 'tiles.duas',     icon: '🤲', screen: 'Duas',          color: '#E8D85A' },
      { labelKey: 'tiles.calendar', icon: '📅', screen: 'HijriCalendar', color: '#5A9BE8' },
    ],
  },
  {
    titleKey: 'more.knowledge',
    tiles: [
      { labelKey: 'tiles.names99',    icon: '✨', screen: 'Names',             color: '#C9A84C' },
      { labelKey: 'tiles.hadith',     icon: '📜', screen: 'HadithCollections', color: '#4AE87A' },
      { labelKey: 'tiles.prophets',   icon: '🌟', screen: 'Prophets',          color: '#E8895A' },
      { labelKey: 'tiles.companions', icon: '👥', screen: 'Companions',        color: '#8B5AE8' },
      { labelKey: 'tiles.seerah',     icon: '📖', screen: 'Seerah',            color: '#5A9BE8' },
      { labelKey: 'tiles.hajjUmrah',  icon: '🕋', screen: 'Hajj',              color: '#4A7FA5' },
    ],
  },
  {
    titleKey: 'more.dailyPractice',
    tiles: [
      { labelKey: 'tiles.fasting',   icon: '🌙', screen: 'Fasting',   color: '#C9A84C' },
      { labelKey: 'tiles.journal',   icon: '📝', screen: 'Journal',   color: '#4AE87A' },
      { labelKey: 'tiles.bookmarks', icon: '🔖', screen: 'Bookmarks', color: '#E85A8B' },
      { labelKey: 'tiles.zakat',     icon: '💰', screen: 'Zakat',     color: '#E8D85A' },
    ],
  },
  {
    titleKey: 'more.settings',
    tiles: [
      { labelKey: 'tiles.notifications',   icon: '🔔', screen: 'Notifications',    color: '#E8895A' },
      { labelKey: 'tiles.offlineAudio',    icon: '⬇️', screen: 'OfflineDownloads', color: '#4AE87A' },
      { labelKey: 'tiles.reciter',         icon: '🎙️', screen: 'AudioSettings',   color: '#5AE8C9' },
      { labelKey: 'tiles.location',        icon: '📍', screen: 'Location',         color: '#5AE8C9' },
      { labelKey: 'tiles.prayerSettings',  icon: '⚙️', screen: 'PrayerSettings',   color: '#A8C4B0' },
      { labelKey: 'common.language',       icon: '🌐', screen: 'Language',         color: '#5A9BE8' },
      { labelKey: 'tiles.profile',         icon: '👤', screen: 'Profile',          color: '#8B5AE8' },
    ],
  },
];

export default function MoreScreen({ navigation }: any) {
  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('more.title')}</Text>
          <Text style={styles.headerSub}>{t('more.subtitle')}</Text>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {SECTIONS.map(section => (
            <View key={section.titleKey} style={styles.sectionWrap}>
              <Text style={styles.sectionTitle}>{t(section.titleKey)}</Text>
              <View style={styles.grid}>
                {section.tiles.map(tile => (
                  <TouchableOpacity
                    key={tile.labelKey}
                    style={styles.tile}
                    onPress={() => navigation.navigate(tile.screen)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.iconBox, { backgroundColor: tile.color + '22', borderColor: tile.color + '55' }]}>
                      <Text style={styles.icon}>{tile.icon}</Text>
                    </View>
                    <Text style={styles.tileLabel}>{t(tile.labelKey)}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <Text style={styles.footer}>{t('more.footer')}</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.md, marginBottom: spacing.sm },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 32 },
  sectionWrap: { marginBottom: spacing.lg },
  sectionTitle: {
    fontSize: 11, color: colors.gold, fontWeight: '700',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.sm,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: `${(100 - 6) / 4}%`,
    alignItems: 'center', gap: 6,
    paddingVertical: spacing.sm,
  },
  iconBox: {
    width: 60, height: 60, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1,
  },
  icon: { fontSize: 28 },
  tileLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '600', textAlign: 'center' },
  footer: { textAlign: 'center', fontSize: 11, color: colors.textMuted, marginTop: spacing.md, fontStyle: 'italic' },
});
