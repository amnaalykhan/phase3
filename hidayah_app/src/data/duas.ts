export interface Dua {
  id: string;
  title: string;
  category: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  when: string;
}

export const DUAS: Dua[] = [
  // ─── Morning Adhkar ───────────────────────────────────────────────────────
  {
    id: "morning-1",
    title: "Morning Remembrance of Allah",
    category: "Morning",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Asbahna wa asbahal mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul mulku walahul hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "We have entered a new morning and with it all dominion belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner. To Him belongs all dominion and all praise, and He is able to do all things.",
    source: "Abu Dawud 5077",
    when: "Recite in the morning after Fajr prayer",
  },
  {
    id: "morning-2",
    title: "Sayyid al-Istighfar (Morning)",
    category: "Morning",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya wa abu'u bidhanbiy faghfir li fa'innahu la yaghfiru dhunuba illa ant.",
    translation:
      "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I am upon Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessing upon me and I acknowledge my sin, so forgive me, for there is none who forgives sins except You.",
    source: "Bukhari 6306",
    when: "Recite once every morning; if one dies that day, they will enter Paradise",
  },
  {
    id: "morning-3",
    title: "Morning Protection",
    category: "Morning",
    arabic:
      "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur.",
    translation:
      "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection.",
    source: "Tirmidhi 3391",
    when: "Recite each morning",
  },
  {
    id: "morning-4",
    title: "Morning Gratitude & Praise",
    category: "Morning",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translation:
      "All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.",
    source: "Bukhari 6312",
    when: "Recite upon waking up each morning",
  },
  {
    id: "morning-5",
    title: "Morning Ayat al-Kursi & Protection",
    category: "Morning",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ",
    transliteration:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudhuhu sinatun wa la nawm.",
    translation:
      "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep.",
    source: "Qur'an 2:255",
    when: "Recite Ayat al-Kursi every morning for protection throughout the day",
  },

  // ─── Evening Adhkar ───────────────────────────────────────────────────────
  {
    id: "evening-1",
    title: "Evening Remembrance of Allah",
    category: "Evening",
    arabic:
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Amsayna wa amsal mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul mulku walahul hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "We have entered the evening and the dominion belongs to Allah. Praise is to Allah. There is no god but Allah alone, with no partner. To Him belongs all dominion and all praise, and He is able to do all things.",
    source: "Abu Dawud 5077",
    when: "Recite in the evening after Asr or Maghrib prayer",
  },
  {
    id: "evening-2",
    title: "Sayyid al-Istighfar (Evening)",
    category: "Evening",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya wa abu'u bidhanbiy faghfir li fa'innahu la yaghfiru dhunuba illa ant.",
    translation:
      "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I am upon Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessing upon me and I acknowledge my sin, so forgive me, for there is none who forgives sins except You.",
    source: "Bukhari 6306",
    when: "Recite once every evening; if one dies that night, they will enter Paradise",
  },
  {
    id: "evening-3",
    title: "Evening Three Quls",
    category: "Evening",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    transliteration: "Qul huwallahu ahad (x3), Qul a'udhu bi rabbil falaq (x3), Qul a'udhu bi rabbin-nas (x3).",
    translation:
      "Say: He is Allah, the One. (Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas three times each in the evening for protection.)",
    source: "Abu Dawud 5082",
    when: "Recite each evening after Maghrib for protection",
  },
  {
    id: "evening-4",
    title: "Evening Seeking Allah's Forgiveness",
    category: "Evening",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullaha wa atubu ilayh.",
    translation: "I seek the forgiveness of Allah and repent to Him.",
    source: "Bukhari 6307",
    when: "Recite 100 times in the evening",
  },
  {
    id: "evening-5",
    title: "Evening Protection from Jinn & Evil",
    category: "Evening",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min sharri ma khalaq.",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    source: "Muslim 2709",
    when: "Recite three times in the evening for protection",
  },

  // ─── Before/After Salah ───────────────────────────────────────────────────
  {
    id: "salah-1",
    title: "Dua Before Entering Salah (Iftitah)",
    category: "Salah",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ",
    transliteration:
      "Subhanakal-lahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
    translation:
      "Glory is to You, O Allah, and praise. Blessed is Your name and exalted is Your majesty. There is no god but You.",
    source: "Abu Dawud 775",
    when: "Recite silently after the opening takbir (Allahu Akbar) before beginning recitation",
  },
  {
    id: "salah-2",
    title: "Dua After Salah – Seeking Forgiveness",
    category: "Salah",
    arabic: "أَسْتَغْفِرُ اللَّهَ (×3) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    transliteration:
      "Astaghfirullah (x3). Allahumma antas-salam wa minkas-salam, tabarakta ya dhal jalali wal-ikram.",
    translation:
      "I seek the forgiveness of Allah (three times). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of glory and honour.",
    source: "Muslim 591",
    when: "Recite immediately after completing the prayer and giving salam",
  },
  {
    id: "salah-3",
    title: "Dua After Salah – Glorification",
    category: "Salah",
    arabic:
      "سُبْحَانَ اللَّهِ (×33) الْحَمْدُ لِلَّهِ (×33) اللَّهُ أَكْبَرُ (×33) لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "SubhanAllah (x33), Alhamdulillah (x33), Allahu Akbar (x33), La ilaha illallahu wahdahu la sharika lahu, lahul mulku wa lahul hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "Glory be to Allah (33 times). All praise is for Allah (33 times). Allah is the Greatest (33 times). There is no god but Allah alone with no partner, to Him belongs all sovereignty and praise, and He is capable of all things.",
    source: "Muslim 597",
    when: "Recite after every obligatory prayer",
  },

  // ─── Anxiety & Stress ─────────────────────────────────────────────────────
  {
    id: "anxiety-1",
    title: "Dua for Anxiety and Sorrow",
    category: "Anxiety",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wa a'udhu bika minal-'ajzi wal-kasal, wa a'udhu bika minal-jubni wal-bukhl, wa a'udhu bika min ghalabatid-dayni wa qahrir-rijal.",
    translation:
      "O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and miserliness, and from the burden of debts and from being overpowered by men.",
    source: "Bukhari 2893",
    when: "Recite when feeling anxious, stressed, or overwhelmed",
  },
  {
    id: "anxiety-2",
    title: "Dua of Prophet Yunus",
    category: "Anxiety",
    arabic:
      "لَا إِلَهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    transliteration:
      "La ilaha illa anta subhanaka inni kuntu minaz-zalimin.",
    translation:
      "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
    source: "Qur'an 21:87",
    when: "Recite in times of distress, difficulty, or when feeling trapped",
  },
  {
    id: "anxiety-3",
    title: "Dua for Relief from Distress",
    category: "Anxiety",
    arabic:
      "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma rahmataka arju fala takilni ila nafsi tarfata 'ayn, wa aslih li sha'ni kullahu, la ilaha illa ant.",
    translation:
      "O Allah, I hope for Your mercy. Do not leave me to myself even for the blink of an eye. Correct all of my affairs for me. There is no god but You.",
    source: "Abu Dawud 5090",
    when: "Recite when feeling helpless or overwhelmed by life's affairs",
  },
  {
    id: "anxiety-4",
    title: "Seeking Allah's Help in Difficulty",
    category: "Anxiety",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    transliteration: "HasbunAllahu wa ni'mal wakil.",
    translation: "Allah is sufficient for us, and He is the best disposer of affairs.",
    source: "Qur'an 3:173",
    when: "Recite when facing overwhelming challenges or feeling powerless",
  },

  // ─── Seeking Forgiveness ──────────────────────────────────────────────────
  {
    id: "forgiveness-1",
    title: "General Istighfar",
    category: "Forgiveness",
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ",
    transliteration: "Rabbighfir li wa tub 'alayya innaka antat-tawwabur-rahim.",
    translation:
      "My Lord, forgive me and accept my repentance. Indeed, You are the Accepting of repentance, the Merciful.",
    source: "Tirmidhi 3434",
    when: "Recite 100 times daily, especially in the morning and evening",
  },
  {
    id: "forgiveness-2",
    title: "Dua for Forgiveness of All Sins",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    transliteration:
      "Allahummagh-fir li dhanbi kullahu, diqqahu wa jillahu, wa awwalahu wa akhirahu, wa 'alaniyatahu wa sirrahu.",
    translation:
      "O Allah, forgive me all my sins, the small and great, the first and last, the open and secret.",
    source: "Muslim 483",
    when: "Recite when seeking comprehensive forgiveness for all sins",
  },
  {
    id: "forgiveness-3",
    title: "Repentance After Wrongdoing",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    transliteration:
      "Allahumma inni zalamtu nafsi zulman kathiran wa la yaghfirudh-dhunuba illa anta, faghfir li maghfiratan min 'indika warhamni innaka antal-ghafurur-rahim.",
    translation:
      "O Allah, I have wronged myself greatly and none forgives sins but You. So grant me forgiveness from You and have mercy on me, for You are the Forgiving, the Merciful.",
    source: "Bukhari 834",
    when: "Recite after committing a sin or wrong action",
  },
  {
    id: "forgiveness-4",
    title: "Dua Seeking Allah's Mercy",
    category: "Forgiveness",
    arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    transliteration:
      "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
    translation:
      "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
    source: "Qur'an 7:23",
    when: "Recite when in need of Allah's forgiveness and mercy",
  },

  // ─── Rizq & Provision ────────────────────────────────────────────────────
  {
    id: "rizq-1",
    title: "Dua for Abundant Provision",
    category: "Rizq",
    arabic:
      "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    transliteration:
      "Allahummak-fini bihalالika 'an haramik, wa aghnini bifadlika 'amman siwak.",
    translation:
      "O Allah, suffice me with what You have permitted so that I have no need for what You have prohibited, and enrich me by Your bounty so that I need none besides You.",
    source: "Tirmidhi 3563",
    when: "Recite when seeking halal provision and financial ease",
  },
  {
    id: "rizq-2",
    title: "Dua for Barakah in Sustenance",
    category: "Rizq",
    arabic:
      "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar.",
    translation:
      "O Allah, bless what You have provided us and protect us from the punishment of the Fire.",
    source: "Ibn al-Sunni",
    when: "Recite when seeking blessings in your provision and livelihood",
  },
  {
    id: "rizq-3",
    title: "Dua of Prophet Ibrahim for Provision",
    category: "Rizq",
    arabic:
      "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    transliteration: "Rabbi inni lima anzalta ilayya min khayrin faqir.",
    translation:
      "My Lord, indeed I am, for whatever good You would send down to me, in need.",
    source: "Qur'an 28:24",
    when: "Recite when in need of provision and goodness from Allah",
  },

  // ─── Family & Protection ──────────────────────────────────────────────────
  {
    id: "family-1",
    title: "Dua for Righteous Spouse and Children",
    category: "Family",
    arabic:
      "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    transliteration:
      "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama.",
    translation:
      "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
    source: "Qur'an 25:74",
    when: "Recite when praying for your family, spouse, and children",
  },
  {
    id: "family-2",
    title: "Dua for Protection of Family",
    category: "Family",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min kulli shaytanin wa hammatin, wa min kulli 'aynin lammah.",
    translation:
      "I seek refuge in the perfect words of Allah from every devil, poisonous creature, and every evil eye.",
    source: "Bukhari 3371",
    when: "Recite over children and loved ones to protect them from harm and evil eye",
  },
  {
    id: "family-3",
    title: "Dua for Righteous Children",
    category: "Family",
    arabic:
      "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
    transliteration:
      "Rabbij'alni muqimas-salati wa min dhurriyyati, rabbana wa taqabbal du'a'.",
    translation:
      "My Lord, make me an establisher of prayer and from my descendants. Our Lord, and accept my supplication.",
    source: "Qur'an 14:40",
    when: "Recite when praying for yourself and your children to be steadfast in prayer",
  },

  // ─── Travel ───────────────────────────────────────────────────────────────
  {
    id: "travel-1",
    title: "Dua When Starting a Journey",
    category: "Travel",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى",
    transliteration:
      "Allahu akbar (x3). Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun. Allahumma inna nas'aluka fi safarina hadhal birra wat-taqwa.",
    translation:
      "Allah is the Greatest (x3). Glory to Him who has made this subservient to us and we ourselves were not capable of that, and indeed to our Lord shall we return. O Allah, we ask You on this journey for goodness and piety.",
    source: "Muslim 1342",
    when: "Recite when embarking on any journey or travel",
  },
  {
    id: "travel-2",
    title: "Dua Upon Returning from Travel",
    category: "Travel",
    arabic:
      "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    transliteration:
      "Ayibuna, ta'ibuna, 'abiduna, li rabbina hamidun.",
    translation:
      "We return, we repent, we worship, and we praise our Lord.",
    source: "Muslim 1345",
    when: "Recite when returning home from any journey",
  },
  {
    id: "travel-3",
    title: "Dua for Safe Travel",
    category: "Travel",
    arabic:
      "اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ",
    transliteration:
      "Allahumma antas-sahibu fis-safar, wal-khalifatu fil-ahl.",
    translation:
      "O Allah, You are the companion in travel and the guardian of my family.",
    source: "Muslim 1342",
    when: "Recite at the start of travel for Allah's protection and guardianship",
  },

  // ─── Food ─────────────────────────────────────────────────────────────────
  {
    id: "food-1",
    title: "Dua Before Eating",
    category: "Food",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah.",
    translation: "In the name of Allah.",
    source: "Abu Dawud 3767",
    when: "Say before beginning to eat any food or drink",
  },
  {
    id: "food-2",
    title: "Dua After Eating",
    category: "Food",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",
    translation:
      "Praise is to Allah who fed me this and provided it for me without any might or power on my part.",
    source: "Abu Dawud 4023",
    when: "Say after finishing a meal",
  },

  // ─── Sleep ────────────────────────────────────────────────────────────────
  {
    id: "sleep-1",
    title: "Dua Before Sleeping",
    category: "Sleep",
    arabic:
      "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya.",
    translation: "In Your name, O Allah, I die and I live.",
    source: "Bukhari 6312",
    when: "Recite just before sleeping every night",
  },
  {
    id: "sleep-2",
    title: "Dua Upon Waking from Sleep",
    category: "Sleep",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translation:
      "Praise be to Allah who restored us to life after causing us to die, and to Him is the resurrection.",
    source: "Bukhari 6312",
    when: "Recite immediately upon waking up",
  },
  {
    id: "sleep-3",
    title: "Dua for a Restful Sleep",
    category: "Sleep",
    arabic:
      "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    transliteration:
      "Allahumma qini 'adhabaka yawma tab'athu 'ibadak.",
    translation:
      "O Allah, protect me from Your punishment on the day You resurrect Your servants.",
    source: "Abu Dawud 5045",
    when: "Recite three times before sleeping",
  },

  // ─── Qur'anic Duas ────────────────────────────────────────────────────────
  {
    id: "quran-1",
    title: "Dua for Guidance (Al-Fatiha)",
    category: "Quranic",
    arabic:
      "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    transliteration:
      "Ihdinas-siratal mustaqim, siratal ladhina an'amta 'alayhim, ghayril maghdubi 'alayhim wa lad-dallin.",
    translation:
      "Guide us to the straight path — the path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray.",
    source: "Qur'an 1:6-7",
    when: "Recite in every unit of every prayer; seek guidance to the right path",
  },
  {
    id: "quran-2",
    title: "Dua of Prophet Ibrahim — Seeking Knowledge",
    category: "Quranic",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni 'ilma.",
    translation: "My Lord, increase me in knowledge.",
    source: "Qur'an 20:114",
    when: "Recite when studying, seeking knowledge, or before any learning",
  },
  {
    id: "quran-3",
    title: "Dua for Goodness in This World & Hereafter",
    category: "Quranic",
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    translation:
      "Our Lord, give us in this world good and in the Hereafter good and protect us from the punishment of the Fire.",
    source: "Qur'an 2:201",
    when: "Recite at any time; one of the most comprehensive duas",
  },
  {
    id: "quran-4",
    title: "Dua for Ease in Affairs",
    category: "Quranic",
    arabic:
      "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
    transliteration:
      "Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani yafqahu qawli.",
    translation:
      "My Lord, expand for me my chest, and ease for me my task, and untie the knot from my tongue that they may understand my speech.",
    source: "Qur'an 20:25-28",
    when: "Recite before public speaking, difficult conversations, or challenging tasks",
  },
  {
    id: "quran-5",
    title: "Dua of Tawakkul — Complete Reliance on Allah",
    category: "Quranic",
    arabic:
      "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ",
    transliteration:
      "La ilaha illa anta subhanaka inni kuntu minaz-zalimin. Fastajabna lahu wa najjaynahu minal-ghamm.",
    translation:
      "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers. So We responded to him and saved him from the distress.",
    source: "Qur'an 21:87-88",
    when: "Recite in moments of deep distress, seeking Allah's relief and rescue",
  },

  // ─── General Supplication ─────────────────────────────────────────────────
  {
    id: "general-1",
    title: "Dua for Allah's Love",
    category: "General",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ وَحُبَّ عَمَلٍ يُقَرِّبُنِي إِلَى حُبِّكَ",
    transliteration:
      "Allahumma inni as'aluka hubbaka wa hubba man yuhibbuka wa hubba 'amalin yuqarribuni ila hubbik.",
    translation:
      "O Allah, I ask You for Your love and the love of those who love You, and the love of deeds that will bring me closer to Your love.",
    source: "Tirmidhi 3490",
    when: "Recite when seeking to strengthen your love for Allah",
  },
  {
    id: "general-2",
    title: "Dua for Firmness of Heart",
    category: "General",
    arabic:
      "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    transliteration: "Ya muqallibal qulubi thabbit qalbi 'ala dinik.",
    translation:
      "O Turner of hearts, keep my heart firm upon Your religion.",
    source: "Tirmidhi 3522",
    when: "Recite frequently to keep your heart steadfast in faith",
  },
  {
    id: "general-3",
    title: "Dua for Good Character",
    category: "General",
    arabic:
      "اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ",
    transliteration:
      "Allahummah-dini li ahsanil-akhlaq, la yahdi li ahsaniha illa ant, wasrif 'anni sayyi'aha la yasrifu 'anni sayyi'aha illa ant.",
    translation:
      "O Allah, guide me to the best of character — none can guide to the best of it except You. And turn away from me its worst — none can turn away its worst except You.",
    source: "Muslim 771",
    when: "Recite when seeking improvement in character and manners",
  },
  {
    id: "general-4",
    title: "Dua for Parents",
    category: "General",
    arabic:
      "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration: "Rabbir-hamhuma kama rabbayani saghira.",
    translation:
      "My Lord, have mercy upon them as they brought me up when I was small.",
    source: "Qur'an 17:24",
    when: "Recite for your parents, especially if they are elderly or have passed away",
  },
  {
    id: "general-5",
    title: "Dua for Success and Guidance",
    category: "General",
    arabic:
      "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
    transliteration:
      "Allahumma la sahla illa ma ja'altahu sahlan, wa anta taj'alul-hazna idha shi'ta sahlan.",
    translation:
      "O Allah, nothing is easy except what You make easy, and You make the difficult easy when You will.",
    source: "Ibn Hibban",
    when: "Recite when facing difficulty or seeking ease in any matter",
  },

  // ─── Gratitude ────────────────────────────────────────────────────────────
  {
    id: "gratitude-1",
    title: "Dua of Gratitude to Allah",
    category: "Gratitude",
    arabic:
      "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik.",
    translation:
      "O Allah, help me to remember You, to thank You, and to worship You in the best manner.",
    source: "Abu Dawud 1522",
    when: "Recite after every obligatory prayer, especially to maintain gratitude",
  },
  {
    id: "gratitude-2",
    title: "Shukr for Allah's Blessings",
    category: "Gratitude",
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    transliteration: "Alhamdu lillahi rabbil 'alamin.",
    translation: "All praise is due to Allah, Lord of all the worlds.",
    source: "Qur'an 1:2",
    when: "Recite at any time to express gratitude; it is the best form of praise",
  },

  // ─── Hardship ─────────────────────────────────────────────────────────────
  {
    id: "hardship-1",
    title: "Dua in Times of Hardship",
    category: "Hardship",
    arabic:
      "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    transliteration:
      "Inna lillahi wa inna ilayhi raji'un. Allahumma'jurni fi musibati wa akhlif li khayran minha.",
    translation:
      "Indeed we belong to Allah and to Him we shall return. O Allah, reward me in my calamity and replace it for me with something better.",
    source: "Muslim 918",
    when: "Recite upon any affliction, loss, or calamity",
  },
  {
    id: "hardship-2",
    title: "Dua for Patience in Hardship",
    category: "Hardship",
    arabic:
      "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    transliteration:
      "Rabbana afrigh 'alayna sabran wa thabbit aqdamana wansurna 'alal-qawmil-kafirin.",
    translation:
      "Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.",
    source: "Qur'an 2:250",
    when: "Recite when facing trials, oppression, or in need of steadfastness",
  },
  {
    id: "hardship-3",
    title: "Protection — Dua of the Oppressed",
    category: "Hardship",
    arabic:
      "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "HasbiyAllahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul-'arshil-'azim.",
    translation:
      "Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.",
    source: "Qur'an 9:129",
    when: "Recite 7 times morning and evening to entrust all affairs to Allah",
  },

  // ─── Protection ───────────────────────────────────────────────────────────
  {
    id: "protection-1",
    title: "Dua for Complete Protection",
    category: "Protection",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim.",
    translation:
      "In the name of Allah with whose name nothing is harmed on earth or in heaven, and He is the All-Hearing, All-Knowing.",
    source: "Abu Dawud 5088",
    when: "Recite three times in the morning and evening for full protection",
  },
  {
    id: "protection-2",
    title: "Seeking Refuge from All Evil",
    category: "Protection",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الشَّيْطَانِ الرَّجِيمِ وَمِنْ شَرِّهِ وَشَرَكِهِ",
    transliteration:
      "Allahumma inni a'udhu bika minash-shaytan ir-rajim wa min sharrihi wa sharakihi.",
    translation:
      "O Allah, I seek refuge in You from the accursed Satan and from his evil and his traps.",
    source: "Abu Dawud 3893",
    when: "Recite when feeling whispers of Shaytan or when facing temptation",
  },
];

export const DUA_CATEGORIES: string[] = [
  ...new Set(DUAS.map((d) => d.category)),
];
