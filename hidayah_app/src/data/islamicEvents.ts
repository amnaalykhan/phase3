// Hijri month names + key Islamic events.
// Event key format: "MM-DD" against the Hijri month/day.

export const HIJRI_MONTHS = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
];

export interface IslamicEvent {
  key: string;            // "MM-DD"
  title: string;
  short: string;          // shown inside calendar cell
  description: string;
  important?: boolean;
}

export const ISLAMIC_EVENTS: IslamicEvent[] = [
  { key: '01-01', title: 'Islamic New Year', short: 'New Year', description: 'Beginning of the Hijri year — a moment for reflection and renewed intention.', important: true },
  { key: '01-09', title: 'Eve of Ashura (Tasu\'a)', short: 'Tasu\'a', description: 'Recommended day of fasting before Ashura.' },
  { key: '01-10', title: 'Day of Ashura', short: 'Ashura', description: 'Day of fasting commemorating Allah\'s deliverance of Prophet Musa. Fasting expiates sins of the past year.', important: true },
  { key: '03-12', title: 'Mawlid an-Nabi ﷺ', short: 'Mawlid', description: 'Day commemorating the birth of the Prophet Muhammad ﷺ.', important: true },
  { key: '07-27', title: 'Laylat al-Mi\'raj', short: 'Mi\'raj', description: 'The night journey of the Prophet ﷺ from Makkah to Jerusalem and the ascension through the heavens.', important: true },
  { key: '08-15', title: 'Laylat al-Bara\'ah', short: 'Bara\'ah', description: 'Night of Forgiveness (mid-Sha\'ban) — a night of dua and remembrance.' },
  { key: '09-01', title: 'First of Ramadan', short: 'Ramadan', description: 'Start of the blessed month of fasting, recitation, and night prayer.', important: true },
  { key: '09-21', title: 'Laylat al-Qadr (likely)', short: 'Qadr?', description: 'The Night of Power is in the last 10 nights — most commonly the 21st, 23rd, 25th, 27th, or 29th.', important: true },
  { key: '09-23', title: 'Laylat al-Qadr (likely)', short: 'Qadr?', description: 'Among the most-recommended odd nights to seek the Night of Power.' },
  { key: '09-25', title: 'Laylat al-Qadr (likely)', short: 'Qadr?', description: 'Among the most-recommended odd nights to seek the Night of Power.' },
  { key: '09-27', title: 'Laylat al-Qadr', short: 'Qadr', description: 'Most commonly held to be the Night of Power — "better than a thousand months."', important: true },
  { key: '09-29', title: 'Laylat al-Qadr (likely)', short: 'Qadr?', description: 'Among the most-recommended odd nights to seek the Night of Power.' },
  { key: '10-01', title: 'Eid al-Fitr', short: 'Eid Fitr', description: 'Festival of Breaking the Fast — gratitude, charity (Zakat al-Fitr), and family.', important: true },
  { key: '12-08', title: 'Day of Tarwiyah', short: 'Tarwiyah', description: 'Pilgrims begin Hajj rites; Mina day.' },
  { key: '12-09', title: 'Day of Arafat', short: 'Arafat', description: 'The greatest day of Hajj. Fasting on this day (for non-pilgrims) expiates the sins of the past year and the year ahead.', important: true },
  { key: '12-10', title: 'Eid al-Adha', short: 'Eid Adha', description: 'Festival of Sacrifice — commemorating the willingness of Prophet Ibrahim. Qurbani is offered.', important: true },
  { key: '12-11', title: 'Day of Tashriq', short: 'Tashriq', description: 'Days of Tashriq (11–13 Dhul-Hijjah) — days of remembrance, eating, and drinking.' },
  { key: '12-12', title: 'Day of Tashriq', short: 'Tashriq', description: 'Days of Tashriq — continued celebration after Eid al-Adha.' },
  { key: '12-13', title: 'Day of Tashriq', short: 'Tashriq', description: 'Final day of Tashriq.' },
];

// Look up event for a given Hijri month (1-12) and day (1-30)
export function eventFor(month: number, day: number): IslamicEvent | undefined {
  const key = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return ISLAMIC_EVENTS.find(e => e.key === key);
}
