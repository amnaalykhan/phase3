import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';
import { SURAH_META } from '../data/surahMeta';

// (SURAH_META extracted to ../data/surahMeta.ts for reuse)

const TABS = ['All Surahs', 'Meccan', 'Medinan', 'Juz 30'];
const JUZ30_SURAHS = [78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114];

export default function QuranScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('All Surahs');

  const filtered = SURAH_META.filter(s => {
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.meaning.toLowerCase().includes(search.toLowerCase()) || s.n.toString().includes(search);
    const matchTab = tab === 'All Surahs' || (tab === 'Meccan' && s.revelation === 'Meccan') || (tab === 'Medinan' && s.revelation === 'Medinan') || (tab === 'Juz 30' && JUZ30_SURAHS.includes(s.n));
    return matchSearch && matchTab;
  });

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Qur\'an</Text>
          <Text style={styles.headerSub}>114 Surahs · 6,236 Verses</Text>
        </View>

        {/* Quick access */}
        <View style={styles.quickRow}>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('Names')}>
            <Text style={styles.quickIcon}>✨</Text>
            <Text style={styles.quickLabel}>99 Names</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('Prophets')}>
            <Text style={styles.quickIcon}>🌟</Text>
            <Text style={styles.quickLabel}>Prophets</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('Duas')}>
            <Text style={styles.quickIcon}>🤲</Text>
            <Text style={styles.quickLabel}>Duas</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('Seerah')}>
            <Text style={styles.quickIcon}>📜</Text>
            <Text style={styles.quickLabel}>Seerah</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={16} color={colors.textMuted} style={{ marginRight: 8 }} />
          <TextInput style={styles.searchInput} placeholder="Search surah name or number..." placeholderTextColor={colors.textMuted} value={search} onChangeText={setSearch} />
          {search ? <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={16} color={colors.textMuted} /></TouchableOpacity> : null}
        </View>

        {/* Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={{ paddingHorizontal: spacing.md, gap: 8 }}>
          {TABS.map(t => (
            <TouchableOpacity key={t} style={[styles.tabChip, tab === t && styles.tabChipActive]} onPress={() => setTab(t)}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Surah list */}
        <FlatList style={{ flex: 1 }}
          data={filtered}
          keyExtractor={s => s.n.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item: s }) => (
            <TouchableOpacity style={styles.surahCard} onPress={() => navigation.navigate('Surah', { surah: s })}>
              <View style={styles.surahNum}>
                <Text style={styles.surahNumText}>{s.n}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.surahName}>{s.name}</Text>
                <Text style={styles.surahMeaning}>{s.meaning} · {s.verses} verses</Text>
              </View>
              <View style={styles.surahRight}>
                <Text style={styles.surahArabic}>{s.arabic}</Text>
                <Text style={[styles.revBadge, s.revelation === 'Meccan' ? styles.meccan : styles.medinan]}>{s.revelation}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.md, marginBottom: spacing.sm },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  quickRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.sm, marginBottom: spacing.sm },
  quickCard: { flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.border, gap: 4 },
  quickIcon: { fontSize: 22 },
  quickLabel: { fontSize: 10, color: colors.textSecondary, fontWeight: '600' },
  searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgCard, borderRadius: radius.full, paddingHorizontal: spacing.md, marginHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 10 },
  tabsScroll: { marginBottom: spacing.sm, flexGrow: 0, maxHeight: 36 },
  tabChip: { backgroundColor: colors.bgCard, borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: colors.border },
  tabChipActive: { backgroundColor: '#1A3A25', borderColor: colors.gold },
  tabText: { fontSize: 12, color: colors.textSecondary },
  tabTextActive: { color: colors.gold, fontWeight: '600' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  surahCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgCard, borderRadius: radius.md, padding: spacing.sm, marginBottom: 6, borderWidth: 1, borderColor: colors.border, gap: spacing.sm },
  surahNum: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1A3A25', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  surahNumText: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  surahName: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  surahMeaning: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  surahRight: { alignItems: 'flex-end', gap: 4 },
  surahArabic: { fontSize: 16, color: colors.textArabic },
  revBadge: { fontSize: 9, fontWeight: '600', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  meccan: { color: '#E8895A', backgroundColor: '#E8895A22' },
  medinan: { color: '#5AE8C9', backgroundColor: '#5AE8C922' },
});
