import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { HAJJ_STEPS, UMRAH_STEPS, HajjStep } from '../data/hajj';

type Mode = 'hajj' | 'umrah';

export default function HajjScreen({ navigation }: any) {
  const [mode, setMode] = useState<Mode>('hajj');
  const [selected, setSelected] = useState<HajjStep | null>(null);
  const steps = mode === 'hajj' ? HAJJ_STEPS : UMRAH_STEPS;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Hajj & Umrah Guide</Text>
            <Text style={styles.headerSub}>الحج والعمرة · Step-by-step rites</Text>
          </View>
        </View>

        {/* Mode toggle */}
        <View style={styles.modeRow}>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'hajj' && styles.modeBtnActive]}
            onPress={() => setMode('hajj')}
          >
            <Text style={styles.modeIcon}>🕋</Text>
            <Text style={[styles.modeLabel, mode === 'hajj' && styles.modeLabelActive]}>Hajj</Text>
            <Text style={styles.modeCount}>{HAJJ_STEPS.length} steps</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'umrah' && styles.modeBtnActive]}
            onPress={() => setMode('umrah')}
          >
            <Text style={styles.modeIcon}>🌙</Text>
            <Text style={[styles.modeLabel, mode === 'umrah' && styles.modeLabelActive]}>Umrah</Text>
            <Text style={styles.modeCount}>{UMRAH_STEPS.length} steps</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {steps.map((step, i) => (
            <TouchableOpacity
              key={step.id}
              style={styles.stepCard}
              onPress={() => setSelected(step)}
              activeOpacity={0.8}
            >
              <View style={styles.stepLeft}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>{i + 1}</Text>
                </View>
                {i < steps.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepBody}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepIcon}>{step.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stepDay}>{step.day}</Text>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                  </View>
                </View>
                <Text style={styles.stepDesc} numberOfLines={3}>{step.description}</Text>
                <View style={styles.stepFooter}>
                  <Text style={styles.actionCount}>{step.actions.length} actions →</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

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
                    <Text style={styles.modalIcon}>{selected.icon}</Text>
                    <Text style={styles.modalDay}>{selected.day}</Text>
                    <Text style={styles.modalTitle}>{selected.title}</Text>
                  </View>

                  <Text style={styles.sectionLabel}>Description</Text>
                  <Text style={styles.descText}>{selected.description}</Text>

                  <Text style={styles.sectionLabel}>Actions</Text>
                  <View style={styles.actionsBox}>
                    {selected.actions.map((action, i) => (
                      <View key={i} style={styles.actionRow}>
                        <View style={styles.actionNum}>
                          <Text style={styles.actionNumText}>{i + 1}</Text>
                        </View>
                        <Text style={styles.actionText}>{action}</Text>
                      </View>
                    ))}
                  </View>

                  {selected.dua ? (
                    <View style={styles.duaBox}>
                      <Text style={styles.duaLabel}>🤲 Dua</Text>
                      <Text style={styles.duaText}>{selected.dua}</Text>
                    </View>
                  ) : null}

                  {selected.tip ? (
                    <View style={styles.tipBox}>
                      <Text style={styles.tipLabel}>💡 Tip</Text>
                      <Text style={styles.tipText}>{selected.tip}</Text>
                    </View>
                  ) : null}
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
  modeRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  modeBtn: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.md,
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, gap: 4,
  },
  modeBtnActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  modeIcon: { fontSize: 28 },
  modeLabel: { fontSize: 15, color: colors.textSecondary, fontWeight: '600' },
  modeLabelActive: { color: colors.gold },
  modeCount: { fontSize: 11, color: colors.textMuted },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  stepCard: { flexDirection: 'row', gap: spacing.sm },
  stepLeft: { alignItems: 'center', width: 32 },
  stepBadge: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  stepBadgeText: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  stepLine: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
  stepBody: {
    flex: 1, backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border, gap: 6,
  },
  stepHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepIcon: { fontSize: 24 },
  stepDay: { fontSize: 11, color: colors.gold, fontWeight: '700' },
  stepTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  stepDesc: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  stepFooter: { marginTop: 4 },
  actionCount: { fontSize: 12, color: colors.gold, fontWeight: '600' },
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
    backgroundColor: colors.bgCard, borderRadius: radius.md, gap: 4,
    borderLeftWidth: 4, borderLeftColor: colors.gold,
  },
  modalIcon: { fontSize: 40 },
  modalDay: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary, textAlign: 'center' },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8, marginTop: spacing.sm },
  descText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing.sm },
  actionsBox: { gap: 10, marginBottom: spacing.md },
  actionRow: {
    flexDirection: 'row', gap: 10, alignItems: 'flex-start',
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 4, borderWidth: 1, borderColor: colors.border,
  },
  actionNum: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: colors.gold + '22', alignItems: 'center', justifyContent: 'center',
  },
  actionNumText: { fontSize: 11, color: colors.gold, fontWeight: '700' },
  actionText: { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  duaBox: {
    backgroundColor: '#1A3A25', borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md, gap: 6,
    borderLeftWidth: 3, borderLeftColor: colors.gold,
  },
  duaLabel: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  duaText: { fontSize: 13, color: colors.textArabic, lineHeight: 22, textAlign: 'right' },
  tipBox: {
    backgroundColor: colors.bgHighlight, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.xl, gap: 6,
  },
  tipLabel: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  tipText: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
});
