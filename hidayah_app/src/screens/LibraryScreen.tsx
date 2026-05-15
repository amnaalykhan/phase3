import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, FlatList, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';

const TOPICS = [
  'Patience', 'Anxiety', 'Success', 'Forgiveness',
  'Gratitude', 'Hope', 'Trust in Allah', 'Sustenance',
  'Hardship', 'Love', 'Repentance', 'Death',
];

const TABS = ['Verses', 'Hadith', 'Stories'];

const HADITHS_LIBRARY = [
  { text: 'If you rely upon Allah with true reliance, He will provide for you as He provides for the birds.', source: 'Tirmidhi', grade: 'Sahih', topic: 'Trust in Allah' },
  { text: 'No fatigue, nor disease, nor sorrow befalls a Muslim but that Allah expiates some of his sins.', source: 'Bukhari & Muslim', grade: 'Sahih', topic: 'Hardship' },
  { text: 'Whoever believes in Allah and the Last Day, let him speak good or remain silent.', source: 'Bukhari', grade: 'Sahih', topic: 'Character' },
  { text: 'Every son of Adam sins, and the best of those who sin are those who repent.', source: 'Tirmidhi', grade: 'Sahih', topic: 'Repentance' },
  { text: 'The strong is not the one who overcomes people by his strength, but the strong is the one who controls himself while in anger.', source: 'Bukhari', grade: 'Sahih', topic: 'Patience' },
  { text: 'He who does not thank people does not thank Allah.', source: 'Abu Dawud & Tirmidhi', grade: 'Sahih', topic: 'Gratitude' },
  { text: 'Whoever follows a path in pursuit of knowledge, Allah will make a path to Jannah easy for him.', source: 'Muslim', grade: 'Sahih', topic: 'Knowledge' },
];

const STORIES_LIBRARY = [
  { title: 'Abdur-Rahman bin Awf (RA)', subtitle: 'From nothing to prosperity', tag: 'Rizq & Trust' },
  { title: 'Prophet Yunus (AS)', subtitle: 'Light in the deepest darkness', tag: 'Hope' },
  { title: 'Prophet Ayyub (AS)', subtitle: 'Patience beyond measure', tag: 'Patience' },
  { title: 'Prophet Musa (AS)', subtitle: 'Fear turned into victory', tag: 'Courage' },
  { title: 'Prophet Yusuf (AS)', subtitle: 'Alone but never abandoned', tag: 'Trust' },
  { title: 'Umar ibn al-Khattab (RA)', subtitle: 'The greatest transformation', tag: 'Repentance' },
  { title: 'Bilal ibn Rabah (RA)', subtitle: 'Unbreakable spirit', tag: 'Perseverance' },
  { title: 'Abu Bakr As-Siddiq (RA)', subtitle: 'Clarity through complete trust', tag: 'Faith' },
];

