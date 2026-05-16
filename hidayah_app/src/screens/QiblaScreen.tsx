import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Magnetometer } from 'expo-sensors';
import { colors, spacing, radius } from '../theme';
import { resolveLocation } from '../utils/location';

const MAKKAH = { lat: 21.4225, lng: 39.8262 };

function calcQiblaBearing(lat: number, lng: number): number {
  const φ1 = (lat * Math.PI) / 180;
  const φ2 = (MAKKAH.lat * Math.PI) / 180;
  const Δλ = ((MAKKAH.lng - lng) * Math.PI) / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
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
    if (Platform.OS === 'web') return;
    let sub: any;
    (async () => {
      const ok = await Magnetometer.isAvailableAsync().catch(() => false);
      if (!ok) return;
      Magnetometer.setUpdateInterval(120);
      sub = Magnetometer.addListener(({ x, y }) => {
        let angle = Math.atan2(y, x) * (180 / Math.PI);
        if (angle < 0) angle += 360;
        setHeading(angle);
      });
    })();
    return () => { sub?.remove?.(); };
  }, []);

  useEffect(() => {
    if (qibla !== null) {
      const needle = (qibla - heading + 360) % 360;
      Animated.timing(rotateAnim, { toValue: needle, duration: 300, useNativeDriver: true }).start();
    }
  }, [qibla, heading]);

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

              {/* Compass */}
              <View style={styles.compassWrapper}>
                <View style={styles.compassOuter}>
                  {/* Cardinal points */}
                  {[{ l: 'N', r: 0 }, { l: 'E', r: 90 }, { l: 'S', r: 180 }, { l: 'W', r: 270 }].map(p => (
                    <Text key={p.l} style={[styles.cardinal, {
                      top: p.r === 0 ? 4 : p.r === 180 ? undefined : '45%',
                      bottom: p.r === 180 ? 4 : undefined,
                      left: p.r === 270 ? 4 : p.r === 90 ? undefined : '46%',
                      right: p.r === 90 ? 4 : undefined,
                    }]}>{p.l}</Text>
                  ))}
                  {/* Qibla needle */}
                  <Animated.View style={[styles.needleContainer, { transform: [{ rotate: spin }] }]}>
                    <View style={styles.needleUp}>
                      <Text style={styles.kaabaEmoji}>🕋</Text>
                    </View>
                    <View style={styles.needleDown} />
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
                  : 'Hold your device flat and rotate until the Kaaba points up.'}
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
  cityText: { fontSize: 13, color: colors.textSecondary, marginBottom: spacing.lg },
  compassWrapper: { marginBottom: spacing.lg },
  compassOuter: { width: 240, height: 240, borderRadius: 120, borderWidth: 2, borderColor: '#C9A84C44', backgroundColor: '#0A1F12', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  cardinal: { position: 'absolute', fontSize: 14, color: colors.textMuted, fontWeight: '700' },
  needleContainer: { width: 4, height: 180, alignItems: 'center', justifyContent: 'center' },
  needleUp: { flex: 1, alignItems: 'center', justifyContent: 'flex-start' },
  kaabaEmoji: { fontSize: 28, marginTop: -4 },
  needleDown: { flex: 1, width: 4, backgroundColor: colors.border, borderRadius: 2 },
  infoCard: { width: '100%', backgroundColor: colors.bgCard, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, gap: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLabel: { fontSize: 13, color: colors.textMuted },
  infoValue: { fontSize: 13, color: colors.gold, fontWeight: '600' },
  note: { fontSize: 12, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
});
