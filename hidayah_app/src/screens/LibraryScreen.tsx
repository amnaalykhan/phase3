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
  {
    title: 'Abdur-Rahman bin Awf (RA)', subtitle: 'From nothing to prosperity', tag: 'Rizq & Trust', mood: 'financial',
    story: "Abdur-Rahman bin Awf (RA) arrived in Madinah after the Hijra with nothing — no money, no home, no business. The Ansar offered to split everything they owned with him. He refused and asked only to be shown the marketplace. Within weeks he had built a thriving business from scratch through honesty and trust in Allah. He became one of the wealthiest companions, yet always wept when he ate — fearing he had received his reward in this dunya. When he died, he left behind gold so heavy it was cut with axes to be distributed.",
    lesson: "Rizq is written. Your job is to move, trust, and never compromise your character for wealth.",
  },
  {
    title: 'Prophet Yunus (AS)', subtitle: 'Light in the deepest darkness', tag: 'Hope', mood: 'depressed',
    story: "Prophet Yunus (AS) left his people in anger before Allah gave him permission to leave. He boarded a ship, was cast into the sea, and swallowed by a whale — alone in three layers of darkness: the night, the ocean, and the whale's belly. In that absolute isolation, he called out: 'La ilaha illa anta, subhanaka, inni kuntu mina dhalimeen.' Not because Allah couldn't hear him — but because the acknowledgment of his own mistake and Allah's glory was the key to his release. Allah responded immediately and the whale cast him onto shore.",
    lesson: "No matter how deep the darkness, one sincere call to Allah can bring you back to the surface.",
  },
  {
    title: 'Prophet Ayyub (AS)', subtitle: 'Patience beyond measure', tag: 'Patience', mood: 'stressed',
    story: "Prophet Ayyub (AS) lost everything — his health, his wealth, his children — over many years of severe illness. His body deteriorated. His companions left him. Only his wife stayed, eventually working as a servant to care for him. He never complained to anyone but Allah. He said: 'Harm has touched me, and You are the Most Merciful.' He didn't ask 'why me.' He didn't compare his test to others. He simply turned to Allah — and Allah restored everything twofold and described him as 'an excellent servant, truly he turned to Us.'",
    lesson: "The test is not the punishment. The patience through it is the rank.",
  },
  {
    title: 'Prophet Musa (AS)', subtitle: 'Fear turned into victory', tag: 'Courage', mood: 'anxious',
    story: "At the Red Sea, with Pharaoh's army closing in behind him and water ahead, the people said 'We are surely caught.' Musa (AS) said: 'No — my Lord is with me and He will guide me.' He had no plan. No boat. No miracle yet in hand. Just certainty that Allah does not abandon those He sends. The sea split. But the miracle only came AFTER the statement of trust — not before. Allah waited for the proclamation of faith, then responded.",
    lesson: "Take the step toward the sea. The parting comes after your feet move.",
  },
  {
    title: 'Prophet Yusuf (AS)', subtitle: 'Alone but never abandoned', tag: 'Trust', mood: 'lonely',
    story: "Prophet Yusuf (AS) was thrown into a well by his brothers as a child. Sold into slavery. Falsely accused by a nobleman's wife. Imprisoned for years for a crime he didn't commit. At every stage he was alone, forgotten, betrayed by those closest to him. Yet at each low point, the Quran records: 'And Allah was with Yusuf.' He never lost his character — in the well, in the palace, in the prison. And every low point became the exact path that led him to the highest station.",
    lesson: "Your lowest moments are not obstacles to Allah's plan — they ARE the plan.",
  },
  {
    title: 'Umar ibn al-Khattab (RA)', subtitle: 'The greatest transformation', tag: 'Repentance', mood: 'sinful',
    story: "Umar (RA) set out with a sword to kill the Prophet ﷺ. On the way, he was told his own sister had accepted Islam. He went to her home in rage, struck her, and saw her bleeding — yet holding the pages of Quran with a face that showed no hatred, only love. He asked to read what she held. The words of Surah Ta-Ha entered his heart and cracked it open. He went directly to the Prophet ﷺ and accepted Islam. The man who intended murder became the man whose Islam made the angels rejoice. The Prophet ﷺ had made dua for exactly this — his transformation.",
    lesson: "No past is too dark for Allah's mercy. The door of tawbah is open until your last breath.",
  },
  {
    title: 'Bilal ibn Rabah (RA)', subtitle: 'Unbreakable spirit', tag: 'Perseverance', mood: 'stressed',
    story: "Bilal (RA) was an enslaved man tortured on the burning sands of Makkah by his master Umayyah ibn Khalaf. A boulder was placed on his chest in the midday heat to make him renounce Islam. His only words were 'Ahad. Ahad.' — One. One. He never broke. Abu Bakr (RA) bought his freedom. Years later, after the conquest of Makkah, the Prophet ﷺ asked Bilal to climb the Kaaba — the house of Allah — and give the first adhan over the city that once tortured him. The same voice they tried to silence called the whole world to prayer.",
    lesson: "What they use to break you may become the very thing that elevates you.",
  },
  {
    title: 'Abu Bakr As-Siddiq (RA)', subtitle: 'Clarity through complete trust', tag: 'Faith', mood: 'confused',
    story: "During the Hijra, Abu Bakr (RA) and the Prophet ﷺ hid in the Cave of Thawr while Quraysh searchers stood at the cave's entrance. Abu Bakr whispered: 'If they look down, they will see us.' The Prophet ﷺ replied: 'What do you think of two, the third of whom is Allah?' Complete stillness. Complete trust. The searchers left without looking in. A spider had woven a web across the entrance, and a dove had nested — making the cave appear untouched. Abu Bakr wasn't told the plan in advance. He only needed to trust the One who had a plan.",
    lesson: "When you can't see the way forward, you don't need the map — you need the Guide.",
  },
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
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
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
              <TouchableOpacity
                style={styles.browseFullBtn}
                onPress={() => navigation.navigate('HadithCollections')}
                activeOpacity={0.85}
              >
                <Ionicons name="library" size={18} color={colors.gold} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.browseFullText}>Browse full collections</Text>
                  <Text style={styles.browseFullHint}>Bukhari, Muslim, Abu Dawud, Tirmidhi & more — ~35,000 hadiths</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.gold} />
              </TouchableOpacity>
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
                  onPress={() => navigation.navigate('Chat', {
                    mood: s.mood || s.tag.toLowerCase(),
                    initialStory: { title: s.title, story: s.story, lesson: s.lesson },
                  })}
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

  topicsScroll: { marginBottom: spacing.md, paddingLeft: spacing.md, flexGrow: 0, maxHeight: 44 },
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

  browseFullBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.gold + '15', borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.gold + '66',
  },
  browseFullText: { fontSize: 14, fontWeight: '700', color: colors.gold },
  browseFullHint: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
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
