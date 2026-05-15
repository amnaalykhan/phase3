import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions, TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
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
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadVerse();
    loadRecentChats();
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  async function loadVerse() {
    try {
      const data = await api.getRandomVerse();
      setVerse(data);
    } catch {}
  }

  async function loadRecentChats() {
    try {
      const stored = await AsyncStorage.getItem('recent_chats');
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
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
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
});
