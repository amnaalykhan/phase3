"""Seed hidayah.db with Quran verses and emotion tags."""
import sqlite3, os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hidayah.db")

SCHEMA = """
CREATE TABLE IF NOT EXISTS verses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    surah_number INTEGER NOT NULL,
    ayah_number INTEGER NOT NULL,
    arabic_text TEXT NOT NULL,
    english_translation TEXT NOT NULL,
    surah_name_english TEXT NOT NULL,
    tags TEXT DEFAULT '',
    emotion TEXT DEFAULT '',
    context TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS verse_emotions (
    id INTEGER NOT NULL,
    emotion TEXT NOT NULL,
    FOREIGN KEY(id) REFERENCES verses(id)
);

CREATE INDEX IF NOT EXISTS idx_verses_surah ON verses(surah_number);
CREATE INDEX IF NOT EXISTS idx_ve_emotion ON verse_emotions(emotion);
"""

VERSES = [
    # (surah_number, ayah_number, arabic_text, english_translation, surah_name_english, tags, emotion, context)
    (1,1,"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","In the name of Allah, the Entirely Merciful, the Especially Merciful.","Al-Fatihah","mercy,beginning,bismillah","Hope,Comfort","Opening supplication"),
    (1,5,"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","It is You we worship and You we ask for help.","Al-Fatihah","worship,help,guidance","Guidance,Hope","Seeking Allah's help"),
    (2,155,"وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ","And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits.","Al-Baqarah","trial,patience,test","Patience,Strength","Trials are part of life"),
    (2,156,"الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ","Who, when disaster strikes them, say: Indeed we belong to Allah, and indeed to Him we will return.","Al-Baqarah","patience,inna lillahi,calamity","Patience,Comfort,Grief","Response to calamity"),
    (2,177,"لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ","Righteousness is not that you turn your faces toward the east or the west, but righteousness is in one who believes in Allah, the Last Day, the angels, the Book, and the prophets.","Al-Baqarah","righteousness,iman,good deeds","Guidance,Purpose","True righteousness"),
    (2,216,"وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ","But perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you.","Al-Baqarah","wisdom,trust,qadar","Hope,Comfort,Trust","Allah's wisdom in decree"),
    (2,255,"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ","Allah! There is no deity except Him, the Ever-Living, the Sustainer of existence.","Al-Baqarah","ayatul kursi,protection,tawhid","Protection,Strength,Peace","The greatest verse in the Quran"),
    (2,286,"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا","Allah does not burden a soul beyond that it can bear.","Al-Baqarah","burden,capacity,mercy","Comfort,Hope,Strength","Allah's mercy in difficulty"),
    (3,139,"وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ","So do not weaken and do not grieve, and you will be superior if you are true believers.","Al-Imran","grief,strength,believers","Strength,Courage,Grief","Encouragement in hardship"),
    (3,160,"إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ","If Allah should aid you, no one can overcome you.","Al-Imran","victory,support,trust","Strength,Trust,Hope","Allah's support"),
    (4,28,"يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ","Allah wants to lighten things for you, and mankind was created weak.","An-Nisa","mercy,weakness,ease","Comfort,Hope","Allah's understanding of human weakness"),
    (5,3,"الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي","This day I have perfected for you your religion and completed My favor upon you.","Al-Ma'idah","perfection,religion,favor","Gratitude,Peace","Completion of Islam"),
    (6,162,"قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ","Say: Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds.","Al-An'am","prayer,devotion,purpose","Purpose,Devotion,Peace","Total devotion to Allah"),
    (7,156,"وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ","And My mercy encompasses all things.","Al-A'raf","mercy,rahma,all-encompassing","Hope,Comfort,Mercy","Allah's boundless mercy"),
    (8,2,"إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ","The believers are only those who, when Allah is mentioned, their hearts become fearful.","Al-Anfal","iman,heart,believers","Faith,Devotion","Signs of true faith"),
    (9,51,"قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا","Say: Never will we be struck except by what Allah has decreed for us.","At-Tawbah","qadar,decree,trust","Trust,Peace,Acceptance","Trust in Allah's decree"),
    (10,62,"أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ","Unquestionably, the allies of Allah will have no fear concerning them, nor will they grieve.","Yunus","fear,grief,allies,awliya","Hope,Peace,Comfort","The state of the believer"),
    (11,6,"وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا","And there is no creature on earth but that upon Allah is its provision.","Hud","provision,rizq,trust","Trust,Hope,Gratitude","Allah provides for all"),
    (12,87,"وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ","Do not despair of relief from Allah.","Yusuf","hope,despair,mercy","Hope,Comfort","Never lose hope in Allah"),
    (13,11,"إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ","Indeed, Allah will not change the condition of a people until they change what is in themselves.","Ar-Ra'd","change,self,action","Motivation,Guidance,Purpose","Personal responsibility and change"),
    (14,7,"لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ","If you are grateful, I will surely increase you in favor.","Ibrahim","gratitude,shukr,increase","Gratitude,Hope","Reward for gratitude"),
    (15,56,"قَالَ وَمَن يَقْنَطُ مِن رَّحْمَةِ رَبِّهِ إِلَّا الضَّالُّونَ","He said: And who despairs of the mercy of his Lord except for those astray?","Al-Hijr","hope,despair,mercy","Hope,Guidance","No room for despair"),
    (16,97,"مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً","Whoever does righteousness, whether male or female, while he is a believer — We will surely cause him to live a good life.","An-Nahl","good deeds,life,reward","Motivation,Hope,Purpose","Reward for righteous deeds"),
    (17,7,"إِنْ أَحْسَنتُمْ أَحْسَنتُمْ لِأَنفُسِكُمْ","If you do good, you do good for yourselves.","Al-Isra","goodness,deeds,self","Motivation,Purpose","Good deeds benefit yourself"),
    (18,10,"رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا","Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.","Al-Kahf","dua,mercy,guidance","Guidance,Hope,Dua","Supplication of the cave youth"),
    (18,28,"وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم","And keep yourself patient with those who call upon their Lord.","Al-Kahf","patience,community,prayer","Patience,Guidance","Value of good company"),
    (20,25,"رَبِّ اشْرَحْ لِي صَدْرِي","My Lord, expand for me my breast.","Ta-Ha","dua,heart,ease","Comfort,Hope,Dua","Musa's supplication to Allah"),
    (21,83,"أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ","Indeed, adversity has touched me, and you are the Most Merciful of the merciful.","Al-Anbiya","dua,hardship,mercy","Comfort,Hope,Grief,Dua","Dua of Prophet Ayyub in illness"),
    (21,87,"لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.","Al-Anbiya","dua,yunus,repentance,tasbih","Repentance,Hope,Comfort","Dua of Yunus in the whale"),
    (23,97,"رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ","My Lord, I seek refuge in You from the incitements of the devils.","Al-Mu'minun","protection,shaytan,dua","Protection,Guidance,Dua","Seeking refuge from evil"),
    (24,35,"اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ","Allah is the Light of the heavens and the earth.","An-Nur","light,noor,guidance","Peace,Guidance,Comfort","Ayat An-Nur — Allah as the light"),
    (25,70,"إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَٰئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ","Except for those who repent, believe and do righteous work. For them Allah will replace their evil deeds with good.","Al-Furqan","repentance,tawbah,transformation","Hope,Repentance,Comfort","Evil deeds transformed to good"),
    (26,80,"وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ","And when I am ill, it is He who cures me.","Ash-Shu'ara","illness,healing,shifa","Comfort,Trust,Hope","Ibrahim's trust in Allah for healing"),
    (29,69,"وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا","And those who strive for Us — We will surely guide them to Our ways.","Al-Ankabut","striving,guidance,effort","Motivation,Guidance,Hope","Reward for striving toward Allah"),
    (30,21,"وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا","And of His signs is that He created for you from yourselves mates that you may find tranquility in them.","Ar-Rum","marriage,love,signs","Peace,Gratitude,Love","Marriage as a sign of Allah"),
    (31,17,"يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ","O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you.","Luqman","prayer,patience,guidance","Guidance,Patience,Purpose","Luqman's advice to his son"),
    (33,41,"يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا","O you who have believed, remember Allah with much remembrance.","Al-Ahzab","dhikr,remembrance,believers","Peace,Devotion","Command to remember Allah frequently"),
    (39,53,"قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ","Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah.","Az-Zumar","hope,mercy,despair,sins","Hope,Repentance,Comfort","Allah's call to those who have sinned"),
    (40,60,"وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ","And your Lord says: Call upon Me; I will respond to you.","Ghafir","dua,prayer,response","Hope,Guidance,Dua","Allah promises to answer supplications"),
    (41,30,"إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ","Indeed, those who have said 'Our Lord is Allah' and then remained on a right course — the angels will descend upon them.","Fussilat","steadfastness,istiqamah,angels","Strength,Peace,Hope","Angels descend on those who are steadfast"),
    (42,30,"وَمَا أَصَابَكُم مِّن مُّصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ","And whatever strikes you of disaster — it is for what your hands have earned.","Ash-Shura","trial,accountability,sin","Guidance,Reflection","Understanding cause and consequence"),
    (49,13,"إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ","Indeed, the most noble of you in the sight of Allah is the most righteous of you.","Al-Hujurat","equality,taqwa,nobility","Guidance,Purpose,Motivation","True honor is in piety"),
    (51,56,"وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ","And I did not create the jinn and mankind except to worship Me.","Adh-Dhariyat","purpose,worship,creation","Purpose,Guidance","The purpose of creation"),
    (55,13,"فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ","So which of the favors of your Lord would you deny?","Ar-Rahman","gratitude,blessings,favors","Gratitude,Reflection","Contemplating Allah's favors"),
    (57,3,"هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ","He is the First and the Last, the Ascendant and the Intimate, and He is of all things Knowing.","Al-Hadid","names,attributes,allah","Peace,Guidance,Reflection","Allah's eternal nature"),
    (58,7,"أَلَمْ تَرَ أَنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاوَاتِ","Do you not see that Allah knows what is in the heavens and what is on the earth?","Al-Mujadila","knowledge,allah,omniscience","Trust,Peace","Allah's all-encompassing knowledge"),
    (65,3,"وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ","And whoever relies upon Allah — then He is sufficient for him.","At-Talaq","tawakkul,reliance,sufficiency","Trust,Comfort,Hope","Tawakkul — relying fully on Allah"),
    (67,2,"الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا","Who created death and life to test you as to which of you is best in deed.","Al-Mulk","test,deeds,life","Purpose,Motivation,Guidance","Life as a test of deeds"),
    (73,20,"وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَأَقْرِضُوا اللَّهَ قَرْضًا حَسَنًا","And establish prayer and give zakah and loan Allah a goodly loan.","Al-Muzzammil","prayer,zakat,charity","Guidance,Purpose,Devotion","Prayer and giving in the way of Allah"),
    (84,6,"يَا أَيُّهَا الْإِنسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ","O mankind, indeed you are laboring toward your Lord with exertion and will meet it.","Al-Inshiqaq","journey,meeting,effort","Purpose,Reflection","The human journey toward Allah"),
    (93,5,"وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ","And your Lord is going to give you, and you will be satisfied.","Ad-Duha","promise,contentment,future","Hope,Comfort","Allah's promise to the Prophet — and to all believers"),
    (94,5,"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا","For indeed, with hardship will be ease.","Ash-Sharh","ease,hardship,relief","Hope,Comfort,Strength","With every hardship comes ease"),
    (94,6,"إِنَّ مَعَ الْعُسْرِ يُسْرًا","Indeed, with hardship will be ease.","Ash-Sharh","ease,hardship,relief","Hope,Comfort,Strength","Repeated for emphasis — certainty of relief"),
    (96,1,"اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ","Read in the name of your Lord who created.","Al-Alaq","knowledge,creation,first,iqra","Guidance,Purpose,Motivation","First revelation — the importance of knowledge"),
    (112,1,"قُلْ هُوَ اللَّهُ أَحَدٌ","Say: He is Allah, the One.","Al-Ikhlas","tawhid,oneness,allah","Peace,Faith,Guidance","The declaration of Allah's oneness"),
    (113,1,"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","Say: I seek refuge in the Lord of daybreak.","Al-Falaq","protection,refuge,evil","Protection,Peace,Dua","Seeking protection from evil"),
    (114,1,"قُلْ أَعُوذُ بِرَبِّ النَّاسِ","Say: I seek refuge in the Lord of mankind.","An-Nas","protection,refuge,whisper","Protection,Peace,Dua","Seeking refuge from the whisperer"),
]

