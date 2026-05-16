export interface HajjStep {
  id: string;
  day: string;
  title: string;
  icon: string;
  description: string;
  actions: string[];
  dua?: string;
  tip?: string;
}

// ─── HAJJ STEPS ──────────────────────────────────────────────────────────────

export const HAJJ_STEPS: HajjStep[] = [
  {
    id: "hajj-1",
    day: "Before Departure",
    title: "Preparation and Intention",
    icon: "📋",
    description:
      "Hajj begins well before arriving in Makkah — with sincere intention, settling of debts, seeking forgiveness from those you have wronged, and preparing physically and spiritually. Ensure all financial obligations are settled and travel documents are in order.",
    actions: [
      "Make a sincere intention (niyyah) for Hajj solely for the sake of Allah",
      "Settle all debts and make a will if necessary before departing",
      "Seek forgiveness from family, friends, and anyone you may have wronged",
      "Learn the rites of Hajj thoroughly before travel",
      "Pack essential ihram garments (two white unstitched sheets for men) and a prayer mat",
    ],
    dua: "اللَّهُمَّ إِنِّي أُرِيدُ الْحَجَّ فَيَسِّرْهُ لِي وَتَقَبَّلْهُ مِنِّي — Allahumma inni uridul-hajja fa yassirhu li wa taqabbalhu minni (O Allah, I intend to perform Hajj, so make it easy for me and accept it from me.)",
    tip: "Attend a Hajj preparation course in your country before departure — many organisations offer free classes covering all rites in detail.",
  },
  {
    id: "hajj-2",
    day: "Day 0 — Arrival",
    title: "Entering Ihram at the Miqat",
    icon: "🕌",
    description:
      "Ihram is entered at one of the designated stations (Miqat) before approaching Makkah. Pilgrims performing Hajj al-Ifrad or Hajj al-Qiran enter ihram here and do not remove it until the Day of Sacrifice. Those performing Hajj al-Tamattu' will have exited ihram after Umrah and will re-enter it on the 8th of Dhul Hijjah.",
    actions: [
      "Perform a full ritual bath (ghusl) and apply perfume to the body before wearing ihram (not to the ihram itself)",
      "Men wear two unstitched white sheets (izar and rida'); women wear modest regular clothing covering everything except face and hands",
      "Perform two rak'ahs of Sunnah prayer with the intention of entering ihram",
      "Make the intention (niyyah): 'Labbayk Allahumma Hajjan' (Here I am, O Allah, for Hajj)",
      "Begin reciting the Talbiyah continuously",
    ],
    dua: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ — Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni'mata laka wal-mulk, la sharika lak. (Here I am O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace and sovereignty belong to You. You have no partner.)",
    tip: "Once in ihram, avoid all prohibitions: cutting hair or nails, using scented products, sexual relations, hunting, or quarrelling. Men must avoid stitched clothing.",
  },
  {
    id: "hajj-3",
    day: "Days 1–7 (Before 8th Dhul Hijjah)",
    title: "Arrival Tawaf (Tawaf al-Qudum)",
    icon: "🕋",
    description:
      "Upon arriving in Makkah, pilgrims performing Hajj al-Ifrad or Hajj al-Qiran perform the Arrival Tawaf (Tawaf al-Qudum) as a welcoming act. This is a sunnah tawaf, not obligatory. Pilgrims performing Hajj al-Tamattu' will have already performed Umrah and rested.",
    actions: [
      "Enter Masjid al-Haram with your right foot and recite the dua for entering the mosque",
      "Proceed to the Ka'bah and begin Tawaf at the Black Stone (Hajar al-Aswad), facing it and saying 'Bismillah, Allahu Akbar'",
      "Complete 7 circuits (shawt) around the Ka'bah in a counter-clockwise direction",
      "Men perform raml (hastened walking) in the first three circuits of the Arrival Tawaf",
      "After completing 7 circuits, pray two rak'ahs behind Maqam Ibrahim if possible",
      "Drink Zamzam water and make dua",
    ],
    dua: "اللَّهُمَّ إِنَّ هَذَا الْبَيْتَ بَيْتُكَ وَالْحَرَمَ حَرَمُكَ — Allahumma inna hadhal-bayta baytuka wal-harama haramuka (O Allah, this House is Your House and this sanctuary is Your sanctuary.)",
    tip: "Keep your right shoulder uncovered (idtiba') throughout Tawaf al-Qudum if you are male. Cover it again after completing the two rak'ahs at Maqam Ibrahim.",
  },
  {
    id: "hajj-4",
    day: "8th Dhul Hijjah — Day of Tarwiyah",
    title: "Departure to Mina",
    icon: "⛺",
    description:
      "The 8th of Dhul Hijjah marks the official beginning of the Hajj rites. Pilgrims enter or reaffirm ihram (for Tamattu' pilgrims) and travel to Mina, the tent city a few kilometres from Makkah, where they will spend the day and night. This day is known as Yawm al-Tarwiyah.",
    actions: [
      "Tamattu' pilgrims: re-enter ihram at your place of stay in Makkah with niyyah for Hajj",
      "Recite the Talbiyah continuously throughout the day",
      "Travel to Mina and locate your designated tent",
      "Pray Dhuhr, Asr, Maghrib, Isha, and Fajr in Mina — shortening (qasr) four-rak'ah prayers to two without combining them",
      "Spend the night in Mina in worship, dhikr, and rest in preparation for Arafat",
    ],
    dua: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ — Continue reciting the Talbiyah frequently",
    tip: "Mina is extremely crowded. Memorise your tent number, camp number, and block colour. Keep your group together and carry a charged phone with emergency contacts saved.",
  },
  {
    id: "hajj-5",
    day: "9th Dhul Hijjah — Day of Arafat",
    title: "Standing at Arafat (Wuquf)",
    icon: "🌄",
    description:
      "The Standing at Arafat (Wuquf) is the single most important rite of Hajj — the Prophet ﷺ said 'Hajj is Arafat.' Every pilgrim must be present within the boundaries of Arafat from Dhuhr time until after sunset on the 9th of Dhul Hijjah. Missing this standing invalidates the entire Hajj.",
    actions: [
      "After Fajr in Mina, travel to Arafat — ensure you are within the Arafat boundaries (not just on the outskirts)",
      "Pray Dhuhr and Asr combined and shortened at Dhuhr time upon arrival",
      "Engage in constant dua, dhikr, Qur'an recitation, and istighfar throughout the afternoon",
      "Face the Qiblah and raise your hands in dua — this is the greatest day for accepted supplications",
      "Remain in Arafat until after sunset — do not leave before the sun sets",
      "After sunset, depart calmly to Muzdalifah reciting Talbiyah",
    ],
    dua: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ — The best dua on the Day of Arafat (Tirmidhi 3585)",
    tip: "The Day of Arafat is the greatest day of the year. Write a personal list of duas in your own language and bring it — pour your heart out to Allah. Also fast this day if you are not performing Hajj, as it expiates two years of sins.",
  },
  {
    id: "hajj-6",
    day: "Night of 9th–10th Dhul Hijjah",
    title: "Night in Muzdalifah",
    icon: "🌙",
    description:
      "After departing Arafat at sunset, pilgrims travel to Muzdalifah — an open plain between Arafat and Mina. Here, Maghrib and Isha are combined and prayed, and pilgrims spend the night under the open sky. Pebbles for stoning the Jamarat are collected here, and the night is spent in dhikr and rest.",
    actions: [
      "Arrive at Muzdalifah and pray Maghrib and Isha combined at Isha time",
      "Collect 49–70 small pebbles (chickpea-sized) for the Jamarat stoning over the coming days",
      "Sleep in the open air or wherever you find space — this hardship is itself an act of worship",
      "Pray Fajr at its time in Muzdalifah and engage in dhikr until just before sunrise",
      "The weak, elderly, women, and children may leave Muzdalifah after midnight",
      "Depart for Mina before sunrise",
    ],
    dua: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ — Continue Talbiyah until the first stoning at Jamarat al-Aqabah",
    tip: "The night in Muzdalifah can be cold. Bring a light blanket or sleeping bag. The pebbles do not have to be collected in Muzdalifah — they can be picked up at Mina — but Muzdalifah is traditional.",
  },
  {
    id: "hajj-7",
    day: "10th Dhul Hijjah — Eid al-Adha",
    title: "Stoning the Jamarat al-Aqabah",
    icon: "🪨",
    description:
      "The 10th of Dhul Hijjah is the Day of Sacrifice (Yawm al-Nahr) and Eid al-Adha. The first act is the stoning of the large Jamarat (al-Aqabah) only — a symbolic rejection of Shaytan following the tradition of Ibrahim ﷺ. This is followed by the animal sacrifice, shaving/cutting of hair, and finally the return Tawaf.",
    actions: [
      "Arrive at the Jamarat complex at Mina after departing Muzdalifah",
      "Stone Jamarat al-Aqabah (the large pillar) only with 7 pebbles, saying 'Allahu Akbar' with each throw",
      "Stop reciting the Talbiyah with the first pebble thrown at Jamarat al-Aqabah",
      "Arrange for the animal sacrifice (Hady) — this can be done through official channels in Makkah",
      "Perform Halq (shave the head completely) or Taqsir (shorten the hair by at least an inch) — shaving is more virtuous for men",
      "Remove ihram and change into regular clothes — most ihram restrictions are now lifted",
    ],
    dua: "اللَّهُ أَكْبَرُ — Allahu Akbar (say with each of the 7 pebbles thrown)",
    tip: "The order for the 10th is: Stoning → Sacrifice → Shaving → Tawaf al-Ifadah. However, if done out of order due to crowding or necessity, it is acceptable according to most scholars.",
  },
  {
    id: "hajj-8",
    day: "10th Dhul Hijjah",
    title: "Tawaf al-Ifadah (Main Hajj Tawaf)",
    icon: "🕋",
    description:
      "Tawaf al-Ifadah is the main, obligatory Tawaf of Hajj and one of its pillars — Hajj is incomplete without it. It is performed after the stoning on the 10th (or within the days of Tashriq). After this Tawaf, all remaining ihram restrictions are fully lifted, including marital relations.",
    actions: [
      "Travel from Mina to Masjid al-Haram in Makkah",
      "Perform 7 circuits of Tawaf al-Ifadah around the Ka'bah",
      "Pray two rak'ahs behind Maqam Ibrahim after completing the circuits",
      "Drink Zamzam water and make dua",
      "Perform Sa'i between Safa and Marwa — 7 times (obligatory for Tamattu' pilgrims; Ifrad/Qiran may have done it after arrival tawaf)",
      "Return to Mina before sunset to spend the nights of Tashriq",
    ],
    dua: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ — Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar (Qur'an 2:201 — recited at Multazam near the Ka'bah door)",
    tip: "Tawaf al-Ifadah can be delayed to the 11th or 12th of Dhul Hijjah if necessary due to crowds or health reasons, though it is best performed on the 10th.",
  },
  {
    id: "hajj-9",
    day: "11th & 12th Dhul Hijjah — Tashriq Days",
    title: "Stoning All Three Jamarat",
    icon: "🪨🪨🪨",
    description:
      "The 11th and 12th of Dhul Hijjah (and optionally the 13th) are the Days of Tashriq, spent in Mina. On each day, pilgrims stone all three Jamarat in order: the small (Jamarat al-Sughra), the medium (Jamarat al-Wusta), and the large (Jamarat al-Aqabah). Seven pebbles are thrown at each with takbir.",
    actions: [
      "Spend the nights of Tashriq in Mina — this is obligatory (wajib) according to the majority of scholars",
      "After Dhuhr on the 11th and 12th, stone Jamarat al-Sughra (small) with 7 pebbles",
      "Proceed to Jamarat al-Wusta (middle) and stone with 7 pebbles, then face Qiblah and make dua",
      "Proceed to Jamarat al-Aqabah (large) and stone with 7 pebbles",
      "Those departing on the 12th must leave Mina before sunset; those staying must also stone on the 13th",
      "Use the time in Mina between stonings for worship, dhikr, and reflection",
    ],
    dua: "اللَّهُ أَكْبَرُ — Allahu Akbar with each of the 7 pebbles at each Jamarat. After stoning Jamarat al-Sughra and Wusta, face Qiblah, raise hands, and make extended dua.",
    tip: "Stone all three Jamarat after Dhuhr time on the 11th and 12th — stoning before Dhuhr on these days is not valid. Keep track of your pebble counts carefully.",
  },
  {
    id: "hajj-10",
    day: "Before Leaving Makkah",
    title: "Tawaf al-Wada (Farewell Tawaf)",
    icon: "👋",
    description:
      "The Farewell Tawaf (Tawaf al-Wada') is the final obligatory act before leaving Makkah. It is wajib (obligatory) for most pilgrims. It should be the last act performed in Makkah before departing — one should not engage in buying and selling or lengthy activities after completing it.",
    actions: [
      "Return to Masjid al-Haram before departing Makkah",
      "Perform 7 circuits of Tawaf al-Wada'",
      "Pray two rak'ahs behind Maqam Ibrahim",
      "Go to the Zamzam well area and drink Zamzam water with intention and dua",
      "Proceed to the Multazam (between Hajar al-Aswad and the Ka'bah door) and hold it, making heartfelt dua",
      "Depart from Masjid al-Haram — it is recommended to walk backward while facing the Ka'bah until it is out of sight",
    ],
    dua: "اللَّهُمَّ إِنَّ هَذَا الْبَيْتَ بَيْتُكَ وَالْحَرَمَ حَرَمُكَ وَهَذَا أَمْنُكَ وَهَذَا عَبْدُكَ وَابْنُ عَبْدِكَ — O Allah, this House is Your House, this sanctuary is Your sanctuary, this security is Your security, and this is Your servant and the son of Your servant.",
    tip: "Women who are menstruating are exempt from Tawaf al-Wada' — they may depart without it. After Tawaf al-Wada', try to ensure your last act in the Haram is the Tawaf itself, not shopping.",
  },
  {
    id: "hajj-11",
    day: "After Hajj — Visit to Madinah",
    title: "Ziyarah to Madinah al-Munawwarah",
    icon: "🌹",
    description:
      "Visiting Madinah is highly recommended (sunnah) though not a rite of Hajj itself. The Prophet ﷺ said: 'Whoever visits me after my death is as if he visited me during my life.' Pilgrims pray in Masjid al-Nabawi and send salawat upon the Prophet ﷺ at his blessed grave.",
    actions: [
      "Visit Masjid al-Nabawi and pray 40 consecutive prayers there if possible (Arba'een)",
      "Send salawat upon the Prophet ﷺ at his noble grave in the Rawdah",
      "Visit the graves of Abu Bakr al-Siddiq and Umar ibn al-Khattab",
      "Visit Masjid Quba — praying two rak'ahs there earns the reward of Umrah",
      "Visit Jannat al-Baqi graveyard and make dua for the companions buried there",
      "Reflect on the history of the Prophet ﷺ in Madinah and renew your commitment to the Sunnah",
    ],
    dua: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ — Allahumma salli 'ala Muhammad wa 'ala ali Muhammad (Send blessings upon Muhammad and his family).",
    tip: "The Rawdah (the area between the Prophet's grave and his minbar) is described as a garden from the gardens of Paradise. Visit during off-peak hours — early morning or after Fajr — for a more serene experience.",
  },
];

