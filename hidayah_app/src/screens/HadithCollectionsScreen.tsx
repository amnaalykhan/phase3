import React from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { HADITH_COLLECTIONS, HadithCollection } from '../data/hadithCollections';

export default function HadithCollectionsScreen({ navigation }: any) {
  const renderItem = ({ item }: { item: HadithCollection }) => (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: item.color }]}
      onPress={() => navigation.navigate('HadithBooks', { collection: item })}
      activeOpacity={0.85}
    >
      <View style={[styles.iconWrap, { backgroundColor: item.color + '22', borderColor: item.color + '55' }]}>
        <Text style={styles.icon}>📜</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={[styles.count, { color: item.color }]}>{item.totalHadiths.toLocaleString()}</Text>
        </View>
        <Text style={styles.arabicName}>{item.arabicName}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Hadith Collections</Text>
            <Text style={styles.headerSub}>The Six Books + foundational works</Text>
          </View>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            🌿 Tap a collection to browse books and individual hadiths. Sourced from
            sunnah.com — the same data Muslim Pro and Islam 360 use.
          </Text>
        </View>

        <FlatList
          style={{ flex: 1 }}
          data={HADITH_COLLECTIONS}
          keyExtractor={c => c.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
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
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  banner: {
    marginHorizontal: spacing.md, marginBottom: spacing.sm,
    padding: spacing.sm + 2, borderRadius: radius.md,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.gold + '44',
  },
  bannerText: { fontSize: 11, color: colors.textSecondary, lineHeight: 18 },
  list: { paddingHorizontal: spacing.md, paddingBottom: 24 },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, marginBottom: 10,
    borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3,
  },
  iconWrap: {
    width: 44, height: 44, borderRadius: 22, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  icon: { fontSize: 22 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, flex: 1 },
  count: { fontSize: 12, fontWeight: '700' },
  arabicName: { fontSize: 16, color: colors.textArabic, marginTop: 2 },
  description: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
});
