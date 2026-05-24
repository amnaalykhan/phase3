import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';

export default function VerseDetailScreen({ route, navigation }: any) {
  const { verse } = route.params || {};
  if (!verse) return null;

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Ionicons name="close" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{verse.reference}</Text>
          <TouchableOpacity style={styles.bookmarkBtn}>
            <Ionicons name="bookmark-outline" size={22} color={colors.gold} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Surah info */}
          <View style={styles.surahInfo}>
            <Text style={styles.surahName}>{verse.surah_name_english}</Text>
            <Text style={styles.surahArabic}>{verse.surah_name_arabic}</Text>
          </View>

          {/* Arabic text */}
          <View style={styles.arabicCard}>
            <Text style={styles.arabicText}>{verse.arabic_text}</Text>
            <Text style={styles.verseRef}>{verse.reference}</Text>
          </View>

          {/* Translation */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Translation</Text>
            <View style={styles.translationCard}>
              <Text style={styles.translationText}>"{verse.english_translation}"</Text>
            </View>
          </View>

          {/* Tafsir */}
          {verse.tafsir_snippet && verse.tafsir_snippet.length > 20 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tafsir (Explanation)</Text>
              <View style={styles.tafsirCard}>
                <Text style={styles.tafsirText}>{verse.tafsir_snippet}</Text>
              </View>
            </View>
          )}

          {/* Tags */}
          {verse.tags && verse.tags.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Topics</Text>
              <View style={styles.tagsRow}>
                {(Array.isArray(verse.tags) ? verse.tags : verse.tags.split(',')).map((tag: string, i: number) => (
                  <View key={i} style={styles.tag}>
                    <Text style={styles.tagText}>{tag.trim()}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Emotions */}
          {verse.emotion_list && verse.emotion_list.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>This verse speaks to feelings of</Text>
              <View style={styles.tagsRow}>
                {verse.emotion_list.map((e: string, i: number) => (
                  <View key={i} style={[styles.tag, styles.emotionTag]}>
                    <Text style={[styles.tagText, styles.emotionTagText]}>{e.trim()}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Chat CTA */}
          <TouchableOpacity
            style={styles.chatCta}
            onPress={() => navigation.navigate('Chat', {
              mood: verse.emotion_list?.[0]?.toLowerCase() || 'general',
              initialVerse: {
                reference: verse.reference || `Qur'an ${verse.surah_number}:${verse.ayah_number}`,
                surah_name: verse.surah_name_english,
                surah_arabic: verse.surah_name_arabic,
                surah_number: verse.surah_number,
                ayah_number: verse.ayah_number,
                arabic: verse.arabic_text,
                translation: verse.english_translation,
                tafsir: verse.tafsir_snippet,
                themes: Array.isArray(verse.tags) ? verse.tags.join(', ') : undefined,
                audio_url: verse.audio_url,
              },
            })}
          >
            <LinearGradient
              colors={[colors.gold, colors.goldLight]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.chatCtaGrad}
            >
              <Ionicons name="chatbubble-ellipses" size={18} color={colors.bg} style={{ marginRight: 8 }} />
              <Text style={styles.chatCtaText}>Talk to Hidayah AI about this verse</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 40 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  closeBtn: { padding: 4 },
  headerTitle: { fontSize: 14, fontWeight: '600', color: colors.gold },
  bookmarkBtn: { padding: 4 },

  surahInfo: { alignItems: 'center', paddingVertical: spacing.lg },
  surahName: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  surahArabic: { fontSize: 16, color: colors.textArabic, marginTop: 4 },

  arabicCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    alignItems: 'center',
  },
  arabicText: {
    fontSize: 26,
    color: colors.textArabic,
    textAlign: 'center',
    lineHeight: 46,
    marginBottom: spacing.sm,
  },
  verseRef: { fontSize: 12, color: colors.gold },

  section: { marginBottom: spacing.lg },
  sectionTitle: { fontSize: 13, color: colors.textMuted, fontWeight: '600', marginBottom: spacing.sm },

  translationCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
  },
  translationText: { fontSize: 15, color: colors.textPrimary, lineHeight: 26, fontStyle: 'italic' },

  tafsirCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tafsirText: { fontSize: 13, color: colors.textSecondary, lineHeight: 22 },

  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: colors.bgHighlight,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: { fontSize: 12, color: colors.textSecondary },
  emotionTag: { backgroundColor: '#1A3A25', borderColor: '#2A5A35' },
  emotionTagText: { color: colors.gold },

  chatCta: { marginTop: spacing.md },
  chatCtaGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    paddingVertical: 14,
  },
  chatCtaText: { fontSize: 14, fontWeight: '700', color: colors.bg },
});
