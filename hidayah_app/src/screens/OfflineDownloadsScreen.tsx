import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Platform,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { RECITERS } from '../data/reciters';
import { getAudioSettings, getSelectedReciter, saveAudioSettings } from '../utils/audioSettings';
import {
  SURAH_AYAH_COUNTS, downloadSurah, deleteSurah, listDownloadedSurahs,
  getSurahSizeBytes,
} from '../utils/offlineAudio';
import { SURAH_META } from '../data/surahMeta';

function fmtSize(b: number): string {
  if (!b) return '—';
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}

interface Row {
  n: number;
  name: string;
  ayahs: number;
  downloaded: boolean;
  sizeBytes: number;
}

export default function OfflineDownloadsScreen({ navigation }: any) {
  const [reciterId, setReciterId] = useState('alafasy');
  const [rows, setRows] = useState<Row[]>([]);
  const [progress, setProgress] = useState<{ n: number; done: number; total: number } | null>(null);
  const [search, setSearch] = useState('');
  const abortRef = useRef<{ aborted: boolean }>({ aborted: false });

  useEffect(() => { init(); }, []);

  async function init() {
    const settings = await getAudioSettings();
    setReciterId(settings.reciterId);
    await refresh(settings.reciterId);
  }

  async function refresh(rid: string) {
    const idx = await listDownloadedSurahs();
    const downloaded = new Set(idx.find(e => e.reciterId === rid)?.surahs || []);
    const next: Row[] = await Promise.all(
      SURAH_META.map(async s => ({
        n: s.n,
        name: s.name,
        ayahs: SURAH_AYAH_COUNTS[s.n - 1],
        downloaded: downloaded.has(s.n),
        sizeBytes: downloaded.has(s.n) ? await getSurahSizeBytes(rid, s.n) : 0,
      })),
    );
    setRows(next);
  }

  async function chooseReciter(id: string) {
    setReciterId(id);
    await saveAudioSettings({ reciterId: id });
    await refresh(id);
  }

  async function download(row: Row) {
    if (Platform.OS === 'web') {
      Alert.alert('Offline downloads', 'Offline downloads are only available in the iOS / Android app.');
      return;
    }
    abortRef.current.aborted = false;
    setProgress({ n: row.n, done: 0, total: row.ayahs });
    try {
      await downloadSurah(
        getSelectedReciter(reciterId),
        row.n,
        p => setProgress({ n: row.n, done: p.done, total: p.total }),
        abortRef.current,
      );
    } catch {}
    setProgress(null);
    await refresh(reciterId);
  }

  function remove(row: Row) {
    Alert.alert(
      `Remove ${row.name}?`,
      `This will free ${fmtSize(row.sizeBytes)} of device storage.`,
      [
        { text: 'Cancel' },
        {
          text: 'Remove', style: 'destructive',
          onPress: async () => { await deleteSurah(reciterId, row.n); await refresh(reciterId); },
        },
      ],
    );
  }

  const filtered = search
    ? rows.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.n.toString().includes(search))
    : rows;
  const totalDownloaded = rows.filter(r => r.downloaded).length;
  const totalBytes = rows.reduce((a, r) => a + r.sizeBytes, 0);

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Offline Recitation</Text>
            <Text style={styles.headerSub}>
              {totalDownloaded} surah{totalDownloaded === 1 ? '' : 's'} cached · {fmtSize(totalBytes)}
            </Text>
          </View>
        </View>

        {Platform.OS === 'web' && (
          <View style={styles.webNotice}>
            <Text style={styles.webNoticeIcon}>📱</Text>
            <Text style={styles.webNoticeText}>
              Offline downloads write to your device's filesystem — that's only
              possible in the iOS / Android app. Open Hidayah in Expo Go on your
              phone (or an installed build) and the download buttons will work.
              Streaming audio still works fine here on the web.
            </Text>
          </View>
        )}

        {/* Reciter selector */}
        <View style={styles.reciterRow}>
          {RECITERS.map(r => (
            <TouchableOpacity
              key={r.id}
              style={[styles.reciterChip, reciterId === r.id && styles.reciterChipActive]}
              onPress={() => chooseReciter(r.id)}
            >
              <Text
                style={[styles.reciterText, reciterId === r.id && styles.reciterTextActive]}
                numberOfLines={1}
              >
                {r.name.split(' ').slice(-2).join(' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search 114 surahs..."
            placeholderTextColor={colors.textMuted}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <FlatList
          style={{ flex: 1 }}
          data={filtered}
          keyExtractor={r => r.n.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const inProgress = progress?.n === item.n;
            return (
              <View style={[styles.row, item.downloaded && styles.rowDone]}>
                <View style={styles.surahBadge}>
                  <Text style={styles.surahBadgeText}>{item.n}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.surahName}>{item.name}</Text>
                  <Text style={styles.surahSub}>
                    {item.ayahs} ayahs
                    {item.downloaded && ` · ${fmtSize(item.sizeBytes)}`}
                    {inProgress && ` · ${progress!.done}/${progress!.total}`}
                  </Text>
                </View>
                {inProgress ? (
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() => { abortRef.current.aborted = true; }}
                  >
                    <Ionicons name="stop" size={20} color="#E85A5A" />
                  </TouchableOpacity>
                ) : item.downloaded ? (
                  <TouchableOpacity style={styles.actionBtn} onPress={() => remove(item)}>
                    <Ionicons name="trash-outline" size={20} color="#E85A5A" />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.actionBtn} onPress={() => download(item)}>
                    <Ionicons name="cloud-download-outline" size={22} color={colors.gold} />
                  </TouchableOpacity>
                )}
              </View>
            );
          }}
        />

        <Text style={styles.footer}>
          Cached recitations play instantly with no internet. ~3–10 MB per
          short surah, ~80–150 MB for Al-Baqarah.
        </Text>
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
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  webNotice: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: colors.gold + '15', borderRadius: radius.md,
    padding: spacing.md, marginHorizontal: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  webNoticeIcon: { fontSize: 22 },
  webNoticeText: { flex: 1, fontSize: 12, color: colors.textSecondary, lineHeight: 18 },
  reciterRow: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 6,
    paddingHorizontal: spacing.md, marginBottom: spacing.sm,
  },
  reciterChip: {
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
    maxWidth: 140,
  },
  reciterChipActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  reciterText: { fontSize: 11, color: colors.textSecondary },
  reciterTextActive: { color: colors.gold, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, marginHorizontal: spacing.md,
    borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 2, marginBottom: 6,
    borderWidth: 1, borderColor: colors.border,
  },
  rowDone: { borderColor: colors.gold + '55', backgroundColor: '#1A3A25' },
  surahBadge: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '55',
    alignItems: 'center', justifyContent: 'center',
  },
  surahBadgeText: { fontSize: 11, color: colors.gold, fontWeight: '700' },
  surahName: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  surahSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  actionBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  footer: { textAlign: 'center', fontSize: 11, color: colors.textMuted, padding: 12, fontStyle: 'italic' },
});
