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
    title: "Entering the Morning",
    category: "Morning",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Asbahna wa asbahal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "We have entered a new morning and with it all dominion belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner. To Him belongs the dominion and praise, and He is able to do all things.",
    source: "Muslim 2723",
    when: "Recite in the morning after Fajr",
  },
  {
    id: "morning-2",
    title: "Sayyid al-Istighfar",
    category: "Morning",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunuba illa anta.",
    translation:
      "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I keep Your covenant and pledge to You as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.",
    source: "Bukhari 6306",
    when: "The master of seeking forgiveness, morning and evening",
  },
  {
    id: "morning-3",
    title: "By You We Enter the Morning",
    category: "Morning",
    arabic:
      "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur.",
    translation:
      "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection.",
    source: "Tirmidhi 3391",
    when: "Morning remembrance",
  },
  {
    id: "morning-4",
    title: "Ayat al-Kursi (Morning)",
    category: "Morning",
    arabic:
      "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard, man dhalladhi yashfa'u 'indahu illa bi'idhnih, ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bishay'in min 'ilmihi illa bima sha', wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifzuhuma, wa huwal-'aliyyul-'azim.",
    translation:
      "Allah! There is no god but He, the Ever-Living, the Sustainer. Neither slumber nor sleep overtakes Him... His Throne extends over the heavens and the earth, and their preservation does not tire Him. He is the Most High, the Most Great.",
    source: "Qur'an 2:255",
    when: "Whoever recites it in the morning is protected until evening",
  },
  {
    id: "morning-5",
    title: "Surah al-Ikhlas, al-Falaq, an-Nas (3x)",
    category: "Morning",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    transliteration:
      "Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad. (and al-Falaq, an-Nas)",
    translation:
      "Say: He is Allah, the One... (and the two seeking-refuge surahs). Reciting these three times in the morning and evening will suffice you against all things.",
    source: "Abu Dawud 5082, Tirmidhi 3575",
    when: "Recite three times morning and evening",
  },
  {
    id: "morning-6",
    title: "Witness of Tawhid",
    category: "Morning",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ، فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
    transliteration:
      "Asbahna wa asbahal-mulku lillahi Rabbil-'alamin, Allahumma inni as'aluka khayra hadhal-yawm, fathahu wa nasrahu wa nurahu wa barakatahu wa hudahu, wa a'udhu bika min sharri ma fihi wa sharri ma ba'dah.",
    translation:
      "We have entered the morning and all dominion belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this day, its victory, light, blessing and guidance, and I seek refuge in You from the evil in it and the evil that follows it.",
    source: "Abu Dawud 5084",
    when: "Morning remembrance",
  },
  {
    id: "morning-7",
    title: "Asking for Wellbeing",
    category: "Morning",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي",
    transliteration:
      "Allahumma inni as'alukal-'afiyata fid-dunya wal-akhirah, Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali.",
    translation:
      "O Allah, I ask You for wellbeing in this world and the Hereafter. O Allah, I ask You for pardon and wellbeing in my religion, my worldly affairs, my family and my wealth.",
    source: "Abu Dawud 5074, Ibn Majah 3871",
    when: "Morning and evening",
  },
  {
    id: "morning-8",
    title: "Protection on All Sides",
    category: "Morning",
    arabic:
      "اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
    transliteration:
      "Allahummas-tur 'awrati wa amin raw'ati, Allahummahfazni min bayni yadayya wa min khalfi wa 'an yamini wa 'an shimali wa min fawqi, wa a'udhu bi 'azamatika an ughtala min tahti.",
    translation:
      "O Allah, conceal my faults and calm my fears. O Allah, guard me from before me and behind me, from my right and my left, and from above me; and I seek refuge in Your Majesty from being struck down from beneath me.",
    source: "Abu Dawud 5074, Ibn Majah 3871",
    when: "Morning and evening",
  },
  {
    id: "morning-9",
    title: "Allah Suffices Me (7x)",
    category: "Morning",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu wa huwa Rabbul-'arshil-'azim.",
    translation:
      "Allah is sufficient for me; there is no god but He. In Him I have placed my trust, and He is the Lord of the Mighty Throne.",
    source: "Abu Dawud 5081",
    when: "Recite seven times morning and evening",
  },
  {
    id: "morning-10",
    title: "Lord of All Things",
    category: "Morning",
    arabic:
      "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ",
    transliteration:
      "Allahumma 'Alimal-ghaybi wash-shahadah, Fatiras-samawati wal-ard, Rabba kulli shay'in wa malikah, ash-hadu an la ilaha illa anta, a'udhu bika min sharri nafsi wa min sharrish-shaytani wa shirkih.",
    translation:
      "O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Master of all things, I bear witness that there is no god but You. I seek refuge in You from the evil of my soul and from the evil and traps of Satan.",
    source: "Abu Dawud 5067, Tirmidhi 3392",
    when: "Morning and evening",
  },
  {
    id: "morning-11",
    title: "In the Name of Allah (3x)",
    category: "Morning",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa huwas-Sami'ul-'Alim.",
    translation:
      "In the Name of Allah, with whose Name nothing in the earth or the sky can cause harm, and He is the All-Hearing, the All-Knowing.",
    source: "Abu Dawud 5088, Tirmidhi 3388",
    when: "Recite three times morning and evening for protection",
  },
  {
    id: "morning-12",
    title: "Pleased with Allah (3x)",
    category: "Morning",
    arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    transliteration:
      "Raditu billahi Rabban, wa bil-Islami dinan, wa bi Muhammadin sallallahu 'alayhi wa sallama Nabiyyan.",
    translation:
      "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.",
    source: "Abu Dawud 5072, Tirmidhi 3389",
    when: "Three times morning and evening — Allah promises to please him on the Day of Resurrection",
  },
  {
    id: "morning-13",
    title: "Ya Hayyu Ya Qayyum",
    category: "Morning",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    transliteration:
      "Ya Hayyu Ya Qayyumu birahmatika astaghith, aslih li sha'ni kullah, wa la takilni ila nafsi tarfata 'ayn.",
    translation:
      "O Ever-Living, O Sustainer, by Your mercy I seek help. Rectify for me all my affairs, and do not leave me to myself for the blink of an eye.",
    source: "Nasai (Sunan al-Kubra) 10405",
    when: "Morning and evening",
  },
  {
    id: "morning-14",
    title: "We Have Entered Upon Fitrah",
    category: "Morning",
    arabic:
      "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    transliteration:
      "Asbahna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini Nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifam-musliman wa ma kana minal-mushrikin.",
    translation:
      "We have entered the morning upon the natural disposition of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad ﷺ, and upon the way of our father Ibrahim — upright, a Muslim, and he was not of the polytheists.",
    source: "Ahmad 15367",
    when: "Morning",
  },
  {
    id: "morning-15",
    title: "Subhan Allah wa Bihamdihi (100x)",
    category: "Morning",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "Subhanallahi wa bihamdih.",
    translation: "Glory be to Allah and praise be to Him.",
    source: "Muslim 2692",
    when: "100 times in the morning — sins forgiven though like the foam of the sea",
  },
  {
    id: "morning-16",
    title: "La ilaha illallah (100x)",
    category: "Morning",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "None has the right to be worshipped except Allah, alone, with no partner. To Him belongs all dominion and praise, and He is over all things competent.",
    source: "Bukhari 3293, Muslim 2691",
    when: "Whoever says this 100 times a day equals freeing ten slaves",
  },
  {
    id: "morning-17",
    title: "Salawat on the Prophet (10x)",
    category: "Morning",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim 'ala Nabiyyina Muhammad.",
    translation: "O Allah, send prayers and peace upon our Prophet Muhammad.",
    source: "Tabarani in al-Mu'jam al-Awsat 241",
    when: "Ten times morning and evening — entitled to the Prophet's intercession",
  },
  {
    id: "morning-18",
    title: "Subhan Allah wa Bihamdihi 'Adada Khalqih",
    category: "Morning",
    arabic:
      "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    transliteration:
      "Subhanallahi wa bihamdih, 'adada khalqih, wa rida nafsih, wa zinata 'arshih, wa midada kalimatih.",
    translation:
      "Glory be to Allah and praise Him: as many times as the number of His creation, as much as pleases Him, as the weight of His Throne, and as the ink of His words.",
    source: "Muslim 2726",
    when: "Three times in the morning",
  },
  {
    id: "morning-19",
    title: "Asking for Beneficial Knowledge",
    category: "Morning",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    translation:
      "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.",
    source: "Ibn Majah 925",
    when: "After Fajr prayer",
  },
  {
    id: "morning-20",
    title: "Astaghfirullah (100x)",
    category: "Morning",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullaha wa atubu ilayh.",
    translation: "I seek Allah's forgiveness and turn to Him in repentance.",
    source: "Bukhari 6307",
    when: "100 times daily",
  },
  {
    id: "morning-21",
    title: "Refuge from Worry & Debt",
    category: "Morning",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wa a'udhu bika minal-'ajzi wal-kasal, wa a'udhu bika minal-jubni wal-bukhl, wa a'udhu bika min ghalabatid-dayni wa qahrir-rijal.",
    translation:
      "O Allah, I seek refuge in You from anxiety and sorrow, from weakness and laziness, from cowardice and miserliness, from being overwhelmed by debt and overpowered by men.",
    source: "Bukhari 6369",
    when: "Morning and evening",
  },
  {
    id: "morning-22",
    title: "La Hawla wa La Quwwata",
    category: "Morning",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah.",
    translation: "There is no power and no strength except with Allah.",
    source: "Bukhari 6384",
    when: "A treasure from the treasures of Paradise",
  },
  {
    id: "morning-23",
    title: "Refuge from Disbelief & Poverty",
    category: "Morning",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma inni a'udhu bika minal-kufri wal-faqr, wa a'udhu bika min 'adhabil-qabr, la ilaha illa ant.",
    translation:
      "O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is no god but You.",
    source: "Abu Dawud 5090",
    when: "Three times morning and evening",
  },
  {
    id: "morning-24",
    title: "Refuge from Evils Within",
    category: "Morning",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
    transliteration:
      "Allahumma inni a'udhu bika min zawali ni'matik, wa tahawwuli 'afiyatik, wa fuja'ati niqmatik, wa jami'i sakhatik.",
    translation:
      "O Allah, I seek refuge in You from the withdrawal of Your blessing, the change of Your protection, the suddenness of Your punishment, and all Your displeasure.",
    source: "Muslim 2739",
    when: "Morning",
  },
  {
    id: "morning-25",
    title: "Subhan Allah, Alhamdulillah, Allahu Akbar",
    category: "Morning",
    arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ",
    transliteration: "Subhanallah, walhamdulillah, wallahu akbar.",
    translation: "Glory be to Allah, all praise is for Allah, and Allah is the Greatest.",
    source: "Muslim 597",
    when: "33 times each after every prayer; treasured remembrance",
  },

  // ─── Evening Adhkar ───────────────────────────────────────────────────────
  {
    id: "evening-1",
    title: "Entering the Evening",
    category: "Evening",
    arabic:
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Amsayna wa amsal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "We have entered the evening and with it all dominion belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner. To Him belongs the dominion and praise, and He is able to do all things.",
    source: "Muslim 2723",
    when: "Recite in the evening after Asr or Maghrib",
  },
  {
    id: "evening-2",
    title: "Sayyid al-Istighfar (Evening)",
    category: "Evening",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunuba illa anta.",
    translation:
      "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I keep Your covenant as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me.",
    source: "Bukhari 6306",
    when: "Whoever says it with conviction and dies that night enters Paradise",
  },
  {
    id: "evening-3",
    title: "By You We Enter the Evening",
    category: "Evening",
    arabic:
      "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu, wa ilaykal-masir.",
    translation:
      "O Allah, by You we enter the evening and by You we enter the morning, by You we live and by You we die, and to You is the final return.",
    source: "Tirmidhi 3391",
    when: "Evening remembrance",
  },
  {
    id: "evening-4",
    title: "Three Qul Surahs (3x evening)",
    category: "Evening",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ... قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ... قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    transliteration:
      "Qul huwallahu ahad... Qul a'udhu bi Rabbil-falaq... Qul a'udhu bi Rabbin-nas.",
    translation:
      "Recite Surahs al-Ikhlas, al-Falaq and an-Nas — they will suffice you against everything.",
    source: "Abu Dawud 5082, Tirmidhi 3575",
    when: "Three times in the evening",
  },
  {
    id: "evening-5",
    title: "Refuge from the Evil of Creation (3x)",
    category: "Evening",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq.",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    source: "Muslim 2708",
    when: "Three times in the evening — protects from poisonous bites that night",
  },
  {
    id: "evening-6",
    title: "Evening Wellbeing",
    category: "Evening",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي",
    transliteration:
      "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah, Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali.",
    translation:
      "O Allah, I ask You for pardon and wellbeing in this world and the Hereafter; in my religion, my worldly affairs, my family and my wealth.",
    source: "Abu Dawud 5074",
    when: "Morning and evening",
  },
  {
    id: "evening-7",
    title: "Evening Protection on All Sides",
    category: "Evening",
    arabic:
      "اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
    transliteration:
      "Allahummas-tur 'awrati wa amin raw'ati, Allahummahfazni min bayni yadayya wa min khalfi wa 'an yamini wa 'an shimali wa min fawqi, wa a'udhu bi 'azamatika an ughtala min tahti.",
    translation:
      "O Allah, conceal my faults and calm my fears. Guard me from before, behind, my right, my left, and above; and I seek refuge in Your Majesty from being struck down from beneath me.",
    source: "Abu Dawud 5074",
    when: "Evening",
  },
  {
    id: "evening-8",
    title: "Hasbiyallah (Evening, 7x)",
    category: "Evening",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu wa huwa Rabbul-'arshil-'azim.",
    translation:
      "Allah is sufficient for me; none has the right to be worshipped except Him. Upon Him I rely, and He is the Lord of the Mighty Throne.",
    source: "Abu Dawud 5081",
    when: "Seven times evening — Allah suffices for whatever concerns him",
  },
  {
    id: "evening-9",
    title: "Bismillah Protection (Evening 3x)",
    category: "Evening",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa huwas-Sami'ul-'Alim.",
    translation:
      "In the Name of Allah, with whose Name nothing in the earth or sky can cause harm, and He is the All-Hearing, the All-Knowing.",
    source: "Abu Dawud 5088, Tirmidhi 3388",
    when: "Three times in the evening for protection",
  },
  {
    id: "evening-10",
    title: "Raditu Billahi (Evening 3x)",
    category: "Evening",
    arabic:
      "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    transliteration:
      "Raditu billahi Rabban, wa bil-Islami dinan, wa bi Muhammadin sallallahu 'alayhi wa sallama Nabiyyan.",
    translation:
      "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.",
    source: "Abu Dawud 5072",
    when: "Three times evening",
  },
  {
    id: "evening-11",
    title: "Ayat al-Kursi (Evening)",
    category: "Evening",
    arabic: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ...",
    transliteration: "Allahu la ilaha illa huwal-hayyul-qayyum...",
    translation:
      "Whoever recites Ayat al-Kursi in the evening is protected by Allah until morning.",
    source: "Nasai (Sunan al-Kubra) 9928",
    when: "After Maghrib",
  },
  {
    id: "evening-12",
    title: "Salawat (Evening 10x)",
    category: "Evening",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim 'ala Nabiyyina Muhammad.",
    translation: "O Allah, send prayers and peace upon our Prophet Muhammad.",
    source: "Tabarani al-Awsat 241",
    when: "Ten times in the evening",
  },
  {
    id: "evening-13",
    title: "Last Two Verses of al-Baqarah",
    category: "Evening",
    arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ ...",
    transliteration: "Amana ar-Rasulu bima unzila ilayhi min Rabbihi...",
    translation:
      "Whoever recites the last two verses of Surah al-Baqarah at night, they will suffice him.",
    source: "Bukhari 5009, Muslim 807",
    when: "Before sleep",
  },
  {
    id: "evening-14",
    title: "Evening Refuge from Punishment",
    category: "Evening",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ النَّارِ وَعَذَابِ الْقَبْرِ",
    transliteration: "Allahumma inni a'udhu bika min 'adhabin-nari wa 'adhabil-qabr.",
    translation:
      "O Allah, I seek refuge in You from the punishment of the Fire and the punishment of the grave.",
    source: "Bukhari 1377",
    when: "Evening",
  },
  {
    id: "evening-15",
    title: "Asbahna 'ala Fitratil-Islam (Evening)",
    category: "Evening",
    arabic:
      "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    transliteration:
      "Amsayna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini Nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifam-musliman wa ma kana minal-mushrikin.",
    translation:
      "We have entered the evening upon the natural disposition of Islam... and the way of our father Ibrahim, a true Muslim.",
    source: "Ahmad 15367",
    when: "Evening",
  },

  // ─── Waking up ────────────────────────────────────────────────────────────
  {
    id: "wake-1",
    title: "Upon Waking",
    category: "Waking",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration: "Alhamdulillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translation: "All praise is for Allah who gave us life after causing us to die, and to Him is the resurrection.",
    source: "Bukhari 6312",
    when: "Upon waking from sleep",
  },
  {
    id: "wake-2",
    title: "Awakening at Night",
    category: "Waking",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ وَسُبْحَانَ اللَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir. Alhamdulillah, wa subhanallah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah. Allahumma-ghfir li.",
    translation:
      "There is no god but Allah alone, with no partner. To Him belongs the dominion and praise, and He is over all things competent. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no power nor strength except with Allah. O Allah, forgive me.",
    source: "Bukhari 1154",
    when: "When waking during the night — du'a is answered",
  },
  {
    id: "wake-3",
    title: "On Hearing the Rooster",
    category: "Waking",
    arabic:
      "إِذَا سَمِعْتُمْ صِيَاحَ الدِّيَكَةِ فَاسْأَلُوا اللَّهَ مِنْ فَضْلِهِ، فَإِنَّهَا رَأَتْ مَلَكًا",
    transliteration: "Idha sami'tum siyahad-diyakati fas'alullaha min fadlih, fa innaha ra'at malakan.",
    translation: "When you hear the crowing of roosters, ask Allah from His bounty, for they have seen an angel.",
    source: "Bukhari 3303, Muslim 2729",
    when: "On hearing a rooster crow at night",
  },

  // ─── Sleep ────────────────────────────────────────────────────────────────
  {
    id: "sleep-1",
    title: "Before Sleeping",
    category: "Sleep",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya.",
    translation: "In Your Name, O Allah, I die and I live.",
    source: "Bukhari 6324",
    when: "When going to bed",
  },
  {
    id: "sleep-2",
    title: "Dusting the Bed",
    category: "Sleep",
    arabic:
      "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
    transliteration:
      "Bismika Rabbi wada'tu janbi, wa bika arfa'uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadakas-salihin.",
    translation:
      "In Your Name, my Lord, I lay myself down, and in Your Name I rise. If You take my soul, have mercy on it; and if You return it, protect it as You protect Your righteous servants.",
    source: "Bukhari 6320, Muslim 2714",
    when: "When lying down to sleep",
  },
  {
    id: "sleep-3",
    title: "Tasbih Before Sleep",
    category: "Sleep",
    arabic: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34)",
    transliteration: "Subhanallah (33x), Alhamdulillah (33x), Allahu Akbar (34x).",
    translation: "Glory be to Allah (33), praise be to Allah (33), Allah is the Greatest (34).",
    source: "Bukhari 3705, Muslim 2727",
    when: "Before sleep — better than a servant",
  },
  {
    id: "sleep-4",
    title: "Reciting Mu'awwidhat & Blowing",
    category: "Sleep",
    arabic:
      "كَانَ النَّبِيُّ ﷺ يَقْرَأُ الْمُعَوِّذَاتِ وَيَنْفُثُ فِي كَفَّيْهِ ثُمَّ يَمْسَحُ بِهِمَا جَسَدَهُ",
    transliteration:
      "The Prophet ﷺ would recite al-Ikhlas, al-Falaq and an-Nas, blow into his palms, and wipe over his body.",
    translation:
      "Recite al-Ikhlas, al-Falaq, and an-Nas three times each, blow into your palms, and wipe over the body — starting from the head and face.",
    source: "Bukhari 5017",
    when: "Before sleep",
  },
  {
    id: "sleep-5",
    title: "Surah al-Mulk Before Sleep",
    category: "Sleep",
    arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ ...",
    transliteration: "Tabarakal-ladhi biyadihil-mulk...",
    translation:
      "Reciting Surah al-Mulk before sleep intercedes for the reciter until they are forgiven.",
    source: "Tirmidhi 2891, Abu Dawud 1400",
    when: "Before sleep",
  },
  {
    id: "sleep-6",
    title: "Pardon at Bedtime",
    category: "Sleep",
    arabic:
      "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
    transliteration:
      "Allahumma aslamtu nafsi ilayk, wa wajjahtu wajhi ilayk, wa fawwadtu amri ilayk, wa alja'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja'a wa la manja minka illa ilayk, amantu bikitabikal-ladhi anzalt, wa binabiyyikal-ladhi arsalt.",
    translation:
      "O Allah, I have submitted myself to You, turned my face to You, entrusted my affair to You, and committed my back to You — out of hope and fear of You. There is no refuge nor safety from You except with You. I believe in Your Book which You revealed and Your Prophet whom You sent.",
    source: "Bukhari 247, Muslim 2710",
    when: "Before sleep — whoever dies that night dies upon the fitrah",
  },
  {
    id: "sleep-7",
    title: "Bad Dream",
    category: "Sleep",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration: "A'udhu billahi minash-shaytanir-rajim.",
    translation:
      "I seek refuge in Allah from Satan the accursed — then spit lightly to the left three times and turn to the other side.",
    source: "Muslim 2262",
    when: "Upon a frightening dream",
  },
  {
    id: "sleep-8",
    title: "Cannot Sleep / Restless",
    category: "Sleep",
    arabic:
      "اللَّهُمَّ غَارَتِ النُّجُومُ، وَهَدَأَتِ الْعُيُونُ، وَأَنْتَ حَيٌّ قَيُّومٌ، لَا تَأْخُذُكَ سِنَةٌ وَلَا نَوْمٌ، يَا حَيُّ يَا قَيُّومُ أَهْدِئْ لَيْلِي وَأَنِمْ عَيْنِي",
    transliteration:
      "Allahumma gharatin-nujum, wa hada'atil-'uyun, wa anta Hayyun Qayyum, la ta'khudhuka sinatun wa la nawm, ya Hayyu ya Qayyumu ahdi' layli wa anim 'ayni.",
    translation:
      "O Allah, the stars have set and the eyes are at rest. You are the Ever-Living, the Sustainer; neither slumber nor sleep overtakes You. O Ever-Living, O Sustainer, calm my night and put my eyes to sleep.",
    source: "Ibn al-Sunni 748",
    when: "When unable to sleep",
  },
  // ─── Clothing ─────────────────────────────────────────────────────────────
  {
    id: "clothes-1",
    title: "Putting on Clothes",
    category: "Clothing",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alhamdulillahil-ladhi kasani hadhath-thawba wa razaqanihi min ghayri hawlin minni wa la quwwah.",
    translation:
      "All praise is for Allah who has clothed me with this garment and provided it for me, with no power or strength from me.",
    source: "Abu Dawud 4023, Tirmidhi 3458",
    when: "When putting on clothes — past sins forgiven",
  },
  {
    id: "clothes-2",
    title: "Wearing New Clothes",
    category: "Clothing",
    arabic:
      "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ",
    transliteration:
      "Allahumma lakal-hamdu anta kasawtanih, as'aluka min khayrihi wa khayri ma suni'a lah, wa a'udhu bika min sharrihi wa sharri ma suni'a lah.",
    translation:
      "O Allah, all praise is for You; You have clothed me with it. I ask You for its good and the good for which it was made, and I seek refuge in You from its evil and the evil for which it was made.",
    source: "Abu Dawud 4020, Tirmidhi 1767",
    when: "When wearing a new garment",
  },
  {
    id: "clothes-3",
    title: "To Someone Wearing New Clothes",
    category: "Clothing",
    arabic: "تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى",
    transliteration: "Tubli wa yukhliful-lahu ta'ala.",
    translation: "May it become worn and may Allah replace it.",
    source: "Abu Dawud 4020",
    when: "To one wearing new clothes",
  },
  {
    id: "clothes-4",
    title: "Removing Clothes",
    category: "Clothing",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah.",
    translation: "In the Name of Allah.",
    source: "Tirmidhi 606",
    when: "When undressing — veil between jinn and the awrah",
  },

  // ─── Bathroom ─────────────────────────────────────────────────────────────
  {
    id: "bath-1",
    title: "Entering the Bathroom",
    category: "Bathroom",
    arabic: "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    transliteration: "Bismillah, Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith.",
    translation:
      "In the Name of Allah. O Allah, I seek refuge in You from male and female devils.",
    source: "Bukhari 142, Muslim 375",
    when: "Before entering the bathroom",
  },
  {
    id: "bath-2",
    title: "Leaving the Bathroom",
    category: "Bathroom",
    arabic: "غُفْرَانَكَ",
    transliteration: "Ghufranak.",
    translation: "I seek Your forgiveness.",
    source: "Abu Dawud 30, Tirmidhi 7",
    when: "Upon leaving the bathroom",
  },

  // ─── Wudu ─────────────────────────────────────────────────────────────────
  {
    id: "wudu-1",
    title: "Before Wudu",
    category: "Wudu",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah.",
    translation: "In the Name of Allah.",
    source: "Abu Dawud 101, Ibn Majah 399",
    when: "Before beginning wudu",
  },
  {
    id: "wudu-2",
    title: "After Wudu",
    category: "Wudu",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    transliteration:
      "Ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    translation:
      "I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and messenger.",
    source: "Muslim 234",
    when: "After completing wudu — the eight gates of Paradise opened for him",
  },
  {
    id: "wudu-3",
    title: "After Wudu (Tawwabin)",
    category: "Wudu",
    arabic: "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    transliteration: "Allahummaj-'alni minat-tawwabin, waj-'alni minal-mutatahhirin.",
    translation:
      "O Allah, make me among those who repent often and those who purify themselves.",
    source: "Tirmidhi 55",
    when: "After wudu",
  },

  // ─── Home ─────────────────────────────────────────────────────────────────
  {
    id: "home-1",
    title: "Leaving the House",
    category: "Home",
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "Bismillah, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah.",
    translation:
      "In the Name of Allah, I place my trust in Allah, and there is no power nor strength except with Allah.",
    source: "Abu Dawud 5095, Tirmidhi 3426",
    when: "When leaving the house — sufficed, guided and protected",
  },
  {
    id: "home-2",
    title: "Entering the House",
    category: "Home",
    arabic:
      "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    transliteration:
      "Bismillahi walajna, wa bismillahi kharajna, wa 'alallahi Rabbina tawakkalna.",
    translation:
      "In the Name of Allah we enter, in the Name of Allah we leave, and upon our Lord we rely.",
    source: "Abu Dawud 5096",
    when: "When entering the house — then greet your family with salam",
  },

  // ─── Mosque ───────────────────────────────────────────────────────────────
  {
    id: "mosque-1",
    title: "Going to the Mosque",
    category: "Mosque",
    arabic:
      "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَاجْعَلْ فِي سَمْعِي نُورًا، وَاجْعَلْ فِي بَصَرِي نُورًا، وَاجْعَلْ مِنْ خَلْفِي نُورًا، وَمِنْ أَمَامِي نُورًا، وَاجْعَلْ مِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا، اللَّهُمَّ أَعْطِنِي نُورًا",
    transliteration:
      "Allahummaj-'al fi qalbi nuran, wa fi lisani nuran, waj-'al fi sam'i nuran, waj-'al fi basari nuran, waj-'al min khalfi nuran, wa min amami nuran, waj-'al min fawqi nuran, wa min tahti nuran, Allahumma a'tini nura.",
    translation:
      "O Allah, place light in my heart, on my tongue, in my hearing, in my sight, behind me, before me, above me, and below me. O Allah, grant me light.",
    source: "Bukhari 6316, Muslim 763",
    when: "On the way to the mosque",
  },
  {
    id: "mosque-2",
    title: "Entering the Mosque",
    category: "Mosque",
    arabic:
      "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ. بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration:
      "A'udhu billahil-'azim, wa biwajhihil-karim, wa sultanihil-qadim, minash-shaytanir-rajim. Bismillah, was-salatu was-salamu 'ala Rasulillah, Allahumma-ftah li abwaba rahmatik.",
    translation:
      "I seek refuge in Allah the Magnificent, in His Noble Face, in His eternal authority, from Satan the accursed. In the Name of Allah, prayers and peace upon the Messenger of Allah. O Allah, open for me the gates of Your mercy.",
    source: "Abu Dawud 466, Muslim 713",
    when: "Step in with the right foot first",
  },
  {
    id: "mosque-3",
    title: "Leaving the Mosque",
    category: "Mosque",
    arabic:
      "بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration:
      "Bismillah, was-salatu was-salamu 'ala Rasulillah, Allahumma inni as'aluka min fadlik, Allahumma-'simni minash-shaytanir-rajim.",
    translation:
      "In the Name of Allah, prayers and peace upon the Messenger of Allah. O Allah, I ask You from Your bounty. O Allah, protect me from Satan the accursed.",
    source: "Ibn Majah 773, Muslim 713",
    when: "Step out with the left foot first",
  },

  // ─── Adhan ────────────────────────────────────────────────────────────────
  {
    id: "adhan-1",
    title: "Responding to the Adhan",
    category: "Adhan",
    arabic: "يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ",
    transliteration: "Repeat what the mu'adhdhin says.",
    translation:
      "Repeat after the mu'adhdhin word for word, except after 'Hayya 'alas-Salah' and 'Hayya 'alal-Falah' say 'La hawla wa la quwwata illa billah.'",
    source: "Bukhari 611, Muslim 384",
    when: "While the adhan is called",
  },
  {
    id: "adhan-2",
    title: "After the Adhan",
    category: "Adhan",
    arabic:
      "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    transliteration:
      "Allahumma Rabba hadhihid-da'watit-tammah, was-salatil-qa'imah, ati Muhammadanil-wasilata wal-fadilah, wab'ath-hu maqaman mahmudanil-ladhi wa'adtah.",
    translation:
      "O Allah, Lord of this perfect call and established prayer, grant Muhammad al-Wasilah and al-Fadilah, and raise him to the praiseworthy station which You promised him.",
    source: "Bukhari 614",
    when: "After the adhan — entitled to the Prophet's intercession",
  },
  {
    id: "adhan-3",
    title: "Bearing Witness After Adhan",
    category: "Adhan",
    arabic:
      "وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا",
    transliteration:
      "Wa ana ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa anna Muhammadan 'abduhu wa rasuluh, raditu billahi Rabban, wa bi Muhammadin rasulan, wa bil-Islami dinan.",
    translation:
      "And I bear witness that there is no god but Allah alone, with no partner, and that Muhammad is His servant and messenger. I am pleased with Allah as my Lord, Muhammad as my Messenger, and Islam as my religion.",
    source: "Muslim 386",
    when: "On hearing the shahadah in the adhan — sins forgiven",
  },
  {
    id: "adhan-4",
    title: "Between Adhan and Iqamah",
    category: "Adhan",
    arabic: "الدُّعَاءُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ لَا يُرَدُّ",
    transliteration: "Ad-du'a'u baynal-adhani wal-iqamati la yuradd.",
    translation: "Du'a between the adhan and iqamah is not rejected — so make du'a.",
    source: "Abu Dawud 521, Tirmidhi 212",
    when: "Between adhan and iqamah",
  },

  // ─── Prayer ───────────────────────────────────────────────────────────────
  {
    id: "prayer-1",
    title: "Opening Du'a (Istiftah)",
    category: "Prayer",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ",
    transliteration:
      "Subhanaka Allahumma wa bihamdik, wa tabarakas-muk, wa ta'ala jadduk, wa la ilaha ghayruk.",
    translation:
      "Glory be to You, O Allah, and praise. Blessed is Your Name and exalted is Your Majesty. There is no god other than You.",
    source: "Abu Dawud 776, Tirmidhi 243",
    when: "After takbir al-ihram before Fatihah",
  },
  {
    id: "prayer-2",
    title: "Istiftah (Allahumma Ba'id)",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ",
    transliteration:
      "Allahumma ba'id bayni wa bayna khatayaya kama ba'adta baynal-mashriqi wal-maghrib, Allahumma naqqini min khatayaya kama yunaqqath-thawbul-abyadu minad-danas, Allahummagh-silni min khatayaya bil-ma'i wath-thalji wal-barad.",
    translation:
      "O Allah, distance me from my sins as You have distanced the East from the West. O Allah, cleanse me of my sins as a white garment is cleansed of dirt. O Allah, wash away my sins with water, snow and hail.",
    source: "Bukhari 744, Muslim 598",
    when: "Opening supplication in obligatory prayer",
  },
  {
    id: "prayer-3",
    title: "Ruku'",
    category: "Prayer",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    transliteration: "Subhana Rabbiyal-'azim.",
    translation: "Glory be to my Lord, the Most Great.",
    source: "Muslim 772",
    when: "In ruku' (three times or more)",
  },
  {
    id: "prayer-4",
    title: "Ruku' Glorification",
    category: "Prayer",
    arabic: "سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي",
    transliteration: "Subhanaka Allahumma Rabbana wa bihamdik, Allahumma-ghfir li.",
    translation: "Glory be to You, O Allah, our Lord, and praise. O Allah, forgive me.",
    source: "Bukhari 794, Muslim 484",
    when: "In ruku' and sujud",
  },
  {
    id: "prayer-5",
    title: "Rising from Ruku'",
    category: "Prayer",
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
    transliteration: "Sami'allahu liman hamidah.",
    translation: "Allah hears whoever praises Him.",
    source: "Bukhari 789",
    when: "While rising from ruku'",
  },
  {
    id: "prayer-6",
    title: "After Rising from Ruku'",
    category: "Prayer",
    arabic: "رَبَّنَا وَلَكَ الْحَمْدُ، حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    transliteration: "Rabbana wa lakal-hamd, hamdan kathiran tayyiban mubarakan fih.",
    translation:
      "Our Lord, to You belongs all praise — abundant, pure and blessed praise.",
    source: "Bukhari 799",
    when: "After rising from ruku' (i'tidal)",
  },
  {
    id: "prayer-7",
    title: "Sujud",
    category: "Prayer",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    transliteration: "Subhana Rabbiyal-A'la.",
    translation: "Glory be to my Lord, the Most High.",
    source: "Muslim 772",
    when: "In sujud (three times or more)",
  },
  {
    id: "prayer-8",
    title: "Du'a in Sujud",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    transliteration:
      "Allahummagh-fir li dhanbi kullah, diqqahu wa jillah, wa awwalahu wa akhirah, wa 'alaniyatahu wa sirrah.",
    translation:
      "O Allah, forgive me all my sins — small and great, first and last, public and private.",
    source: "Muslim 483",
    when: "During sujud",
  },
  {
    id: "prayer-9",
    title: "Between the Two Prostrations",
    category: "Prayer",
    arabic:
      "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    transliteration: "Rabbi-ghfir li, Rabbi-ghfir li.",
    translation: "My Lord, forgive me. My Lord, forgive me.",
    source: "Abu Dawud 874, Ibn Majah 897",
    when: "Sitting between the two sujuds",
  },
  {
    id: "prayer-10",
    title: "Tashahhud",
    category: "Prayer",
    arabic:
      "التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    transliteration:
      "At-tahiyyatu lillah, was-salawatu wat-tayyibat, as-salamu 'alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh, as-salamu 'alayna wa 'ala 'ibadillahis-salihin, ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    translation:
      "All compliments, prayers and pure words are for Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and Messenger.",
    source: "Bukhari 831, Muslim 402",
    when: "Sitting in tashahhud",
  },
  {
    id: "prayer-11",
    title: "Salawat Ibrahimiyyah",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    transliteration:
      "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid, Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid.",
    translation:
      "O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious. O Allah, send blessings upon Muhammad and the family of Muhammad as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
    source: "Bukhari 3370, Muslim 406",
    when: "In the final tashahhud before salam",
  },
  {
    id: "prayer-12",
    title: "Before Salam — Four Refuges",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ جَهَنَّمَ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    transliteration:
      "Allahumma inni a'udhu bika min 'adhabil-qabr, wa min 'adhabi jahannam, wa min fitnatil-mahya wal-mamat, wa min sharri fitnatil-Masihid-Dajjal.",
    translation:
      "O Allah, I seek refuge in You from the punishment of the grave, the punishment of Hell, the trials of life and death, and the evil of the trial of the Antichrist.",
    source: "Bukhari 1377, Muslim 588",
    when: "Before salam in every prayer",
  },
  {
    id: "prayer-13",
    title: "Du'a of Abu Bakr (Before Salam)",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    transliteration:
      "Allahumma inni zalamtu nafsi zulman kathiran, wa la yaghfirudh-dhunuba illa anta, faghfir li maghfiratan min 'indik, warhamni innaka antal-Ghafurur-Rahim.",
    translation:
      "O Allah, I have wronged myself greatly, and none forgives sins but You. So forgive me with forgiveness from You, and have mercy on me; indeed, You are the All-Forgiving, the Most Merciful.",
    source: "Bukhari 834, Muslim 2705",
    when: "Before salam",
  },
  {
    id: "prayer-14",
    title: "After Salam — Istighfar 3x",
    category: "Prayer",
    arabic: "أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ",
    transliteration: "Astaghfirullah, astaghfirullah, astaghfirullah.",
    translation: "I seek Allah's forgiveness (three times).",
    source: "Muslim 591",
    when: "Immediately after salam",
  },
  {
    id: "prayer-15",
    title: "After Salam — Allahumma Antas-Salam",
    category: "Prayer",
    arabic:
      "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    transliteration:
      "Allahumma antas-salam, wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.",
    translation:
      "O Allah, You are Peace, and from You is peace. Blessed are You, O Possessor of Majesty and Honour.",
    source: "Muslim 591",
    when: "After the three istighfar following salam",
  },
  {
    id: "prayer-16",
    title: "After Salam — Tawhid",
    category: "Prayer",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir. Allahumma la mani'a lima a'tayt, wa la mu'tiya lima mana't, wa la yanfa'u dhal-jaddi minkal-jadd.",
    translation:
      "There is no god but Allah alone, with no partner. To Him belongs all dominion and praise, and He is over all things competent. O Allah, none can withhold what You give, and none can give what You withhold; and no fortune-bearer can benefit himself against You.",
    source: "Bukhari 844, Muslim 593",
    when: "After every obligatory prayer",
  },
  {
    id: "prayer-17",
    title: "After Salam — Help in Dhikr",
    category: "Prayer",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ",
    transliteration: "Allahumma a'inni 'ala dhikrik, wa shukrik, wa husni 'ibadatik.",
    translation:
      "O Allah, help me to remember You, to thank You, and to worship You in the best way.",
    source: "Abu Dawud 1522, Nasai 1303",
    when: "After every prayer",
  },
  {
    id: "prayer-18",
    title: "After Fajr & Maghrib (7x)",
    category: "Prayer",
    arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ",
    transliteration: "Allahumma ajirni minan-nar.",
    translation: "O Allah, save me from the Fire.",
    source: "Abu Dawud 5079",
    when: "Seven times after Fajr and Maghrib",
  },
  {
    id: "prayer-19",
    title: "After Fajr",
    category: "Prayer",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    translation:
      "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.",
    source: "Ibn Majah 925",
    when: "After Fajr salam",
  },

  // ─── Witr / Qunoot ────────────────────────────────────────────────────────
  {
    id: "witr-1",
    title: "Qunoot in Witr",
    category: "Witr",
    arabic:
      "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
    transliteration:
      "Allahummah-dini fi man hadayt, wa 'afini fi man 'afayt, wa tawallani fi man tawallayt, wa barik li fi ma a'tayt, wa qini sharra ma qadayt, innaka taqdi wa la yuqda 'alayk, wa innahu la yadhillu man walayt, wa la ya'izzu man 'adayt, tabarakta Rabbana wa ta'alayt.",
    translation:
      "O Allah, guide me among those You have guided; grant me wellbeing among those You have given wellbeing; befriend me among those You have befriended; bless me in what You have given; and protect me from the evil You have decreed. Indeed, You decree and none decrees against You; he whom You befriend is never humbled, and he whom You oppose is never honoured. Blessed are You, our Lord, and Exalted.",
    source: "Abu Dawud 1425, Tirmidhi 464",
    when: "Qunoot in Witr prayer",
  },
  {
    id: "witr-2",
    title: "After Witr (3x)",
    category: "Witr",
    arabic: "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ",
    transliteration: "Subhanal-Malikil-Quddus.",
    translation: "Glory be to the King, the Most Holy.",
    source: "Abu Dawud 1430, Nasai 1699",
    when: "Three times after the salam of Witr; the third time raised aloud",
  },
  {
    id: "witr-3",
    title: "Du'a After Witr",
    category: "Witr",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ، لَا أُحْصِي ثَنَاءً عَلَيْكَ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ",
    transliteration:
      "Allahumma inni a'udhu biridaka min sakhatik, wa bimu'afatika min 'uqubatik, wa a'udhu bika mink, la uhsi thana'an 'alayk, anta kama athnayta 'ala nafsik.",
    translation:
      "O Allah, I seek refuge in Your pleasure from Your displeasure, in Your pardon from Your punishment, and in You from You. I cannot enumerate Your praise; You are as You have praised Yourself.",
    source: "Abu Dawud 1427, Tirmidhi 3566",
    when: "After Witr",
  },

  // ─── Funeral / Graves ─────────────────────────────────────────────────────
  {
    id: "funeral-1",
    title: "Janazah Prayer (1st Takbir)",
    category: "Funeral",
    arabic: "الْفَاتِحَة",
    transliteration: "Recite Surah al-Fatihah.",
    translation: "Recite al-Fatihah after the first takbir of the funeral prayer.",
    source: "Bukhari 1335",
    when: "Janazah prayer",
  },
  {
    id: "funeral-2",
    title: "Janazah Du'a",
    category: "Funeral",
    arabic:
      "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ، وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ، وَأَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ",
    transliteration:
      "Allahummagh-fir lahu warhamh, wa 'afihi wa'fu 'anh, wa akrim nuzulah, wa wassi' mudkhalah, waghsilhu bil-ma'i wath-thalji wal-barad, wa naqqihi minal-khataya kama naqqaytath-thawbal-abyada minad-danas, wa abdilhu daran khayran min darih, wa ahlan khayran min ahlih, wa zawjan khayran min zawjih, wa adkhilhul-jannah, wa a'idh-hu min 'adhabil-qabri wa 'adhabin-nar.",
    translation:
      "O Allah, forgive him, have mercy on him, give him strength and pardon him. Be generous to him and cause his entrance to be wide; wash him with water, snow and hail. Cleanse him of his sins as a white garment is cleansed. Replace his home with a better one, his family with a better one, his spouse with a better one. Admit him into Paradise and protect him from the punishment of the grave and the Fire.",
    source: "Muslim 963",
    when: "After the third takbir of janazah",
  },
  {
    id: "funeral-3",
    title: "Janazah Du'a for a Child",
    category: "Funeral",
    arabic:
      "اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا وَسَلَفًا وَأَجْرًا",
    transliteration: "Allahummaj-'alhu lana faratan wa salafan wa ajran.",
    translation:
      "O Allah, make him a means of advance reward, treasure and recompense for us.",
    source: "Bukhari (mu'allaq); Bayhaqi 6986",
    when: "Janazah of a child",
  },
  {
    id: "funeral-4",
    title: "After Burial",
    category: "Funeral",
    arabic:
      "اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ثَبِّتْهُ",
    transliteration: "Allahummagh-fir lah, Allahumma thabbithu.",
    translation: "O Allah, forgive him. O Allah, make him firm.",
    source: "Abu Dawud 3221",
    when: "After lowering the deceased into the grave",
  },
  {
    id: "funeral-5",
    title: "Visiting Graves",
    category: "Funeral",
    arabic:
      "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ",
    transliteration:
      "As-salamu 'alaykum ahlad-diyari minal-mu'minina wal-muslimin, wa inna in sha'allahu bikum lahiqun, nas'alullaha lana wa lakumul-'afiyah.",
    translation:
      "Peace be upon you, O dwellers of these abodes among the believers and Muslims. We shall, Allah willing, join you. We ask Allah for wellbeing for us and for you.",
    source: "Muslim 975",
    when: "When visiting a graveyard",
  },
  {
    id: "funeral-6",
    title: "Condolence",
    category: "Funeral",
    arabic:
      "إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ",
    transliteration:
      "Inna lillahi ma akhadh, wa lahu ma a'ta, wa kullu shay'in 'indahu bi'ajalin musamma, faltasbir wa lahtasib.",
    translation:
      "Indeed, to Allah belongs what He took, and to Him belongs what He gave; everything with Him has an appointed term. So be patient and seek reward.",
    source: "Bukhari 1284, Muslim 923",
    when: "Offering condolence",
  },
  {
    id: "funeral-7",
    title: "Upon Receiving News of Death",
    category: "Funeral",
    arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
    transliteration: "Inna lillahi wa inna ilayhi raji'un.",
    translation: "Indeed, to Allah we belong and to Him we shall return.",
    source: "Qur'an 2:156",
    when: "On hearing of a death or any calamity",
  },
  {
    id: "funeral-8",
    title: "Closing the Eyes of the Dead",
    category: "Funeral",
    arabic:
      "اللَّهُمَّ اغْفِرْ لِفُلَانٍ، وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ، وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ الْعَالَمِينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ وَنَوِّرْ لَهُ فِيهِ",
    transliteration:
      "Allahummagh-fir li fulan, warfa' darajatahu fil-mahdiyyin, wakhlufhu fi 'aqibihi fil-ghabirin, waghfir lana wa lahu ya Rabbal-'alamin, wafsah lahu fi qabrihi wa nawwir lahu fih.",
    translation:
      "O Allah, forgive [name], raise his rank among the rightly guided, succeed him among his descendants, forgive us and him, O Lord of the worlds. Make his grave spacious and fill it with light.",
    source: "Muslim 920",
    when: "Closing the eyes of the deceased",
  },

  // ─── Distress / Sorrow / Anxiety ──────────────────────────────────────────
  {
    id: "distress-1",
    title: "Du'a of Distress (Yunus)",
    category: "Distress",
    arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    transliteration: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin.",
    translation:
      "There is no god but You; glory be to You. Indeed, I have been of the wrongdoers.",
    source: "Qur'an 21:87; Tirmidhi 3505",
    when: "In distress; Allah answered Yunus through it",
  },
  {
    id: "distress-2",
    title: "Anxiety & Sorrow",
    category: "Distress",
    arabic:
      "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي",
    transliteration:
      "Allahumma inni 'abduk, ibnu 'abdik, ibnu amatik, nasiyati biyadik, madin fiyya hukmuk, 'adlun fiyya qada'uk, as'aluka bikullis-min huwa lak, sammayta bihi nafsak, aw anzaltahu fi kitabik, aw 'allamtahu ahadan min khalqik, aw-ista'tharta bihi fi 'ilmil-ghaybi 'indak, an taj'alal-Qur'ana rabi'a qalbi, wa nura sadri, wa jila'a huzni, wa dhahaba hammi.",
    translation:
      "O Allah, I am Your servant, son of Your servant, son of Your maidservant. My forelock is in Your hand. Your judgment over me is binding, and Your decree concerning me is just. I ask You by every name that belongs to You, by which You named Yourself, revealed in Your Book, taught any of Your creation, or kept hidden in the unseen with You — that You make the Qur'an the springtime of my heart, the light of my chest, the remover of my sorrow, and the dispeller of my anxiety.",
    source: "Ahmad 3712",
    when: "Anxiety and sorrow — Allah removes it",
  },
  {
    id: "distress-3",
    title: "In Hardship",
    category: "Distress",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    transliteration:
      "La ilaha illallahul-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ard wa Rabbul-'Arshil-Karim.",
    translation:
      "There is no god but Allah, the Most Great, the Most Forbearing. There is no god but Allah, Lord of the Mighty Throne. There is no god but Allah, Lord of the heavens, the earth and the Noble Throne.",
    source: "Bukhari 6346, Muslim 2730",
    when: "In moments of severe distress",
  },
  {
    id: "distress-4",
    title: "When Something Worries You",
    category: "Distress",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    transliteration: "Hasbunallahu wa ni'mal-wakil.",
    translation: "Allah is sufficient for us, and what an excellent Trustee He is.",
    source: "Qur'an 3:173; Bukhari 4563",
    when: "When matters become difficult",
  },
  {
    id: "distress-5",
    title: "Ya Hayyu Ya Qayyum (Distress)",
    category: "Distress",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Ya Hayyu ya Qayyumu birahmatika astaghith.",
    translation: "O Ever-Living, O Sustainer, by Your mercy I seek help.",
    source: "Tirmidhi 3524",
    when: "In moments of grief",
  },
  {
    id: "distress-6",
    title: "Du'a of the Fish (Distress)",
    category: "Distress",
    arabic: "اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا",
    transliteration: "Allahu Allahu Rabbi la ushriku bihi shay'an.",
    translation:
      "Allah, Allah is my Lord; I do not associate anything as partner with Him.",
    source: "Abu Dawud 1525",
    when: "When pressed by difficulty",
  },

  // ─── Sickness ─────────────────────────────────────────────────────────────
  {
    id: "sick-1",
    title: "Visiting the Sick",
    category: "Sickness",
    arabic: "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ",
    transliteration: "La ba'sa tahurun in sha'allah.",
    translation:
      "No harm; (this illness shall be) a purification, Allah willing.",
    source: "Bukhari 3616",
    when: "When visiting the sick",
  },
  {
    id: "sick-2",
    title: "Du'a for the Sick (7x)",
    category: "Sickness",
    arabic:
      "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
    transliteration: "As'alullahal-'Azima Rabbal-'Arshil-'Azimi an yashfiyak.",
    translation:
      "I ask Allah the Almighty, Lord of the Mighty Throne, to cure you.",
    source: "Abu Dawud 3106, Tirmidhi 2083",
    when: "Visit the sick and recite seven times — Allah will cure unless their time has come",
  },
  {
    id: "sick-3",
    title: "Ruqyah of the Prophet ﷺ",
    category: "Sickness",
    arabic:
      "اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
    transliteration:
      "Allahumma Rabban-nas, adh-hibil-ba's, ishfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqaman.",
    translation:
      "O Allah, Lord of mankind, remove the harm. Cure, for You are the Healer. There is no cure but Your cure — a cure that leaves no illness.",
    source: "Bukhari 5675, Muslim 2191",
    when: "Ruqyah for any illness",
  },
  {
    id: "sick-4",
    title: "Pain in the Body (7x)",
    category: "Sickness",
    arabic:
      "بِسْمِ اللَّهِ (ثَلَاثًا)، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعًا)",
    transliteration:
      "Bismillah (3x), A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir (7x).",
    translation:
      "In the Name of Allah (3 times). I seek refuge in Allah and His power from the evil of what I feel and fear (7 times).",
    source: "Muslim 2202",
    when: "Place hand on the painful spot",
  },
  {
    id: "sick-5",
    title: "Visiting One Whose Time is Near",
    category: "Sickness",
    arabic: "لَقِّنُوا مَوْتَاكُمْ لَا إِلَهَ إِلَّا اللَّهُ",
    transliteration: "Laqqinu mawtakum la ilaha illallah.",
    translation:
      "Prompt your dying with 'La ilaha illallah' — whoever's last words are these will enter Paradise.",
    source: "Muslim 916, Abu Dawud 3117",
    when: "Beside one nearing death",
  },
  {
    id: "sick-6",
    title: "When Pain Strikes",
    category: "Sickness",
    arabic: "اللَّهُمَّ اشْفِنِي شِفَاءً لَا يُغَادِرُ سَقَمًا",
    transliteration: "Allahumma-shfini shifa'an la yughadiru saqaman.",
    translation: "O Allah, cure me with a cure that leaves no illness.",
    source: "Bukhari 5675",
    when: "When ill",
  },

  // ─── Travel ───────────────────────────────────────────────────────────────
  {
    id: "travel-1",
    title: "Mounting the Vehicle",
    category: "Travel",
    arabic:
      "بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration:
      "Bismillah, alhamdulillah, Subhanal-ladhi sakh-khara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun.",
    translation:
      "In the Name of Allah, all praise is for Allah. Glory be to the One who subjected this to us; we could not have done it ourselves. Indeed, to our Lord we shall return.",
    source: "Muslim 1342; Qur'an 43:13-14",
    when: "When mounting a vehicle or mount",
  },
  {
    id: "travel-2",
    title: "Setting Out on a Journey",
    category: "Travel",
    arabic:
      "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
    transliteration:
      "Allahumma inna nas'aluka fi safarina hadhal-birra wat-taqwa, wa minal-'amali ma tarda, Allahumma hawwin 'alayna safarana hadha, watwi 'anna bu'dah, Allahumma antas-Sahibu fis-safar, wal-Khalifatu fil-ahl, Allahumma inni a'udhu bika min wa'tha'is-safar, wa ka'abatil-manzar, wa su'il-munqalabi fil-mali wal-ahl.",
    translation:
      "O Allah, we ask You on this journey for righteousness, piety, and deeds that please You. O Allah, make this journey easy for us and fold up its distance. O Allah, You are the Companion on the journey and the Successor over the family. O Allah, I seek refuge in You from the hardship of travel, gloom of sights, and an evil turn in wealth and family.",
    source: "Muslim 1342",
    when: "When starting a journey",
  },
  {
    id: "travel-3",
    title: "Returning from a Journey",
    category: "Travel",
    arabic:
      "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    transliteration: "Ayibuna, ta'ibuna, 'abiduna, li Rabbina hamidun.",
    translation:
      "We return, repent, worship and praise our Lord.",
    source: "Muslim 1344",
    when: "When returning home from a journey",
  },
  {
    id: "travel-4",
    title: "Going Uphill / Downhill",
    category: "Travel",
    arabic: "إِذَا صَعِدُوا كَبَّرُوا، وَإِذَا نَزَلُوا سَبَّحُوا",
    transliteration: "Saying Allahu Akbar when going up; Subhanallah when going down.",
    translation: "Say Allahu Akbar when ascending and Subhanallah when descending.",
    source: "Bukhari 2993",
    when: "Travelling over varied terrain",
  },
  {
    id: "travel-5",
    title: "Stopping at a Place",
    category: "Travel",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq.",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He created.",
    source: "Muslim 2708",
    when: "When stopping at any place during travel — nothing will harm you",
  },
  {
    id: "travel-6",
    title: "Entering a Town",
    category: "Travel",
    arabic:
      "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الْأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، وَرَبَّ الشَّيَاطِينِ وَمَا أَضْلَلْنَ، وَرَبَّ الرِّيَاحِ وَمَا ذَرَيْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ وَخَيْرَ أَهْلِهَا، وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ أَهْلِهَا وَشَرِّ مَا فِيهَا",
    transliteration:
      "Allahumma Rabbas-samawatis-sab'i wa ma azlalna, wa Rabbal-aradinas-sab'i wa ma aqlalna, wa Rabbash-shayatini wa ma adlalna, wa Rabbar-riyahi wa ma dharayna, as'aluka khayra hadhihil-qaryah wa khayra ahliha, wa khayra ma fiha, wa a'udhu bika min sharriha wa sharri ahliha wa sharri ma fiha.",
    translation:
      "O Allah, Lord of the seven heavens and what they overshadow, Lord of the seven earths and what they carry, Lord of the devils and what they mislead, Lord of the winds and what they scatter — I ask You for the good of this town, its people and what is in it, and I seek refuge in You from its evil, the evil of its people, and the evil within it.",
    source: "Nasai (Sunan al-Kubra) 8775",
    when: "On entering a new town",
  },
  {
    id: "travel-7",
    title: "Du'a of the Traveller",
    category: "Travel",
    arabic: "دَعْوَةُ الْمُسَافِرِ مُسْتَجَابَةٌ",
    transliteration: "Da'watul-musafiri mustajabah.",
    translation: "The supplication of the traveller is answered.",
    source: "Abu Dawud 1536, Tirmidhi 1905",
    when: "Make du'a while travelling",
  },
  {
    id: "travel-8",
    title: "Farewell to Traveller",
    category: "Travel",
    arabic: "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ",
    transliteration: "Astawdi'ullaha dinak, wa amanatak, wa khawatima 'amalik.",
    translation:
      "I entrust to Allah your religion, your trust and your final deeds.",
    source: "Tirmidhi 3443, Ahmad 4524",
    when: "Saying farewell to one travelling",
  },
  {
    id: "travel-9",
    title: "Traveller Bidding Farewell to Those Staying",
    category: "Travel",
    arabic: "أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ",
    transliteration: "Astawdi'ukumullahal-ladhi la tadi'u wada'i'uh.",
    translation: "I entrust you to Allah, whose deposits are never lost.",
    source: "Ibn Majah 2825, Ahmad 4957",
    when: "Traveller saying goodbye",
  },

  // ─── Marketplace ──────────────────────────────────────────────────────────
  {
    id: "market-1",
    title: "Entering the Marketplace",
    category: "Marketplace",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, yuhyi wa yumit, wa huwa Hayyun la yamut, biyadihil-khayr, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "There is no god but Allah alone, with no partner. To Him belongs the dominion and praise. He gives life and causes death, and He is Living and does not die. In His Hand is all good, and He is over all things competent.",
    source: "Tirmidhi 3428, Ibn Majah 2235",
    when: "On entering the market — million good deeds, million sins erased",
  },

  // ─── Eating & Drinking ───────────────────────────────────────────────────
  {
    id: "food-1",
    title: "Before Eating",
    category: "Eating",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah.",
    translation: "In the Name of Allah.",
    source: "Bukhari 5376, Muslim 2022",
    when: "Before eating; if forgotten say 'Bismillahi awwalahu wa akhirah'",
  },
  {
    id: "food-2",
    title: "Forgot to Say Bismillah",
    category: "Eating",
    arabic: "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",
    transliteration: "Bismillahi awwalahu wa akhirah.",
    translation: "In the Name of Allah at its beginning and its end.",
    source: "Abu Dawud 3767, Tirmidhi 1858",
    when: "If one forgets to say Bismillah at the start",
  },
  {
    id: "food-3",
    title: "After Eating",
    category: "Eating",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alhamdulillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",
    translation:
      "All praise is for Allah who fed me this and provided it for me with no power or might on my part.",
    source: "Abu Dawud 4023, Tirmidhi 3458",
    when: "After eating — past sins forgiven",
  },
  {
    id: "food-4",
    title: "After Eating (Alhamdulillah)",
    category: "Eating",
    arabic:
      "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا",
    transliteration:
      "Alhamdulillahi hamdan kathiran tayyiban mubarakan fih, ghayra makfiyyin wa la muwadda'in wa la mustaghnan 'anhu Rabbana.",
    translation:
      "All praise is for Allah — abundant, pure and blessed; not insufficient, not abandoned, and not dispensed with, our Lord.",
    source: "Bukhari 5458",
    when: "After eating",
  },
  {
    id: "food-5",
    title: "Guest's Du'a for Host",
    category: "Eating",
    arabic:
      "اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ",
    transliteration: "Allahumma barik lahum fima razaqtahum, waghfir lahum warhamhum.",
    translation:
      "O Allah, bless them in what You have provided them, forgive them and have mercy on them.",
    source: "Muslim 2042",
    when: "Guest praying for the host",
  },
  {
    id: "food-6",
    title: "Du'a After Drinking Milk",
    category: "Eating",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ",
    transliteration: "Allahumma barik lana fihi wa zidna minh.",
    translation: "O Allah, bless it for us and increase us from it.",
    source: "Abu Dawud 3730, Tirmidhi 3455",
    when: "After drinking milk",
  },
  {
    id: "food-7",
    title: "Breaking the Fast",
    category: "Eating",
    arabic:
      "ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    transliteration: "Dhahabaz-zama', wabtallatil-'uruq, wa thabatal-ajru in sha'allah.",
    translation:
      "The thirst is gone, the veins are moistened, and the reward is confirmed, Allah willing.",
    source: "Abu Dawud 2357",
    when: "When breaking fast (after iftar)",
  },
  {
    id: "food-8",
    title: "Iftar Du'a — Faster Breaking Fast at Someone's",
    category: "Eating",
    arabic:
      "أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ",
    transliteration:
      "Aftara 'indakumus-sa'imun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah.",
    translation:
      "May the fasting break their fast at your home, may the righteous eat your food, and may the angels send blessings upon you.",
    source: "Abu Dawud 3854, Ibn Majah 1747",
    when: "When breaking fast at someone else's house",
  },
  {
    id: "food-9",
    title: "When Invited but Fasting",
    category: "Eating",
    arabic: "إِنِّي صَائِمٌ",
    transliteration: "Inni sa'im.",
    translation: "Indeed, I am fasting.",
    source: "Muslim 1150",
    when: "If invited to food while fasting",
  },
  {
    id: "food-10",
    title: "Suhoor",
    category: "Eating",
    arabic: "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً",
    transliteration: "Tasahharu fa inna fis-suhuri barakah.",
    translation: "Eat suhoor, for there is blessing in suhoor.",
    source: "Bukhari 1923, Muslim 1095",
    when: "Pre-dawn meal during fasting",
  },

  // ─── Sneezing / Yawning ──────────────────────────────────────────────────
  {
    id: "sneeze-1",
    title: "After Sneezing",
    category: "Sneezing",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah.",
    translation: "All praise is for Allah.",
    source: "Bukhari 6224",
    when: "After sneezing",
  },
  {
    id: "sneeze-2",
    title: "Reply to Sneezer",
    category: "Sneezing",
    arabic: "يَرْحَمُكَ اللَّهُ",
    transliteration: "Yarhamukallah.",
    translation: "May Allah have mercy on you.",
    source: "Bukhari 6224",
    when: "When someone sneezes and praises Allah",
  },
  {
    id: "sneeze-3",
    title: "Sneezer's Reply Back",
    category: "Sneezing",
    arabic: "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    transliteration: "Yahdikumullahu wa yuslihu balakum.",
    translation: "May Allah guide you and rectify your affair.",
    source: "Bukhari 6224",
    when: "Sneezer's reply",
  },
  {
    id: "yawn-1",
    title: "Yawning",
    category: "Sneezing",
    arabic: "إِذَا تَثَاءَبَ أَحَدُكُمْ فَلْيُمْسِكْ بِيَدِهِ عَلَى فِيهِ",
    transliteration: "Idha tatha'aba ahadukum falyumsik biyadihi 'ala fih.",
    translation:
      "When one of you yawns, let him cover his mouth with his hand, for Satan enters with it.",
    source: "Muslim 2995",
    when: "When yawning — suppress it as much as possible",
  },

  // ─── Marriage ─────────────────────────────────────────────────────────────
  {
    id: "marriage-1",
    title: "Congratulating the Married Couple",
    category: "Marriage",
    arabic:
      "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    transliteration: "Barakallahu lak, wa baraka 'alayk, wa jama'a baynakuma fi khayr.",
    translation:
      "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
    source: "Abu Dawud 2130, Tirmidhi 1091",
    when: "To the newly married",
  },
  {
    id: "marriage-2",
    title: "On the Wedding Night",
    category: "Marriage",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ",
    transliteration:
      "Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh, wa a'udhu bika min sharriha wa sharri ma jabaltaha 'alayh.",
    translation:
      "O Allah, I ask You for her goodness and the goodness You have made her inclined toward, and I seek refuge in You from her evil and the evil You have made her inclined toward.",
    source: "Abu Dawud 2160",
    when: "Husband places hand on wife's forehead on wedding night",
  },
  {
    id: "marriage-3",
    title: "Before Intimacy",
    category: "Marriage",
    arabic:
      "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا",
    transliteration:
      "Bismillah, Allahumma jannibnash-shaytan, wa jannibish-shaytana ma razaqtana.",
    translation:
      "In the Name of Allah. O Allah, keep Satan away from us and keep Satan away from what You provide us.",
    source: "Bukhari 6388, Muslim 1434",
    when: "Before intimacy — Satan will never harm the child granted",
  },

  // ─── Children ─────────────────────────────────────────────────────────────
  {
    id: "child-1",
    title: "Seeking Protection for Children",
    category: "Children",
    arabic: "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    transliteration:
      "U'idhukuma bikalimatillahit-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah.",
    translation:
      "I seek refuge for you both in the perfect words of Allah from every devil and creeping thing, and from every evil eye.",
    source: "Bukhari 3371",
    when: "Seeking protection for children — Ibrahim used it for Ismail and Ishaq",
  },
  {
    id: "child-2",
    title: "Congratulations on a Newborn",
    category: "Children",
    arabic:
      "بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ، وَشَكَرْتَ الْوَاهِبَ، وَبَلَغَ أَشُدَّهُ، وَرُزِقْتَ بِرَّهُ",
    transliteration:
      "Barakallahu laka fil-mawhubi lak, wa shakartal-Wahib, wa balagha ashuddah, wa ruziqta birrah.",
    translation:
      "May Allah bless you in what He has bestowed upon you. May you give thanks to the Giver, may the child reach maturity, and may you be blessed with his righteousness.",
    source: "An-Nawawi, al-Adhkar",
    when: "On the birth of a child",
  },

  // ─── Anger / Fear / Debt ─────────────────────────────────────────────────
  {
    id: "anger-1",
    title: "When Angry",
    category: "Anger",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration: "A'udhu billahi minash-shaytanir-rajim.",
    translation: "I seek refuge in Allah from Satan the accursed.",
    source: "Bukhari 6115, Muslim 2610",
    when: "When overcome by anger",
  },
  {
    id: "fear-1",
    title: "When Afraid",
    category: "Fear",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ",
    transliteration: "La ilaha illallah.",
    translation: "There is no god but Allah.",
    source: "Bukhari 3346, Muslim 2880",
    when: "On feeling afraid",
  },
  {
    id: "fear-2",
    title: "From an Enemy",
    category: "Fear",
    arabic: "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ",
    transliteration: "Allahumma inna naj'aluka fi nuhurihim, wa na'udhu bika min shururihim.",
    translation:
      "O Allah, we place You before them in their throats, and we seek refuge in You from their evils.",
    source: "Abu Dawud 1537, Nasai (Kubra) 8625",
    when: "Facing an enemy or hostile group",
  },
  {
    id: "debt-1",
    title: "Settling Debt",
    category: "Debt",
    arabic:
      "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    transliteration:
      "Allahumma-kfini bihalalika 'an haramik, wa aghnini bifadlika 'amman siwak.",
    translation:
      "O Allah, suffice me with what is lawful so I have no need of what is unlawful, and enrich me by Your bounty above all others.",
    source: "Tirmidhi 3563",
    when: "When burdened by debt",
  },
  {
    id: "debt-2",
    title: "Anxiety from Debt",
    category: "Debt",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-bukhli wal-jubn, wa dala'id-dayn, wa ghalabatir-rijal.",
    translation:
      "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debt, and being overpowered by men.",
    source: "Bukhari 6369",
    when: "When in debt",
  },

  // ─── Weather ──────────────────────────────────────────────────────────────
  {
    id: "rain-1",
    title: "When It Rains",
    category: "Weather",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    transliteration: "Allahumma sayyiban nafi'an.",
    translation: "O Allah, beneficial rain showers.",
    source: "Bukhari 1032",
    when: "When it rains",
  },
  {
    id: "rain-2",
    title: "After Rain",
    category: "Weather",
    arabic: "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ",
    transliteration: "Mutirna bifadlillahi wa rahmatih.",
    translation: "We have been given rain by the bounty of Allah and His mercy.",
    source: "Bukhari 846, Muslim 71",
    when: "After rainfall",
  },
  {
    id: "rain-3",
    title: "Excessive Rain",
    category: "Weather",
    arabic:
      "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ",
    transliteration:
      "Allahumma hawalayna wa la 'alayna, Allahumma 'alal-akami waz-zirab, wa butunil-awdiyah, wa manabitish-shajar.",
    translation:
      "O Allah, around us and not upon us. O Allah, upon the hills and mountains, the valleys, and where the trees grow.",
    source: "Bukhari 1014",
    when: "When rain becomes excessive",
  },
  {
    id: "wind-1",
    title: "Strong Wind",
    category: "Weather",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ",
    transliteration:
      "Allahumma inni as'aluka khayraha wa khayra ma fiha wa khayra ma ursilat bih, wa a'udhu bika min sharriha wa sharri ma fiha wa sharri ma ursilat bih.",
    translation:
      "O Allah, I ask You for its good, the good in it, and the good it was sent with; and I seek refuge in You from its evil, the evil in it, and the evil it was sent with.",
    source: "Muslim 899",
    when: "When the wind blows strongly",
  },
  {
    id: "thunder-1",
    title: "On Hearing Thunder",
    category: "Weather",
    arabic: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
    transliteration:
      "Subhanal-ladhi yusabbihur-ra'du bihamdihi wal-mala'ikatu min khifatih.",
    translation:
      "Glory be to the One whom thunder glorifies with praise, and the angels too out of awe of Him.",
    source: "Muwatta Malik 1822",
    when: "When hearing thunder",
  },
  {
    id: "moon-1",
    title: "Sighting the New Moon",
    category: "Weather",
    arabic:
      "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَى، رَبُّنَا وَرَبُّكَ اللَّهُ",
    transliteration:
      "Allahumma ahillahu 'alayna bil-amni wal-iman, was-salamati wal-Islam, wat-tawfiqi lima tuhibbu Rabbana wa tarda, Rabbuna wa Rabbukal-lah.",
    translation:
      "O Allah, bring it over us with security and faith, safety and Islam, and success in what You love and approve. Our Lord and your Lord is Allah.",
    source: "Tirmidhi 3451, Darimi 1729",
    when: "On sighting the crescent moon",
  },

  // ─── Hajj & Umrah ─────────────────────────────────────────────────────────
  {
    id: "hajj-1",
    title: "Talbiyah",
    category: "Hajj",
    arabic:
      "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
    transliteration:
      "Labbayka Allahumma labbayk, labbayka la sharika laka labbayk, innal-hamda wan-ni'mata laka wal-mulk, la sharika lak.",
    translation:
      "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Indeed, all praise, favour and dominion belong to You — You have no partner.",
    source: "Bukhari 1549, Muslim 1184",
    when: "From entering ihram until the first stoning at Jamrat al-'Aqabah",
  },
  {
    id: "hajj-2",
    title: "Black Stone (Takbir)",
    category: "Hajj",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu akbar.",
    translation: "Allah is the Greatest.",
    source: "Bukhari 1613",
    when: "On reaching the Black Stone in each circuit of tawaf",
  },
  {
    id: "hajj-3",
    title: "Between the Yemeni Corner and Black Stone",
    category: "Hajj",
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    translation:
      "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    source: "Qur'an 2:201; Abu Dawud 1892",
    when: "Between the Yemeni Corner and the Black Stone during tawaf",
  },
  {
    id: "hajj-4",
    title: "At Safa and Marwah",
    category: "Hajj",
    arabic: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ",
    transliteration: "Innas-Safa wal-Marwata min sha'a'irillah.",
    translation:
      "Indeed, Safa and Marwah are among the symbols of Allah — recite this on first approaching Safa, then face the Ka'bah and proclaim Allah's greatness three times.",
    source: "Qur'an 2:158; Muslim 1218",
    when: "When beginning Sa'i",
  },
  {
    id: "hajj-5",
    title: "Du'a on Safa and Marwah",
    category: "Hajj",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir, la ilaha illallahu wahdah, anjaza wa'dah, wa nasara 'abdah, wa hazamal-ahzaba wahdah.",
    translation:
      "There is no god but Allah alone, with no partner. To Him belongs the dominion and praise, and He is over all things competent. There is no god but Allah alone; He fulfilled His promise, helped His servant, and defeated the confederates alone.",
    source: "Muslim 1218",
    when: "On Safa and Marwah, three times",
  },
  {
    id: "hajj-6",
    title: "On the Day of Arafat",
    category: "Hajj",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "There is no god but Allah alone, with no partner. To Him belongs the dominion and praise, and He is over all things competent.",
    source: "Tirmidhi 3585",
    when: "Best du'a is on the Day of Arafat",
  },
  {
    id: "hajj-7",
    title: "Stoning the Jamarat",
    category: "Hajj",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu akbar.",
    translation: "Allah is the Greatest — said with each pebble cast.",
    source: "Bukhari 1750",
    when: "With each stone thrown at the Jamarat",
  },
  {
    id: "hajj-8",
    title: "At Muzdalifah (al-Mash'ar al-Haram)",
    category: "Hajj",
    arabic: "ذِكْرُ اللَّهِ، التَّكْبِيرُ، التَّهْلِيلُ، وَالدُّعَاءُ",
    transliteration: "Remembrance of Allah, takbir, tahlil and du'a at al-Mash'ar al-Haram.",
    translation:
      "Stand facing the qiblah at al-Mash'ar al-Haram and make abundant du'a until it is very light.",
    source: "Muslim 1218",
    when: "After Fajr at Muzdalifah",
  },

  // ─── Animals ─────────────────────────────────────────────────────────────
  {
    id: "animal-1",
    title: "Hearing a Donkey Bray",
    category: "Animals",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration: "A'udhu billahi minash-shaytanir-rajim.",
    translation:
      "I seek refuge in Allah from Satan the accursed — donkeys bray when they see a devil.",
    source: "Bukhari 3303, Muslim 2729",
    when: "On hearing a donkey at night",
  },
  {
    id: "animal-2",
    title: "Dogs Barking at Night",
    category: "Animals",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration: "A'udhu billahi minash-shaytanir-rajim.",
    translation:
      "Seek refuge in Allah from Satan when you hear dogs bark at night, for they see what you do not.",
    source: "Abu Dawud 5103, Ahmad 14318",
    when: "On hearing barking dogs at night",
  },

  // ─── Greetings ───────────────────────────────────────────────────────────
  {
    id: "greet-1",
    title: "Salam",
    category: "Greetings",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    transliteration: "As-salamu 'alaykum wa rahmatullahi wa barakatuh.",
    translation: "Peace be upon you, and the mercy of Allah and His blessings.",
    source: "Abu Dawud 5195, Tirmidhi 2689",
    when: "When meeting another Muslim",
  },
  {
    id: "greet-2",
    title: "Reply to Salam",
    category: "Greetings",
    arabic: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    transliteration: "Wa 'alaykumus-salamu wa rahmatullahi wa barakatuh.",
    translation: "And upon you be peace, and the mercy of Allah and His blessings.",
    source: "Qur'an 4:86",
    when: "Reply to the greeting",
  },
  {
    id: "greet-3",
    title: "Greeting Non-Muslims",
    category: "Greetings",
    arabic: "وَعَلَيْكُمْ",
    transliteration: "Wa 'alaykum.",
    translation: "And upon you.",
    source: "Bukhari 6258",
    when: "Replying to non-Muslims' greeting",
  },
  {
    id: "greet-4",
    title: "When Praised",
    category: "Greetings",
    arabic:
      "اللَّهُمَّ لَا تُؤَاخِذْنِي بِمَا يَقُولُونَ، وَاغْفِرْ لِي مَا لَا يَعْلَمُونَ، وَاجْعَلْنِي خَيْرًا مِمَّا يَظُنُّونَ",
    transliteration:
      "Allahumma la tu'akhidhni bima yaqulun, waghfir li ma la ya'lamun, waj-'alni khayran mimma yazunnun.",
    translation:
      "O Allah, do not hold me to account for what they say, forgive me for what they do not know, and make me better than what they think.",
    source: "Bukhari al-Adab al-Mufrad 761; Bayhaqi",
    when: "When praised by others",
  },

  // ─── Istikhara ───────────────────────────────────────────────────────────
  {
    id: "istikhara-1",
    title: "Du'a of Istikhara",
    category: "Istikhara",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
    transliteration:
      "Allahumma inni astakhiruka bi'ilmik, wa astaqdiruka biqudratik, wa as'aluka min fadlikal-'azim, fa innaka taqdiru wa la aqdir, wa ta'lamu wa la a'lam, wa anta 'allamul-ghuyub. Allahumma in kunta ta'lamu anna hadhal-amra khayrun li fi dini wa ma'ashi wa 'aqibati amri, faqdurhu li wa yassirhu li thumma barik li fih. Wa in kunta ta'lamu anna hadhal-amra sharrun li fi dini wa ma'ashi wa 'aqibati amri, fasrifhu 'anni wasrifni 'anh, waqdur liyal-khayra haythu kana thumma ardini bih.",
    translation:
      "O Allah, I seek Your guidance through Your knowledge, and Your help through Your power, and I ask You from Your immense bounty. For You are able and I am not, You know and I do not, and You are the Knower of the unseen. O Allah, if You know this matter to be good for me in my religion, my livelihood, and the outcome of my affair, then decree it for me, make it easy for me, and bless it. But if You know it to be bad for me in my religion, livelihood, and the outcome of my affair, then turn it away from me and turn me away from it, and decree for me the good wherever it may be, then make me content with it.",
    source: "Bukhari 1162",
    when: "Pray two rak'at then say this du'a when needing to decide a matter",
  },

  // ─── Forgiveness ─────────────────────────────────────────────────────────
  {
    id: "forgive-1",
    title: "Sayyid al-Istighfar",
    category: "Forgiveness",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunuba illa anta.",
    translation:
      "O Allah, You are my Lord; there is no god but You. You created me and I am Your servant. I keep Your covenant and promise to the best of my ability. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me — for none forgives sins except You.",
    source: "Bukhari 6306",
    when: "Said with conviction morning or evening — guaranteed Paradise",
  },
  {
    id: "forgive-2",
    title: "Astaghfirullah",
    category: "Forgiveness",
    arabic: "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ",
    transliteration:
      "Astaghfirullahal-ladhi la ilaha illa huwal-Hayyal-Qayyum wa atubu ilayh.",
    translation:
      "I seek the forgiveness of Allah, besides whom there is no god — the Ever-Living, the Sustainer — and I repent to Him.",
    source: "Abu Dawud 1517, Tirmidhi 3577",
    when: "Sins forgiven even if one has fled from battle",
  },
  {
    id: "forgive-3",
    title: "Repentance",
    category: "Forgiveness",
    arabic:
      "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    transliteration: "Rabbana zalamna anfusana wa il-lam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
    translation:
      "Our Lord, we have wronged ourselves; if You do not forgive us and have mercy on us, we shall surely be among the losers.",
    source: "Qur'an 7:23",
    when: "Du'a of Adam and Hawwa — for repentance",
  },
  {
    id: "forgive-4",
    title: "General Du'a for Forgiveness",
    category: "Forgiveness",
    arabic: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    transliteration:
      "Rabbana-ghfir lana dhunubana wa israfana fi amrina wa thabbit aqdamana wansurna 'alal-qawmil-kafirin.",
    translation:
      "Our Lord, forgive us our sins and our excesses in our affairs, make firm our footing, and grant us victory over the disbelieving people.",
    source: "Qur'an 3:147",
    when: "For forgiveness and steadfastness",
  },

  // ─── Salawat ─────────────────────────────────────────────────────────────
  {
    id: "salawat-1",
    title: "Salawat Ibrahimiyyah",
    category: "Salawat",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    transliteration:
      "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid, Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid.",
    translation:
      "O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious. O Allah, send blessings upon Muhammad and the family of Muhammad as You blessed Ibrahim and his family. You are Praiseworthy and Glorious.",
    source: "Bukhari 3370",
    when: "In tashahhud and at any time of remembrance",
  },
  {
    id: "salawat-2",
    title: "Brief Salawat",
    category: "Salawat",
    arabic: "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
    transliteration: "Sallallahu 'alayhi wa sallam.",
    translation: "May Allah send prayers and peace upon him.",
    source: "Qur'an 33:56",
    when: "Whenever the Prophet's name is mentioned",
  },
  {
    id: "salawat-3",
    title: "Salawat (Allahumma salli wa sallim)",
    category: "Salawat",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim wa barik 'ala Nabiyyina Muhammad.",
    translation: "O Allah, send prayers, peace, and blessings upon our Prophet Muhammad.",
    source: "Tabarani al-Awsat 241",
    when: "General salawat — recite often, especially Friday",
  },

  // ─── Praise & Remembrance ────────────────────────────────────────────────
  {
    id: "dhikr-1",
    title: "Two Beloved Words",
    category: "Remembrance",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    transliteration: "Subhanallahi wa bihamdih, subhanallahil-'azim.",
    translation:
      "Glory be to Allah and praise be to Him; glory be to Allah the Most Great.",
    source: "Bukhari 6406, Muslim 2694",
    when: "Two phrases beloved to the Most Merciful, light on the tongue, heavy on the scales",
  },
  {
    id: "dhikr-2",
    title: "Four Best Phrases",
    category: "Remembrance",
    arabic:
      "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
    transliteration: "Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar.",
    translation:
      "Glory be to Allah, all praise is for Allah, there is no god but Allah, and Allah is the Greatest.",
    source: "Muslim 2137",
    when: "The most beloved words to Allah",
  },
  {
    id: "dhikr-3",
    title: "Treasure from Paradise",
    category: "Remembrance",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah.",
    translation: "There is no power and no strength except with Allah.",
    source: "Bukhari 6384, Muslim 2704",
    when: "Treasure from the treasures of Paradise",
  },
  {
    id: "dhikr-4",
    title: "Tahlil",
    category: "Remembrance",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wa huwa 'ala kulli shay'in qadir.",
    translation:
      "There is no god but Allah alone with no partner. To Him belongs all dominion and praise, and He is over all things competent.",
    source: "Bukhari 3293",
    when: "Whoever says this 100 times daily — reward of freeing ten slaves",
  },
  {
    id: "dhikr-5",
    title: "Best Remembrance",
    category: "Remembrance",
    arabic: "أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ",
    transliteration: "Afdaludh-dhikri la ilaha illallah.",
    translation: "The best remembrance is 'La ilaha illallah'.",
    source: "Tirmidhi 3383, Ibn Majah 3800",
    when: "The best of all remembrance",
  },
  {
    id: "dhikr-6",
    title: "Two Words Beloved to the Most Merciful",
    category: "Remembrance",
    arabic:
      "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    transliteration:
      "Subhanallahi wa bihamdih, 'adada khalqih, wa rida nafsih, wa zinata 'arshih, wa midada kalimatih.",
    translation:
      "Glory be to Allah and praise: as numerous as His creation, as pleasing to Him, as weighty as His Throne, and as endless as His words.",
    source: "Muslim 2726",
    when: "Outweighs many hours of dhikr",
  },
  {
    id: "dhikr-7",
    title: "On Receiving a Blessing",
    category: "Remembrance",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ",
    transliteration: "Alhamdulillahil-ladhi bini'matihi tatimmus-salihat.",
    translation: "All praise is for Allah, by whose favour righteous deeds are accomplished.",
    source: "Ibn Majah 3803, Hakim 1840",
    when: "On receiving any blessing",
  },
  {
    id: "dhikr-8",
    title: "On Hearing Bad News",
    category: "Remembrance",
    arabic: "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ",
    transliteration: "Alhamdulillahi 'ala kulli hal.",
    translation: "All praise is for Allah in all circumstances.",
    source: "Ibn Majah 3803",
    when: "Upon receiving any news, pleasing or distressing",
  },
  {
    id: "dhikr-9",
    title: "Asking for Paradise",
    category: "Remembrance",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَأَعُوذُ بِكَ مِنَ النَّارِ",
    transliteration: "Allahumma inni as'alukal-jannata wa a'udhu bika minan-nar.",
    translation: "O Allah, I ask You for Paradise and seek refuge in You from the Fire.",
    source: "Abu Dawud 792, Ibn Majah 910",
    when: "Said three times — Paradise prays for him and Hell seeks refuge from him",
  },
  {
    id: "dhikr-10",
    title: "Bismillah (Daily Beginning)",
    category: "Remembrance",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
    transliteration: "Bismillahir-Rahmanir-Rahim.",
    translation: "In the Name of Allah, the Most Gracious, the Most Merciful.",
    source: "Qur'an 1:1; Abu Dawud 4840",
    when: "Begin every important matter with this",
  },
  {
    id: "dhikr-11",
    title: "On Seeing Something You Like",
    category: "Remembrance",
    arabic: "مَا شَاءَ اللَّهُ، لَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "Ma sha'allah, la quwwata illa billah.",
    translation: "Whatever Allah wills; there is no power except with Allah.",
    source: "Qur'an 18:39",
    when: "When admiring something to avoid evil eye",
  },
  {
    id: "dhikr-12",
    title: "Tahajjud Opening",
    category: "Remembrance",
    arabic:
      "اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ، أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَقَوْلُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالنَّبِيُّونَ حَقٌّ، وَمُحَمَّدٌ ﷺ حَقٌّ، وَالسَّاعَةُ حَقٌّ",
    transliteration:
      "Allahumma lakal-hamd, anta nurus-samawati wal-ardi wa man fihinn, wa lakal-hamd, anta qayyimus-samawati wal-ardi wa man fihinn, wa lakal-hamd, antal-Haqq, wa wa'dukal-haqq, wa liqa'uka haqq, wa qawluka haqq, wal-jannatu haqq, wan-naru haqq, wan-nabiyyuna haqq, wa Muhammadun ﷺ haqq, was-sa'atu haqq.",
    translation:
      "O Allah, all praise is for You. You are the Light of the heavens and the earth and whoever is in them. All praise is for You; You are the Sustainer of the heavens and the earth. All praise is for You; You are the Truth, Your promise is true, the meeting with You is true, Your words are true, Paradise is true, the Fire is true, the Prophets are true, Muhammad ﷺ is true, and the Hour is true.",
    source: "Bukhari 1120, Muslim 769",
    when: "On rising for tahajjud",
  },
  {
    id: "dhikr-13",
    title: "Du'a in the Last Third of the Night",
    category: "Remembrance",
    arabic: "يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الْآخِرُ",
    transliteration:
      "Yanzilu Rabbuna tabaraka wa ta'ala kulla laylatin ilas-sama'id-dunya hina yabqa thuluthul-laylil-akhir.",
    translation:
      "Our Lord descends to the lowest heaven each night in the last third, saying: Who calls upon Me that I may respond? Who asks of Me that I may give? Who seeks My forgiveness that I may forgive him?",
    source: "Bukhari 1145, Muslim 758",
    when: "Make du'a in the last third of the night",
  },
  {
    id: "dhikr-14",
    title: "Du'a on Friday",
    category: "Remembrance",
    arabic: "فِي الْجُمُعَةِ سَاعَةٌ لَا يُوَافِقُهَا عَبْدٌ مُسْلِمٌ وَهُوَ يُصَلِّي يَسْأَلُ اللَّهَ شَيْئًا إِلَّا أَعْطَاهُ",
    transliteration:
      "Fil-jumu'ati sa'atun la yuwafiquha 'abdun muslimun wa huwa yusalli yas'alullaha shay'an illa a'tah.",
    translation:
      "On Friday there is an hour in which no Muslim servant stands in prayer asking Allah for anything except He gives it to him.",
    source: "Bukhari 935, Muslim 852",
    when: "Last hour before Maghrib on Friday is especially blessed",
  },
  {
    id: "dhikr-15",
    title: "Subhan Allah wa Bihamdihi 100x",
    category: "Remembrance",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "Subhanallahi wa bihamdih.",
    translation: "Glory be to Allah and praise be to Him.",
    source: "Muslim 2692",
    when: "Said 100 times — sins erased though they be like the foam of the sea",
  },
  {
    id: "dhikr-16",
    title: "Du'a for Parents",
    category: "Remembrance",
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration: "Rabbir-hamhuma kama rabbayani saghira.",
    translation:
      "My Lord, have mercy on them as they raised me when I was small.",
    source: "Qur'an 17:24",
    when: "Du'a for one's parents",
  },
  {
    id: "dhikr-17",
    title: "Du'a for Knowledge",
    category: "Remembrance",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni 'ilma.",
    translation: "My Lord, increase me in knowledge.",
    source: "Qur'an 20:114",
    when: "Asking for increase in knowledge",
  },
  {
    id: "dhikr-18",
    title: "Du'a for Righteous Family",
    category: "Remembrance",
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    transliteration:
      "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj-'alna lil-muttaqina imama.",
    translation:
      "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us leaders for the righteous.",
    source: "Qur'an 25:74",
    when: "For righteous family",
  },
  {
    id: "dhikr-19",
    title: "Du'a of Musa",
    category: "Remembrance",
    arabic:
      "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي",
    transliteration:
      "Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli.",
    translation:
      "My Lord, expand my chest, make my task easy for me, and untie the knot from my tongue so they may understand my speech.",
    source: "Qur'an 20:25-28",
    when: "Before speaking, teaching, or facing difficulty",
  },
  {
    id: "dhikr-20",
    title: "Last Verses of al-Baqarah",
    category: "Remembrance",
    arabic:
      "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا، رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا، رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ، وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا، أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    transliteration:
      "Rabbana la tu'akhidhna in nasina aw akhta'na, Rabbana wa la tahmil 'alayna isran kama hamaltahu 'alal-ladhina min qablina, Rabbana wa la tuhammilna ma la taqata lana bih, wa'fu 'anna waghfir lana warhamna, anta Mawlana fansurna 'alal-qawmil-kafirin.",
    translation:
      "Our Lord, do not hold us accountable if we forget or err. Our Lord, do not place upon us a burden as You placed on those before us. Our Lord, do not burden us with what we cannot bear. Pardon us, forgive us, have mercy on us. You are our Protector, so give us victory over the disbelieving people.",
    source: "Qur'an 2:286; Muslim 808",
    when: "Whoever recites them at night, they will suffice him",
  },
  {
    id: "dhikr-21",
    title: "Du'a for Guidance",
    category: "Remembrance",
    arabic: "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي",
    transliteration: "Allahummah-dini wa saddidni.",
    translation: "O Allah, guide me and make me steady.",
    source: "Muslim 2725",
    when: "Asking for guidance and uprightness",
  },
  {
    id: "dhikr-22",
    title: "Du'a Comprehensive",
    category: "Remembrance",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى، وَالتُّقَى، وَالْعَفَافَ، وَالْغِنَى",
    transliteration: "Allahumma inni as'alukal-huda, wat-tuqa, wal-'afafa, wal-ghina.",
    translation:
      "O Allah, I ask You for guidance, piety, chastity and self-sufficiency.",
    source: "Muslim 2721",
    when: "Comprehensive du'a",
  },
  {
    id: "dhikr-23",
    title: "Refuge from Bad Manners",
    category: "Remembrance",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ، وَالْأَعْمَالِ، وَالْأَهْوَاءِ",
    transliteration:
      "Allahumma inni a'udhu bika min munkaratil-akhlaq, wal-a'mal, wal-ahwa'.",
    translation:
      "O Allah, I seek refuge in You from evil manners, evil deeds, and evil desires.",
    source: "Tirmidhi 3591",
    when: "Asking for protection from bad character",
  },
  {
    id: "dhikr-24",
    title: "Du'a for Good in Everything",
    category: "Remembrance",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ",
    transliteration:
      "Allahumma inni as'aluka minal-khayri kullih, 'ajilihi wa ajilih, ma 'alimtu minhu wa ma lam a'lam, wa a'udhu bika minash-sharri kullih, 'ajilihi wa ajilih, ma 'alimtu minhu wa ma lam a'lam.",
    translation:
      "O Allah, I ask You for all good — sooner or later, that which I know and that which I do not — and I seek refuge in You from all evil — sooner or later, that which I know and that which I do not.",
    source: "Ibn Majah 3846",
    when: "Comprehensive du'a for all good",
  },
  {
    id: "dhikr-25",
    title: "Refuge from Four Evils",
    category: "Remembrance",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    transliteration:
      "Allahumma inni a'udhu bika min 'ilmin la yanfa', wa min qalbin la yakhsha', wa min nafsin la tashba', wa min da'watin la yustajabu laha.",
    translation:
      "O Allah, I seek refuge in You from knowledge that does not benefit, a heart that does not fear, a soul that is never satisfied, and a supplication that is not answered.",
    source: "Muslim 2722",
    when: "Daily protection",
  },
  {
    id: "dhikr-26",
    title: "Steadfastness of Heart",
    category: "Remembrance",
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    transliteration: "Ya muqallibal-qulubi thabbit qalbi 'ala dinik.",
    translation: "O Turner of hearts, make my heart firm upon Your religion.",
    source: "Tirmidhi 3522",
    when: "For steadfastness on the religion",
  },
  {
    id: "dhikr-27",
    title: "On Looking in the Mirror",
    category: "Remembrance",
    arabic: "اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    transliteration: "Allahumma kama hassanta khalqi fahassin khuluqi.",
    translation:
      "O Allah, as You have made my appearance good, make my character good as well.",
    source: "Ahmad 24064",
    when: "When looking in the mirror",
  },
  {
    id: "dhikr-28",
    title: "On Sitting in a Gathering",
    category: "Remembrance",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    transliteration:
      "Subhanaka Allahumma wa bihamdik, ash-hadu an la ilaha illa anta, astaghfiruka wa atubu ilayk.",
    translation:
      "Glory be to You, O Allah, and praise. I bear witness there is no god but You. I seek Your forgiveness and turn to You in repentance.",
    source: "Abu Dawud 4859, Tirmidhi 3433",
    when: "Expiation for any gathering — said at the end",
  },
];

export const DUA_CATEGORIES: string[] = [...new Set(DUAS.map((d) => d.category))];

