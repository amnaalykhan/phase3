import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { Coordinates, Qibla as AdhanQibla } from 'adhan';
import { colors, spacing, radius } from '../theme';
import { resolveLocation } from '../utils/location';

const MAKKAH = { lat: 21.4225, lng: 39.8262 };

// Compute the Qibla bearing using the adhan library — the same library
// we use for prayer times, so the result matches what Muslim Pro and
// most mosques use. Returns degrees from true north (0 = N, 90 = E).
function calcQiblaBearing(lat: number, lng: number): number {
  return AdhanQibla(new Coordinates(lat, lng));
}

export default function QiblaScreen({ navigation }: any) {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [qibla, setQibla] = useState<number | null>(null);
  const [heading, setHeading] = useState(0);
  const [error, setError] = useState('');
  const [city, setCity] = useState('');
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    getLocation();
    if (Platform.OS === 'web') return; // no compass API in browsers (yet)
    let sub: Location.LocationSubscription | undefined;
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      // watchHeadingAsync returns a calibrated compass heading from the
      // OS. `trueHeading` is corrected for magnetic declination, which
      // is exactly what we need to compare with our true-north Qibla
      // bearing. magHeading is the fallback if declination isn't known.
      sub = await Location.watchHeadingAsync(h => {
        const compass = h.trueHeading >= 0 ? h.trueHeading : h.magHeading;
        if (typeof compass === 'number') setHeading(compass);
      });
    })();
    return () => { sub?.remove?.(); };
  }, []);

  const needleValueRef = useRef(0); // running angle so the needle takes the shortest path
  useEffect(() => {
    if (qibla === null) return;
    const target = (qibla - heading + 360) % 360;
    const current = needleValueRef.current;
    let delta = target - ((current % 360 + 360) % 360);
    if (delta > 180) delta -= 360;
    else if (delta < -180) delta += 360;
    const next = current + delta;
    needleValueRef.current = next;
    Animated.timing(rotateAnim, { toValue: next, duration: 250, useNativeDriver: true }).start();
  }, [qibla, heading]);

  // Smallest angular difference between phone heading and qibla bearing.
  const offBy = qibla === null ? null : (() => {
    const diff = ((qibla - heading + 360) % 360);
    return Math.min(diff, 360 - diff);
  })();
  const facingQibla = offBy !== null && offBy <= 5;

  async function getLocation() {
    try {
      setError('');
      const loc = await resolveLocation();
      setLocation({ lat: loc.latitude, lng: loc.longitude });
      setQibla(calcQiblaBearing(loc.latitude, loc.longitude));
      setCity([loc.city, loc.country].filter(Boolean).join(', '));
    } catch {
      setError('Set your location to find the Qibla direction.');
    }
  }

  const spin = rotateAnim.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Qibla Direction</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          {error ? (
            <View style={styles.errorBox}>
              <Ionicons name="location-outline" size={40} color={colors.gold} />
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={getLocation}>
                <Text style={styles.retryText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          ) : qibla === null ? (
            <View style={styles.loadingBox}>
              <Ionicons name="locate" size={40} color={colors.gold} />
              <Text style={styles.loadingText}>Finding your location...</Text>
            </View>
          ) : (
            <>
              <TouchableOpacity onPress={() => navigation.navigate('Location')}>
                <Text style={styles.cityText}>📍 {city || 'Set location'} ›</Text>
              </TouchableOpacity>

              {/* Facing-Qibla badge (native only — web has no compass) */}
              {Platform.OS !== 'web' && (
                <View style={[styles.statusBadge, facingQibla && styles.statusBadgeOk]}>
                  <Ionicons
                    name={facingQibla ? 'checkmark-circle' : 'compass-outline'}
                    size={14}
                    color={facingQibla ? '#4AE87A' : colors.textMuted}
                  />
                  <Text style={[styles.statusText, facingQibla && styles.statusTextOk]}>
                    {facingQibla
                      ? 'Facing Qibla — Allahu Akbar'
                      : offBy !== null ? `${Math.round(offBy)}° to Qibla` : 'Rotate phone to find Qibla'}
                  </Text>
                </View>
              )}

              {/* Compass */}
              <View style={styles.compassWrapper}>
                <View style={[styles.compassOuter, facingQibla && styles.compassOuterOk]}>
                  {/* Cardinal points */}
                  {[{ l: 'N', r: 0 }, { l: 'E', r: 90 }, { l: 'S', r: 180 }, { l: 'W', r: 270 }].map(p => (
                    <Text key={p.l} style={[styles.cardinal, {
                      top: p.r === 0 ? 4 : p.r === 180 ? undefined : '45%',
                      bottom: p.r === 180 ? 4 : undefined,
                      left: p.r === 270 ? 4 : p.r === 90 ? undefined : '46%',
                      right: p.r === 90 ? 4 : undefined,
                    }]}>{p.l}</Text>
                  ))}
                  {/* Qibla needle — Kaaba at the tip, gold shaft, thin dark tail */}
                  <Animated.View style={[styles.needleContainer, { transform: [{ rotate: spin }] }]}>
                    <View style={styles.needleUp}>
                      <Text style={styles.kaabaEmoji}>🕋</Text>
                      <View style={[styles.arrowShaft, facingQibla && styles.arrowShaftOk]} />
                    </View>
                    <View style={styles.needleTail} />
                  </Animated.View>
                </View>
              </View>

              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Qibla bearing</Text>
                  <Text style={styles.infoValue}>{Math.round(qibla)}° from North</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Distance to Makkah</Text>
                  <Text style={styles.infoValue}>{location ? Math.round(
                    6371 * Math.acos(
                      Math.sin(location.lat * Math.PI / 180) * Math.sin(MAKKAH.lat * Math.PI / 180) +
                      Math.cos(location.lat * Math.PI / 180) * Math.cos(MAKKAH.lat * Math.PI / 180) *
                      Math.cos((MAKKAH.lng - location.lng) * Math.PI / 180)
                    )
                  ).toLocaleString() : '—'} km</Text>
                </View>
              </View>

              <Text style={styles.note}>
                {Platform.OS === 'web'
                  ? '🧭 For an accurate reading on mobile, use the Hidayah app with compass sensor.'
                  : 'Hold your phone flat and rotate yourself until the 🕋 points straight up (toward "N"). You are then facing Makkah.'}
              </Text>
            </>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  errorBox: { alignItems: 'center', gap: 16 },
  errorText: { color: colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  retryBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 24, paddingVertical: 10 },
  retryText: { color: colors.bg, fontWeight: '700' },
  loadingBox: { alignItems: 'center', gap: 12 },
  loadingText: { color: colors.textSecondary },
  cityText: { fontSize: 13, color: colors.textSecondary, marginBottom: spacing.sm },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  statusBadgeOk: { backgroundColor: '#4AE87A22', borderColor: '#4AE87A' },
  statusText: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  statusTextOk: { color: '#4AE87A' },
  compassOuterOk: { borderColor: '#4AE87A' },
  compassWrapper: { marginBottom: spacing.lg },
  compassOuter: { width: 240, height: 240, borderRadius: 120, borderWidth: 2, borderColor: '#C9A84C44', backgroundColor: '#0A1F12', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  cardinal: { position: 'absolute', fontSize: 14, color: colors.textMuted, fontWeight: '700' },
  needleContainer: { width: 40, height: 220, alignItems: 'center', justifyContent: 'center' },
  needleUp: { flex: 1, alignItems: 'center', justifyContent: 'flex-start' },
  kaabaEmoji: { fontSize: 34, marginTop: -10 },
  arrowShaft: { width: 6, flex: 1, backgroundColor: colors.gold, borderRadius: 3 },
  arrowShaftOk: { backgroundColor: '#4AE87A' },
  needleTail: { width: 3, flex: 0.45, backgroundColor: colors.border, borderRadius: 1.5, marginTop: 4 },
  infoCard: { width: '100%', backgroundColor: colors.bgCard, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, gap: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLabel: { fontSize: 13, color: colors.textMuted },
  infoValue: { fontSize: 13, color: colors.gold, fontWeight: '600' },
  note: { fontSize: 12, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
});
