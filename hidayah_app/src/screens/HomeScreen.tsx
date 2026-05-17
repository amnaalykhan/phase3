import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions, TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';

const { width } = Dimensions.get('window');

const EMOTIONS = [
  { key: 'stressed',  label: 'Stressed',  color: '#E8895A', bg: '#2A1A0F', icon: '😰' },
  { key: 'confused',  label: 'Confused',  color: '#5A9BE8', bg: '#0F1E2A', icon: '🤔' },
  { key: 'sad',       label: 'Sad',       color: '#8B5AE8', bg: '#1A0F2A', icon: '😔' },
  { key: 'okay',      label: 'Okay',      color: '#4AE87A', bg: '#0F2A1A', icon: '😊' },
  { key: 'anxious',   label: 'Anxious',   color: '#E85A8B', bg: '#2A0F1A', icon: '😟' },
  { key: 'grateful',  label: 'Grateful',  color: '#5AE8C9', bg: '#0F2A25', icon: '🤲' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5)  return 'Assalamu Alaikum 🌙';
  if (h < 12) return 'Good Morning ☀️';
  if (h < 17) return 'Good Afternoon 🌿';
  if (h < 21) return 'Good Evening 🌅';
  return 'Good Night 🌙';
}

export default function HomeScreen({ navigation }: any) {
  const [verse, setVerse] = useState<any>(null);
  const [recentChats, setRecentChats] = useState<any[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [streak, setStreak] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadVerse();
    loadRecentChats();
    loadStreak();
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  async function loadStreak() {
    try {
      const data = await AsyncStorage.getItem('daily_streak');
      const parsed = data ? JSON.parse(data) : { count: 0, lastDate: '' };
      const today = new Date().toDateString();
      if (parsed.lastDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const newCount = parsed.lastDate === yesterday ? parsed.count + 1 : 1;
        await AsyncStorage.setItem('daily_streak', JSON.stringify({ count: newCount, lastDate: today }));
        setStreak(newCount);
      } else {
        setStreak(parsed.count);
      }
    } catch { setStreak(1); }
  }

  async function loadVerse() {
    try {
      const data = await api.getRandomVerse();
      setVerse(data);
    } catch {}
  }

  async function loadRecentChats() {
    try {
      const stored = await secureStorage.getItem('recent_chats');
      if (stored) setRecentChats(JSON.parse(stored));
    } catch {}
  }

  function handleEmotionPress(emotion: typeof EMOTIONS[0]) {
    navigation.navigate('Chat', { mood: emotion.key });
  }

  function handleCustomSubmit() {
    if (!customInput.trim()) return;
    navigation.navigate('Chat', { mood: customInput.trim() });
    setCustomInput('');
    setShowInput(false);
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818', '#0A1F12']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>{getGreeting()}</Text>
                <Text style={styles.subtitle}>Your heart matters. Talk to me. 💚</Text>
              </View>
              <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('Profile')}>
                <Ionicons name="person-circle-outline" size={32} color={colors.gold} />
              </TouchableOpacity>
            </View>

            {/* Emotional check-in */}
            <View style={styles.checkinCard}>
              <View style={styles.aiAvatar}>
                <Text style={styles.aiAvatarEmoji}>📖</Text>
                <View style={styles.onlineDot} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.aiName}>Hidayah AI</Text>
                <Text style={styles.checkinText}>How is your heart feeling today?</Text>
                <Text style={styles.checkinSub}>Your feelings matter. Let's talk. 🌿</Text>
              </View>
            </View>

            {/* Streak banner */}
            {streak > 0 && (
              <View style={styles.streakBanner}>
                <Text style={styles.streakFire}>🔥</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.streakTitle}>{streak} Day Streak</Text>
                  <Text style={styles.streakSub}>You're building a beautiful habit. Keep going!</Text>
                </View>
                <View style={styles.streakDays}>
                  {['S','M','T','W','T','F','S'].map((d, i) => {
                    const today = new Date().getDay();
                    const active = i <= today && i >= Math.max(0, today - streak + 1);
                    return (
                      <View key={i} style={[styles.streakDot, active && styles.streakDotActive]}>
                        <Text style={[styles.streakDotText, active && styles.streakDotTextActive]}>{d}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}

            {/* Emotion grid */}
            <View style={styles.emotionGrid}>
              {EMOTIONS.map((e) => (
                <TouchableOpacity
                  key={e.key}
                  style={[styles.emotionBubble, { backgroundColor: e.bg, borderColor: e.color }]}
                  onPress={() => handleEmotionPress(e)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.emotionEmoji}>{e.icon}</Text>
                  <Text style={[styles.emotionLabel, { color: e.color }]}>{e.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Custom input */}
            {showInput ? (
              <View style={styles.customInputRow}>
                <TextInput
                  style={styles.customInput}
                  placeholder="Describe how you feel..."
                  placeholderTextColor={colors.textMuted}
                  value={customInput}
                  onChangeText={setCustomInput}
                  onSubmitEditing={handleCustomSubmit}
                  autoFocus
                />
                <TouchableOpacity style={styles.sendBtn} onPress={handleCustomSubmit}>
                  <Ionicons name="send" size={18} color={colors.bg} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.startBtn} onPress={() => setShowInput(true)}>
                <LinearGradient
                  colors={[colors.gold, colors.goldLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.startBtnGrad}
                >
                  <Ionicons name="chatbubble-ellipses" size={18} color={colors.bg} style={{ marginRight: 8 }} />
                  <Text style={styles.startBtnText}>Start a conversation</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}

            <Text style={styles.startBtnSub}>Share what's on your heart →</Text>

            {/* Daily verse */}
            {verse && (
              <TouchableOpacity
                style={styles.verseCard}
                onPress={() => navigation.navigate('VerseDetail', { verse })}
                activeOpacity={0.85}
              >
                <View style={styles.verseCardHeader}>
                  <View style={styles.verseBadge}>
                    <Text style={styles.verseBadgeText}>✨ Verse of the Day</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.gold} />
                </View>
                <Text style={styles.verseArabic}>{verse.arabic_text}</Text>
                <Text style={styles.verseTranslation} numberOfLines={3}>
                  "{verse.english_translation}"
                </Text>
                <Text style={styles.verseRef}>— {verse.reference}</Text>
              </TouchableOpacity>
            )}

            {/* Smart Suggestions */}
            {recentChats.length > 0 && (() => {
              const lastMood = recentChats[0]?.mood || 'stressed';
              const suggestions: Record<string, { icon: string; label: string; verse: string; ref: string }[]> = {
                stressed:   [{ icon: '🌿', label: 'Feeling overwhelmed?', verse: 'Allah does not burden a soul beyond that it can bear.', ref: 'Qur\'an 2:286' }, { icon: '💧', label: 'Find calm', verse: 'In the remembrance of Allah do hearts find rest.', ref: 'Qur\'an 13:28' }],
                sad:        [{ icon: '🤲', label: 'For a heavy heart', verse: 'Do not despair of the mercy of Allah.', ref: 'Qur\'an 39:53' }, { icon: '🌱', label: 'Ease is coming', verse: 'Indeed, with hardship will be ease.', ref: 'Qur\'an 94:5' }],
                anxious:    [{ icon: '🛡️', label: 'When worry rises', verse: 'Allah is sufficient for us, and He is the best Disposer of affairs.', ref: 'Qur\'an 3:173' }, { icon: '🌿', label: 'Trust in Him', verse: 'Whoever relies upon Allah — He is sufficient for him.', ref: 'Qur\'an 65:3' }],
                lonely:     [{ icon: '💚', label: 'You are never alone', verse: 'He is with you wherever you are.', ref: 'Qur\'an 57:4' }, { icon: '🤍', label: 'He hears you', verse: 'Indeed I am near — I respond to the caller when he calls.', ref: 'Qur\'an 2:186' }],
                financial:  [{ icon: '🌟', label: 'Provision is coming', verse: 'He will provide for him from where he does not expect.', ref: 'Qur\'an 65:3' }, { icon: '💫', label: 'Trust His plan', verse: 'And your Lord is going to give you, and you will be satisfied.', ref: 'Qur\'an 93:5' }],
                default:    [{ icon: '📖', label: 'Need motivation?', verse: 'Allah will not change a condition until they change themselves.', ref: 'Qur\'an 13:11' }, { icon: '🤲', label: 'Reflect & grow', verse: 'A short reflection for you.', ref: '' }],
              };
              const cards = suggestions[lastMood] || suggestions.default;
              return (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>For You</Text>
                  <Text style={styles.sectionSub}>Based on your recent chats</Text>
                  {cards.map((s, i) => (
                    <TouchableOpacity
                      key={i}
                      style={styles.suggestionCard}
                      onPress={() => navigation.navigate('Chat', { mood: lastMood })}
                    >
                      <Text style={styles.suggestionIcon}>{s.icon}</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.suggestionLabel}>{s.label}</Text>
                        <Text style={styles.suggestionVerse} numberOfLines={2}>"{s.verse}"</Text>
                        {!!s.ref && <Text style={styles.suggestionRef}>{s.ref}</Text>}
                      </View>
                      <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
                    </TouchableOpacity>
                  ))}
                </View>
              );
            })()}

            {/* Recent chats */}
            {recentChats.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recent Chats</Text>
                {recentChats.slice(0, 3).map((chat, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.recentChatItem}
                    onPress={() => navigation.navigate('Chat', { mood: chat.mood, sessionId: chat.sessionId })}
                  >
                    <View style={styles.recentChatDot} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.recentChatMood}>{chat.mood}</Text>
                      <Text style={styles.recentChatTime}>{chat.time}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const BUBBLE_SIZE = (width - spacing.md * 2 - spacing.sm * 3) / 3;

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: spacing.md,
    marginBottom: spacing.lg,
  },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  settingsBtn: { padding: 4 },

  checkinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  aiAvatar: { position: 'relative', marginRight: spacing.md },
  aiAvatarEmoji: { fontSize: 40 },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.online,
    borderWidth: 2,
    borderColor: colors.bgCard,
  },
  aiName: { fontSize: 12, color: colors.gold, fontWeight: '600', marginBottom: 2 },
  checkinText: { fontSize: 16, color: colors.textPrimary, fontWeight: '600' },
  checkinSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },

  emotionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  emotionBubble: {
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE * 0.85,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  emotionEmoji: { fontSize: 28 },
  emotionLabel: { fontSize: 12, fontWeight: '600' },

  startBtn: { marginBottom: spacing.xs },
  startBtnGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  startBtnText: { fontSize: 15, fontWeight: '700', color: colors.bg },
  startBtnSub: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.lg,
    marginTop: 4,
  },

  customInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgInput,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.gold,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  customInput: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 12 },
  sendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  verseCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  verseCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  verseBadge: {
    backgroundColor: '#1E3A25',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  verseBadgeText: { fontSize: 11, color: colors.gold, fontWeight: '600' },
  verseArabic: {
    fontSize: 22,
    color: colors.textArabic,
    textAlign: 'right',
    lineHeight: 38,
    marginBottom: spacing.sm,
    fontWeight: '400',
  },
  verseTranslation: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
  verseRef: { fontSize: 11, color: colors.gold, marginTop: 6 },

  section: { marginBottom: spacing.lg },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm },
  recentChatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  recentChatDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gold,
    marginRight: spacing.sm,
  },
  recentChatMood: { fontSize: 14, color: colors.textPrimary, textTransform: 'capitalize' },
  recentChatTime: { fontSize: 11, color: colors.textMuted, marginTop: 2 },

  streakBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2E1C',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: '#C9A84C44',
    gap: spacing.sm,
  },
  streakFire: { fontSize: 28 },
  streakTitle: { fontSize: 15, fontWeight: '700', color: colors.gold },
  streakSub: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  streakDays: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' },
  streakDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0F2A1A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  streakDotActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  streakDotText: { fontSize: 8, color: colors.textMuted, fontWeight: '600' },
  streakDotTextActive: { color: colors.bg },

  sectionSub: { fontSize: 12, color: colors.textMuted, marginTop: -4, marginBottom: spacing.sm },

  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  suggestionIcon: { fontSize: 22 },
  suggestionLabel: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginBottom: 2 },
  suggestionVerse: { fontSize: 12, color: colors.textSecondary, fontStyle: 'italic', lineHeight: 18 },
  suggestionRef: { fontSize: 11, color: colors.gold, marginTop: 2 },
});
