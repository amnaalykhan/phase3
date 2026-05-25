import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, TextInput, Share, Platform, Modal, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { secureStorage } from '../utils/secureStorage';
import { Audio } from 'expo-av';
import { colors, spacing, radius } from '../theme';

import { BASE_URL } from '../api';
import { buildAyahAudioUrl, RECITERS, Reciter } from '../data/reciters';
import { getAudioSettings, getSelectedReciter, saveAudioSettings } from '../utils/audioSettings';
import WordByWordSheet from '../components/WordByWordSheet';
import AyahWords from '../components/AyahWords';
import { fetchTimedAudio, activeWordIndex, TimedSegment } from '../utils/timedAudio';
import { ayahHasSeparableBismillah, stripBismillah, BISMILLAH_DISPLAY } from '../utils/bismillah';
import { isAyahCached, localAyahPath } from '../utils/offlineAudio';

interface Verse {
  ayah_number: number;
  arabic_text: string;
  english_translation: string;
  audio_url?: string;
}

export default function SurahScreen({ route, navigation }: any) {
  const { surah } = route.params;
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [showSearch, setShowSearch] = useState(false);
  const [fontSize, setFontSize] = useState(26);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [reciter, setReciter] = useState<Reciter>(RECITERS[0]);
  const [showReciterPicker, setShowReciterPicker] = useState(false);
  const [wordsForAyah, setWordsForAyah] = useState<Verse | null>(null);
  // Sync-highlighted recitation state — which word of which ayah is "live"
  const [activeWord, setActiveWord] = useState<{ ayah: number; index: number } | null>(null);
  const segmentsRef = useRef<TimedSegment[]>([]);
  const tickRef = useRef<any>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const webAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetchVerses();
    loadBookmarks();
    loadReciter();
    const unsub = navigation.addListener?.('focus', loadReciter);
    return () => { stopAudio(); unsub?.(); };
  }, [navigation]);

  async function loadReciter() {
    const s = await getAudioSettings();
    setReciter(getSelectedReciter(s.reciterId));
  }

  async function fetchVerses() {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/surah/${surah.n}`);
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setVerses(data.verses || []);
    } catch {
      setError('Could not load surah. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function loadBookmarks() {
    try {
      await secureStorage.migrate('quran_bookmarks');
      await secureStorage.migrate('bookmarks_data');
      const stored = await secureStorage.getItem('quran_bookmarks');
      if (stored) setBookmarks(new Set(JSON.parse(stored)));
    } catch {}
  }

  async function toggleBookmark(verse: Verse) {
    const key = `${surah.n}:${verse.ayah_number}`;
    const updated = new Set(bookmarks);
    if (updated.has(key)) {
      updated.delete(key);
      const bookmarkData = await secureStorage.getItem('bookmarks_data') || '[]';
      const arr = JSON.parse(bookmarkData).filter((b: any) => b.key !== key);
      await secureStorage.setItem('bookmarks_data', JSON.stringify(arr));
    } else {
      updated.add(key);
      const bookmarkData = await secureStorage.getItem('bookmarks_data') || '[]';
      const arr = JSON.parse(bookmarkData);
      arr.push({
        type: 'verse', key,
        arabic: verse.arabic_text,
        translation: verse.english_translation,
        reference: `${surah.name} ${surah.n}:${verse.ayah_number}`,
        savedAt: Date.now(),
      });
      await secureStorage.setItem('bookmarks_data', JSON.stringify(arr));
    }
    setBookmarks(updated);
    await secureStorage.setItem('quran_bookmarks', JSON.stringify([...updated]));
  }

  async function shareVerse(verse: Verse) {
    await Share.share({
      message: `${verse.arabic_text}\n\n${verse.english_translation}\n\n— ${surah.name} ${surah.n}:${verse.ayah_number} | Hidayah`,
    });
  }

  async function stopAudio() {
    try {
      if (webAudioRef.current) {
        webAudioRef.current.pause();
        webAudioRef.current = null;
      }
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch {}
    if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
    segmentsRef.current = [];
    setActiveWord(null);
    setPlayingAyah(null);
  }

  async function playAyah(verse: Verse) {
    if (playingAyah === verse.ayah_number) {
      await stopAudio();
      return;
    }
    await stopAudio();
    setPlayingAyah(verse.ayah_number);

    // 1) Prefer locally-cached file (offline mode) — instant + works offline.
    // 2) Else use quran.com word-timed file (gives us sync highlighting).
    // 3) Else fall back to plain everyayah.com URL.
    let url: string | null = null;
    const cached = await isAyahCached(reciter.id, surah.n, verse.ayah_number);
    if (cached) url = localAyahPath(reciter.id, surah.n, verse.ayah_number);
    const timed = url ? null : await fetchTimedAudio(reciter.id, surah.n, verse.ayah_number);
    if (!url) url = timed?.audioUrl || buildAyahAudioUrl(reciter, surah.n, verse.ayah_number);
    segmentsRef.current = timed?.segments || [];

    try {
      if (Platform.OS === 'web') {
        const audio = new window.Audio(url);
        webAudioRef.current = audio;
        audio.onended = () => stopAudio();
        audio.onerror = () => stopAudio();
        await audio.play();
        if (segmentsRef.current.length) {
          tickRef.current = setInterval(() => {
            const posMs = (audio.currentTime || 0) * 1000;
            const idx = activeWordIndex(segmentsRef.current, posMs);
            setActiveWord(idx >= 0 ? { ayah: verse.ayah_number, index: idx } : null);
          }, 80);
        }
      } else {
        const { sound } = await Audio.Sound.createAsync(
          { uri: url },
          { progressUpdateIntervalMillis: 80 },
        );
        soundRef.current = sound;
        sound.setOnPlaybackStatusUpdate((status: any) => {
          if (!status.isLoaded) return;
          if (status.didJustFinish) { stopAudio(); return; }
          if (segmentsRef.current.length) {
            const idx = activeWordIndex(segmentsRef.current, status.positionMillis || 0);
            setActiveWord(idx >= 0 ? { ayah: verse.ayah_number, index: idx } : null);
          }
        });
        await sound.playAsync();
      }
    } catch {
      stopAudio();
    }
  }

  const filtered = searchQuery
    ? verses.filter(v =>
        v.english_translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.ayah_number.toString().includes(searchQuery)
      )
    : verses;

  const renderVerse = ({ item }: { item: Verse }) => {
    const key = `${surah.n}:${item.ayah_number}`;
    const isBookmarked = bookmarks.has(key);
    const isPlaying = playingAyah === item.ayah_number;
    return (
      <View style={styles.verseCard}>
        <View style={styles.verseHeader}>
          <View style={styles.ayahBadge}>
            <Text style={styles.ayahNumber}>{item.ayah_number}</Text>
          </View>
          <View style={styles.verseActions}>
            <TouchableOpacity onPress={() => playAyah(item)} style={styles.actionBtn}>
              <Ionicons
                name={isPlaying ? 'pause-circle' : 'play-circle'}
                size={22}
                color={isPlaying ? colors.gold : colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setWordsForAyah(item)} style={styles.actionBtn}>
              <Ionicons name="grid-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleBookmark(item)} style={styles.actionBtn}>
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isBookmarked ? colors.gold : colors.textMuted}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => shareVerse(item)} style={styles.actionBtn}>
              <Ionicons name="share-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>
        {/* For most surah-openers the audio file skips Bismillah —
            render it as its own line and pass the trimmed text to the
            word-by-word highlighter so word indices stay aligned with
            the audio segments. */}
        {ayahHasSeparableBismillah(surah.n, item.ayah_number, item.arabic_text) ? (
          <>
            <Text style={[styles.bismillahLine, { fontSize: Math.round(fontSize * 0.95) }]}>
              {BISMILLAH_DISPLAY}
            </Text>
            <AyahWords
              arabicText={stripBismillah(item.arabic_text)}
              fontSize={fontSize}
              activeIndex={activeWord?.ayah === item.ayah_number ? activeWord.index : -1}
            />
          </>
        ) : (
          <AyahWords
            arabicText={item.arabic_text}
            fontSize={fontSize}
            activeIndex={activeWord?.ayah === item.ayah_number ? activeWord.index : -1}
          />
        )}
        <Text style={styles.translationText}>{item.english_translation}</Text>
      </View>
    );
  };

  const HeaderArea = (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.surahName}>{surah.name}</Text>
          <Text style={styles.surahSub}>{surah.arabic} · {surah.verses} verses</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => setShowReciterPicker(true)} style={styles.actionBtn}>
            <Ionicons name="musical-notes-outline" size={20} color={colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowSearch(!showSearch)} style={styles.actionBtn}>
            <Ionicons name="search" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFontSize(f => f === 26 ? 32 : f === 32 ? 20 : 26)}
            style={styles.actionBtn}
          >
            <Text style={styles.fontSizeBtn}>Aa</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.reciterBanner}>
        <Ionicons name="mic-outline" size={12} color={colors.textMuted} />
        <Text style={styles.reciterBannerText} numberOfLines={1}>
          Reciter: <Text style={styles.reciterBannerName}>{reciter.name}</Text>
        </Text>
      </View>

      <View style={styles.infoBanner}>
        <Text style={styles.infoText}>{surah.meaning} · {surah.revelation}</Text>
        <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
      </View>

      {showSearch && (
        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search in this surah..."
            placeholderTextColor={colors.textMuted}
            autoFocus
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </>
  );

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        {loading ? (
          <>
            {HeaderArea}
            <View style={styles.center}>
              <ActivityIndicator color={colors.gold} size="large" />
              <Text style={styles.loadingText}>Loading {surah.name}...</Text>
            </View>
          </>
        ) : error ? (
          <>
            {HeaderArea}
            <View style={styles.center}>
              <Ionicons name="alert-circle-outline" size={40} color={colors.gold} />
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={fetchVerses}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={item => item.ayah_number.toString()}
            renderItem={renderVerse}
            ListHeaderComponent={HeaderArea}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator
            ListEmptyComponent={
              <Text style={styles.emptyText}>No verses match your search.</Text>
            }
          />
        )}

        {/* Word-by-word bottom sheet */}
        <WordByWordSheet
          visible={!!wordsForAyah}
          surah={wordsForAyah ? surah.n : 1}
          ayah={wordsForAyah?.ayah_number || 1}
          reference={wordsForAyah ? `${surah.name} ${surah.n}:${wordsForAyah.ayah_number}` : ''}
          onClose={() => setWordsForAyah(null)}
        />

        {/* Reciter picker modal */}
        <Modal visible={showReciterPicker} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Choose Reciter</Text>
                <TouchableOpacity onPress={() => setShowReciterPicker(false)}>
                  <Ionicons name="close" size={22} color={colors.textPrimary} />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                {RECITERS.map(r => {
                  const isSelected = r.id === reciter.id;
                  return (
                    <TouchableOpacity
                      key={r.id}
                      style={[styles.reciterRow, isSelected && styles.reciterRowActive]}
                      onPress={async () => {
                        await stopAudio();
                        await saveAudioSettings({ reciterId: r.id });
                        setReciter(r);
                        setShowReciterPicker(false);
                      }}
                    >
                      <View style={[styles.reciterIcon, isSelected && styles.reciterIconActive]}>
                        <Ionicons
                          name={isSelected ? 'checkmark' : 'mic'}
                          size={16}
                          color={isSelected ? colors.bg : colors.gold}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.reciterName, isSelected && styles.reciterNameActive]}>{r.name}</Text>
                        <Text style={styles.reciterArabic}>{r.arabicName} · {r.style}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, ...(Platform.OS === 'web' ? ({ height: '100vh' } as any) : {}) },
  list: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: 12,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center' },
  surahName: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  surahSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  headerActions: { flexDirection: 'row', gap: 4 },
  actionBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  fontSizeBtn: { fontSize: 13, color: colors.textSecondary, fontWeight: '700' },
  infoBanner: {
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md, borderRadius: radius.lg,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', marginBottom: spacing.sm, gap: 8,
  },
  infoText: { fontSize: 12, color: colors.textSecondary },
  bismillah: { fontSize: 22, color: colors.textArabic, textAlign: 'center' },
  bismillahLine: {
    color: colors.gold,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold + '33',
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  listContent: { paddingHorizontal: spacing.md, paddingBottom: 80 },
  verseCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  verseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  ayahBadge: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '66',
    alignItems: 'center', justifyContent: 'center',
  },
  ayahNumber: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  verseActions: { flexDirection: 'row', gap: 4 },
  arabicText: {
    color: colors.textArabic, textAlign: 'right', lineHeight: 50,
    marginBottom: 12, fontWeight: '400',
  },
  translationText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: colors.textMuted, marginTop: 8 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  retryBtn: {
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingHorizontal: 20, paddingVertical: 8,
  },
  retryText: { color: colors.bg, fontWeight: '700' },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 40 },
  reciterBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    alignSelf: 'center', paddingHorizontal: 10, paddingVertical: 3,
    marginBottom: spacing.sm,
    borderRadius: radius.full, backgroundColor: colors.bgCard,
    borderWidth: 1, borderColor: colors.border,
  },
  reciterBannerText: { fontSize: 11, color: colors.textMuted },
  reciterBannerName: { color: colors.gold, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '80%',
  },
  modalHandle: { width: 40, height: 4, backgroundColor: colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: spacing.sm },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  modalTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  reciterRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: spacing.sm + 2, borderRadius: radius.md, marginBottom: 6,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
  },
  reciterRowActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  reciterIcon: {
    width: 32, height: 32, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '55',
  },
  reciterIconActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  reciterName: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  reciterNameActive: { color: colors.gold, fontWeight: '700' },
  reciterArabic: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
