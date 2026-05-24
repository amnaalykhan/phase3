import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { colors, spacing, radius } from '../theme';
import { RECITERS, buildAyahAudioUrl } from '../data/reciters';
import { getAudioSettings, saveAudioSettings } from '../utils/audioSettings';

export default function AudioSettingsScreen({ navigation }: any) {
  const [reciterId, setReciterId] = useState('alafasy');
  const [previewing, setPreviewing] = useState<string | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const webAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    (async () => setReciterId((await getAudioSettings()).reciterId))();
    return () => { stopPreview(); };
  }, []);

  async function stopPreview() {
    try {
      if (webAudioRef.current) { webAudioRef.current.pause(); webAudioRef.current = null; }
      if (soundRef.current) { await soundRef.current.unloadAsync(); soundRef.current = null; }
    } catch {}
    setPreviewing(null);
  }

  async function pick(id: string) {
    setReciterId(id);
    await saveAudioSettings({ reciterId: id });
  }

  async function preview(id: string) {
    if (previewing === id) { await stopPreview(); return; }
    await stopPreview();
    const reciter = RECITERS.find(r => r.id === id);
    if (!reciter) return;
    setPreviewing(id);
    const url = buildAyahAudioUrl(reciter, 1, 1); // Bismillah preview
    try {
      if (Platform.OS === 'web') {
        const audio = new window.Audio(url);
        webAudioRef.current = audio;
        audio.onended = () => setPreviewing(null);
        audio.onerror = () => setPreviewing(null);
        await audio.play();
      } else {
        const { sound } = await Audio.Sound.createAsync({ uri: url });
        soundRef.current = sound;
        sound.setOnPlaybackStatusUpdate((s: any) => { if (s.didJustFinish) setPreviewing(null); });
        await sound.playAsync();
      }
    } catch { setPreviewing(null); }
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Quran Reciter</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.sectionHint}>
            Choose the reciter you'd like to hear when you tap a verse in the Qur'an.
            Tap ▶ to preview each reciter with Bismillah.
          </Text>

          {RECITERS.map(r => {
            const active = reciterId === r.id;
            const isPreviewing = previewing === r.id;
            return (
              <TouchableOpacity
                key={r.id}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => pick(r.id)}
                activeOpacity={0.85}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowTitle, active && styles.rowTitleActive]}>{r.name}</Text>
                  <Text style={styles.rowArabic}>{r.arabicName}</Text>
                  <Text style={styles.rowStyle}>{r.style}</Text>
                </View>
                <TouchableOpacity
                  onPress={(e) => { e.stopPropagation?.(); preview(r.id); }}
                  style={styles.previewBtn}
                  hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                >
                  <Ionicons
                    name={isPreviewing ? 'pause-circle' : 'play-circle'}
                    size={28}
                    color={isPreviewing ? colors.gold : colors.textSecondary}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}

          <Text style={styles.footer}>
            Audio is streamed from everyayah.com, the canonical free Quran audio archive used by most Islamic apps.
          </Text>
        </ScrollView>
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
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 32 },
  sectionHint: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md, lineHeight: 18 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  rowActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: colors.textMuted,
    alignItems: 'center', justifyContent: 'center',
  },
  radioActive: { borderColor: colors.gold },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.gold },
  rowTitle: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  rowTitleActive: { color: colors.gold },
  rowArabic: { fontSize: 15, color: colors.textArabic, textAlign: 'right', marginTop: 2 },
  rowStyle: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  previewBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  footer: { fontSize: 11, color: colors.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: spacing.md, lineHeight: 18 },
});
