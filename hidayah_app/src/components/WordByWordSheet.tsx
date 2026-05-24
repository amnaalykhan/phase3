import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme';
import { fetchWords, QuranWord } from '../utils/wordsApi';

interface Props {
  visible: boolean;
  surah: number;
  ayah: number;
  reference: string;
  onClose: () => void;
}

export default function WordByWordSheet({ visible, surah, ayah, reference, onClose }: Props) {
  const [words, setWords] = useState<QuranWord[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!visible) return;
    setWords(null);
    setError('');
    fetchWords(surah, ayah)
      .then(setWords)
      .catch(() => setError('Could not load word data right now. Check your connection.'));
  }, [visible, surah, ayah]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Word by word</Text>
              <Text style={styles.sub}>{reference}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>

          {!words && !error && (
            <View style={styles.center}>
              <ActivityIndicator color={colors.gold} />
              <Text style={styles.loading}>Loading word data…</Text>
              <Text style={styles.loadingHint}>Source: api.quran.com (Quranic Arabic Corpus)</Text>
            </View>
          )}

          {error && (
            <View style={styles.center}>
              <Ionicons name="cloud-offline-outline" size={32} color={colors.textMuted} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {words && (
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
              <Text style={styles.intro}>
                Tap any Arabic word below to see how each piece of the verse fits
                together. Each card shows the Uthmani Arabic, its transliteration,
                and a literal English meaning.
              </Text>
              {words.map(w => (
                <View key={w.position} style={styles.wordCard}>
                  <View style={styles.wordTop}>
                    <Text style={styles.positionBadge}>#{w.position}</Text>
                    <Text style={styles.arabic}>{w.arabic}</Text>
                  </View>
                  <Text style={styles.transliteration}>{w.transliteration}</Text>
                  <Text style={styles.translation}>{w.translation}</Text>
                </View>
              ))}
              <Text style={styles.attrib}>
                Word data: api.quran.com (free, public) · powered by the Quranic Arabic Corpus.
              </Text>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: '#000000AA', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#0D2015', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    padding: spacing.lg, maxHeight: '85%',
  },
  handle: { width: 40, height: 4, backgroundColor: colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  title: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  sub: { fontSize: 12, color: colors.gold, marginTop: 2 },
  center: { padding: spacing.xl, alignItems: 'center', gap: 8 },
  loading: { color: colors.textSecondary, marginTop: 4 },
  loadingHint: { color: colors.textMuted, fontSize: 11 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  intro: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md, lineHeight: 18 },
  wordCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border, gap: 4,
  },
  wordTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  positionBadge: {
    fontSize: 10, color: colors.gold, fontWeight: '700',
    backgroundColor: colors.gold + '22', borderRadius: radius.full,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  arabic: { fontSize: 26, color: colors.textArabic, textAlign: 'right' },
  transliteration: { fontSize: 14, color: colors.gold, fontStyle: 'italic', textAlign: 'right' },
  translation: { fontSize: 13, color: colors.textSecondary, textAlign: 'right' },
  attrib: { fontSize: 10, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md, marginBottom: spacing.lg, fontStyle: 'italic' },
});
