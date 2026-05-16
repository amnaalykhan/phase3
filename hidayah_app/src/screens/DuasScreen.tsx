import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Modal, ScrollView, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { DUAS, DUA_CATEGORIES } from '../data/duas';

const CATEGORY_ICONS: Record<string, string> = {
  Morning: '🌅', Evening: '🌆', Salah: '🕌', Anxiety: '💙',
  Forgiveness: '🤲', Rizq: '🌿', Family: '👨‍👩‍👧', Travel: '✈️',
  Food: '🍽️', Sleep: '😴', Quranic: '📖', General: '⭐', Gratitude: '✨',
  Hardship: '💪', Protection: '🛡️',
};

export default function DuasScreen({ navigation }: any) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof DUAS[0] | null>(null);

  const categories = ['All', ...DUA_CATEGORIES];

  const filtered = DUAS.filter(d => {
    const matchCat = activeCategory === 'All' || d.category === activeCategory;
    const matchSearch = !search ||
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.translation.toLowerCase().includes(search.toLowerCase()) ||
      d.transliteration.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  async function shareDua(dua: typeof DUAS[0]) {
    await Share.share({
      message: `${dua.arabic}\n\n${dua.transliteration}\n\n${dua.translation}\n\n${dua.source} | Hidayah App`,
    });
  }

  const renderItem = ({ item }: { item: typeof DUAS[0] }) => (
    <TouchableOpacity style={styles.duaCard} onPress={() => setSelected(item)} activeOpacity={0.8}>
      <View style={styles.duaTop}>
        <Text style={styles.duaTitle}>{item.title}</Text>
        <View style={styles.duaCategoryChip}>
          <Text style={styles.duaCategoryText}>{CATEGORY_ICONS[item.category] || '📿'} {item.category}</Text>
        </View>
      </View>
      <Text style={styles.duaArabic} numberOfLines={2}>{item.arabic}</Text>
      <Text style={styles.duaTranslation} numberOfLines={2}>{item.translation}</Text>
      <Text style={styles.duaWhen}>🕐 {item.when}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Duas & Adhkar</Text>
            <Text style={styles.headerSub}>الأدعية والأذكار · {DUAS.length} supplications</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search duas..."
            placeholderTextColor={colors.textMuted}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Category filter */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={{ paddingHorizontal: spacing.md, gap: 8 }}
        >
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.catChipText, activeCategory === cat && styles.catChipTextActive]}>
                {cat === 'All' ? '✨ All' : `${CATEGORY_ICONS[cat] || ''} ${cat}`}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList style={{ flex: 1 }}
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.emptyText}>No duas found.</Text>}
        />

        {/* Detail Modal */}
        <Modal visible={!!selected} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              {selected && (
                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                  <View style={styles.modalTopRow}>
                    <Text style={styles.modalTitle}>{selected.title}</Text>
                    <View style={styles.modalTopActions}>
                      <TouchableOpacity onPress={() => shareDua(selected)} style={styles.iconBtn}>
                        <Ionicons name="share-outline" size={20} color={colors.textSecondary} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setSelected(null)} style={styles.iconBtn}>
                        <Ionicons name="close" size={22} color={colors.textPrimary} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={styles.modalArabic}>{selected.arabic}</Text>

                  <View style={styles.divider} />

                  <Text style={styles.translitLabel}>Transliteration</Text>
                  <Text style={styles.translitText}>{selected.transliteration}</Text>

                  <View style={styles.divider} />

                  <Text style={styles.translitLabel}>Translation</Text>
                  <Text style={styles.translationText}>{selected.translation}</Text>

                  <View style={styles.metaRow}>
                    <View style={styles.metaBadge}>
                      <Ionicons name="book-outline" size={14} color={colors.gold} />
                      <Text style={styles.metaText}>{selected.source}</Text>
                    </View>
                  </View>

                  <View style={styles.whenBox}>
                    <Text style={styles.whenLabel}>When to recite</Text>
                    <Text style={styles.whenText}>{selected.when}</Text>
                  </View>
                </ScrollView>
              )}
            </View>
          </View>
        </Modal>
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  categoryScroll: { marginBottom: spacing.sm, maxHeight: 44, flexGrow: 0 },
  catChip: {
    backgroundColor: colors.bgCard, borderRadius: radius.full,
    paddingHorizontal: 12, paddingVertical: 6,
    borderWidth: 1, borderColor: colors.border,
  },
  catChipActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  catChipText: { fontSize: 12, color: colors.textSecondary },
  catChipTextActive: { color: colors.gold, fontWeight: '600' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  duaCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, gap: 6,
  },
  duaTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  duaTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  duaCategoryChip: {
    backgroundColor: colors.bgHighlight, borderRadius: radius.full,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  duaCategoryText: { fontSize: 10, color: colors.textSecondary },
  duaArabic: { fontSize: 18, color: colors.textArabic, textAlign: 'right', lineHeight: 30 },
  duaTranslation: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  duaWhen: { fontSize: 11, color: colors.textMuted },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 40 },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '90%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: spacing.md,
  },
  modalTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  modalTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary, flex: 1, marginRight: 8 },
  modalTopActions: { flexDirection: 'row', gap: 4 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  modalArabic: { fontSize: 24, color: colors.textArabic, textAlign: 'right', lineHeight: 42, marginBottom: spacing.md },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  translitLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 6 },
  translitText: { fontSize: 14, color: colors.textSecondary, fontStyle: 'italic', lineHeight: 22, marginBottom: 4 },
  translationText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  metaRow: { flexDirection: 'row', marginTop: spacing.sm },
  metaBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.bgHighlight, borderRadius: radius.full,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  metaText: { fontSize: 12, color: colors.gold },
  whenBox: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginTop: spacing.md, marginBottom: spacing.xl,
    borderWidth: 1, borderColor: colors.border, gap: 4,
  },
  whenLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase' },
  whenText: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
});
