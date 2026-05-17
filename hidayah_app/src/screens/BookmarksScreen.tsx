import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Share, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';

interface Bookmark {
  type: 'verse' | 'hadith' | 'dua' | 'story';
  key: string;
  arabic?: string;
  translation?: string;
  reference: string;
  savedAt: number;
  title?: string;
}

const TYPE_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  verse: { icon: '📖', color: '#C9A84C', label: 'Quran' },
  hadith: { icon: '📜', color: '#4AE87A', label: 'Hadith' },
  dua: { icon: '🤲', color: '#5AE8C9', label: 'Dua' },
  story: { icon: '✨', color: '#8B5AE8', label: 'Story' },
};

export default function BookmarksScreen({ navigation }: any) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [filter, setFilter] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadBookmarks(); }, []);

  async function loadBookmarks() {
    try {
      await secureStorage.migrate('bookmarks_data');
      const stored = await secureStorage.getItem('bookmarks_data');
      if (stored) {
        const all: Bookmark[] = JSON.parse(stored);
        setBookmarks(all.sort((a, b) => b.savedAt - a.savedAt));
      }
    } catch {}
    setLoading(false);
  }

  async function removeBookmark(key: string) {
    Alert.alert('Remove Bookmark', 'Remove this bookmark?', [
      { text: 'Cancel' },
      {
        text: 'Remove', style: 'destructive',
        onPress: async () => {
          const updated = bookmarks.filter(b => b.key !== key);
          setBookmarks(updated);
          await secureStorage.setItem('bookmarks_data', JSON.stringify(updated));
          const quranBookmarks = new Set(
            updated.filter(b => b.type === 'verse').map(b => b.key)
          );
          await secureStorage.setItem('quran_bookmarks', JSON.stringify([...quranBookmarks]));
        },
      },
    ]);
  }

  async function shareBookmark(b: Bookmark) {
    const text = b.arabic
      ? `${b.arabic}\n\n${b.translation}\n\n— ${b.reference} | Hidayah App`
      : `${b.title || b.reference}\n\n${b.translation}\n\n— ${b.reference} | Hidayah App`;
    await Share.share({ message: text });
  }

  const types = ['All', ...Object.keys(TYPE_CONFIG)];
  const filtered = filter === 'All' ? bookmarks : bookmarks.filter(b => b.type === filter);

  const renderItem = ({ item }: { item: Bookmark }) => {
    const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.verse;
    return (
      <View style={[styles.bookmarkCard, { borderLeftColor: config.color }]}>
        <View style={styles.bookmarkTop}>
          <View style={[styles.typeBadge, { backgroundColor: config.color + '22' }]}>
            <Text style={styles.typeIcon}>{config.icon}</Text>
            <Text style={[styles.typeLabel, { color: config.color }]}>{config.label}</Text>
          </View>
          <View style={styles.bookmarkActions}>
            <TouchableOpacity onPress={() => shareBookmark(item)} style={styles.iconBtn}>
              <Ionicons name="share-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeBookmark(item.key)} style={styles.iconBtn}>
              <Ionicons name="trash-outline" size={18} color="#E85A5A" />
            </TouchableOpacity>
          </View>
        </View>

        {item.arabic && (
          <Text style={styles.arabicText}>{item.arabic}</Text>
        )}
        {item.title && !item.arabic && (
          <Text style={styles.titleText}>{item.title}</Text>
        )}
        {item.translation && (
          <Text style={styles.translationText} numberOfLines={3}>{item.translation}</Text>
        )}
        <View style={styles.bookmarkFooter}>
          <Text style={styles.referenceText}>{item.reference}</Text>
          <Text style={styles.savedAt}>{new Date(item.savedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
        </View>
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
          <Text style={styles.headerTitle}>Bookmarks</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Filter tabs */}
        <View style={styles.filterRow}>
          {types.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.filterBtn, filter === t && styles.filterBtnActive]}
              onPress={() => setFilter(t)}
            >
              <Text style={[styles.filterText, filter === t && styles.filterTextActive]}>
                {t === 'All' ? 'All' : `${TYPE_CONFIG[t]?.icon} ${t.charAt(0).toUpperCase() + t.slice(1)}`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔖</Text>
            <Text style={styles.emptyTitle}>No bookmarks yet</Text>
            <Text style={styles.emptySub}>
              {filter === 'All'
                ? 'Bookmark verses, duas, and stories to revisit them here.'
                : `No ${filter} bookmarks saved yet.`}
            </Text>
          </View>
        ) : (
          <FlatList style={{ flex: 1 }}
            data={filtered}
            keyExtractor={item => item.key}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  filterRow: {
    flexDirection: 'row', paddingHorizontal: spacing.md,
    gap: 6, marginBottom: spacing.sm, flexWrap: 'wrap',
  },
  filterBtn: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
  },
  filterBtnActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  filterText: { fontSize: 12, color: colors.textSecondary },
  filterTextActive: { color: colors.gold, fontWeight: '700' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  bookmarkCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3, gap: 8,
  },
  bookmarkTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  typeBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full,
  },
  typeIcon: { fontSize: 12 },
  typeLabel: { fontSize: 11, fontWeight: '700' },
  bookmarkActions: { flexDirection: 'row', gap: 4 },
  iconBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  arabicText: { fontSize: 18, color: colors.textArabic, textAlign: 'right', lineHeight: 30 },
  titleText: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  translationText: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  bookmarkFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  referenceText: { fontSize: 12, color: colors.gold, fontWeight: '600' },
  savedAt: { fontSize: 11, color: colors.textMuted },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: spacing.xl },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  emptySub: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', lineHeight: 22 },
});
