import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  TextInput, KeyboardAvoidingView, Platform, ActivityIndicator,
  Animated, useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
  quickReplies?: string[];
  supplementary?: {
    verse?: any;
    hadith?: any;
    story?: any;
    dua?: any;
    action_plan?: string[];
    practices?: any[];
    day_plan?: any;
    goal?: any;
  };
  stage?: number;
}

function VerseCard({ verse }: { verse: any }) {
  const arabicText = verse.arabic || verse.arabic_text || '';
  const translation = verse.translation || verse.english_translation || '';
  const storyContext = verse.story_context || verse.tafsir_note || verse.tafsir_snippet || '';
  const personalBridge = verse.personal_bridge || '';

  return (
    <View style={styles.verseCard}>
      <View style={styles.supplementHeader}>
        <Text style={styles.supplementIcon}>📖</Text>
        <Text style={styles.supplementTitle}>From the Qur'an</Text>
      </View>

      {!!storyContext && (
        <Text style={styles.verseStoryContext}>{storyContext}</Text>
      )}

      <View style={styles.verseArabicBlock}>
        <Text style={styles.arabicText}>{arabicText}</Text>
        <Text style={styles.verseRef}>{verse.reference}</Text>
        <Text style={styles.verseTranslation}>"{translation}"</Text>
      </View>

      {!!personalBridge && (
        <View style={styles.verseBridgeBox}>
          <Text style={styles.verseBridgeText}>{personalBridge}</Text>
        </View>
      )}
    </View>
  );
}

function HadithCard({ hadith }: { hadith: any }) {
  return (
    <View style={styles.supplementCard}>
      <View style={styles.supplementHeader}>
        <Text style={styles.supplementIcon}>📜</Text>
        <Text style={styles.supplementTitle}>Hadith</Text>
      </View>
      <Text style={styles.supplementBody}>{hadith.text}</Text>
      <Text style={styles.supplementSource}>— {hadith.source} ({hadith.grade})</Text>
    </View>
  );
}

