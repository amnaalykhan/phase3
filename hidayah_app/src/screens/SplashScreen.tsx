import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Animated, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }: any) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const subtitleFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      ]),
      Animated.timing(subtitleFade, { toValue: 1, duration: 700, delay: 300, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Main');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={['#061410', '#0A1F12', '#122A19']} style={styles.container}>
      {/* Decorative stars */}
      {[...Array(20)].map((_, i) => (
        <View
          key={i}
          style={[
            styles.star,
            {
              top: Math.random() * height * 0.7,
              left: Math.random() * width,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              opacity: Math.random() * 0.6 + 0.2,
            },
          ]}
        />
      ))}

      {/* Mosque silhouette */}
      <View style={styles.mosqueContainer}>
        <Text style={styles.mosqueEmoji}>🕌</Text>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        {/* Logo */}
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>📖</Text>
        </View>

        <Text style={styles.appName}>Hidayah AI</Text>

        <Animated.View style={{ opacity: subtitleFade }}>
          <Text style={styles.tagline}>Guidance for your heart{'\n'}in every moment.</Text>

          <View style={styles.divider} />

          <Text style={styles.hadith}>
            "Verily, with hardship comes ease."
          </Text>
          <Text style={styles.hadithRef}>— Qur'an 94:5</Text>
        </Animated.View>
      </Animated.View>

      {/* Bottom glow */}
      <View style={styles.bottomGlow} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 99,
  },
  mosqueContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    opacity: 0.15,
  },
  mosqueEmoji: {
    fontSize: 180,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1A3A25',
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.gold,
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
  },
  logoIcon: {
    fontSize: 42,
  },
  appName: {
    fontSize: 38,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  tagline: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.4,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  hadith: {
    fontSize: 13,
    color: colors.gold,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.85,
  },
  hadithRef: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  bottomGlow: {
    position: 'absolute',
    bottom: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.gold,
    opacity: 0.04,
  },
});
