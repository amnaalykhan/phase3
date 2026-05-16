import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, TextInput, Share, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../theme';

const BASE_URL = 'http://localhost:8000';

interface Verse {
  ayah_number: number;
  arabic_text: string;
  english_translation: string;
  audio_url?: string;
}

export default function SurahScreen({ route, navigation }: any) {
  const { surah } = route.params;
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [showSearch, setShowSearch] = useState(false);
  const [fontSize, setFontSize] = useState(26);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    fetchVerses();
    loadBookmarks();
  }, []);

  async function fetchVerses() {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/surah/${surah.number}`);
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setVerses(data.verses || []);
    } catch {
      setError('Could not load surah. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function loadBookmarks() {
    try {
      const stored = await AsyncStorage.getItem('quran_bookmarks');
      if (stored) setBookmarks(new Set(JSON.parse(stored)));
    } catch {}
  }

  async function toggleBookmark(verse: Verse) {
    const key = `${surah.number}:${verse.ayah_number}`;
    const updated = new Set(bookmarks);
    if (updated.has(key)) {
      updated.delete(key);
    } else {
      updated.add(key);
      const bookmarkData = await AsyncStorage.getItem('bookmarks_data') || '[]';
      const arr = JSON.parse(bookmarkData);
      arr.push({
        type: 'verse',
        key,
        arabic: verse.arabic_text,
        translation: verse.english_translation,
        reference: `${surah.name} ${surah.number}:${verse.ayah_number}`,
        savedAt: Date.now(),
      });
      await AsyncStorage.setItem('bookmarks_data', JSON.stringify(arr));
    }
    setBookmarks(updated);
    await AsyncStorage.setItem('quran_bookmarks', JSON.stringify([...updated]));
  }

  async function shareVerse(verse: Verse) {
    await Share.share({
      message: `${verse.arabic_text}\n\n${verse.english_translation}\n\n— ${surah.name} ${surah.number}:${verse.ayah_number} | Hidayah App`,
    });
  }

  const filtered = searchQuery
    ? verses.filter(v =>
        v.english_translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.ayah_number.toString().includes(searchQuery)
      )
    : verses;

  const renderVerse = ({ item }: { item: Verse }) => {
    const key = `${surah.number}:${item.ayah_number}`;
    const isBookmarked = bookmarks.has(key);
    return (
      <View style={styles.verseCard}>
        <View style={styles.verseHeader}>
          <View style={styles.ayahBadge}>
            <Text style={styles.ayahNumber}>{item.ayah_number}</Text>
          </View>
          <View style={styles.verseActions}>
            <TouchableOpacity onPress={() => toggleBookmark(item)} style={styles.actionBtn}>
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isBookmarked ? colors.gold : colors.textMuted}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => shareVerse(item)} style={styles.actionBtn}>
              <Ionicons name="share-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={[styles.arabicText, { fontSize }]}>{item.arabic_text}</Text>
        <Text style={styles.translationText}>{item.english_translation}</Text>
      </View>
    );
  };

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.surahName}>{surah.name}</Text>
            <Text style={styles.surahSub}>{surah.arabicName} · {surah.verses} verses</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => setShowSearch(!showSearch)} style={styles.actionBtn}>
              <Ionicons name="search" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setFontSize(f => f === 26 ? 32 : f === 32 ? 20 : 26)}
              style={styles.actionBtn}
            >
              <Text style={styles.fontSizeBtn}>Aa</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Surah info banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>{surah.meaning} · {surah.revelationType}</Text>
          <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        </View>

        {/* Search bar */}
        {showSearch && (
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search in this surah..."
              placeholderTextColor={colors.textMuted}
              autoFocus
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={16} color={colors.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        )}

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator color={colors.gold} size="large" />
            <Text style={styles.loadingText}>Loading {surah.name}...</Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Ionicons name="alert-circle-outline" size={40} color={colors.gold} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={fetchVerses}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={filtered}
            keyExtractor={item => item.ayah_number.toString()}
            renderItem={renderVerse}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No verses match your search.</Text>
            }
          />
        )}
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
  headerCenter: { flex: 1, alignItems: 'center' },
  surahName: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  surahSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  headerActions: { flexDirection: 'row', gap: 4 },
  actionBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  fontSizeBtn: { fontSize: 13, color: colors.textSecondary, fontWeight: '700' },
  infoBanner: {
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md, borderRadius: radius.lg,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', marginBottom: spacing.sm, gap: 8,
  },
  infoText: { fontSize: 12, color: colors.textSecondary },
  bismillah: { fontSize: 22, color: colors.textArabic, textAlign: 'center' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  listContent: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  verseCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  verseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  ayahBadge: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '66',
    alignItems: 'center', justifyContent: 'center',
  },
  ayahNumber: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  verseActions: { flexDirection: 'row', gap: 4 },
  arabicText: {
    color: colors.textArabic, textAlign: 'right', lineHeight: 50,
    marginBottom: 12, fontWeight: '400',
  },
  translationText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: colors.textMuted, marginTop: 8 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  retryBtn: {
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingHorizontal: 20, paddingVertical: 8,
  },
  retryText: { color: colors.bg, fontWeight: '700' },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 40 },
});
