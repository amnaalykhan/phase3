import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { SEERAH } from '../data/seerah';

export default function SeerahScreen({ navigation }: any) {
  const [selected, setSelected] = useState<typeof SEERAH[0] | null>(null);

  const renderItem = ({ item, index }: { item: typeof SEERAH[0]; index: number }) => (
    <TouchableOpacity style={styles.chapterCard} onPress={() => setSelected(item)} activeOpacity={0.8}>
      <View style={styles.timelineColumn}>
        <View style={styles.chapterNumberCircle}>
          <Text style={styles.chapterNumberText}>{item.number}</Text>
        </View>
        {index < SEERAH.length - 1 && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.chapterContent}>
        <Text style={styles.chapterPeriod}>{item.period}</Text>
        <Text style={styles.chapterTitle}>{item.title}</Text>
        <Text style={styles.chapterSummary} numberOfLines={3}>{item.summary}</Text>
        <View style={styles.chapterFooter}>
          <Text style={styles.eventCount}>{item.keyEvents.length} key events</Text>
          <Text style={styles.readMore}>Read full chapter →</Text>
        </View>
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
            <Text style={styles.headerTitle}>Seerah of the Prophet ﷺ</Text>
            <Text style={styles.headerSub}>السيرة النبوية · {SEERAH.length} chapters · 570–632 CE</Text>
          </View>
        </View>

        <FlatList style={{ flex: 1 }}
          data={SEERAH}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />

        <Modal visible={!!selected} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              {selected && (
                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                  <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeRow}>
                    <Ionicons name="close" size={22} color={colors.textPrimary} />
                  </TouchableOpacity>

                  <View style={styles.modalHero}>
                    <View style={styles.modalChapterBadge}>
                      <Text style={styles.modalChapterBadgeText}>Chapter {selected.number}</Text>
                    </View>
                    <Text style={styles.modalTitle}>{selected.title}</Text>
                    <Text style={styles.modalPeriod}>{selected.period}</Text>
                  </View>

                  <Text style={styles.sectionLabel}>Summary</Text>
                  <Text style={styles.summaryText}>{selected.summary}</Text>

                  <Text style={styles.sectionLabel}>The Story</Text>
                  <Text style={styles.contentText}>{selected.content}</Text>

                  <View style={styles.eventsBox}>
                    <Text style={styles.eventsLabel}>📌 Key Events</Text>
                    {selected.keyEvents.map((event, i) => (
                      <View key={i} style={styles.eventRow}>
                        <Text style={styles.eventBullet}>•</Text>
                        <Text style={styles.eventText}>{event}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.lessonBox}>
                    <Text style={styles.lessonLabel}>💡 Lesson</Text>
                    <Text style={styles.lessonText}>{selected.lesson}</Text>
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
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  chapterCard: { flexDirection: 'row', gap: spacing.sm, minHeight: 120 },
  timelineColumn: { alignItems: 'center', width: 40 },
  chapterNumberCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  chapterNumberText: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  timelineLine: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
  chapterContent: {
    flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border, gap: 6,
  },
  chapterPeriod: { fontSize: 11, color: colors.gold, fontWeight: '700' },
  chapterTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  chapterSummary: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  chapterFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  eventCount: { fontSize: 11, color: colors.textMuted },
  readMore: { fontSize: 12, color: colors.gold, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '92%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: spacing.sm,
  },
  closeRow: { alignSelf: 'flex-end', padding: 4, marginBottom: 8 },
  modalHero: {
    alignItems: 'center', padding: spacing.md, marginBottom: spacing.md,
    backgroundColor: colors.bgCard, borderRadius: radius.md, gap: 6,
    borderLeftWidth: 4, borderLeftColor: colors.gold,
  },
  modalChapterBadge: {
    backgroundColor: colors.gold + '22', paddingHorizontal: 12, paddingVertical: 4,
    borderRadius: radius.full, borderWidth: 1, borderColor: colors.gold + '55',
  },
  modalChapterBadgeText: { fontSize: 11, color: colors.gold, fontWeight: '700' },
  modalTitle: { fontSize: 20, fontWeight: '700', color: colors.textPrimary, textAlign: 'center' },
  modalPeriod: { fontSize: 12, color: colors.textSecondary },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8, marginTop: spacing.sm },
  summaryText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, fontStyle: 'italic', marginBottom: spacing.sm },
  contentText: { fontSize: 14, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing.md },
  eventsBox: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md, gap: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  eventsLabel: { fontSize: 13, color: colors.gold, fontWeight: '700', marginBottom: 4 },
  eventRow: { flexDirection: 'row', gap: 8 },
  eventBullet: { color: colors.gold, fontSize: 14 },
  eventText: { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  lessonBox: {
    backgroundColor: colors.bgHighlight, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.xl, gap: 6,
    borderLeftWidth: 3, borderLeftColor: colors.gold,
  },
  lessonLabel: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  lessonText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
});
