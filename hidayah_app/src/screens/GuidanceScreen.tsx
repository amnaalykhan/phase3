import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';

function getDateString() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function GuidanceScreen({ navigation }: any) {
  const [guidance, setGuidance] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const data = await api.getDailyGuidance();
      setGuidance(data);
    } catch {}
  }

  async function onRefresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.gold} />}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
            <View style={{ flex: 1, marginLeft: spacing.sm }}>
              <Text style={styles.headerTitle}>Daily Guidance</Text>
              <Text style={styles.headerDate}>{getDateString()}</Text>
            </View>
            <Ionicons name="calendar-outline" size={22} color={colors.gold} />
          </View>

          {/* Greeting */}
          <View style={styles.greetingCard}>
            <Text style={styles.greetingText}>{getGreeting()}, Believer 🌙</Text>
            <Text style={styles.greetingSubtext}>
              Here's your daily reminder to brighten your day.
            </Text>
          </View>

          {guidance ? (
            <>
              {/* Verse of the day */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.heartIcon}>💚</Text>
                  <Text style={styles.sectionTitle}>Verse of the Day</Text>
                </View>
                <TouchableOpacity
                  style={styles.verseCard}
                  onPress={() => navigation.navigate('VerseDetail', { verse: guidance.verse })}
                >
                  <Text style={styles.arabicText}>{guidance.verse.arabic_text}</Text>
                  <Text style={styles.verseRef}>{guidance.verse.reference}</Text>
                  <Text style={styles.verseTranslation} numberOfLines={4}>
                    "{guidance.verse.english_translation}"
                  </Text>
                  <TouchableOpacity style={styles.shareBtn}>
                    <Ionicons name="share-outline" size={16} color={colors.textSecondary} />
                    <Text style={styles.shareBtnText}>Share</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              </View>

              {/* Hadith */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.heartIcon}>📜</Text>
                  <Text style={styles.sectionTitle}>Hadith Inspiration</Text>
                </View>
                <View style={styles.hadithCard}>
                  <Text style={styles.hadithAttrib}>The Prophet ﷺ said:</Text>
                  <Text style={styles.hadithText}>"{guidance.hadith.text}"</Text>
                  <Text style={styles.hadithSource}>— {guidance.hadith.source}</Text>
                </View>
              </View>

              {/* Today's action */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.heartIcon}>⚡</Text>
                  <Text style={styles.sectionTitle}>Today's Action</Text>
                </View>
                <View style={styles.actionCard}>
                  <Text style={styles.actionText}>{guidance.action}</Text>
                </View>
              </View>

              {/* Story preview */}
              {guidance.story_preview && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.heartIcon}>🌟</Text>
                    <Text style={styles.sectionTitle}>Story of the Day</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.storyPreviewCard}
                    onPress={() => navigation.navigate('Chat', { mood: 'motivated' })}
                  >
                    <Text style={styles.storyPreviewTitle}>{guidance.story_preview.title}</Text>
                    <Text style={styles.storyPreviewSub}>{guidance.story_preview.companion}</Text>
                    <Text style={styles.readMore}>Read More →</Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          ) : (
            <View style={styles.loadingState}>
              <Text style={styles.loadingText}>Loading your daily guidance...</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                Make sure the Hidayah AI server is running
              </Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 24 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    marginBottom: spacing.md,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  headerDate: { fontSize: 12, color: colors.textMuted },

  greetingCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  greetingText: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  greetingSubtext: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },

  section: { marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm, gap: 6 },
  heartIcon: { fontSize: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },

  verseCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  arabicText: {
    fontSize: 22, color: colors.textArabic, textAlign: 'right',
    lineHeight: 38, marginBottom: 6,
  },
  verseRef: { fontSize: 11, color: colors.gold, marginBottom: 8 },
  verseTranslation: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
  shareBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    marginTop: spacing.sm, alignSelf: 'flex-end',
  },
  shareBtnText: { fontSize: 12, color: colors.textSecondary },

  hadithCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
  },
  hadithAttrib: { fontSize: 12, color: colors.gold, fontWeight: '600', marginBottom: 6 },
  hadithText: { fontSize: 14, color: colors.textPrimary, lineHeight: 22, fontStyle: 'italic' },
  hadithSource: { fontSize: 11, color: colors.textMuted, marginTop: 8 },

  actionCard: {
    backgroundColor: '#1A3A25',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#2A5A35',
  },
  actionText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },

  storyPreviewCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  storyPreviewTitle: { fontSize: 14, fontWeight: '600', color: colors.textPrimary, marginBottom: 4 },
  storyPreviewSub: { fontSize: 12, color: colors.textMuted },
  readMore: { fontSize: 12, color: colors.gold, marginTop: spacing.sm },

  loadingState: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 8,
  },
  loadingText: { fontSize: 15, color: colors.textSecondary },
});