export default function LibraryScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('Verses');
  const [searchQuery, setSearchQuery] = useState('');
  const [verses, setVerses] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  useEffect(() => {
    if (!searchQuery && !selectedTopic) loadRandom();
  }, []);

  async function loadRandom() {
    try {
      setSearching(true);
      const results = await Promise.all(['Hope', 'Patience', 'Gratitude'].map(e =>
        api.getVerseByEmotion(e, 3)
      ));
      setVerses(results.flatMap(r => r.verses || []));
    } catch {
    } finally {
      setSearching(false);
    }
  }

  async function doSearch() {
    if (!searchQuery.trim()) return loadRandom();
    try {
      setSearching(true);
      const data = await api.searchVerses(searchQuery);
      setVerses(data.verses || []);
    } catch {
    } finally {
      setSearching(false);
    }
  }

  async function pickTopic(topic: string) {
    setSelectedTopic(topic);
    setSearchQuery('');
    try {
      setSearching(true);
      const data = await api.searchVerses(topic.toLowerCase());
      setVerses(data.verses || []);
    } catch {
    } finally {
      setSearching(false);
    }
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Library</Text>
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            {TABS.map(tab => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeTab === 'Verses' && (
            <>
              {/* Search */}
              <View style={styles.searchRow}>
                <Ionicons name="search" size={16} color={colors.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search verses by topic..."
                  placeholderTextColor={colors.textMuted}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onSubmitEditing={doSearch}
                  returnKeyType="search"
                />
              </View>

              {/* Topic chips */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.topicsScroll}>
                {TOPICS.map(topic => (
                  <TouchableOpacity
                    key={topic}
                    style={[styles.topicChip, selectedTopic === topic && styles.topicChipActive]}
                    onPress={() => pickTopic(topic)}
                  >
                    <Text style={[styles.topicText, selectedTopic === topic && styles.topicTextActive]}>
                      {topic}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Verse list */}
              <View style={styles.listContainer}>
                {searching ? (
                  <ActivityIndicator color={colors.gold} style={{ marginTop: 40 }} />
                ) : (
                  verses.map((v, i) => (
                    <TouchableOpacity
                      key={i}
                      style={styles.verseCard}
                      onPress={() => navigation.navigate('VerseDetail', { verse: v })}
                    >
                      <View style={styles.verseCardTop}>
                        <Text style={styles.verseRef}>{v.reference}</Text>
                        <Ionicons name="bookmark-outline" size={14} color={colors.textMuted} />
                      </View>
                      <Text style={styles.arabicText}>{v.arabic_text}</Text>
                      <Text style={styles.verseTranslation} numberOfLines={3}>
                        "{v.english_translation}"
                      </Text>
                    </TouchableOpacity>
                  ))
                )}
              </View>
            </>
          )}

          {activeTab === 'Hadith' && (
            <View style={styles.listContainer}>
              {HADITHS_LIBRARY.map((h, i) => (
                <View key={i} style={styles.hadithCard}>
                  <View style={styles.hadithTag}>
                    <Text style={styles.hadithTagText}>{h.topic}</Text>
                  </View>
                  <Text style={styles.hadithAttrib}>The Prophet ﷺ said:</Text>
                  <Text style={styles.hadithText}>"{h.text}"</Text>
                  <View style={styles.hadithFooter}>
                    <Text style={styles.hadithSource}>{h.source}</Text>
                    <View style={styles.hadithGrade}>
                      <Text style={styles.hadithGradeText}>{h.grade}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.bookmarkBtn}>
                    <Ionicons name="heart-outline" size={16} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {activeTab === 'Stories' && (
            <View style={styles.listContainer}>
              {STORIES_LIBRARY.map((s, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.storyCard}
                  onPress={() => navigation.navigate('Chat', { mood: s.tag.toLowerCase() })}
                >
                  <View style={styles.storyIcon}>
                    <Text style={{ fontSize: 24 }}>🌟</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.storyTitle}>{s.title}</Text>
                    <Text style={styles.storySubtitle}>{s.subtitle}</Text>
                    <View style={styles.storyTagChip}>
                      <Text style={styles.storyTagText}>{s.tag}</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    marginBottom: spacing.sm,
  },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.textPrimary },

  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.md,
  },
  tab: { flex: 1, paddingVertical: 8, borderRadius: radius.sm, alignItems: 'center' },
  tabActive: { backgroundColor: colors.gold },
  tabText: { fontSize: 13, color: colors.textMuted, fontWeight: '500' },
  tabTextActive: { color: colors.bg, fontWeight: '700' },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    marginHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 10 },

  topicsScroll: { marginBottom: spacing.md, paddingLeft: spacing.md },
  topicChip: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topicChipActive: { backgroundColor: '#1A3A25', borderColor: colors.gold },
  topicText: { fontSize: 12, color: colors.textSecondary },
  topicTextActive: { color: colors.gold, fontWeight: '600' },

  listContainer: { paddingHorizontal: spacing.md, paddingBottom: 24 },

  verseCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  verseCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  verseRef: { fontSize: 11, color: colors.gold },
  arabicText: { fontSize: 18, color: colors.textArabic, textAlign: 'right', lineHeight: 32, marginBottom: 6 },
  verseTranslation: { fontSize: 12, color: colors.textSecondary, lineHeight: 18, fontStyle: 'italic' },

  hadithCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
  },
  hadithTag: {
    backgroundColor: '#1A3A25',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
    marginBottom: 8,
  },
  hadithTagText: { fontSize: 10, color: colors.gold },
  hadithAttrib: { fontSize: 11, color: colors.gold, fontWeight: '600', marginBottom: 6 },
  hadithText: { fontSize: 13, color: colors.textPrimary, lineHeight: 20, fontStyle: 'italic' },
  hadithFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  hadithSource: { fontSize: 11, color: colors.textMuted },
  hadithGrade: { backgroundColor: '#1A3A25', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  hadithGradeText: { fontSize: 10, color: colors.gold },
  bookmarkBtn: { position: 'absolute', top: 12, right: 12 },

  storyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  storyIcon: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#1A3A25',
    alignItems: 'center', justifyContent: 'center',
  },
  storyTitle: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  storySubtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  storyTagChip: {
    backgroundColor: '#1A3A25',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
    marginTop: 6,
  },
  storyTagText: { fontSize: 10, color: colors.gold },
});
