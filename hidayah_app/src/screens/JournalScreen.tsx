import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  TextInput, Modal, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';

interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  reflection: string;
  gratitude: string;
  goal: string;
  createdAt: number;
}

const MOODS = [
  { emoji: '😌', label: 'Peaceful' },
  { emoji: '🙏', label: 'Grateful' },
  { emoji: '💪', label: 'Strong' },
  { emoji: '😔', label: 'Sad' },
  { emoji: '😰', label: 'Anxious' },
  { emoji: '🤔', label: 'Confused' },
  { emoji: '✨', label: 'Inspired' },
  { emoji: '😴', label: 'Tired' },
];

export default function JournalScreen({ navigation }: any) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [mood, setMood] = useState('');
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [goal, setGoal] = useState('');
  const today = new Date().toDateString();

  useEffect(() => { loadEntries(); }, []);

  async function loadEntries() {
    try {
      await secureStorage.migrate('journal_entries');
      const stored = await secureStorage.getItem('journal_entries');
      if (stored) setEntries(JSON.parse(stored));
    } catch {}
  }

  async function saveEntry() {
    if (!mood && !reflection) {
      Alert.alert('', 'Please select a mood or write a reflection.');
      return;
    }
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: today,
      mood, reflection, gratitude, goal,
      createdAt: Date.now(),
    };
    const updated = [entry, ...entries];
    setEntries(updated);
    await secureStorage.setItem('journal_entries', JSON.stringify(updated));
    setShowNew(false);
    setMood(''); setReflection(''); setGratitude(''); setGoal('');
  }

  async function deleteEntry(id: string) {
    Alert.alert('Delete Entry', 'Remove this journal entry?', [
      { text: 'Cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          const updated = entries.filter(e => e.id !== id);
          setEntries(updated);
          setSelectedEntry(null);
          await secureStorage.setItem('journal_entries', JSON.stringify(updated));
        },
      },
    ]);
  }

  const todayEntry = entries.find(e => e.date === today);

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daily Journal</Text>
          <TouchableOpacity style={styles.newBtn} onPress={() => setShowNew(true)}>
            <Ionicons name="add" size={22} color={colors.gold} />
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Today prompt */}
          {!todayEntry && (
            <TouchableOpacity style={styles.promptCard} onPress={() => setShowNew(true)}>
              <Text style={styles.promptEmoji}>📝</Text>
              <Text style={styles.promptTitle}>How are you feeling today?</Text>
              <Text style={styles.promptSub}>Take a moment to reflect. Allah knows what's in your heart.</Text>
              <View style={styles.promptBtn}>
                <Text style={styles.promptBtnText}>Write Today's Entry</Text>
              </View>
            </TouchableOpacity>
          )}

          {entries.length > 0 && (
            <Text style={styles.sectionTitle}>{entries.length} {entries.length === 1 ? 'Entry' : 'Entries'}</Text>
          )}

          {entries.map(entry => (
            <TouchableOpacity
              key={entry.id}
              style={styles.entryCard}
              onPress={() => setSelectedEntry(entry)}
              activeOpacity={0.8}
            >
              <View style={styles.entryHeader}>
                <View style={styles.entryDate}>
                  <Text style={styles.entryDateText}>{new Date(entry.createdAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
                  {entry.mood && <Text style={styles.entryMoodEmoji}>{entry.mood}</Text>}
                </View>
                {entry.date === today && <View style={styles.todayBadge}><Text style={styles.todayText}>Today</Text></View>}
              </View>
              {entry.reflection ? (
                <Text style={styles.entryPreview} numberOfLines={2}>{entry.reflection}</Text>
              ) : null}
              {entry.gratitude ? (
                <Text style={styles.entryGratitude} numberOfLines={1}>🙏 {entry.gratitude}</Text>
              ) : null}
            </TouchableOpacity>
          ))}

          {entries.length === 0 && (
            <Text style={styles.emptyText}>Your journal is empty. Start writing today.</Text>
          )}
        </ScrollView>

        {/* New entry modal */}
        <Modal visible={showNew} animationType="slide" transparent>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.modalOverlay}>
              <View style={styles.modalSheet}>
                <View style={styles.modalHandle} />
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>New Entry</Text>
                    <TouchableOpacity onPress={() => setShowNew(false)}>
                      <Ionicons name="close" size={22} color={colors.textPrimary} />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.fieldLabel}>How are you feeling?</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md, flexGrow: 0, maxHeight: 80 }}>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      {MOODS.map(m => (
                        <TouchableOpacity
                          key={m.label}
                          style={[styles.moodChip, mood === m.emoji && styles.moodChipActive]}
                          onPress={() => setMood(mood === m.emoji ? '' : m.emoji)}
                        >
                          <Text style={styles.moodEmoji}>{m.emoji}</Text>
                          <Text style={[styles.moodLabel, mood === m.emoji && { color: colors.gold }]}>{m.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </ScrollView>

                  <Text style={styles.fieldLabel}>Reflection</Text>
                  <TextInput
                    style={styles.textArea}
                    value={reflection}
                    onChangeText={setReflection}
                    placeholder="What's on your mind? Any thoughts, worries, or insights..."
                    placeholderTextColor={colors.textMuted}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />

                  <Text style={styles.fieldLabel}>Gratitude 🙏</Text>
                  <TextInput
                    style={styles.textArea}
                    value={gratitude}
                    onChangeText={setGratitude}
                    placeholder="What are you grateful for today?"
                    placeholderTextColor={colors.textMuted}
                    multiline
                    numberOfLines={2}
                    textAlignVertical="top"
                  />

                  <Text style={styles.fieldLabel}>Goal for Tomorrow ⭐</Text>
                  <TextInput
                    style={[styles.textArea, { minHeight: 60 }]}
                    value={goal}
                    onChangeText={setGoal}
                    placeholder="One thing you want to improve or do tomorrow..."
                    placeholderTextColor={colors.textMuted}
                    multiline
                    numberOfLines={2}
                    textAlignVertical="top"
                  />

                  <TouchableOpacity style={styles.saveBtn} onPress={saveEntry}>
                    <Text style={styles.saveBtnText}>Save Entry</Text>
                  </TouchableOpacity>
                </ScrollView>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        {/* View entry modal */}
        <Modal visible={!!selectedEntry} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              {selectedEntry && (
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.modalHeader}>
                    <View>
                      <Text style={styles.modalTitle}>
                        {selectedEntry.mood ? `${selectedEntry.mood} ` : ''}
                        {new Date(selectedEntry.createdAt).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                      </Text>
                    </View>
                    <View style={styles.modalActions}>
                      <TouchableOpacity onPress={() => deleteEntry(selectedEntry.id)} style={styles.iconBtn}>
                        <Ionicons name="trash-outline" size={20} color="#E85A5A" />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setSelectedEntry(null)} style={styles.iconBtn}>
                        <Ionicons name="close" size={22} color={colors.textPrimary} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {selectedEntry.reflection ? (
                    <View style={styles.viewSection}>
                      <Text style={styles.viewLabel}>Reflection</Text>
                      <Text style={styles.viewText}>{selectedEntry.reflection}</Text>
                    </View>
                  ) : null}
                  {selectedEntry.gratitude ? (
                    <View style={styles.viewSection}>
                      <Text style={styles.viewLabel}>🙏 Gratitude</Text>
                      <Text style={styles.viewText}>{selectedEntry.gratitude}</Text>
                    </View>
                  ) : null}
                  {selectedEntry.goal ? (
                    <View style={styles.viewSection}>
                      <Text style={styles.viewLabel}>⭐ Tomorrow's Goal</Text>
                      <Text style={styles.viewText}>{selectedEntry.goal}</Text>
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
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: 12,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  newBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 32 },
  promptCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.lg, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', gap: 8, marginBottom: spacing.md,
  },
  promptEmoji: { fontSize: 40 },
  promptTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  promptSub: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', lineHeight: 20 },
  promptBtn: {
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingHorizontal: 24, paddingVertical: 10, marginTop: 4,
  },
  promptBtnText: { color: colors.bg, fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm },
  entryCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, gap: 6,
  },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  entryDate: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  entryDateText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  entryMoodEmoji: { fontSize: 18 },
  todayBadge: {
    backgroundColor: colors.gold + '22', borderRadius: radius.full,
    paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, borderColor: colors.gold + '55',
  },
  todayText: { fontSize: 10, color: colors.gold, fontWeight: '700' },
  entryPreview: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  entryGratitude: { fontSize: 12, color: colors.textMuted },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 60 },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '90%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: spacing.md,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  modalTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  modalActions: { flexDirection: 'row', gap: 4 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  fieldLabel: { fontSize: 12, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8 },
  moodChip: {
    alignItems: 'center', gap: 2, paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
  },
  moodChipActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  moodEmoji: { fontSize: 24 },
  moodLabel: { fontSize: 10, color: colors.textMuted },
  textArea: {
    backgroundColor: colors.bgInput, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    color: colors.textPrimary, fontSize: 14, padding: spacing.sm,
    minHeight: 90, marginBottom: spacing.md,
  },
  saveBtn: {
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingVertical: 14, alignItems: 'center', marginBottom: spacing.lg,
  },
  saveBtnText: { color: colors.bg, fontWeight: '700', fontSize: 15 },
  viewSection: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border, gap: 8,
  },
  viewLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase' },
  viewText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
});
