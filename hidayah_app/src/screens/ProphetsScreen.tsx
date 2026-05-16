import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Modal, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { PROPHETS } from '../data/prophets';

export default function ProphetsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof PROPHETS[0] | null>(null);

  const filtered = search
    ? PROPHETS.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.tag.toLowerCase().includes(search.toLowerCase()) ||
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    : PROPHETS;

  const renderItem = ({ item, index }: { item: typeof PROPHETS[0]; index: number }) => (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: item.color }]}
      onPress={() => setSelected(item)}
      activeOpacity={0.8}
    >
      <View style={[styles.indexBadge, { backgroundColor: item.color + '22', borderColor: item.color + '55' }]}>
        <Text style={[styles.indexText, { color: item.color }]}>{index + 1}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.cardRow}>
          <Text style={styles.prophetName}>{item.name}</Text>
          <View style={[styles.tagChip, { backgroundColor: item.color + '22' }]}>
            <Text style={[styles.tagText, { color: item.color }]}>{item.tag}</Text>
          </View>
        </View>
        <Text style={styles.arabicName}>{item.arabicName}</Text>
        <Text style={styles.prophetTitle}>{item.title}</Text>
        <Text style={styles.quranMentions}>{item.quranMentions}× mentioned in Quran</Text>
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
            <Text style={styles.headerTitle}>25 Prophets of Islam</Text>
            <Text style={styles.headerSub}>الأنبياء والمرسلون</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name or theme..."
            placeholderTextColor={colors.textMuted}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <FlatList style={{ flex: 1 }}
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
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
                    <Text style={styles.modalArabic}>{selected.arabicName}</Text>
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

                  <Text style={styles.mentionStat}>
                    Mentioned {selected.quranMentions} times in the Quran
                  </Text>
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
  headerSub: { fontSize: 14, color: colors.textArabic, marginTop: 2 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  card: {
    flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start',
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3,
  },
  indexBadge: {
    width: 36, height: 36, borderRadius: 18,
    borderWidth: 1, alignItems: 'center', justifyContent: 'center',
  },
  indexText: { fontSize: 13, fontWeight: '700' },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  prophetName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  arabicName: { fontSize: 18, color: colors.textArabic, marginBottom: 2 },
  prophetTitle: { fontSize: 12, color: colors.textSecondary, marginBottom: 2 },
  quranMentions: { fontSize: 11, color: colors.textMuted },
  tagChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  tagText: { fontSize: 10, fontWeight: '700' },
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
    borderLeftWidth: 4, borderRadius: radius.md, backgroundColor: colors.bgCard,
    gap: 4,
  },
  modalArabic: { fontSize: 36, color: colors.textArabic },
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
    padding: spacing.md, marginBottom: spacing.sm,
    borderLeftWidth: 3, borderLeftColor: colors.gold,
  },
  verseText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, fontStyle: 'italic', marginBottom: 6 },
  verseRef: { fontSize: 12, color: colors.gold, fontWeight: '600' },
  mentionStat: { fontSize: 12, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.xl },
});
