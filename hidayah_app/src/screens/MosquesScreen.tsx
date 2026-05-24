import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  ActivityIndicator, Linking, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { resolveLocation } from '../utils/location';

interface Mosque {
  id: number;
  name: string;
  lat: number;
  lon: number;
  distanceKm: number;
  address?: string;
}

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const DEFAULT_RADIUS_M = 5000;
const RADII_M = [2000, 5000, 10000, 25000];

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const dLat = (bLat - aLat) * Math.PI / 180;
  const dLng = (bLng - aLng) * Math.PI / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(aLat * Math.PI / 180) * Math.cos(bLat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

async function queryOverpass(lat: number, lng: number, radiusM: number): Promise<Mosque[]> {
  // Search nodes AND ways AND relations tagged as Muslim place of worship.
  const q = `
    [out:json][timeout:25];
    (
      node["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${lat},${lng});
      way["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${lat},${lng});
      relation["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${lat},${lng});
    );
    out center;
  `.trim();
  const url = `${OVERPASS_URL}?data=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'HidayahApp/1.0', Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Overpass ${res.status}`);
  const data = await res.json();
  const elements: any[] = data.elements || [];

  const mosques: Mosque[] = elements
    .map(e => {
      const elLat = e.lat ?? e.center?.lat;
      const elLon = e.lon ?? e.center?.lon;
      if (typeof elLat !== 'number' || typeof elLon !== 'number') return null;
      const tags = e.tags || {};
      const name =
        tags.name ||
        tags['name:en'] ||
        tags['alt_name'] ||
        tags['short_name'] ||
        'Masjid';
      const address = [
        tags['addr:housename'], tags['addr:street'], tags['addr:suburb'], tags['addr:city'],
      ].filter(Boolean).join(', ');
      return {
        id: e.id as number,
        name,
        lat: elLat,
        lon: elLon,
        distanceKm: haversineKm(lat, lng, elLat, elLon),
        address: address || undefined,
      } as Mosque;
    })
    .filter((m): m is Mosque => m !== null)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return mosques;
}

function openInMaps(m: Mosque) {
  const q = encodeURIComponent(`${m.name}, ${m.lat},${m.lon}`);
  const url = Platform.select({
    ios: `https://maps.apple.com/?q=${q}&ll=${m.lat},${m.lon}`,
    android: `geo:${m.lat},${m.lon}?q=${m.lat},${m.lon}(${encodeURIComponent(m.name)})`,
    default: `https://www.google.com/maps/search/?api=1&query=${m.lat},${m.lon}`,
  })!;
  Linking.openURL(url).catch(() => {});
}

export default function MosquesScreen({ navigation }: any) {
  const [origin, setOrigin] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [mosques, setMosques] = useState<Mosque[] | null>(null);
  const [error, setError] = useState('');
  const [radiusM, setRadiusM] = useState(DEFAULT_RADIUS_M);
  const [loading, setLoading] = useState(false);

  useEffect(() => { load(); }, [radiusM]);

  async function load() {
    setError('');
    setLoading(true);
    try {
      const loc = await resolveLocation();
      setOrigin({ lat: loc.latitude, lng: loc.longitude, label: [loc.city, loc.country].filter(Boolean).join(', ') });
      const list = await queryOverpass(loc.latitude, loc.longitude, radiusM);
      setMosques(list);
    } catch (err: any) {
      setError(err?.message?.includes('permission')
        ? 'Set your location in Prayer → Location to find nearby mosques.'
        : `Could not load nearby mosques (${err?.message || 'unknown error'}).`);
      setMosques([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Nearby Mosques</Text>
            {origin && (
              <Text style={styles.headerSub}>📍 {origin.label || 'Your location'}</Text>
            )}
          </View>
          <TouchableOpacity onPress={load} style={styles.refreshBtn}>
            <Ionicons name="refresh" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <View style={styles.radiusRow}>
          {RADII_M.map(r => (
            <TouchableOpacity
              key={r}
              style={[styles.radiusChip, radiusM === r && styles.radiusChipActive]}
              onPress={() => setRadiusM(r)}
            >
              <Text style={[styles.radiusText, radiusM === r && styles.radiusTextActive]}>
                {r >= 1000 ? `${r / 1000} km` : `${r} m`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {loading && !mosques && (
          <View style={styles.center}>
            <ActivityIndicator color={colors.gold} />
            <Text style={styles.loadingText}>Searching OpenStreetMap…</Text>
          </View>
        )}

        {error && (
          <View style={styles.center}>
            <Ionicons name="alert-circle-outline" size={40} color={colors.gold} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={load}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {mosques && mosques.length === 0 && !loading && !error && (
          <View style={styles.center}>
            <Text style={styles.emptyTitle}>No mosques found in this radius</Text>
            <Text style={styles.emptySub}>Try widening the search above to 10 km or 25 km.</Text>
          </View>
        )}

        {mosques && mosques.length > 0 && (
          <FlatList
            style={{ flex: 1 }}
            data={mosques}
            keyExtractor={m => m.id.toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <Text style={styles.countLabel}>
                {mosques.length} mosque{mosques.length === 1 ? '' : 's'} within {radiusM / 1000} km
              </Text>
            }
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={styles.mosqueCard}
                onPress={() => openInMaps(item)}
                activeOpacity={0.85}
              >
                <View style={styles.iconWrap}>
                  <Text style={styles.iconText}>🕌</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.mosqueName} numberOfLines={2}>{item.name}</Text>
                  {item.address && (
                    <Text style={styles.mosqueAddress} numberOfLines={2}>{item.address}</Text>
                  )}
                  <View style={styles.distRow}>
                    <Ionicons name="walk-outline" size={12} color={colors.gold} />
                    <Text style={styles.distance}>
                      {item.distanceKm < 1
                        ? `${Math.round(item.distanceKm * 1000)} m`
                        : `${item.distanceKm.toFixed(1)} km`}
                    </Text>
                    <Text style={styles.indexBadge}>#{index + 1}</Text>
                  </View>
                </View>
                <Ionicons name="navigate-outline" size={18} color={colors.gold} />
              </TouchableOpacity>
            )}
          />
        )}

        <Text style={styles.attrib}>Data: © OpenStreetMap contributors</Text>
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
  refreshBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  radiusRow: {
    flexDirection: 'row', paddingHorizontal: spacing.md,
    gap: 6, marginBottom: spacing.sm,
  },
  radiusChip: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
  },
  radiusChipActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  radiusText: { fontSize: 12, color: colors.textSecondary },
  radiusTextActive: { color: colors.gold, fontWeight: '700' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: 12 },
  loadingText: { color: colors.textMuted, marginTop: 4 },
  errorText: { color: colors.textSecondary, textAlign: 'center' },
  retryBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 20, paddingVertical: 8 },
  retryText: { color: colors.bg, fontWeight: '700' },
  emptyTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },
  emptySub: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  countLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', marginBottom: spacing.sm },
  mosqueCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  iconWrap: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.gold + '22', borderWidth: 1, borderColor: colors.gold + '55',
    alignItems: 'center', justifyContent: 'center',
  },
  iconText: { fontSize: 22 },
  mosqueName: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  mosqueAddress: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  distRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  distance: { fontSize: 12, color: colors.gold, fontWeight: '600' },
  indexBadge: { fontSize: 10, color: colors.textMuted, marginLeft: 6 },
  attrib: { textAlign: 'center', fontSize: 10, color: colors.textMuted, paddingVertical: 8 },
});
