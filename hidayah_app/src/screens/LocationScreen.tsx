import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView,
  ActivityIndicator, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { colors, spacing, radius } from '../theme';
import {
  getSavedLocation, saveLocation, clearSavedLocation, searchCity,
  SavedLocation,
} from '../utils/location';

export default function LocationScreen({ navigation }: any) {
  const [saved, setSaved] = useState<SavedLocation | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [detecting, setDetecting] = useState(false);

  useEffect(() => { (async () => setSaved(await getSavedLocation()))(); }, []);

  async function runSearch() {
    if (!query.trim()) return;
    setSearching(true);
    try {
      setResults(await searchCity(query.trim()));
    } catch {
      setResults([]);
      Alert.alert('Search failed', 'Could not reach the geocoding service. Check your internet.');
    } finally { setSearching(false); }
  }

  async function pick(r: any) {
    await saveLocation({
      city: r.city, country: r.country,
      latitude: r.latitude, longitude: r.longitude,
      source: 'manual',
    });
    setSaved(await getSavedLocation());
    setQuery('');
    setResults([]);
  }

  async function detectGps() {
    setDetecting(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Allow location access to use GPS detection.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const { latitude, longitude } = pos.coords;
      let city = '', country = '';
      try {
        const geo = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (geo[0]) {
          city = geo[0].city || geo[0].region || '';
          country = geo[0].country || '';
        }
      } catch {}
      await saveLocation({ city, country, latitude, longitude, source: 'gps' });
      setSaved(await getSavedLocation());
    } catch {
      Alert.alert('Detection failed', 'Could not get your location.');
    } finally { setDetecting(false); }
  }

  async function clear() {
    Alert.alert('Clear location?', 'The app will auto-detect via GPS next time.', [
      { text: 'Cancel' },
      {
        text: 'Clear', style: 'destructive',
        onPress: async () => { await clearSavedLocation(); setSaved(null); },
      },
    ]);
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Location</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {saved ? (
            <View style={styles.currentCard}>
              <View style={styles.currentRow}>
                <Ionicons name="location" size={22} color={colors.gold} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.currentCity}>
                    {saved.city || 'Unknown'}{saved.country ? `, ${saved.country}` : ''}
                  </Text>
                  <Text style={styles.currentMeta}>
                    {saved.latitude.toFixed(4)}°, {saved.longitude.toFixed(4)}° · {saved.source === 'manual' ? 'Manual' : 'GPS'}
                  </Text>
                </View>
                <TouchableOpacity onPress={clear} style={styles.iconBtn}>
                  <Ionicons name="trash-outline" size={18} color="#E85A5A" />
                </TouchableOpacity>
              </View>
              <Text style={styles.currentHint}>
                Used for prayer times, Qibla direction, and Hijri date calculations.
              </Text>
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons name="location-outline" size={28} color={colors.textMuted} />
              <Text style={styles.emptyText}>No saved location.</Text>
              <Text style={styles.emptySub}>The app will auto-detect via GPS, or you can search below.</Text>
            </View>
          )}

          <TouchableOpacity style={styles.gpsBtn} onPress={detectGps} disabled={detecting}>
            {detecting ? (
              <ActivityIndicator color={colors.bg} size="small" />
            ) : (
              <>
                <Ionicons name="locate" size={18} color={colors.bg} />
                <Text style={styles.gpsBtnText}>Use my current location</Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.divider}>OR SEARCH A CITY</Text>

          <View style={styles.searchRow}>
            <Ionicons name="search" size={16} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="e.g. Karachi, Istanbul, Toronto..."
              placeholderTextColor={colors.textMuted}
              onSubmitEditing={runSearch}
              returnKeyType="search"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={runSearch} style={styles.searchBtn}>
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          </View>

          {searching && (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={colors.gold} size="small" />
              <Text style={styles.loadingText}>Searching...</Text>
            </View>
          )}

          {results.map((r, i) => (
            <TouchableOpacity key={i} style={styles.resultRow} onPress={() => pick(r)} activeOpacity={0.8}>
              <View style={{ flex: 1 }}>
                <Text style={styles.resultCity}>{r.city}</Text>
                <Text style={styles.resultCountry}>{r.country} · {r.latitude.toFixed(2)}°, {r.longitude.toFixed(2)}°</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}

          <Text style={styles.attrib}>City search powered by OpenStreetMap Nominatim.</Text>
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
  currentCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md, gap: 8,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  currentRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  currentCity: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  currentMeta: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  currentHint: { fontSize: 11, color: colors.textSecondary, fontStyle: 'italic' },
  iconBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  emptyCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.lg, marginBottom: spacing.md, gap: 6,
    alignItems: 'center', borderWidth: 1, borderColor: colors.border,
  },
  emptyText: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  emptySub: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
  gpsBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.gold, borderRadius: radius.full,
    paddingVertical: 12, marginBottom: spacing.md,
  },
  gpsBtnText: { color: colors.bg, fontWeight: '700' },
  divider: { fontSize: 10, color: colors.textMuted, fontWeight: '700', letterSpacing: 1, textAlign: 'center', marginBottom: spacing.sm },
  searchRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: colors.bgCard, borderRadius: radius.full,
    paddingHorizontal: spacing.md, paddingVertical: 4,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 10 },
  searchBtn: { backgroundColor: colors.gold + '33', borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 6 },
  searchBtnText: { color: colors.gold, fontWeight: '700', fontSize: 12 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  loadingText: { color: colors.textMuted, fontSize: 12 },
  resultRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 2, marginBottom: 6,
    borderWidth: 1, borderColor: colors.border,
  },
  resultCity: { fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  resultCountry: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  attrib: { fontSize: 10, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md, fontStyle: 'italic' },
});
