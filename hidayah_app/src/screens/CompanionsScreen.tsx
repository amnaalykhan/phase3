import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Modal, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { COMPANIONS } from '../data/companions';

type Filter = 'All' | 'male' | 'female';

export default function CompanionsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<typeof COMPANIONS[0] | null>(null);

  const filtered = COMPANIONS.filter(c => {
    const matchGender = filter === 'All' || c.gender === filter;
    const matchSearch = !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.tag.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase());
    return matchGender && matchSearch;
  });

  const renderItem = ({ item }: { item: typeof COMPANIONS[0] }) => (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: item.color }]}
      onPress={() => setSelected(item)}
      activeOpacity={0.8}
    >
      <View style={[styles.iconCircle, { backgroundColor: item.color + '22', borderColor: item.color + '55' }]}>
        <Text style={styles.genderIcon}>{item.gender === 'female' ? '👩' : '👤'}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.cardRow}>
          <Text style={styles.companionName}>{item.name}</Text>
          <View style={[styles.tagChip, { backgroundColor: item.color + '22' }]}>
            <Text style={[styles.tagText, { color: item.color }]}>{item.tag}</Text>
          </View>
        </View>
        <Text style={styles.companionTitle}>{item.title}</Text>
        <Text style={styles.storyPreview} numberOfLines={2}>{item.story}</Text>
      </View>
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
            <Text style={styles.headerTitle}>Companions of the Prophet ﷺ</Text>
            <Text style={styles.headerSub}>الصحابة الكرام · {COMPANIONS.length} companions</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search companions..."
            placeholderTextColor={colors.textMuted}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Gender filter */}
        <View style={styles.filterRow}>
          {(['All', 'male', 'female'] as Filter[]).map(f => (
            <TouchableOpacity
              key={f}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f === 'All' ? 'All' : f === 'male' ? '👤 Men' : '👩 Women'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList style={{ flex: 1 }}
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.emptyText}>No companions found.</Text>}
        />

        {/* Detail Modal */}
        <Modal visible={!!selected} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              {selected && (
                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                  <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeRow}>
                    <Ionicons name="close" size={22} color={colors.textPrimary} />
                  </TouchableOpacity>

                  <View style={[styles.modalHero, { borderLeftColor: selected.color }]}>
                    <Text style={styles.modalGenderIcon}>{selected.gender === 'female' ? '👩' : '👤'}</Text>
                    <Text style={styles.modalName}>{selected.name}</Text>
                    <Text style={styles.modalSubtitle}>{selected.title}</Text>
                    <View style={[styles.tagChip, { backgroundColor: selected.color + '33', alignSelf: 'center' }]}>
                      <Text style={[styles.tagText, { color: selected.color }]}>{selected.tag}</Text>
                    </View>
                  </View>

                  <Text style={styles.sectionLabel}>Story</Text>
                  <Text style={styles.storyText}>{selected.story}</Text>

                  <View style={styles.lessonBox}>
                    <Text style={styles.lessonLabel}>💡 Lesson</Text>
                    <Text style={styles.lessonText}>{selected.lesson}</Text>
                  </View>

                  <View style={styles.verseBox}>
                    <Text style={styles.verseText}>{selected.verse}</Text>
                    <Text style={styles.verseRef}>— {selected.verseRef}</Text>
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
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: 8, marginBottom: spacing.sm },
  filterBtn: {
    flex: 1, paddingVertical: 8, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center',
  },
  filterBtnActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  filterText: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  filterTextActive: { color: colors.gold, fontWeight: '700' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  card: {
    flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start',
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3,
  },
  iconCircle: {
    width: 40, height: 40, borderRadius: 20, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  genderIcon: { fontSize: 20 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  companionName: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  companionTitle: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  storyPreview: { fontSize: 12, color: colors.textMuted, lineHeight: 18 },
  tagChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  tagText: { fontSize: 10, fontWeight: '700' },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 40 },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '90%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: spacing.sm,
  },
  closeRow: { alignSelf: 'flex-end', padding: 4, marginBottom: 8 },
  modalHero: {
    alignItems: 'center', padding: spacing.md, marginBottom: spacing.md,
    borderLeftWidth: 4, borderRadius: radius.md, backgroundColor: colors.bgCard, gap: 4,
  },
  modalGenderIcon: { fontSize: 40 },
  modalName: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  modalSubtitle: { fontSize: 13, color: colors.textSecondary },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8 },
  storyText: { fontSize: 14, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing.md },
  lessonBox: {
    backgroundColor: colors.bgHighlight, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md, gap: 6,
  },
  lessonLabel: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  lessonText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  verseBox: {
    backgroundColor: '#1A3A25', borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.xl,
    borderLeftWidth: 3, borderLeftColor: colors.gold,
  },
  verseText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, fontStyle: 'italic', marginBottom: 6 },
  verseRef: { fontSize: 12, color: colors.gold, fontWeight: '600' },
});
