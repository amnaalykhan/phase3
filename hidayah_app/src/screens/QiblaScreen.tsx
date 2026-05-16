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

  // Rotate the whole compass dial opposite to the phone heading so N/E/S/W
  // stay pointing at real-world directions (Muslim Pro / Athan style).
  // Kaaba indicator is then placed at the static `qibla` angle on the dial.
  const dialAnim = useRef(new Animated.Value(0)).current;
  const dialValueRef = useRef(0);
  useEffect(() => {
    const target = (-heading + 360) % 360;
    const current = dialValueRef.current;
    let delta = target - ((current % 360 + 360) % 360);
    if (delta > 180) delta -= 360;
    else if (delta < -180) delta += 360;
    const next = current + delta;
    dialValueRef.current = next;
    Animated.timing(dialAnim, { toValue: next, duration: 250, useNativeDriver: true }).start();
  }, [heading]);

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

  const dialSpin = dialAnim.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });
  const COMPASS_RADIUS = 110; // matches compassOuter 240/2 minus border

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

              {/* Compass — dial rotates with the world; Kaaba sits at its
                  true bearing on the dial. When the Kaaba reaches the gold
                  triangle at the top of the screen, you are facing Makkah. */}
              <View style={styles.compassWrapper}>
                <View style={[styles.compassOuter, facingQibla && styles.compassOuterOk]}>
                  {/* The rotating dial — cardinals, ticks, and the Kaaba indicator all live here */}
                  <Animated.View style={[styles.dial, { transform: [{ rotate: dialSpin }] }]}>
                    {/* Cardinal letters at fixed dial positions */}
                    {[
                      { l: 'N', angle: 0,   color: '#E85A5A' },
                      { l: 'E', angle: 90,  color: colors.textSecondary },
                      { l: 'S', angle: 180, color: colors.textSecondary },
                      { l: 'W', angle: 270, color: colors.textSecondary },
                    ].map(p => (
                      <View
                        key={p.l}
                        style={[styles.cardinalSlot, {
                          transform: [
                            { rotate: `${p.angle}deg` },
                            { translateY: -COMPASS_RADIUS + 14 },
                          ],
                        }]}
                      >
                        <Text style={[
                          styles.cardinalText,
                          { color: p.color, transform: [{ rotate: `${-p.angle}deg` }] },
                        ]}>{p.l}</Text>
                      </View>
                    ))}

                    {/* Tick marks every 30° */}
                    {Array.from({ length: 12 }, (_, i) => i * 30).map(a => (
                      <View
                        key={`tick-${a}`}
                        style={[styles.tick, {
                          transform: [
                            { rotate: `${a}deg` },
                            { translateY: -COMPASS_RADIUS + 4 },
                          ],
                        }]}
                      />
                    ))}

                    {/* Kaaba indicator at the Qibla bearing on the dial */}
                    {qibla !== null && (
                      <View
                        style={[styles.kaabaSlot, {
                          transform: [
                            { rotate: `${qibla}deg` },
                            { translateY: -COMPASS_RADIUS + 28 },
                          ],
                        }]}
                      >
                        <Text style={[styles.kaabaEmoji, { transform: [{ rotate: `${-qibla}deg` }] }]}>🕋</Text>
                      </View>
                    )}
                  </Animated.View>

                  {/* Fixed gold triangle at the top — your current facing direction */}
                  <View style={[styles.facingArrow, facingQibla && styles.facingArrowOk]} />

                  {/* Center hub */}
                  <View style={styles.centerHub} />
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
                  : 'Hold your phone flat. The dial spins so N/E/S/W match real-world directions. Turn yourself until the 🕋 lines up with the gold arrow at the top — you are then facing Makkah.'}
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
  compassOuter: {
    width: 240, height: 240, borderRadius: 120,
    borderWidth: 2, borderColor: '#C9A84C44',
    backgroundColor: '#0A1F12',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  dial: {
    width: 240, height: 240, borderRadius: 120,
    alignItems: 'center', justifyContent: 'center', position: 'absolute',
  },
  cardinalSlot: {
    position: 'absolute', width: 24, height: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  cardinalText: { fontSize: 14, fontWeight: '700' },
  tick: {
    position: 'absolute', width: 2, height: 8,
    backgroundColor: colors.border, borderRadius: 1,
  },
  kaabaSlot: {
    position: 'absolute', width: 36, height: 36,
    alignItems: 'center', justifyContent: 'center',
  },
  kaabaEmoji: { fontSize: 28 },
  facingArrow: {
    position: 'absolute', top: -2,
    width: 0, height: 0,
    borderLeftWidth: 9, borderRightWidth: 9, borderTopWidth: 14,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
    borderTopColor: colors.gold,
  },
  facingArrowOk: { borderTopColor: '#4AE87A' },
  centerHub: {
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: colors.gold, position: 'absolute',
  },
  infoCard: { width: '100%', backgroundColor: colors.bgCard, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, gap: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLabel: { fontSize: 13, color: colors.textMuted },
  infoValue: { fontSize: 13, color: colors.gold, fontWeight: '600' },
  note: { fontSize: 12, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
});
