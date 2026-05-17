import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { api } from '../api';

export default function ProfileScreen({ navigation }: any) {
  const [stats, setStats] = useState<any>(null);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [streak, setStreak] = useState(7);

  useEffect(() => { loadStats(); }, []);

  async function loadStats() {
    try {
      const data = await api.getStats();
      setStats(data);
    } catch {}
  }

  const menuItems = [
    { icon: 'notifications-outline', label: 'Daily Reminders', action: () => setDailyReminder(!dailyReminder), toggle: true, toggleValue: dailyReminder, onToggle: setDailyReminder },
    { icon: 'moon-outline', label: 'Prayer Reminders', action: () => setNotifEnabled(!notifEnabled), toggle: true, toggleValue: notifEnabled, onToggle: setNotifEnabled },
    { icon: 'language-outline', label: 'Language', action: () => {} },
    { icon: 'shield-outline', label: 'Privacy & Data', action: () => {} },
    { icon: 'information-circle-outline', label: 'About Hidayah AI', action: () => {} },
    { icon: 'heart-outline', label: 'Support the Mission', action: () => {} },
  ];

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Profile header */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>🌙</Text>
            </View>
            <Text style={styles.profileName}>Believer</Text>
            <Text style={styles.profileTagline}>Seeking guidance, one day at a time.</Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>🔥 {streak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>💬 12</Text>
                <Text style={styles.statLabel}>Sessions</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>📖 48</Text>
                <Text style={styles.statLabel}>Verses Read</Text>
              </View>
            </View>
          </View>

          {/* Spiritual journey */}
          <View style={styles.journeyCard}>
            <View style={styles.journeyHeader}>
              <Text style={styles.journeyTitle}>Your Spiritual Journey</Text>
              <Text style={styles.journeySubtitle}>Keep going — every step counts. 🌿</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '65%' }]} />
            </View>
            <Text style={styles.progressText}>65% toward your weekly goal</Text>
          </View>

          {/* Database stats */}
          {stats && (
            <View style={styles.dbCard}>
              <Text style={styles.dbTitle}>Islamic Knowledge Base</Text>
              <View style={styles.dbStats}>
                <View style={styles.dbStat}>
                  <Text style={styles.dbStatNum}>{stats.total_verses?.toLocaleString()}</Text>
                  <Text style={styles.dbStatLabel}>Verses</Text>
                </View>
                <View style={styles.dbStat}>
                  <Text style={styles.dbStatNum}>{stats.total_surahs}</Text>
                  <Text style={styles.dbStatLabel}>Surahs</Text>
                </View>
                <View style={styles.dbStat}>
                  <Text style={styles.dbStatNum}>{stats.total_emotions}</Text>
                  <Text style={styles.dbStatLabel}>Emotions</Text>
                </View>
              </View>
            </View>
          )}

          {/* Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings</Text>
            {menuItems.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.menuItem, i === menuItems.length - 1 && styles.menuItemLast]}
                onPress={item.action}
                activeOpacity={item.toggle ? 1 : 0.7}
              >
                <Ionicons name={item.icon as any} size={20} color={colors.gold} style={{ marginRight: spacing.sm }} />
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.toggle ? (
                  <Switch
                    value={item.toggleValue}
                    onValueChange={item.onToggle}
                    trackColor={{ false: colors.bgHighlight, true: '#1A5A2A' }}
                    thumbColor={item.toggleValue ? colors.gold : colors.textMuted}
                  />
                ) : (
                  <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Trust badges */}
          <View style={styles.trustRow}>
            {['🔒 Authentic Sources', '🔒 Private & Secure', '🌍 Multi-language'].map((badge, i) => (
              <View key={i} style={styles.trustBadge}>
                <Text style={styles.trustBadgeText}>{badge}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.footer}>
            Made with 💚 for the Ummah{'\n'}
            May this app bring peace and guidance to millions.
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
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 40 },

  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#1A3A25',
    borderWidth: 2, borderColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarEmoji: { fontSize: 38 },
  profileName: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  profileTagline: { fontSize: 13, color: colors.textSecondary, marginTop: 4, marginBottom: spacing.lg },

  statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, height: 30, backgroundColor: colors.border },

  journeyCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  journeyHeader: { marginBottom: spacing.sm },
  journeyTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  journeySubtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  progressBar: {
    height: 6, backgroundColor: colors.bgHighlight,
    borderRadius: 3, overflow: 'hidden', marginBottom: 6,
  },
  progressFill: { height: '100%', backgroundColor: colors.gold, borderRadius: 3 },
  progressText: { fontSize: 11, color: colors.textMuted },

  dbCard: {
    backgroundColor: '#152E1F',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: '#1E4A2F',
  },
  dbTitle: { fontSize: 12, color: colors.gold, fontWeight: '600', marginBottom: spacing.sm },
  dbStats: { flexDirection: 'row', justifyContent: 'space-around' },
  dbStat: { alignItems: 'center' },
  dbStatNum: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  dbStatLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2 },

  section: { marginBottom: spacing.lg },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    borderTopLeftRadius: 0,
  },
  menuItemLast: { borderBottomWidth: 0 },
  menuLabel: { flex: 1, fontSize: 14, color: colors.textPrimary },

  trustRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  trustBadge: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trustBadgeText: { fontSize: 10, color: colors.textSecondary },

  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
});
