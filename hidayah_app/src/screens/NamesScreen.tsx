import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Modal, ScrollView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { colors, spacing, radius } from '../theme';
import { NAMES } from '../data/names';
import { NAME_AUDIO_URLS } from '../data/namesAudio';

export default function NamesScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof NAMES[0] | null>(null);
  const [playingNumber, setPlayingNumber] = useState<number | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const webAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => { stopAudio(); }, []);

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
    setPlayingNumber(null);
  }

  async function playName(name: typeof NAMES[0]) {
    // The audio archive numbers the 99 canonical names 1..99 starting at
    // Ar-Rahman. Our list has "Allah" as #1 and the canonical 99 as #2..#100,
    // so audio index = name.number - 2. "Allah" itself has no recitation.
    const url = NAME_AUDIO_URLS[name.number - 2];
    if (!url) return;
    if (playingNumber === name.number) { await stopAudio(); return; }
    await stopAudio();
    setPlayingNumber(name.number);
    try {
      if (Platform.OS === 'web') {
        const audio = new window.Audio(url);
        webAudioRef.current = audio;
        audio.onended = () => setPlayingNumber(null);
        audio.onerror = () => setPlayingNumber(null);
        await audio.play();
      } else {
        const { sound } = await Audio.Sound.createAsync({ uri: url });
        soundRef.current = sound;
        sound.setOnPlaybackStatusUpdate((status: any) => {
          if (status.didJustFinish) setPlayingNumber(null);
        });
        await sound.playAsync();
      }
    } catch {
      setPlayingNumber(null);
    }
  }

  const filtered = search
    ? NAMES.filter(n =>
        n.transliteration.toLowerCase().includes(search.toLowerCase()) ||
        n.meaning.toLowerCase().includes(search.toLowerCase()) ||
        n.number.toString().includes(search)
      )
    : NAMES;

  const renderItem = ({ item }: { item: typeof NAMES[0] }) => {
    const isPlaying = playingNumber === item.number;
    const hasAudio = item.number > 1; // #1 is Allah — no recitation file
    return (
      <TouchableOpacity style={styles.nameCard} onPress={() => setSelected(item)} activeOpacity={0.8}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{item.number}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.arabic}>{item.arabic}</Text>
          <Text style={styles.transliteration}>{item.transliteration}</Text>
          <Text style={styles.meaning} numberOfLines={1}>{item.meaning}</Text>
        </View>
        {hasAudio && (
          <TouchableOpacity
            onPress={(e) => { e.stopPropagation?.(); playName(item); }}
            style={styles.playBtn}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          >
            <Ionicons
              name={isPlaying ? 'pause-circle' : 'play-circle'}
              size={26}
              color={isPlaying ? colors.gold : colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>99 Names of Allah</Text>
            <Text style={styles.headerSub}>أسماء الله الحسنى</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name or meaning..."
            placeholderTextColor={colors.textMuted}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <FlatList style={{ flex: 1 }}
          data={filtered}
          keyExtractor={item => item.number.toString()}
          renderItem={renderItem}
          ListHeaderComponent={
            <View style={styles.benefitsCard}>
              <Text style={styles.benefitsTitle}>🌿 The Reward of Knowing His Names</Text>
              <Text style={styles.benefitsHadith}>
                "Indeed, Allah has ninety-nine names — one hundred minus one.
                Whoever enumerates (aḥsāhā) them shall enter Paradise."
              </Text>
              <Text style={styles.benefitsSource}>— Bukhari 2736 · Muslim 2677</Text>
              <View style={styles.divider} />
              <Text style={styles.benefitsLabel}>To "enumerate" (aḥṣā) means:</Text>
              <View style={styles.benefitItem}><Text style={styles.benefitDot}>•</Text><Text style={styles.benefitText}>Memorise them</Text></View>
              <View style={styles.benefitItem}><Text style={styles.benefitDot}>•</Text><Text style={styles.benefitText}>Understand their meanings</Text></View>
              <View style={styles.benefitItem}><Text style={styles.benefitDot}>•</Text><Text style={styles.benefitText}>Call upon Allah by them in du'ā</Text></View>
              <View style={styles.benefitItem}><Text style={styles.benefitDot}>•</Text><Text style={styles.benefitText}>Live by them — let each name shape your character</Text></View>
              <Text style={styles.benefitsQuran}>
                "And to Allah belong the most beautiful names, so invoke Him by them." — Qur'an 7:180
              </Text>
            </View>
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />

        {/* Detail Modal */}
        <Modal visible={!!selected} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              {selected && (
                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                  <View style={styles.modalHeader}>
                    <View style={styles.modalNumberBadge}>
                      <Text style={styles.modalNumber}>{selected.number}</Text>
                    </View>
                    <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeBtn}>
                      <Ionicons name="close" size={22} color={colors.textPrimary} />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.modalArabic}>{selected.arabic}</Text>
                  <Text style={styles.modalTranslit}>{selected.transliteration}</Text>
                  <Text style={styles.modalMeaning}>{selected.meaning}</Text>

                  {selected.number > 1 && <TouchableOpacity
                    style={styles.modalPlayBtn}
                    onPress={() => playName(selected)}
                  >
                    <Ionicons
                      name={playingNumber === selected.number ? 'pause-circle' : 'play-circle'}
                      size={22}
                      color={colors.gold}
                    />
                    <Text style={styles.modalPlayText}>
                      {playingNumber === selected.number ? 'Stop' : 'Listen'}
                    </Text>
                  </TouchableOpacity>}

                  <View style={styles.divider} />

                  <Text style={styles.sectionLabel}>Reflection</Text>
                  <Text style={styles.sectionBody}>{selected.reflection}</Text>

                  <View style={styles.verseBox}>
                    <Text style={styles.verseArabic}>{selected.verse}</Text>
                    <Text style={styles.verseRef}>— {selected.verseRef}</Text>
                  </View>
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 14, color: colors.textArabic, marginTop: 2 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  nameCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 4, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  numberBadge: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '44',
    alignItems: 'center', justifyContent: 'center',
  },
  numberText: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  arabic: { fontSize: 20, color: colors.textArabic, textAlign: 'right', marginBottom: 2 },
  transliteration: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  meaning: { fontSize: 12, color: colors.textSecondary, marginTop: 1 },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '85%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: spacing.md,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  modalNumberBadge: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.gold + '33', borderWidth: 1, borderColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  modalNumber: { fontSize: 16, color: colors.gold, fontWeight: '700' },
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  modalArabic: { fontSize: 36, color: colors.textArabic, textAlign: 'center', marginBottom: 8 },
  modalTranslit: { fontSize: 20, color: colors.gold, textAlign: 'center', fontWeight: '600', marginBottom: 4 },
  modalMeaning: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.md },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8 },
  sectionBody: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing.md },
  verseBox: {
    backgroundColor: colors.bgHighlight, borderRadius: radius.lg,
    padding: spacing.md, borderLeftWidth: 3, borderLeftColor: colors.gold, marginBottom: spacing.lg,
  },
  verseArabic: { fontSize: 16, color: colors.textArabic, textAlign: 'right', marginBottom: 6, lineHeight: 28 },
  verseRef: { fontSize: 12, color: colors.gold, fontWeight: '600' },
  benefitsCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  benefitsTitle: { fontSize: 14, fontWeight: '700', color: colors.gold, marginBottom: 8 },
  benefitsHadith: { fontSize: 13, color: colors.textPrimary, lineHeight: 20, fontStyle: 'italic' },
  benefitsSource: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
  benefitsLabel: { fontSize: 12, color: colors.gold, fontWeight: '700', marginBottom: 6 },
  benefitItem: { flexDirection: 'row', gap: 6, marginBottom: 2 },
  benefitDot: { color: colors.gold },
  benefitText: { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  benefitsQuran: { fontSize: 12, color: colors.textArabic, fontStyle: 'italic', marginTop: 10, lineHeight: 18 },
  playBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  modalPlayBtn: {
    alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold,
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  modalPlayText: { fontSize: 13, color: colors.gold, fontWeight: '700' },
});
