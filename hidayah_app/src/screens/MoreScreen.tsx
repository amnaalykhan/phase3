import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';

interface Tile {
  label: string;
  icon: string;
  screen: string;
  color: string;
}

interface Section {
  title: string;
  tiles: Tile[];
}

const SECTIONS: Section[] = [
  {
    title: 'Worship Tools',
    tiles: [
      { label: 'Qibla',     icon: '🧭', screen: 'Qibla',         color: '#4AE87A' },
      { label: 'Mosques',   icon: '🕌', screen: 'Mosques',       color: '#4A7FA5' },
      { label: 'Tasbeeh',   icon: '📿', screen: 'Tasbeeh',       color: '#5AE8C9' },
      { label: 'Duas',      icon: '🤲', screen: 'Duas',          color: '#E8D85A' },
      { label: 'Calendar',  icon: '📅', screen: 'HijriCalendar', color: '#5A9BE8' },
    ],
  },
  {
    title: 'Knowledge',
    tiles: [
      { label: '99 Names',   icon: '✨', screen: 'Names',             color: '#C9A84C' },
      { label: 'Hadith',     icon: '📜', screen: 'HadithCollections', color: '#4AE87A' },
      { label: 'Prophets',   icon: '🌟', screen: 'Prophets',          color: '#E8895A' },
      { label: 'Companions', icon: '👥', screen: 'Companions',        color: '#8B5AE8' },
      { label: 'Seerah',     icon: '📖', screen: 'Seerah',            color: '#5A9BE8' },
      { label: 'Hajj & Umrah', icon: '🕋', screen: 'Hajj',            color: '#4A7FA5' },
    ],
  },
  {
    title: 'Daily Practice',
    tiles: [
      { label: 'Fasting',   icon: '🌙', screen: 'Fasting',   color: '#C9A84C' },
      { label: 'Journal',   icon: '📝', screen: 'Journal',   color: '#4AE87A' },
      { label: 'Bookmarks', icon: '🔖', screen: 'Bookmarks', color: '#E85A8B' },
      { label: 'Zakat',     icon: '💰', screen: 'Zakat',     color: '#E8D85A' },
    ],
  },
  {
    title: 'Settings',
    tiles: [
      { label: 'Notifications',   icon: '🔔', screen: 'Notifications',   color: '#E8895A' },
      { label: 'Reciter',         icon: '🎙️', screen: 'AudioSettings',   color: '#5AE8C9' },
      { label: 'Location',        icon: '📍', screen: 'Location',        color: '#5AE8C9' },
      { label: 'Prayer Settings', icon: '⚙️', screen: 'PrayerSettings',  color: '#A8C4B0' },
      { label: 'Profile',         icon: '👤', screen: 'Profile',         color: '#8B5AE8' },
    ],
  },
];

export default function MoreScreen({ navigation }: any) {
  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>More</Text>
          <Text style={styles.headerSub}>Features & tools</Text>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {SECTIONS.map(section => (
            <View key={section.title} style={styles.sectionWrap}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.grid}>
                {section.tiles.map(tile => (
                  <TouchableOpacity
                    key={tile.label}
                    style={styles.tile}
                    onPress={() => navigation.navigate(tile.screen)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.iconBox, { backgroundColor: tile.color + '22', borderColor: tile.color + '55' }]}>
                      <Text style={styles.icon}>{tile.icon}</Text>
                    </View>
                    <Text style={styles.tileLabel}>{tile.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <Text style={styles.footer}>Hidayah · Your Islamic companion</Text>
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