// ─── UMRAH STEPS ─────────────────────────────────────────────────────────────

export const UMRAH_STEPS: HajjStep[] = [
  {
    id: "umrah-1",
    day: "Arrival",
    title: "Entering Ihram at the Miqat",
    icon: "🕌",
    description:
      "Umrah begins with entering the state of ihram at the designated Miqat station before approaching Makkah. The intention is made specifically for Umrah, and the Talbiyah is begun. All ihram restrictions take effect immediately upon making the intention.",
    actions: [
      "Perform a complete ghusl (ritual bath) before putting on ihram",
      "Men: wear two white unstitched sheets (izar for lower body, rida' for upper). Women: wear modest regular clothing covering everything except face and hands",
      "Apply perfume to the body only (not the ihram garment) before wearing ihram",
      "Pray two rak'ahs of Sunnah Ihram prayer and make the intention: 'Labbayk Allahumma Umratan' (Here I am O Allah for Umrah)",
      "Begin reciting the Talbiyah continuously until you begin Tawaf",
    ],
    dua: "لَبَّيْكَ اللَّهُمَّ عُمْرَةً — Labbayk Allahumma 'umratan (Here I am O Allah for Umrah). Then continue with the full Talbiyah.",
    tip: "If you are flying to Makkah, the Miqat for air travelers is when the plane passes over the Miqat boundary — the airline usually announces this. Make sure your ihram is on before reaching that point.",
  },
  {
    id: "umrah-2",
    day: "Umrah — Step 1",
    title: "Tawaf Around the Ka'bah",
    icon: "🕋",
    description:
      "Tawaf is the first rite of Umrah — circumambulating the Ka'bah seven times in a counter-clockwise direction. It begins and ends at the Black Stone (Hajar al-Aswad). Tawaf is performed in a state of wudu (ritual purity) and is an act of profound symbolic devotion.",
    actions: [
      "Enter Masjid al-Haram with your right foot, reciting the dua for entering the mosque",
      "Uncover the right shoulder (idtiba') — for men only — throughout the Tawaf",
      "Start at the Black Stone: face it, say 'Bismillah, Allahu Akbar,' and kiss it if possible or point to it",
      "Complete 7 full circuits around the Ka'bah, keeping the Ka'bah on your left at all times",
      "Men perform raml (brisk walking) during the first three circuits only",
      "Conclude by kissing or pointing to the Black Stone for the seventh time",
    ],
    dua: "There is no single prescribed dua for Tawaf — make any sincere supplication. A common one at each circuit: رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    tip: "You do not need to kiss the Black Stone — pointing to it and saying Allahu Akbar is sufficient and avoids the dangerous crowd crush. Focus on your dhikr rather than trying to force your way to the Stone.",
  },
  {
    id: "umrah-3",
    day: "Umrah — Step 2",
    title: "Two Rak'ahs at Maqam Ibrahim",
    icon: "🙏",
    description:
      "After completing the seven circuits of Tawaf, pilgrims pray two rak'ahs behind the Station of Ibrahim (Maqam Ibrahim) — the stone bearing the footprints of Prophet Ibrahim ﷺ. This is a sunnah of Tawaf. If not possible due to crowds, the prayer may be performed anywhere in Masjid al-Haram.",
    actions: [
      "After completing the 7th circuit, proceed toward Maqam Ibrahim",
      "Recite: 'And take the station of Ibrahim as a place of prayer' (Qur'an 2:125)",
      "Pray two rak'ahs — reciting Surah Al-Kafirun in the first rak'ah and Surah Al-Ikhlas in the second is sunnah",
      "After the prayer, make dua for yourself, your family, and the Ummah",
      "Proceed to the Zamzam well area and drink Zamzam water with intention",
    ],
    dua: "وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى — Recite upon seeing Maqam Ibrahim (Qur'an 2:125)",
    tip: "If the area near Maqam Ibrahim is extremely crowded, move to any open area within Masjid al-Haram to perform your two rak'ahs — validity is the same.",
  },
  {
    id: "umrah-4",
    day: "Umrah — Step 3",
    title: "Sa'i Between Safa and Marwa",
    icon: "🏃",
    description:
      "Sa'i is walking seven times between the hills of Safa and Marwa, commemorating the action of Hajar (Hagar), the wife of Ibrahim ﷺ, who ran between these hills in search of water for her infant son Ismail ﷺ. It is a pillar of Umrah and must be performed. One complete trip from Safa to Marwa (or Marwa to Safa) counts as one circuit.",
    actions: [
      "Proceed from Maqam Ibrahim toward the hill of Safa",
      "Upon nearing Safa, recite: 'Indeed Safa and Marwa are among the symbols of Allah' (Qur'an 2:158)",
      "Climb Safa, face the Ka'bah, and make dua — recite the dhikr three times each before dua",
      "Walk (men should jog between the green lights) from Safa to Marwa — this is circuit 1",
      "At Marwa, face the Ka'bah, make dua, and return to Safa — circuit 2. Repeat for 7 total circuits",
      "Sa'i begins at Safa (circuit 1) and ends at Marwa (circuit 7)",
    ],
    dua: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ — Recite upon beginning Sa'i (Qur'an 2:158). At Safa and Marwa: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (x3) then make personal dua.",
    tip: "Sa'i does not require wudu, though it is preferred. There is no single prescribed dua for Sa'i — you may recite Qur'an, make personal supplications, or engage in dhikr throughout.",
  },
  {
    id: "umrah-5",
    day: "Umrah — Step 4",
    title: "Halq or Taqsir — Exiting Ihram",
    icon: "✂️",
    description:
      "The final rite of Umrah is shaving (Halq) or trimming (Taqsir) the hair, which exits the state of ihram. Men should ideally shave the entire head; trimming is permitted but shaving earns greater reward. Women trim a fingertip's length from their hair — they do not shave. All ihram restrictions are lifted upon completion.",
    actions: [
      "Men: shave the entire head (Halq) — recommended — or trim at least an inch (Taqsir) from all parts of the head",
      "Women: trim a small amount (approximately a fingertip's length) from the ends of the hair",
      "Begin from the right side of the head when shaving or cutting",
      "After Halq/Taqsir, change out of ihram into regular clothing",
      "Umrah is now complete — all ihram restrictions are lifted",
      "Make shukr (gratitude) to Allah and ask for the acceptance of your Umrah",
    ],
    dua: "اللَّهُمَّ تَقَبَّلْ مِنِّي — Allahumma taqabbal minni (O Allah, accept from me.)",
    tip: "Barbershops for Halq are readily available inside and outside Masjid al-Haram. If performing Hajj al-Tamattu', do not shave all the hair at Umrah — only trim, preserving more hair for the Halq after Hajj sacrifice.",
  },
  {
    id: "umrah-6",
    day: "After Umrah",
    title: "Reflection, Dua, and Continued Worship",
    icon: "💛",
    description:
      "Umrah is complete, but the blessing of being in Makkah continues. Time in the Haram should be spent in prayer, Qur'an recitation, and supplication. The accepted Umrah is said to be an expiation of all sins between it and the previous Umrah.",
    actions: [
      "Offer additional voluntary prayers (nawafil) in Masjid al-Haram — one prayer there equals 100,000 prayers",
      "Recite Qur'an in the blessed precincts of the Haram",
      "Make dua at the Multazam — the area between the Black Stone and the Ka'bah door — holding it if possible",
      "Drink Zamzam water regularly and make sincere duas while drinking",
      "Visit Masjid al-Haram at different prayer times to experience the full congregation",
      "Reflect on the experience and commit to carrying the spiritual transformation back home",
    ],
    dua: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي — Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni (O Allah, You are Pardoning and You love pardon, so pardon me.) — recommended dua at the Ka'bah.",
    tip: "Perform as much voluntary Tawaf as possible during your stay — each circuit of Tawaf is an act of worship. The Haram is open 24 hours; the quietest and most spiritually powerful time is in the last third of the night.",
  },
];
