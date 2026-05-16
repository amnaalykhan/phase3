import React, { useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { HIJRI_MONTHS, eventFor, IslamicEvent } from '../data/islamicEvents';

type HijriParts = { year: number; month: number; day: number };

function getHijri(date: Date): HijriParts {
  // Built-in Intl Islamic calendar; works on modern web + iOS + Android.
  const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    day: 'numeric', month: 'numeric', year: 'numeric',
  });
  const parts = fmt.formatToParts(date);
  const get = (t: string) => parts.find(p => p.type === t)?.value || '0';
  // year value may include "AH" suffix; strip non-digits.
  const year = parseInt(get('year').replace(/\D/g, ''), 10) || 0;
  return { year, month: parseInt(get('month'), 10), day: parseInt(get('day'), 10) };
}

// Find the first Gregorian date that has the target Hijri (year, month, day=1).
// Walks the calendar — slow per call but bounded and only run on month change.
function gregorianForHijriMonthStart(year: number, month: number): Date {
  // Approximate: 1 Hijri year ≈ 354.36 days; epoch 1 Muharram 1 AH ≈ 16 July 622 CE.
  const approxDays = (year - 1) * 354.367 + (month - 1) * 29.53;
  const approx = new Date(622, 6, 16 + Math.round(approxDays));
  // Walk ±20 days to find day=1 of target month.
  for (let offset = -20; offset <= 20; offset++) {
    const probe = new Date(approx.getTime() + offset * 86400000);
    const h = getHijri(probe);
    if (h.year === year && h.month === month && h.day === 1) return probe;
  }
  return approx;
}

