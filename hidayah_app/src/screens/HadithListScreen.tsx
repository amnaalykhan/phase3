import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, TextInput, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { HadithCollection } from '../data/hadithCollections';
import { fetchCollection, hadithsInSection, Hadith } from '../utils/hadithApi';
import { secureStorage } from '../utils/secureStorage';

export default function HadithListScreen({ route, navigation }: any) {
  const { collection, sectionId, sectionName } =
    route.params as { collection: HadithCollection; sectionId: string; sectionName: string };
  const [hadiths, setHadiths] = useState<Hadith[] | null>(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchCollection(collection.id);
        setHadiths(hadithsInSection(data, sectionId));
      } catch {
        setError('Could not load hadiths.');
      }
      try {
        const stored = await secureStorage.getItem('hadith_bookmarks');
        if (stored) setBookmarks(new Set(JSON.parse(stored)));
      } catch {}
    })();
  }, []);

  async function toggleBookmark(h: Hadith) {
    const key = `${collection.id}:${h.hadithnumber}`;
    const updated = new Set(bookmarks);
    if (updated.has(key)) {
      updated.delete(key);
      const raw = (await secureStorage.getItem('bookmarks_data')) || '[]';
      const arr = JSON.parse(raw).filter((b: any) => b.key !== key);
      await secureStorage.setItem('bookmarks_data', JSON.stringify(arr));
    } else {
      updated.add(key);
      const raw = (await secureStorage.getItem('bookmarks_data')) || '[]';
      const arr = JSON.parse(raw);
      arr.push({
        type: 'hadith', key,
        title: `Hadith ${h.hadithnumber}`,
        translation: h.text,
        reference: `${collection.name} ${h.hadithnumber} · ${sectionName}`,
        savedAt: Date.now(),
      });
      await secureStorage.setItem('bookmarks_data', JSON.stringify(arr));
    }
    setBookmarks(updated);
    await secureStorage.setItem('hadith_bookmarks', JSON.stringify([...updated]));
  }

  async function shareHadith(h: Hadith) {
    await Share.share({
      message: `${h.text}\n\n— ${collection.name} ${h.hadithnumber} (${sectionName}) | Hidayah`,
    });
  }

  const filtered = hadiths
    ? (search ? hadiths.filter(h =>
        h.text.toLowerCase().includes(search.toLowerCase()) ||
        h.hadithnumber.toString().includes(search))
      : hadiths)
    : [];

  const gradeBadge = (h: Hadith) => {
    if (!h.grades?.length) return null;
    // Show the first grade as a small chip
    const g = h.grades[0];
    return (
      <View style={styles.gradeChip}>
        <Text style={styles.gradeText}>{g.grade}</Text>
      </View>
    );
  };

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle} numberOfLines={1}>{sectionName}</Text>
            <Text style={styles.headerSub}>{collection.name} · Book {sectionId}</Text>
          </View>
        </View>

        {hadiths && (
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder={`Search ${hadiths.length} hadiths...`}
              placeholderTextColor={colors.textMuted}
            />
            {search ? (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={16} color={colors.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        )}

        {!hadiths && !error && (
          <View style={styles.center}>
            <ActivityIndicator color={colors.gold} />
            <Text style={styles.loadingText}>Loading hadiths…</Text>
          </View>
        )}

        {error && (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {hadiths && (
          <FlatList
            style={{ flex: 1 }}
            data={filtered}
            keyExtractor={h => h.hadithnumber.toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            initialNumToRender={10}
            windowSize={5}
            renderItem={({ item }) => {
              const key = `${collection.id}:${item.hadithnumber}`;
              const isMarked = bookmarks.has(key);
              return (
                <View style={[styles.hadithCard, { borderLeftColor: collection.color }]}>
                  <View style={styles.cardTop}>
                    <View style={[styles.numberBadge, { backgroundColor: collection.color + '22', borderColor: collection.color + '55' }]}>
                      <Text style={[styles.numberText, { color: collection.color }]}>#{item.hadithnumber}</Text>
                    </View>
                    {gradeBadge(item)}
                    <View style={{ flex: 1 }} />
                    <TouchableOpacity onPress={() => toggleBookmark(item)} style={styles.iconBtn}>
                      <Ionicons
                        name={isMarked ? 'bookmark' : 'bookmark-outline'}
                        size={18}
                        color={isMarked ? colors.gold : colors.textMuted}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => shareHadith(item)} style={styles.iconBtn}>
                      <Ionicons name="share-outline" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.hadithText}>{item.text}</Text>
                </View>
              );
            }}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.md, paddingVertical: 12, gap: spacing.sm,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  loadingText: { color: colors.textMuted, marginTop: 4 },
  errorText: { color: colors.textSecondary },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  hadithCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3, gap: 10,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  numberBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full, borderWidth: 1 },
  numberText: { fontSize: 11, fontWeight: '700' },
  gradeChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full, backgroundColor: '#4AE87A22', borderWidth: 1, borderColor: '#4AE87A55' },
  gradeText: { fontSize: 10, color: '#4AE87A', fontWeight: '700' },
  iconBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  hadithText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
});