function StoryCard({ story, onReadMore }: { story: any; onReadMore?: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [detailRequested, setDetailRequested] = useState(false);

  function handleReadMore() {
    if (onReadMore && !detailRequested) {
      setDetailRequested(true);
      setExpanded(true);
      onReadMore();
    } else {
      setExpanded(!expanded);
    }
  }

  return (
    <View style={styles.supplementCard}>
      <View style={styles.supplementHeader}>
        <Text style={styles.supplementIcon}>🌟</Text>
        <Text style={styles.supplementTitle}>Story of a Companion</Text>
      </View>
      <Text style={styles.storyTitle}>{story.title}</Text>
      <Text style={styles.supplementBody} numberOfLines={expanded ? undefined : 4}>
        {story.story}
      </Text>
      {story.lesson && (
        <View style={styles.lessonBox}>
          <Text style={styles.lessonText}>💡 {story.lesson}</Text>
        </View>
      )}
      <TouchableOpacity onPress={handleReadMore}>
        <Text style={styles.readMore}>
          {expanded ? 'Read less ↑' : (onReadMore && !detailRequested ? 'Read more in detail ↓' : 'Read more ↓')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function DuaCard({ dua, actionPlan }: { dua: any; actionPlan?: string[] }) {
  return (
    <View>
      <View style={[styles.supplementCard, styles.duaCard]}>
        <View style={styles.supplementHeader}>
          <Text style={styles.supplementIcon}>🤲</Text>
          <Text style={styles.supplementTitle}>Dua for You</Text>
        </View>
        <Text style={styles.duaArabic}>{dua.arabic}</Text>
        <Text style={styles.duaTranslit}>{dua.transliteration}</Text>
        <Text style={styles.duaTranslation}>"{dua.translation}"</Text>
        <Text style={styles.supplementSource}>— {dua.source}</Text>
      </View>

      {actionPlan && actionPlan.length > 0 && (
        <View style={[styles.supplementCard, styles.actionCard]}>
          <View style={styles.supplementHeader}>
            <Text style={styles.supplementIcon}>✅</Text>
            <Text style={styles.supplementTitle}>Action Plan</Text>
          </View>
          {actionPlan.map((step, i) => (
            <View key={i} style={styles.actionStep}>
              <View style={styles.actionDot}>
                <Text style={styles.actionDotText}>{i + 1}</Text>
              </View>
              <Text style={styles.actionStepText}>{step}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

function AudioCard({ label = 'Audio Recitation', reciter = 'Mishary Rashid Alafasy', duration = '0:15', audioUrl }: { label?: string; reciter?: string; duration?: string; audioUrl?: string }) {
  const [playing, setPlaying] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;
  const bars = [0.4, 0.7, 1.0, 0.6, 0.85, 0.5, 0.9, 0.45, 0.75, 0.55, 0.95, 0.65];
  const webAudioRef = useRef<HTMLAudioElement | null>(null);
  const nativeSoundRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (webAudioRef.current) {
        webAudioRef.current.pause();
        webAudioRef.current = null;
      }
      if (nativeSoundRef.current) {
        nativeSoundRef.current.unloadAsync?.().catch(() => {});
        nativeSoundRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!audioUrl) { setPlaying(false); return; }
      try {
        if (Platform.OS === 'web') {
          if (!webAudioRef.current) {
            webAudioRef.current = new window.Audio(audioUrl);
            webAudioRef.current.onended = () => setPlaying(false);
            webAudioRef.current.onerror = () => setPlaying(false);
          }
          await webAudioRef.current.play();
        } else {
          // Lazy-load expo-av so the web bundle stays slim
          const { Audio } = await import('expo-av');
          if (cancelled) return;
          if (!nativeSoundRef.current) {
            const { sound } = await Audio.Sound.createAsync({ uri: audioUrl });
            if (cancelled) { sound.unloadAsync().catch(() => {}); return; }
            nativeSoundRef.current = sound;
            sound.setOnPlaybackStatusUpdate((s: any) => {
              if (s.didJustFinish) setPlaying(false);
            });
          }
          await nativeSoundRef.current.playAsync();
        }
      } catch {
        setPlaying(false);
      }
    }

    async function stop() {
      if (webAudioRef.current) webAudioRef.current.pause();
      if (nativeSoundRef.current) {
        try { await nativeSoundRef.current.pauseAsync(); } catch {}
      }
    }

    if (playing) {
      start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 1, duration: 600, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: 600, useNativeDriver: true }),
        ])
      ).start();
    } else {
      stop();
      anim.stopAnimation();
      anim.setValue(0);
    }

    return () => { cancelled = true; };
  }, [playing, audioUrl]);

  return (
    <View style={styles.audioCard}>
      <View style={styles.audioRow}>
        <TouchableOpacity style={styles.audioPlayBtn} onPress={() => setPlaying(p => !p)}>
          <Ionicons name={playing ? 'pause' : 'play'} size={18} color={colors.bg} />
        </TouchableOpacity>
        <View style={styles.audioWaveform}>
          {bars.map((h, i) => (
            <Animated.View
              key={i}
              style={[
                styles.audioBar,
                {
                  height: playing ? undefined : h * 20,
                  transform: playing ? [{ scaleY: anim.interpolate({ inputRange: [0, 1], outputRange: [h * 0.5, h] }) }] : [],
                  opacity: playing ? 1 : 0.5 + h * 0.5,
                },
              ]}
            />
          ))}
        </View>
        <Text style={styles.audioDuration}>{duration}</Text>
      </View>
      <View style={styles.audioMeta}>
        <Ionicons name="musical-notes" size={11} color={colors.gold} />
        <Text style={styles.audioLabel}>{label}</Text>
        <Text style={styles.audioReciter}>· {reciter}</Text>
      </View>
    </View>
  );
}

function LifePlanCard({ practices, dayPlan, goal }: { practices?: any[]; dayPlan?: any; goal?: any }) {
  const [activeSlot, setActiveSlot] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const slots = [
    { key: 'morning', label: 'Morning', icon: '🌅' },
    { key: 'afternoon', label: 'Afternoon', icon: '☀️' },
    { key: 'evening', label: 'Evening', icon: '🌆' },
    { key: 'night', label: 'Night', icon: '🌙' },
  ] as const;

  return (
    <View>
      {/* Goal Card */}
      {goal && (
        <View style={styles.goalCard}>
          <View style={styles.supplementHeader}>
            <Text style={styles.supplementIcon}>{goal.emoji}</Text>
            <Text style={styles.supplementTitle}>Your Personal Goal</Text>
            <View style={styles.goalBadge}><Text style={styles.goalBadgeText}>{goal.duration}</Text></View>
          </View>
          <Text style={styles.goalTitle}>{goal.title}</Text>
          <Text style={styles.goalDesc}>{goal.description}</Text>
        </View>
      )}

      {/* Daily Practices */}
      {practices && practices.length > 0 && (
        <View style={styles.practicesCard}>
          <View style={styles.supplementHeader}>
            <Text style={styles.supplementIcon}>📿</Text>
            <Text style={styles.supplementTitle}>Daily Practices to Start</Text>
          </View>
          {practices.map((p, i) => (
            <View key={i} style={styles.practiceRow}>
              <Text style={styles.practiceIcon}>{p.icon}</Text>
              <View style={styles.practiceText}>
                <Text style={styles.practiceTitle}>{p.title}</Text>
                <Text style={styles.practiceDetail}>{p.detail}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Day Plan */}
      {dayPlan && (
        <View style={styles.dayPlanCard}>
          <View style={styles.supplementHeader}>
            <Text style={styles.supplementIcon}>📅</Text>
            <Text style={styles.supplementTitle}>{dayPlan.title || 'Your Day Plan'}</Text>
          </View>
          <View style={styles.slotTabs}>
            {slots.map(s => (
              <TouchableOpacity
                key={s.key}
                style={[styles.slotTab, activeSlot === s.key && styles.slotTabActive]}
                onPress={() => setActiveSlot(s.key)}
              >
                <Text style={styles.slotTabIcon}>{s.icon}</Text>
                <Text style={[styles.slotTabLabel, activeSlot === s.key && styles.slotTabLabelActive]}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.slotContent}>
            {(dayPlan[activeSlot] || []).map((item: string, i: number) => (
              <View key={i} style={styles.slotItem}>
                <View style={styles.slotDot} />
                <Text style={styles.slotItemText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function MessageBubble({ message, onQuickReply }: { message: Message; onQuickReply?: (text: string) => void }) {
  const isUser = message.role === 'user';
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.messageRow,
        isUser ? styles.userRow : styles.aiRow,
        { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] },
      ]}
    >
      {!isUser && (
        <View style={styles.aiAvatarSmall}>
          <Text style={{ fontSize: 18 }}>📖</Text>
        </View>
      )}
      <View style={{ maxWidth: '80%' }}>
        <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
          <Text style={[styles.bubbleText, isUser ? styles.userText : styles.aiText]}>
            {message.text}
          </Text>
        </View>

        {/* Supplementary content cards */}
        {!isUser && message.supplementary && (
          <View style={styles.supplementary}>
            {message.supplementary.verse && (
              <>
                <VerseCard verse={message.supplementary.verse} />
                <AudioCard
                  label="Verse Recitation"
                  duration="0:15"
                  audioUrl={message.supplementary.verse.audio_url}
                />
              </>
            )}
            {message.supplementary.hadith && <HadithCard hadith={message.supplementary.hadith} />}
            {message.supplementary.story && (
              <>
                <StoryCard
                  story={message.supplementary.story}
                  onReadMore={onQuickReply ? () => onQuickReply('Tell me this story in detail') : undefined}
                />
                <AudioCard label="Story Narration" duration="0:20" />
              </>
            )}
            {message.supplementary.dua && (
              <DuaCard dua={message.supplementary.dua} actionPlan={message.supplementary.action_plan} />
            )}
            {(message.supplementary.goal || message.supplementary.practices || message.supplementary.day_plan) && (
              <LifePlanCard
                practices={message.supplementary.practices}
                dayPlan={message.supplementary.day_plan}
                goal={message.supplementary.goal}
              />
            )}
          </View>
        )}

        <Text style={[styles.timestamp, isUser ? { textAlign: 'right' } : { textAlign: 'left' }]}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </Animated.View>
  );
}

function TypingIndicator() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.stagger(180, [
        Animated.sequence([
          Animated.timing(dot1, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(dot1, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(dot2, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(dot2, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(dot3, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(dot3, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <View style={styles.messageRow}>
      <View style={styles.aiAvatarSmall}>
        <Text style={{ fontSize: 18 }}>📖</Text>
      </View>
      <View style={[styles.bubble, styles.aiBubble, styles.typingBubble]}>
        {[dot1, dot2, dot3].map((dot, i) => (
          <Animated.View key={i} style={[styles.typingDot, { transform: [{ translateY: dot }] }]} />
        ))}
      </View>
    </View>
  );
}

export default function ChatScreen({ route, navigation }: any) {
  const { mood = 'general', sessionId: initialSession, initialStory, initialVerse } = route.params || {};
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>(initialSession);
  const [stage, setStage] = useState(1);
  const scrollRef = useRef<ScrollView>(null);
  const { height: windowHeight } = useWindowDimensions();
  // Explicit scroll area height for web — prevents flex chain collapse
  const HEADER_H = 65;
  const CHIP_H = mood !== 'general' ? 46 : 0;
  const INPUT_H = 74;
  const scrollAreaHeight = windowHeight - HEADER_H - CHIP_H - INPUT_H;

  useEffect(() => {
    if (messages.length === 0) {
      if (initialVerse) {
        // Opened from VerseDetail — show the verse, then auto-ask the AI
        // to give a full exposition (asbab al-nuzul, word meanings, lessons).
        setMessages([{
          id: Date.now().toString(),
          role: 'ai',
          text: `Let me share what I know about ${initialVerse.reference}. One moment — gathering the context, occasion of revelation, word meanings, and lessons…`,
          timestamp: new Date(),
          supplementary: { verse: initialVerse },
        }]);
        setStage(4);
        // Auto-fire the deep-explanation request after first render
        setTimeout(() => autoFireVerseExposition(), 600);
      } else if (initialStory) {
        // Opened from Library — show the story immediately as the first message
        setMessages([{
          id: Date.now().toString(),
          role: 'ai',
          text: `Here is the story of ${initialStory.title} — one of the most powerful examples in Islamic history. Let it speak to your heart. 🌟`,
          timestamp: new Date(),
          supplementary: { story: initialStory },
        }]);
        setStage(3); // skip past the structured stages
      } else {
        const greetMoods: Record<string, string> = {
          stressed: "I understand you're feeling stressed. Let's take this step by step. Allah is with you.",
          confused: "Feeling confused can be overwhelming. Let's find some clarity together through Allah's guidance.",
          sad: "Your sadness is valid. Allah sees every tear. Let's find comfort in His words.",
          okay: "Alhamdulillah for feeling okay! Let's strengthen that peace with some beautiful guidance.",
          anxious: "Anxiety can feel very heavy. You are not alone. Let's work through this together.",
          grateful: "MashaAllah, gratitude opens doors of blessing. Let's deepen that connection.",
          general: "I'm here for you. Share what's on your heart, and let's find guidance together.",
        };
        const welcomeText = greetMoods[mood] || greetMoods['general'];
        setMessages([{
          id: Date.now().toString(),
          role: 'ai',
          text: `Assalamu Alaikum 🌿\n\n${welcomeText}\n\nHow are you feeling? Tell me what's on your heart.`,
          timestamp: new Date(),
        }]);
      }
    }
  }, []);

  const scrollToBottom = useCallback((delay = 100) => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), delay);
  }, []);

  // Build the hidden context prefix that wraps the user's message so the
  // backend (and Gemini) has all the verse data without showing it in chat.
  function buildVerseContext(): string | null {
    if (!initialVerse) return null;
    const parts = [
      `Asked about verse ${initialVerse.reference}.`,
      `Surah: ${initialVerse.surah_name}.`,
      `Arabic: "${initialVerse.arabic}".`,
      `Translation: "${initialVerse.translation}".`,
    ];
    if (initialVerse.tafsir) parts.push(`Tafsir snippet: "${initialVerse.tafsir}".`);
    if (initialVerse.themes) parts.push(`Themes: ${initialVerse.themes}.`);
    return `[Context: ${parts.join(' ')} The user is now asking:]`;
  }

  // Triggered on mount when the chat was opened from a verse — silently
  // asks for the full exposition so the user sees a rich answer immediately.
  const autoFireVerseExposition = useCallback(async () => {
    if (!initialVerse) return;
    setIsLoading(true);
    try {
      const ctx = buildVerseContext();
      const prompt = `Give me a complete explanation of this verse. Cover:
1) The occasion of revelation (asbab al-nuzul) — when and why it was revealed.
2) The historical context — what was happening at the time.
3) Word-by-word meaning of the key Arabic terms.
4) The core lesson or guidance.
5) How this applies to daily life today.
Be detailed but readable. End by inviting me to ask any follow-up questions.`;
      const messageToSend = `${ctx} ${prompt}`;
      const response = await api.chat(messageToSend, undefined, mood, 4);
      setSessionId(response.session_id);
      setStage(response.stage);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: response.message || response.text || 'Here is what I can share about this verse.',
        timestamp: new Date(),
        supplementary: response.supplementary,
      }]);
    } catch (err: any) {
      const reason = err?.message || 'unknown error';
      console.warn('[autoFireVerseExposition] failed:', reason);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text:
          `I couldn't reach the AI server just now (${reason}). ` +
          `You can still ask me anything about this verse — type your question below ` +
          `and I'll try again.`,
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [initialVerse, mood]);

  useEffect(() => {
    scrollToBottom(100);
  }, [isLoading]);

  useEffect(() => {
    scrollToBottom(400);
  }, [messages.length]);

  const sendMessage = useCallback(async () => {
    const text = inputText.trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // If this chat was opened from a verse / story, prefix each user message
      // with a hidden context block so Gemini (and the local fallback) replies
      // about THAT specific verse / story instead of jumping to a random one.
      const verseCtx = buildVerseContext();
      const startStage = (initialStory || initialVerse) && !sessionId ? 4 : undefined;
      const messageToSend = verseCtx
        ? `${verseCtx} ${text}`
        : (initialStory && !sessionId)
          ? `[Context: We just read the story of ${initialStory.title}. Story: "${initialStory.story}" Lesson: "${initialStory.lesson}". The user is now asking:] ${text}`
          : text;
      const response = await api.chat(messageToSend, sessionId, mood, startStage);
      setSessionId(response.session_id);
      setStage(response.stage);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: response.message,
        timestamp: new Date(),
        supplementary: response.supplementary,
        stage: response.stage,
      };

      setMessages(prev => [...prev, aiMsg]);
      scrollToBottom(600);

      // Save to recent chats (encrypted)
      try {
        const stored = await secureStorage.getItem('recent_chats');
        const chats = stored ? JSON.parse(stored) : [];
        const updated = [
          { mood, sessionId: response.session_id, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
          ...chats.filter((c: any) => c.sessionId !== response.session_id),
        ].slice(0, 10);
        await secureStorage.setItem('recent_chats', JSON.stringify(updated));
      } catch {}
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 2).toString(),
        role: 'ai',
        text: "I'm having trouble connecting right now. Please check that the Hidayah AI server is running, then try again.",
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, isLoading, sessionId, mood]);

  const sendQuickReply = useCallback((text: string) => {
    setInputText(text);
    // Clear quick replies from the message so chips disappear after tap
    setMessages(prev => prev.map(m => m.quickReplies ? { ...m, quickReplies: [] } : m));
    // Slight delay so state updates before sendMessage fires
    setTimeout(() => {
      setInputText('');
      const userMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        text,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, userMsg]);
      setIsLoading(true);

      const verseCtx = buildVerseContext();
      const startStage = (initialStory || initialVerse) && !sessionId ? 4 : undefined;
      const messageToSend = verseCtx
        ? `${verseCtx} ${text}`
        : (initialStory && !sessionId)
          ? `[Context: We just read the story of ${initialStory.title}. Story: "${initialStory.story}" Lesson: "${initialStory.lesson}". The user is now asking:] ${text}`
          : text;

      api.chat(messageToSend, sessionId, mood, startStage).then(response => {
        setSessionId(response.session_id);
        setStage(response.stage);
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: response.message,
          timestamp: new Date(),
          supplementary: response.supplementary,
          stage: response.stage,
        }]);
        scrollToBottom(600);
      }).catch(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 2).toString(),
          role: 'ai',
          text: "I'm having trouble connecting right now. Please try again.",
          timestamp: new Date(),
        }]);
      }).finally(() => setIsLoading(false));
    }, 50);
  }, [initialStory, sessionId, mood, scrollToBottom]);

  const stageBadge = ['', '📖 Qur\'an', '📜 Story', '🤲 Dua & Action', '💬 Continue', '💬 Continue'];

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818', '#0A1F12']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <View style={styles.headerAvatar}>
                <Text style={{ fontSize: 20 }}>📖</Text>
              </View>
              <View>
                <Text style={styles.headerName}>Hidayah AI</Text>
                <Text style={styles.headerStatus}>
                  <View style={styles.onlineDotSmall} />
                  {' '}Always here to guide you
                </Text>
              </View>
            </View>
            {stage > 1 && (
              <View style={styles.stageBadge}>
                <Text style={styles.stageBadgeText}>{stageBadge[stage] || stageBadge[4]}</Text>
              </View>
            )}
          </View>

          {/* Mood chip */}
          {mood !== 'general' && (
            <View style={styles.moodChipRow}>
              <View style={styles.moodChip}>
                <Text style={styles.moodChipText}>Feeling {mood}</Text>
              </View>
            </View>
          )}

          {/* Messages */}
          <ScrollView
            ref={scrollRef}
            style={[styles.messages, Platform.OS === 'web' && { height: scrollAreaHeight, maxHeight: scrollAreaHeight }]}
            contentContainerStyle={{ paddingVertical: spacing.md, paddingHorizontal: spacing.sm, paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {messages.map(msg => <MessageBubble key={msg.id} message={msg} onQuickReply={sendQuickReply} />)}
            {isLoading && <TypingIndicator />}
            <View style={{ height: 1 }} />
          </ScrollView>

          {/* Input */}
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type your message..."
              placeholderTextColor={colors.textMuted}
              multiline
              maxLength={500}
              onSubmitEditing={sendMessage}
            />
            <TouchableOpacity
              style={[styles.sendButton, (!inputText.trim() || isLoading) && styles.sendButtonDisabled]}
              onPress={sendMessage}
              disabled={!inputText.trim() || isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={colors.bg} />
              ) : (
                <Ionicons name="send" size={18} color={colors.bg} />
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: 4, marginRight: 4 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  headerAvatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.bgCard,
    borderWidth: 1, borderColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.sm,
  },
  headerName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  headerStatus: { fontSize: 11, color: colors.textSecondary },
  onlineDotSmall: {
    display: 'none', // inline styling workaround
  },
  stageBadge: {
    backgroundColor: '#1E3A25',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  stageBadgeText: { fontSize: 10, color: colors.gold, fontWeight: '600' },

  quickReplies: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, marginBottom: 2 },
  quickReplyChip: {
    backgroundColor: '#1A3A25',
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  quickReplyText: { fontSize: 12, color: colors.gold, fontWeight: '600' },

  moodChipRow: { paddingHorizontal: spacing.md, paddingVertical: 6 },
  moodChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#1A3A25',
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  moodChipText: { fontSize: 12, color: colors.textSecondary, textTransform: 'capitalize' },

  messages: { flex: 1 },

  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  userRow: { flexDirection: 'row-reverse' },
  aiRow: { flexDirection: 'row' },
  aiAvatarSmall: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.bgCard,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 6, marginBottom: 2,
  },

  bubble: {
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: '100%',
  },
  userBubble: {
    backgroundColor: colors.gold,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { fontSize: 14, lineHeight: 21 },
  userText: { color: colors.bg, fontWeight: '500' },
  aiText: { color: colors.textPrimary },

  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 5,
    paddingHorizontal: 18,
  },
  typingDot: {
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: colors.gold,
    opacity: 0.7,
  },

  timestamp: { fontSize: 10, color: colors.textMuted, marginTop: 3, marginHorizontal: 4 },

  supplementary: { marginTop: spacing.sm },
  verseCard: {
    backgroundColor: '#0D2818',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#1E4A2F',
  },
  verseStoryContext: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 21,
    fontStyle: 'italic',
    marginBottom: 14,
    letterSpacing: 0.1,
  },
  verseArabicBlock: {
    backgroundColor: '#0A1F12',
    borderRadius: radius.sm,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1A3A25',
  },
  verseTranslation: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 22,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 4,
  },
  verseBridgeBox: {
    backgroundColor: '#152A1E',
    borderRadius: radius.sm,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
  },
  verseBridgeText: {
    fontSize: 13,
    color: colors.textPrimary,
    lineHeight: 21,
    fontWeight: '500',
  },
  supplementCard: {
    backgroundColor: colors.bgHighlight,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  duaCard: { borderColor: '#2A4A35', backgroundColor: '#152E1F' },
  actionCard: { borderColor: '#1E4A2F', backgroundColor: '#0F2A18' },
  supplementHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 },
  supplementIcon: { fontSize: 16 },
  supplementTitle: { fontSize: 12, color: colors.gold, fontWeight: '700', letterSpacing: 0.5 },
  arabicText: {
    fontSize: 20, color: colors.textArabic, textAlign: 'right',
    lineHeight: 36, marginBottom: 4,
  },
  verseRef: { fontSize: 11, color: colors.gold, marginBottom: 6 },
  supplementBody: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
  supplementSource: { fontSize: 11, color: colors.textMuted, marginTop: 6 },
  storyTitle: { fontSize: 13, color: colors.textPrimary, fontWeight: '600', marginBottom: 6 },
  lessonBox: {
    backgroundColor: '#0A1F12',
    borderRadius: radius.sm,
    padding: 8,
    marginTop: 8,
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
  },
  lessonText: { fontSize: 12, color: colors.gold, lineHeight: 18 },
  tafsirBox: {
    backgroundColor: '#0D2015',
    borderRadius: radius.sm,
    padding: 10,
    marginTop: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#4A8A5A',
  },
  tafsirLabel: { fontSize: 11, color: '#5AE87A', fontWeight: '700', marginBottom: 4 },
  tafsirText: { fontSize: 12, color: colors.textSecondary, lineHeight: 18 },
  readMore: { fontSize: 11, color: colors.gold, marginTop: 6 },
  duaArabic: {
    fontSize: 22, color: colors.textArabic, textAlign: 'center',
    lineHeight: 40, marginBottom: 4,
  },
  duaTranslit: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', fontStyle: 'italic', marginBottom: 4 },
  duaTranslation: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', lineHeight: 20, fontStyle: 'italic' },
  actionStep: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10, gap: 8 },
  actionDot: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, marginTop: 1,
  },
  actionDotText: { fontSize: 11, fontWeight: '700', color: colors.bg },
  actionStepText: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, flex: 1 },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: '#0A1F12',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: radius.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.textPrimary,
    fontSize: 14,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: 100,
  },
  sendButton: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  sendButtonDisabled: { backgroundColor: colors.bgHighlight },

  // Audio card
  audioCard: {
    backgroundColor: '#0C2416',
    borderRadius: radius.md,
    padding: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#1A3A25',
  },
  audioRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  audioPlayBtn: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  audioWaveform: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    gap: 3, height: 24,
  },
  audioBar: {
    width: 3, borderRadius: 2,
    backgroundColor: colors.gold,
    minHeight: 4, maxHeight: 22,
  },
  audioDuration: { fontSize: 11, color: colors.textMuted, flexShrink: 0 },
  audioMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  audioLabel: { fontSize: 11, color: colors.gold, fontWeight: '600' },
  audioReciter: { fontSize: 11, color: colors.textMuted },

  // Goal card
  goalCard: {
    backgroundColor: '#1A2E1A',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#C9A84C44',
  },
  goalBadge: {
    marginLeft: 'auto',
    backgroundColor: '#C9A84C22',
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  goalBadgeText: { fontSize: 10, color: colors.gold, fontWeight: '700' },
  goalTitle: { fontSize: 15, color: colors.textPrimary, fontWeight: '700', marginBottom: 6, marginTop: 4 },
  goalDesc: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },

  // Practices card
  practicesCard: {
    backgroundColor: '#0F261A',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  practiceRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 12 },
  practiceIcon: { fontSize: 22, lineHeight: 28 },
  practiceText: { flex: 1 },
  practiceTitle: { fontSize: 13, color: colors.gold, fontWeight: '700', marginBottom: 2 },
  practiceDetail: { fontSize: 12, color: colors.textSecondary, lineHeight: 18 },

  // Day plan card
  dayPlanCard: {
    backgroundColor: '#0D2015',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  slotTabs: { flexDirection: 'row', gap: 6, marginBottom: 12, marginTop: 4 },
  slotTab: {
    flex: 1, alignItems: 'center', paddingVertical: 7,
    borderRadius: radius.sm,
    backgroundColor: '#122A19',
    borderWidth: 1,
    borderColor: colors.border,
  },
  slotTabActive: { backgroundColor: '#1E4A2F', borderColor: colors.gold },
  slotTabIcon: { fontSize: 14 },
  slotTabLabel: { fontSize: 9, color: colors.textMuted, marginTop: 2, fontWeight: '600' },
  slotTabLabelActive: { color: colors.gold },
  slotContent: { gap: 8 },
  slotItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  slotDot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: colors.gold,
    marginTop: 6, flexShrink: 0,
  },
  slotItemText: { fontSize: 12, color: colors.textSecondary, lineHeight: 19, flex: 1 },
});