function daysInHijriMonth(year: number, month: number): number {
  const start = gregorianForHijriMonthStart(year, month);
  // count forward until hijri month changes
  for (let i = 28; i <= 31; i++) {
    const probe = new Date(start.getTime() + i * 86400000);
    const h = getHijri(probe);
    if (h.month !== month) return i;
  }
  return 30;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function HijriCalendarScreen({ navigation }: any) {
  const todayHijri = useMemo(() => getHijri(new Date()), []);
  const [year, setYear] = useState(todayHijri.year);
  const [month, setMonth] = useState(todayHijri.month);
  const [selectedEvent, setSelectedEvent] = useState<IslamicEvent | null>(null);

  const monthStart = useMemo(() => gregorianForHijriMonthStart(year, month), [year, month]);
  const days = useMemo(() => daysInHijriMonth(year, month), [year, month]);
  const leadingBlanks = monthStart.getDay(); // 0 = Sunday

  const cells: (number | null)[] = [
    ...Array(leadingBlanks).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  // pad to multiple of 7
  while (cells.length % 7 !== 0) cells.push(null);

  function prevMonth() {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }
  function jumpToday() {
    setYear(todayHijri.year);
    setMonth(todayHijri.month);
  }

  const monthEvents = (function () {
    const list: { day: number; event: IslamicEvent }[] = [];
    for (let d = 1; d <= days; d++) {
      const e = eventFor(month, d);
      if (e) list.push({ day: d, event: e });
    }
    return list;
  })();

  return (
    <LinearGradient colors={['#0A1F12', '#0D2818']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Hijri Calendar</Text>
          <TouchableOpacity onPress={jumpToday} style={styles.todayBtn}>
            <Text style={styles.todayText}>Today</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Today badge */}
          <View style={styles.todayCard}>
            <Text style={styles.todayLabel}>TODAY</Text>
            <Text style={styles.todayHijri}>
              {todayHijri.day} {HIJRI_MONTHS[todayHijri.month - 1]} {todayHijri.year} AH
            </Text>
            <Text style={styles.todayGreg}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </Text>
          </View>

          <Text style={styles.legend}>
            <Text style={styles.legendHijri}>Hijri</Text>
            {'   ·   '}
            <Text style={styles.legendGreg}>Gregorian</Text>
            {'   ·   '}
            <Text style={styles.legendEvent}>Event</Text>
          </Text>

          {/* Month nav */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={prevMonth} style={styles.navBtn}>
              <Ionicons name="chevron-back" size={20} color={colors.gold} />
            </TouchableOpacity>
            <View style={styles.monthCenter}>
              <Text style={styles.monthTitle}>{HIJRI_MONTHS[month - 1]}</Text>
              <Text style={styles.monthYear}>{year} AH</Text>
            </View>
            <TouchableOpacity onPress={nextMonth} style={styles.navBtn}>
              <Ionicons name="chevron-forward" size={20} color={colors.gold} />
            </TouchableOpacity>
          </View>

          {/* Weekday header */}
          <View style={styles.weekdayRow}>
            {WEEKDAYS.map((w, i) => (
              <Text key={i} style={styles.weekdayText}>{w}</Text>
            ))}
          </View>

          {/* Grid */}
          <View style={styles.grid}>
            {cells.map((d, i) => {
              if (d === null) return <View key={i} style={styles.cellEmpty} />;
              const event = eventFor(month, d);
              const isToday =
                d === todayHijri.day && month === todayHijri.month && year === todayHijri.year;
              // Gregorian date for this Hijri day
              const greg = new Date(monthStart.getTime() + (d - 1) * 86400000);
              const gregDay = greg.getDate();
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.cell,
                    event && styles.cellEvent,
                    event?.important && styles.cellImportant,
                    isToday && styles.cellToday,
                  ]}
                  onPress={() => event && setSelectedEvent(event)}
                  disabled={!event}
                  activeOpacity={event ? 0.6 : 1}
                >
                  <Text style={[
                    styles.cellHijri,
                    event && styles.cellHijriEvent,
                    isToday && styles.cellHijriToday,
                  ]}>{d}</Text>
                  <Text style={[
                    styles.cellGreg,
                    isToday && styles.cellGregToday,
                  ]}>{gregDay}</Text>
                  {event && (
                    <Text
                      style={[
                        styles.cellEventLabel,
                        event.important && styles.cellEventLabelImportant,
                        isToday && styles.cellEventLabelToday,
                      ]}
                      numberOfLines={1}
                    >
                      {event.short}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Gregorian month context */}
          <Text style={styles.gregContext}>
            ≈ {monthStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            {' – '}
            {new Date(monthStart.getTime() + (days - 1) * 86400000).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </Text>

          {/* Events list for this month */}
          {monthEvents.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Events this month</Text>
              {monthEvents.map(({ day, event }) => (
                <TouchableOpacity
                  key={`${day}-${event.key}`}
                  style={[styles.eventCard, event.important && styles.eventCardImportant]}
                  onPress={() => setSelectedEvent(event)}
                  activeOpacity={0.8}
                >
                  <View style={styles.eventDay}>
                    <Text style={styles.eventDayNum}>{day}</Text>
                    <Text style={styles.eventDayMonth}>{HIJRI_MONTHS[month - 1].slice(0, 3)}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventDesc} numberOfLines={2}>{event.description}</Text>
                  </View>
                  {event.important && <Text style={styles.star}>★</Text>}
                </TouchableOpacity>
              ))}
            </>
          )}
        </ScrollView>

        {/* Event detail modal */}
        <Modal visible={!!selectedEvent} animationType="fade" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <TouchableOpacity onPress={() => setSelectedEvent(null)} style={styles.closeBtn}>
                <Ionicons name="close" size={20} color={colors.textPrimary} />
              </TouchableOpacity>
              {selectedEvent && (() => {
                const day = parseInt(selectedEvent.key.split('-')[1], 10);
                const greg = new Date(monthStart.getTime() + (day - 1) * 86400000);
                return (
                  <>
                    {selectedEvent.important && <Text style={styles.modalStar}>★</Text>}
                    <Text style={styles.modalTitle}>{selectedEvent.title}</Text>
                    <Text style={styles.modalDate}>
                      {day} {HIJRI_MONTHS[month - 1]} {year} AH
                    </Text>
                    <Text style={styles.modalGreg}>
                      {greg.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </Text>
                    <Text style={styles.modalDesc}>{selectedEvent.description}</Text>
                  </>
                );
              })()}
            </View>
          </View>
        </Modal>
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
  todayBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1, borderColor: colors.gold + '55' },
  todayText: { fontSize: 12, color: colors.gold, fontWeight: '700' },
  scroll: { paddingHorizontal: spacing.md, paddingBottom: 32 },
  todayCard: {
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.md, alignItems: 'center', gap: 4, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  todayLabel: { fontSize: 10, color: colors.gold, fontWeight: '700', letterSpacing: 1 },
  todayHijri: { fontSize: 20, color: colors.textPrimary, fontWeight: '700' },
  todayGreg: { fontSize: 12, color: colors.textMuted },
  monthNav: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.bgCard, borderRadius: radius.lg,
    padding: spacing.sm, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  navBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  monthCenter: { alignItems: 'center' },
  monthTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  monthYear: { fontSize: 11, color: colors.textMuted },
  weekdayRow: { flexDirection: 'row', marginBottom: 4 },
  weekdayText: { flex: 1, textAlign: 'center', fontSize: 10, color: colors.textMuted, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.md },
  cell: {
    width: `${100 / 7}%`, minHeight: 64,
    alignItems: 'center', justifyContent: 'flex-start',
    borderRadius: radius.sm, paddingVertical: 6, paddingHorizontal: 2,
  },
  cellEmpty: { width: `${100 / 7}%`, minHeight: 64 },
  cellEvent: { backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border },
  cellImportant: { borderColor: colors.gold + '88', backgroundColor: colors.gold + '15' },
  cellToday: { backgroundColor: colors.gold, borderColor: colors.gold },
  cellHijri: { fontSize: 15, color: colors.textPrimary, fontWeight: '700', lineHeight: 18 },
  cellHijriEvent: { color: colors.textPrimary },
  cellHijriToday: { color: colors.bg },
  cellGreg: { fontSize: 9, color: colors.textMuted, marginTop: 1 },
  cellGregToday: { color: colors.bg + 'AA' },
  cellEventLabel: {
    fontSize: 9, color: colors.textSecondary, marginTop: 2,
    textAlign: 'center', fontWeight: '600',
  },
  cellEventLabelImportant: { color: colors.gold },
  cellEventLabelToday: { color: colors.bg },
  legend: {
    textAlign: 'center', fontSize: 10, color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  legendHijri: { color: colors.textPrimary, fontWeight: '700' },
  legendGreg: { color: colors.textMuted },
  legendEvent: { color: colors.gold, fontWeight: '700' },
  gregContext: {
    textAlign: 'center', fontSize: 11, color: colors.textMuted,
    fontStyle: 'italic', marginTop: 4, marginBottom: spacing.sm,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.sm, marginTop: spacing.sm },
  eventCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.sm + 2, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  eventCardImportant: { borderColor: colors.gold + '55' },
  eventDay: {
    width: 44, alignItems: 'center',
    backgroundColor: colors.gold + '22', borderRadius: radius.md,
    paddingVertical: 6,
  },
  eventDayNum: { fontSize: 16, fontWeight: '700', color: colors.gold },
  eventDayMonth: { fontSize: 9, color: colors.gold },
  eventTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  eventDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  star: { color: colors.gold, fontSize: 18 },
  modalOverlay: { flex: 1, backgroundColor: '#000000CC', alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  modalBox: {
    width: '100%', maxWidth: 420, backgroundColor: '#0D2015',
    borderRadius: radius.xl, padding: spacing.lg, gap: 8,
    borderWidth: 1, borderColor: colors.gold + '55',
  },
  closeBtn: { position: 'absolute', top: 8, right: 8, padding: 8, zIndex: 1 },
  modalStar: { color: colors.gold, fontSize: 22 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  modalDate: { fontSize: 13, color: colors.gold, fontWeight: '700' },
  modalGreg: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  modalDesc: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, marginTop: 6 },
});
