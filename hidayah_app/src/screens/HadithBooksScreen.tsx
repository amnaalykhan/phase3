import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { HadithCollection } from '../data/hadithCollections';
import { fetchCollection, chapterList, HadithCollectionData } from '../utils/hadithApi';

export default function HadithBooksScreen({ route, navigation }: any) {
  const { collection } = route.params as { collection: HadithCollection };
  const [data, setData] = useState<HadithCollectionData | null>(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { load(); }, []);

  async function load(force = false) {
    setError('');
    setData(null);
    try {
      const d = await fetchCollection(collection.id, force);
      setData(d);
    } catch {
      setError('Could not load this collection. Check your connection and try again.');
    }
  }

  const chapters = data ? chapterList(data) : [];
  const filtered = search
    ? chapters.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) || c.id.includes(search)
      )
    : chapters;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>{collection.name}</Text>
            <Text style={styles.headerSub}>
              {collection.arabicName} · {data ? `${chapters.length} books` : 'loading…'}
            </Text>
          </View>
          <TouchableOpacity onPress={() => load(true)} style={styles.refreshBtn}>
            <Ionicons name="refresh" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {data && (
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Search books..."
              placeholderTextColor={colors.textMuted}
            />
            {search ? (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={16} color={colors.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        )}

        {!data && !error && (
          <View style={styles.center}>
            <ActivityIndicator color={colors.gold} size="large" />
            <Text style={styles.loadingText}>Downloading {collection.name}…</Text>
            <Text style={styles.loadingHint}>First load only · cached for offline browsing.</Text>
          </View>
        )}

        {error && (
          <View style={styles.center}>
            <Ionicons name="alert-circle-outline" size={40} color={colors.gold} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={() => load(true)}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {data && (
          <FlatList
            style={{ flex: 1 }}
            data={filtered}
            keyExtractor={c => c.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.bookCard}
                onPress={() => navigation.navigate('HadithList', {
                  collection, sectionId: item.id, sectionName: item.name,
                })}
                activeOpacity={0.85}
              >
                <View style={[styles.numberBadge, { backgroundColor: collection.color + '22', borderColor: collection.color + '55' }]}>
                  <Text style={[styles.numberText, { color: collection.color }]}>{item.id}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookName}>{item.name}</Text>
                  <Text style={styles.bookCount}>{item.count} hadith{item.count === 1 ? '' : 's'}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </TouchableOpacity>
            )}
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
  refreshBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: 12 },
  loadingText: { color: colors.textSecondary, marginTop: 8 },
  loadingHint: { color: colors.textMuted, fontSize: 11, marginTop: -4 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  retryBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 20, paddingVertical: 8 },
  retryText: { color: colors.bg, fontWeight: '700' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  bookCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 2, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  numberBadge: {
    width: 36, height: 36, borderRadius: 18, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  numberText: { fontSize: 13, fontWeight: '700' },
  bookName: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  bookCount: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
