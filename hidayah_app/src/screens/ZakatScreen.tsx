import React, { useEffect, useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius } from '../theme';

// Approximate live spot prices. Users can edit the nisab basis below
// to plug in today's exact gold/silver prices for their currency.
const NISAB_GOLD_GRAMS = 87.48;   // 7.5 tola of gold (~85g, commonly rounded to 87.48)
const NISAB_SILVER_GRAMS = 612.36; // 52.5 tola of silver (~595g, commonly rounded to 612.36)

const ZAKAT_RATE = 0.025; // 2.5%

const CURRENCIES = ['USD', 'EUR', 'GBP', 'PKR', 'INR', 'SAR', 'AED', 'MYR', 'IDR', 'TRY', 'EGP', 'BDT'];

interface ZakatState {
  currency: string;
  goldPricePerGram: string;   // live spot in chosen currency, per gram
  silverPricePerGram: string;
  cash: string;
  savings: string;
  goldGrams: string;          // jewelry / bars in grams
  silverGrams: string;
  investments: string;        // shares, mutual funds at market value
  business: string;           // tradable inventory
  receivables: string;        // money owed TO you (reasonably collectible)
  debts: string;              // money YOU owe (due within the year)
  nisabBasis: 'silver' | 'gold';
}

const DEFAULT_STATE: ZakatState = {
  currency: 'USD', goldPricePerGram: '75', silverPricePerGram: '0.95',
  cash: '', savings: '', goldGrams: '', silverGrams: '',
  investments: '', business: '', receivables: '', debts: '',
  nisabBasis: 'silver',
};

const STORAGE_KEY = 'zakat_state';

function toNum(s: string): number { const n = parseFloat(s); return isNaN(n) ? 0 : n; }