EMOTION_TAGS = [
    "Hope", "Comfort", "Strength", "Guidance", "Patience", "Gratitude",
    "Trust", "Peace", "Purpose", "Motivation", "Repentance", "Protection",
    "Grief", "Devotion", "Reflection", "Faith", "Courage", "Acceptance",
    "Mercy", "Dua", "Love",
]

def seed():
    conn = sqlite3.connect(DB_PATH)
    conn.executescript(SCHEMA)

    conn.execute("DELETE FROM verse_emotions")
    conn.execute("DELETE FROM verses")
    conn.execute("DELETE FROM sqlite_sequence WHERE name IN ('verses')")

    for v in VERSES:
        cur = conn.execute(
            "INSERT INTO verses (surah_number, ayah_number, arabic_text, english_translation, surah_name_english, tags, emotion, context) VALUES (?,?,?,?,?,?,?,?)",
            v
        )
        verse_id = cur.lastrowid
        emotions_str = v[6]
        for emotion in [e.strip() for e in emotions_str.split(",") if e.strip()]:
            conn.execute("INSERT INTO verse_emotions (id, emotion) VALUES (?,?)", (verse_id, emotion))

    conn.commit()
    conn.close()

    total = len(VERSES)
    emotions_set = set()
    for v in VERSES:
        for e in v[6].split(","):
            if e.strip():
                emotions_set.add(e.strip())

    print(f"✅ Seeded {total} verses across {len(set(v[0] for v in VERSES))} surahs")
    print(f"✅ Indexed {len(emotions_set)} emotion tags: {', '.join(sorted(emotions_set))}")

if __name__ == "__main__":
    seed()