function fmt(n: number, currency: string): string {
  return `${currency} ${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

export default function ZakatScreen({ navigation }: any) {
  const [state, setState] = useState<ZakatState>(DEFAULT_STATE);

  useEffect(() => {
    (async () => {
      try {
        const s = await AsyncStorage.getItem(STORAGE_KEY);
        if (s) setState({ ...DEFAULT_STATE, ...JSON.parse(s) });
      } catch {}
    })();
  }, []);

  function update<K extends keyof ZakatState>(k: K, v: ZakatState[K]) {
    const next = { ...state, [k]: v };
    setState(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  }

  const { totalWealth, nisabValue, zakatDue, eligible, breakdown } = useMemo(() => {
    const goldVal = toNum(state.goldGrams) * toNum(state.goldPricePerGram);
    const silverVal = toNum(state.silverGrams) * toNum(state.silverPricePerGram);
    const breakdown = [
      { label: 'Cash on hand', value: toNum(state.cash) },
      { label: 'Bank savings', value: toNum(state.savings) },
      { label: 'Gold value', value: goldVal },
      { label: 'Silver value', value: silverVal },
      { label: 'Investments', value: toNum(state.investments) },
      { label: 'Business inventory', value: toNum(state.business) },
      { label: 'Receivables', value: toNum(state.receivables) },
      { label: 'Less: debts due', value: -toNum(state.debts) },
    ];
    const totalWealth = breakdown.reduce((sum, b) => sum + b.value, 0);
    const nisabValue = state.nisabBasis === 'silver'
      ? NISAB_SILVER_GRAMS * toNum(state.silverPricePerGram)
      : NISAB_GOLD_GRAMS * toNum(state.goldPricePerGram);
    const eligible = totalWealth >= nisabValue && totalWealth > 0;
    const zakatDue = eligible ? totalWealth * ZAKAT_RATE : 0;
    return { totalWealth, nisabValue, zakatDue, eligible, breakdown };
  }, [state]);

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Zakat Calculator</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            {/* Result card */}
            <View style={[styles.resultCard, eligible && styles.resultCardOk]}>
              <Text style={styles.resultLabel}>Zakat Due</Text>
              <Text style={[styles.resultValue, eligible && styles.resultValueOk]}>
                {fmt(zakatDue, state.currency)}
              </Text>
              <Text style={styles.resultMeta}>
                Total wealth: {fmt(totalWealth, state.currency)}{'\n'}
                Nisab ({state.nisabBasis}): {fmt(nisabValue, state.currency)}
              </Text>
              <Text style={styles.resultHint}>
                {eligible
                  ? `Your wealth exceeds the nisab — 2.5% (Zakat) is due if you've held it for a full lunar year (hawl).`
                  : totalWealth > 0
                    ? `Your wealth is below the ${state.nisabBasis} nisab. No Zakat is obligatory this year.`
                    : 'Enter your wealth below to calculate.'}
              </Text>
            </View>

            {/* Currency + nisab basis */}
            <Text style={styles.sectionLabel}>Currency</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} style={{ flexGrow: 0, maxHeight: 40 }}>
              {CURRENCIES.map(c => (
                <TouchableOpacity
                  key={c}
                  style={[styles.chip, state.currency === c && styles.chipActive]}
                  onPress={() => update('currency', c)}
                >
                  <Text style={[styles.chipText, state.currency === c && styles.chipTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Nisab basis</Text>
            <Text style={styles.sectionHint}>
              Most scholars recommend the silver nisab (~612g silver) because it benefits more recipients.
              Gold nisab (~87.5g gold) results in a higher threshold.
            </Text>
            <View style={styles.nisabRow}>
              {(['silver', 'gold'] as const).map(b => (
                <TouchableOpacity
                  key={b}
                  style={[styles.nisabBtn, state.nisabBasis === b && styles.nisabBtnActive]}
                  onPress={() => update('nisabBasis', b)}
                >
                  <Text style={[styles.nisabText, state.nisabBasis === b && styles.nisabTextActive]}>
                    {b === 'silver' ? '🥈 Silver (612g)' : '🥇 Gold (87.5g)'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Spot prices */}
            <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Today's spot price per gram ({state.currency})</Text>
            <View style={styles.row2}>
              <Field label="Gold" value={state.goldPricePerGram} onChangeText={v => update('goldPricePerGram', v)} />
              <Field label="Silver" value={state.silverPricePerGram} onChangeText={v => update('silverPricePerGram', v)} />
            </View>

            {/* Assets */}
            <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Assets</Text>
            <Field label="Cash on hand" value={state.cash} onChangeText={v => update('cash', v)} prefix={state.currency} />
            <Field label="Bank savings & accounts" value={state.savings} onChangeText={v => update('savings', v)} prefix={state.currency} />
            <Field label="Gold (grams)" value={state.goldGrams} onChangeText={v => update('goldGrams', v)} prefix="g" />
            <Field label="Silver (grams)" value={state.silverGrams} onChangeText={v => update('silverGrams', v)} prefix="g" />
            <Field label="Investments / shares (market value)" value={state.investments} onChangeText={v => update('investments', v)} prefix={state.currency} />
            <Field label="Business inventory (resale value)" value={state.business} onChangeText={v => update('business', v)} prefix={state.currency} />
            <Field label="Money owed TO you (collectible)" value={state.receivables} onChangeText={v => update('receivables', v)} prefix={state.currency} />

            <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Liabilities</Text>
            <Field label="Debts YOU owe (due within 1 year)" value={state.debts} onChangeText={v => update('debts', v)} prefix={state.currency} />

            {/* Breakdown */}
            <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Breakdown</Text>
            <View style={styles.breakdownCard}>
              {breakdown.map((b, i) => (
                <View key={i} style={[styles.breakdownRow, i < breakdown.length - 1 && styles.breakdownDivider]}>
                  <Text style={styles.breakdownLabel}>{b.label}</Text>
                  <Text style={[styles.breakdownValue, b.value < 0 && { color: '#E85A8B' }]}>
                    {fmt(b.value, state.currency)}
                  </Text>
                </View>
              ))}
              <View style={[styles.breakdownRow, styles.breakdownTotal]}>
                <Text style={styles.breakdownTotalLabel}>Total wealth</Text>
                <Text style={styles.breakdownTotalValue}>{fmt(totalWealth, state.currency)}</Text>
              </View>
            </View>

            <Text style={styles.disclaimer}>
              This calculator is a guideline. For complex cases (mixed business assets, agricultural produce,
              livestock, retirement accounts), consult a qualified scholar. Hidayah does not provide a
              binding fatwa.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function Field({ label, value, onChangeText, prefix }: any) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldRow}>
        {prefix && <Text style={styles.fieldPrefix}>{prefix}</Text>}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder="0"
          placeholderTextColor={colors.textMuted}
          keyboardType="decimal-pad"
        />
      </View>
    </View>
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
  resultCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.lg, marginBottom: spacing.lg, gap: 6,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center',
  },
  resultCardOk: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  resultLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', letterSpacing: 1 },
  resultValue: { fontSize: 36, fontWeight: '700', color: colors.textPrimary },
  resultValueOk: { color: colors.gold },
  resultMeta: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', lineHeight: 18 },
  resultHint: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginTop: 8, lineHeight: 18, fontStyle: 'italic' },
  sectionLabel: { fontSize: 11, color: colors.gold, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  sectionHint: { fontSize: 11, color: colors.textMuted, marginBottom: 8, lineHeight: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: radius.full, backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.gold + '22', borderColor: colors.gold },
  chipText: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  chipTextActive: { color: colors.gold },
  nisabRow: { flexDirection: 'row', gap: spacing.sm },
  nisabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', backgroundColor: colors.bgCard, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  nisabBtnActive: { borderColor: colors.gold, backgroundColor: colors.gold + '15' },
  nisabText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  nisabTextActive: { color: colors.gold },
  row2: { flexDirection: 'row', gap: spacing.sm },
  fieldWrap: { marginBottom: 10, flex: 1 },
  fieldLabel: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  fieldRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgInput, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 10 },
  fieldPrefix: { color: colors.textMuted, fontSize: 12, marginRight: 6 },
  input: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 10 },
  breakdownCard: { backgroundColor: colors.bgCard, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingVertical: 10 },
  breakdownDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  breakdownLabel: { fontSize: 13, color: colors.textSecondary },
  breakdownValue: { fontSize: 13, color: colors.textPrimary, fontWeight: '600' },
  breakdownTotal: { backgroundColor: colors.gold + '15', borderTopWidth: 1, borderTopColor: colors.gold + '55' },
  breakdownTotalLabel: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  breakdownTotalValue: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  disclaimer: { fontSize: 11, color: colors.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: spacing.md, lineHeight: 16 },
});
