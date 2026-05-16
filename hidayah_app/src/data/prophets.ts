export interface Prophet {
  id: string;
  name: string;
  arabicName: string;
  title: string;
  tag: string;
  color: string;
  story: string;
  lesson: string;
  verse: string;
  verseRef: string;
  quranMentions: number;
}

export const PROPHETS: Prophet[] = [
  {
    id: "adam",
    name: "Prophet Adam (AS)",
    arabicName: "آدم",
    title: "The First Human",
    tag: "Repentance",
    color: "#6B8F71",
    story:
      "Allah fashioned Adam from clay with His own hands and breathed life into him, then commanded the angels to bow before him — a testament to the immense dignity bestowed upon humanity. Adam and his wife Hawwa lived in the Garden in bliss, but when they succumbed to Iblis's whispering and ate from the forbidden tree, they felt the weight of their mistake immediately. Without hesitation, they turned to Allah with genuine remorse, crying out: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.' Allah, the Most Merciful, forgave them, chose Adam as His prophet, and sent them to the earth with guidance — a mercy that would reach every generation after them.",
    lesson:
      "No sin is too great for Allah's forgiveness when you turn to Him with sincere repentance.",
    verse:
      "Then Adam received from his Lord some words, and He accepted his repentance. Indeed, it is He who is the Accepting of Repentance, the Merciful.",
    verseRef: "Qur'an 2:37",
    quranMentions: 25,
  },
  {
    id: "idris",
    name: "Prophet Idris (AS)",
    arabicName: "إدريس",
    title: "The Wise Scholar",
    tag: "Knowledge",
    color: "#5B7FA6",
    story:
      "Idris was a man of extraordinary wisdom and devotion, known among his people as a teacher who wrote, calculated the stars, and sought knowledge as an act of worship. He was among the first to write with a pen and to study the movements of the heavens, using every discovery to deepen his awe of the Creator. Allah elevated him to a high station — a distinction so remarkable that the Quran mentions it as a sign of divine honor for those who remain steadfast. His life reminds us that the pursuit of beneficial knowledge, paired with unwavering piety, draws a person ever closer to God.",
    lesson:
      "Seeking knowledge sincerely for Allah's sake elevates a person's rank in both this world and the next.",
    verse:
      "And mention in the Book, Idris. Indeed, he was a man of truth and a prophet. And We raised him to a high station.",
    verseRef: "Qur'an 19:56–57",
    quranMentions: 2,
  },
  {
    id: "nuh",
    name: "Prophet Nuh (AS)",
    arabicName: "نوح",
    title: "The Patient Caller",
    tag: "Perseverance",
    color: "#4A7FA5",
    story:
      "For 950 years, Nuh called his people to abandon their idols and return to the One God — and for 950 years, they mocked him, covered their ears, and wrapped their cloaks around themselves so they would not hear the truth. He preached by night and by day, in private and in public, yet the vast majority turned away. When Allah finally commanded him to build an ark in the middle of the desert, Nuh obeyed without question, enduring the ridicule of every passerby. The flood came as promised, washing away the corruption of that age, while the ark carried forward the remnant of faith — a covenant between Allah and those who trust in His word.",
    lesson:
      "True conviction in Allah's promise means continuing the work of righteousness even when results seem impossible.",
    verse:
      "He said, 'My Lord, indeed I invited my people to the truth night and day, but my invitation increased them not except in flight.'",
    verseRef: "Qur'an 71:5–6",
    quranMentions: 43,
  },
  {
    id: "hud",
    name: "Prophet Hud (AS)",
    arabicName: "هود",
    title: "The Caller to Ad",
    tag: "Humility",
    color: "#C4873A",
    story:
      "The people of Ad were a mighty civilization — tall, powerful, and proud of the towering structures they built across the land. Allah sent Hud, one of their own, to remind them that strength comes from God alone and that their arrogance would bring them ruin. When Hud warned them of punishment, they scoffed: 'Who is stronger than us?' But Hud stood firm, declaring he was free of their idols and trusting entirely in Allah. A howling wind was sent against them for seven nights and eight days, reducing their proud civilization to dust, while Hud and those who believed with him were saved — a warning for all who mistake worldly power for ultimate security.",
    lesson:
      "No civilization built on pride and rejection of God can endure; true strength belongs only to those who submit to Him.",
    verse:
      "And to the people of Ad We sent their brother Hud. He said, 'O my people, worship Allah; you have no deity other than Him.'",
    verseRef: "Qur'an 7:65",
    quranMentions: 7,
  },
  {
    id: "salih",
    name: "Prophet Salih (AS)",
    arabicName: "صالح",
    title: "The Prophet of Thamud",
    tag: "Divine Signs",
    color: "#A0826D",
    story:
      "The people of Thamud carved their homes into the mountains and demanded a miracle from Salih as proof of his prophethood. Allah caused a magnificent she-camel to emerge from a rock — a living, breathing sign — and commanded that she graze freely and drink her share of water, untouched. For three days the people had their sign before them, yet their leaders conspired to hamstring the camel and kill her, declaring they had no use for Salih's God. Salih warned them: 'Enjoy yourselves for three days; then will come upon you a chastisement.' On the third day, a thunderous blast destroyed the entire community, leaving Salih and the believers as the only witnesses to what pride and rejection had cost.",
    lesson:
      "Rejecting clear divine signs out of arrogance only hastens one's own destruction.",
    verse:
      "And to the Thamud We sent their brother Salih. He said, 'O my people, worship Allah; you have no deity other than Him.'",
    verseRef: "Qur'an 7:73",
    quranMentions: 9,
  },
  {
    id: "ibrahim",
    name: "Prophet Ibrahim (AS)",
    arabicName: "إبراهيم",
    title: "The Friend of Allah",
    tag: "Tawhid",
    color: "#D4A84B",
    story:
      "Ibrahim grew up in a land saturated with idolatry, yet from his youth his heart could not accept that lifeless statues deserved worship. He reasoned his way to God through the stars, the moon, and the sun, declaring: 'I do not love things that set.' When he smashed his people's idols and was thrown into a great fire by order of Nimrod, Allah commanded the fire: 'Be cool and safe for Ibrahim' — and it obeyed. He later passed the ultimate test of faith when commanded to sacrifice his beloved son Ismail, raising the knife in complete surrender, only for Allah to ransom Ismail with a ram from Paradise. Ibrahim became Khalilullah — the intimate friend of God — a station no one before or after him has shared.",
    lesson:
      "Absolute trust in Allah — even when it demands your most precious possession — is the foundation of true friendship with God.",
    verse:
      "Indeed, Abraham was a nation devoutly obedient to Allah, inclining toward truth, and he was not of those who associate others with Allah.",
    verseRef: "Qur'an 16:120",
    quranMentions: 69,
  },
  {
    id: "lut",
    name: "Prophet Lut (AS)",
    arabicName: "لوط",
    title: "The Righteous Stranger",
    tag: "Moral Courage",
    color: "#7B8FA6",
    story:
      "Lut was a nephew of Ibrahim who was sent to a people whose moral corruption had reached a degree unknown before in human history. He pleaded with them year after year, a lone voice of conscience in a city consumed by shamelessness, and though they mocked and threatened him, he never abandoned his mission. When angels arrived in the form of handsome young men, the people of the city rushed to Lut's door with wicked intentions, and Lut stood at the threshold alone, shielding his guests and crying in despair: 'Would that I had against you some power or could take refuge in a strong support.' The angels revealed themselves, and Lut was commanded to leave before dawn with his family — all except his wife who had betrayed the believers — as the city was overturned and rained upon with stones.",
    lesson:
      "Standing for moral truth in a corrupt environment — even in complete isolation — is an act of prophetic courage.",
    verse:
      "And We saved him and his family, except his wife; she was of those who remained behind.",
    verseRef: "Qur'an 7:83",
    quranMentions: 27,
  },
  {
    id: "ismail",
    name: "Prophet Ismail (AS)",
    arabicName: "إسماعيل",
    title: "The Patient Sacrifice",
    tag: "Submission",
    color: "#C46B3A",
    story:
      "As an infant, Ismail was left by his father Ibrahim with his mother Hajar in the barren valley of Makkah — no water, no people, no trees — on Allah's command alone. When Hajar ran desperately between the hills of Safa and Marwa seeking water, the spring of Zamzam burst from the earth beneath Ismail's feet, a miracle that still flows today. When Ismail grew into a young man, Ibrahim told him of the dream to sacrifice him, and Ismail's response was one of the most sublime moments in prophetic history: 'O my father, do what you are commanded. You will find me, if Allah wills, of the steadfast.' Together, father and son built the Kaaba, raising its walls and praying that Allah would accept their deed — and He did, immortalizing their legacy in every pilgrimage until the end of time.",
    lesson:
      "Willing submission to Allah's will — even at the greatest personal cost — is the heart of Islam.",
    verse:
      "He said, 'O my father, do as you are commanded. You will find me, if Allah wills, of the steadfast.'",
    verseRef: "Qur'an 37:102",
    quranMentions: 12,
  },
  {
    id: "ishaq",
    name: "Prophet Ishaq (AS)",
    arabicName: "إسحاق",
    title: "The Promised Son",
    tag: "Divine Promise",
    color: "#8FA67B",
    story:
      "Ishaq was born to Ibrahim and his wife Sarah as an answer to a promise that seemed humanly impossible — she was elderly and had passed the age of childbearing. When angels brought them the glad tidings, Sarah laughed in astonishment, and the angels reassured her: 'Are you amazed at the decree of Allah? May the mercy of Allah and His blessings be upon you, people of the house.' Ishaq grew up in the household of prophethood, inheriting his father's devotion and his gift for calling people to Allah. He became a prophet himself and a father of prophets, with his son Yaqub continuing the divine chain of guidance that would eventually reach Moses, Jesus, and through a separate branch, Muhammad ﷺ.",
    lesson:
      "Allah's promises are never constrained by human circumstance — what He wills, He fulfills in the most unexpected ways.",
    verse:
      "And We gave him the good tidings of Isaac, a prophet from among the righteous.",
    verseRef: "Qur'an 37:112",
    quranMentions: 17,
  },
  {
    id: "yaqub",
    name: "Prophet Yaqub (AS)",
    arabicName: "يعقوب",
    title: "The Patient Father",
    tag: "Hope",
    color: "#7A6B8A",
    story:
      "Yaqub — also called Israel — was a man whose love for his son Yusuf was as vast as it was painful to bear. When his older sons threw Yusuf into a well and returned with a bloodied shirt, Yaqub did not accept their lie; he said: 'Rather, your souls have urged you to something, so patience is most fitting.' For decades he wept for Yusuf until his eyes turned white from grief, yet he never once lost his certainty that Allah's plan was unfolding. When news finally came that Yusuf was alive and ruling Egypt, and Yusuf placed his shirt over Yaqub's face and his sight was restored, it was as if Allah was declaring: no sorrow borne with patience is ever forgotten by God.",
    lesson:
      "Beautiful patience — sabrun jamil — means trusting Allah's plan completely even when grief feels insurmountable.",
    verse:
      "He said, 'Rather, your souls have enticed you to something, so patience is most fitting. Perhaps Allah will bring them all back to me. Indeed, it is He who is the Knowing, the Wise.'",
    verseRef: "Qur'an 12:83",
    quranMentions: 16,
  },
  {
    id: "yusuf",
    name: "Prophet Yusuf (AS)",
    arabicName: "يوسف",
    title: "The Best of Stories",
    tag: "Forgiveness",
    color: "#C4A84B",
    story:
      "Yusuf's life reads like the most extraordinary of stories: thrown into a well by jealous brothers, sold into slavery in Egypt, falsely accused by his master's wife and imprisoned for years, yet never once abandoning his faith or his character. In the darkness of the prison he interpreted dreams and asked only for the sake of Allah; on the throne of Egypt he recognized his brothers — the same brothers who had betrayed him — and instead of revenge, he wept and said: 'No blame upon you today. May Allah forgive you; He is the most merciful of the merciful.' His reunion with his aged father Yaqub, and his declaration that all the suffering had been Allah's perfect design, remains one of the Quran's most breathtaking testimonies to divine wisdom.",
    lesson:
      "Every hardship Allah writes into your story is a chapter leading toward a mercy greater than you could have imagined.",
    verse:
      "He said, 'No blame will there be upon you today. Allah will forgive you; and He is the most merciful of the merciful.'",
    verseRef: "Qur'an 12:92",
    quranMentions: 27,
  },
  {
    id: "shuayb",
    name: "Prophet Shuayb (AS)",
    arabicName: "شعيب",
    title: "The Preacher of Midian",
    tag: "Justice",
    color: "#6B8F8A",
    story:
      "Shuayb was sent to the people of Midian, a mercantile community whose central sin was the corruption of trade — they gave short measure, cheated on scales, and built their prosperity on deception. He implored them with tender urgency: 'Give full measure and do not be among those who cause loss. And weigh with an even balance and do not deprive people of their due.' They mocked him and called him weak, asking why his God had not yet punished them. Shuayb replied with the poise of a man who knows his standing: 'O my people, my clan is mightier to you than Allah? And you have taken Him behind your backs in contempt — indeed, my Lord encompasses what you do.' When punishment came, it came swiftly, and Shuayb turned away from the ruins with a heart that had done everything asked of it.",
    lesson:
      "Economic justice — honest dealing and fair measure — is not separate from worship; it is an act of worship.",
    verse:
      "Give full measure and do not be among those who cause loss. And weigh with an even balance.",
    verseRef: "Qur'an 26:181–182",
    quranMentions: 11,
  },
  {
    id: "ayyub",
    name: "Prophet Ayyub (AS)",
    arabicName: "أيوب",
    title: "The Emblem of Endurance",
    tag: "Patience",
    color: "#8A6B5A",
    story:
      "Ayyub had everything — wealth, family, health, and an unshakeable faith — and then he lost it all. He was afflicted with a devastating illness for years, watching his possessions disappear and his loved ones drift away, his body a site of suffering that would have broken lesser souls. Yet throughout it all, not a word of complaint against Allah passed his lips. His prayer, when it finally came, was not a demand but a whispered trust: 'Adversity has touched me, and You are the Most Merciful of the merciful.' Allah answered: He restored Ayyub's health, doubled his family and wealth, and made his story a perpetual reminder that affliction is not abandonment — it is a forge in which the finest character is shaped.",
    lesson:
      "Suffering borne with patience and trust in Allah is never wasted; it refines the soul and invites divine mercy.",
    verse:
      "And remember Our servant Job, when he called to his Lord, 'Adversity has touched me, and You are the Most Merciful of the merciful.'",
    verseRef: "Qur'an 21:83",
    quranMentions: 4,
  },
  {
    id: "dhul-kifl",
    name: "Prophet Dhul-Kifl (AS)",
    arabicName: "ذو الكفل",
    title: "The Man of the Pledge",
    tag: "Commitment",
    color: "#5A7A6B",
    story:
      "Dhul-Kifl is mentioned among the patient and righteous, a prophet who fulfilled every covenant he made and never wavered from his commitments. Scholars suggest he received his name — meaning 'the one with the pledge' — because he accepted a great responsibility from a previous prophet, promising to judge justly, to fast by day, and to pray by night, and he upheld every one of those promises without exception. In an age when promises were easily broken and leaders routinely compromised for comfort, Dhul-Kifl was the embodiment of a man whose word was his bond and whose bond was his worship. His example calls every believer to honor their obligations — to Allah, to others, and to themselves.",
    lesson:
      "A believer's integrity is measured by the commitments they keep, especially when no one is watching.",
    verse:
      "And remember Ishmael, Elisha, and Dhul-Kifl — and all are among the distinguished.",
    verseRef: "Qur'an 38:48",
    quranMentions: 2,
  },
  {
    id: "musa",
    name: "Prophet Musa (AS)",
    arabicName: "موسى",
    title: "The One Who Spoke With Allah",
    tag: "Courage",
    color: "#4A7A8F",
    story:
      "Musa's life began in danger — born during Pharaoh's massacre of Israelite sons, placed in a basket on the Nile by his mother in an act of terrifying trust, and miraculously raised in the very palace of the tyrant who sought his death. Decades later, standing before a burning bush on Mount Sinai, Allah spoke to him directly and commanded him to return to Egypt and confront Pharaoh. Musa trembled: 'My Lord, indeed I fear that he will deny me.' Yet he went. He parted the sea, received the Torah, and guided the Israelites through the wilderness for forty years — a shepherd of a stubborn, beloved people, wearing his own heart out in love and frustration. He is the prophet most frequently mentioned in the Quran, a figure whose humanity and courage resonate through every age.",
    lesson:
      "Walking toward the thing that frightens you most, because Allah commanded it, is the definition of prophetic courage.",
    verse:
      "So go to him and say: 'Indeed, we are messengers of your Lord, so send with us the Children of Israel and do not torment them.'",
    verseRef: "Qur'an 20:47",
    quranMentions: 136,
  },
  {
    id: "harun",
    name: "Prophet Harun (AS)",
    arabicName: "هارون",
    title: "The Eloquent Supporter",
    tag: "Brotherhood",
    color: "#6B7FA0",
    story:
      "Harun was the older brother of Musa, and when Musa felt the weight of speaking to Pharaoh — knowing his own tongue was not as fluent as he wished — he turned to Allah with a prayer of vulnerability: 'And appoint for me a minister from my family — Harun, my brother; increase through him my strength and let him share my task.' Allah granted the request, and the two brothers stood shoulder to shoulder before the greatest tyrant of their time. When Musa descended from Sinai to find the people worshipping the golden calf, he seized Harun's head in anguish; Harun explained he had pleaded and warned, but the people had not listened. His story speaks to the sacred power of a trusted companion on the path of righteousness.",
    lesson:
      "Every great mission is lightened by a righteous companion who shares the burden and steadies your heart.",
    verse:
      "And We gave Moses the Scripture and made his brother Aaron a minister alongside him.",
    verseRef: "Qur'an 25:35",
    quranMentions: 20,
  },
  {
    id: "dawud",
    name: "Prophet Dawud (AS)",
    arabicName: "داوود",
    title: "The Warrior-King of Psalms",
    tag: "Gratitude",
    color: "#8A5A7A",
    story:
      "Dawud was a young shepherd in the Israelite army when he stepped forward to face the giant Jalut (Goliath) — a moment of pure, trembling faith. He killed Jalut with a single stone, and Allah gave him kingship and prophethood, softened iron in his hands so he could craft armor, and taught the mountains and birds to join him in glorifying God. The Psalms — the Zabur — were revealed to him, and his voice was said to be so beautiful that when he recited them, all creation paused to listen. Yet Dawud remained forever a man of profound humility and gratitude, prostrating often before the One who had given him everything, knowing the crown on his head was only a trust.",
    lesson:
      "True gratitude is not just feeling thankful — it is allowing every blessing to deepen your prostration before Allah.",
    verse:
      "And We gave David a gift from Us — O mountains, repeat Our praises with him, and the birds as well.",
    verseRef: "Qur'an 34:10",
    quranMentions: 16,
  },
  {
    id: "sulaiman",
    name: "Prophet Sulaiman (AS)",
    arabicName: "سليمان",
    title: "The King of Creation",
    tag: "Gratitude",
    color: "#7A8F5A",
    story:
      "Sulaiman inherited his father Dawud's throne and his prophethood, and Allah added to that an extraordinary dominion: the wind obeyed him, jinn and men served in his armies, and he could understand the language of birds and animals. When an ant warned her community to rush into their homes before Sulaiman's army trampled them, he heard her and smiled with delight, praying: 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and to do righteousness of which You approve.' He sent an invitation to the Queen of Sheba and when she came, awed by the magnificence of his palace and the truth of his faith, she submitted to Allah — a king who used power not for vanity but as a vehicle for God's guidance to reach the world.",
    lesson:
      "The greatest use of any power or privilege Allah gives you is to direct others toward His truth.",
    verse:
      "He smiled, amused at her speech, and said, 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me.'",
    verseRef: "Qur'an 27:19",
    quranMentions: 17,
  },
  {
    id: "ilyas",
    name: "Prophet Ilyas (AS)",
    arabicName: "إلياس",
    title: "The Reformer of Israel",
    tag: "Steadfastness",
    color: "#6B5A8A",
    story:
      "Ilyas was sent to the Children of Israel after they had turned away from the Torah and begun worshipping the idol Baal in the northern kingdom. He stood alone against a culture of religious corruption, challenging the false priests and calling his people back to the God of Ibrahim, Ishaq, and Yaqub with fearless urgency. Though the powerful conspired against him and his people largely refused his call, Ilyas was not broken — he was a man whose identity was entirely anchored in his relationship with Allah. The Quran preserves his legacy with a salutation that echoes through time: 'Peace be upon Ilyas' — a divine acknowledgment that no sincere effort in the way of truth is ever lost.",
    lesson:
      "Standing alone for the truth when everyone around you has abandoned it is itself a form of divine victory.",
    verse:
      "Peace be upon Elias. Indeed, We thus reward the doers of good.",
    verseRef: "Qur'an 37:130–131",
    quranMentions: 2,
  },
  {
    id: "al-yasa",
    name: "Prophet Al-Yasa (AS)",
    arabicName: "اليسع",
    title: "The Successor of Ilyas",
    tag: "Continuity",
    color: "#5A8A6B",
    story:
      "Al-Yasa — the Elisha of the Hebrew tradition — was a disciple of Ilyas who became a prophet in his own right after his teacher's departure. He inherited the mantle of prophethood with quiet, steady resolve, continuing to call the people of Israel back to the worship of the One God without the dramatic confrontations of some prophets before him. The Quran elevates him alongside Ismail and Dhul-Kifl as among the distinguished — a reminder that faithful continuity, the patient carrying forward of a sacred trust, is itself a form of greatness. His story honors every person who follows faithfully in the footsteps of a righteous predecessor, sustaining the light rather than letting it fade.",
    lesson:
      "Faithfully continuing the work of righteousness that others began is itself a noble and distinguished calling.",
    verse:
      "And remember Our servants Ishmael, Elisha, and Dhul-Kifl — all among the distinguished.",
    verseRef: "Qur'an 38:48",
    quranMentions: 2,
  },
  {
    id: "yunus",
    name: "Prophet Yunus (AS)",
    arabicName: "يونس",
    title: "The Companion of the Whale",
    tag: "Repentance",
    color: "#3A7A8F",
    story:
      "Yunus was sent to the city of Nineveh, but when his people delayed in responding and his patience snapped, he left without Allah's permission — only to find himself caught in a storm at sea, cast overboard, and swallowed by a great whale. In the absolute darkness of the ocean's depths, inside the belly of the fish, Yunus cried out the prayer that has reverberated through the hearts of believers ever since: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.' Allah answered him, commanded the whale to release him onto a barren shore, caused a gourd vine to grow over him for shade, and then sent him back to Nineveh — where, remarkably, one hundred thousand people believed. His story proves that no darkness is too deep for the light of sincere repentance.",
    lesson:
      "In your darkest, most desperate moment, turning to Allah with complete sincerity is always enough.",
    verse:
      "And he called out within the darknesses: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.'",
    verseRef: "Qur'an 21:87",
    quranMentions: 4,
  },
  {
    id: "zakariya",
    name: "Prophet Zakariya (AS)",
    arabicName: "زكريا",
    title: "The Elderly Supplicant",
    tag: "Dua",
    color: "#7A5A8A",
    story:
      "Zakariya was an old man — his hair had turned white and his bones grown weak — and his wife had been barren throughout their long life together. Yet deep in the sanctuary, watching how Maryam received provisions from Allah that had no earthly source, something stirred in his heart. He did not reason with his limitations; he simply prayed, quietly and with trembling hope: 'My Lord, grant me from Yourself a righteous heir. Indeed, You are the Hearer of supplication.' The angels came to him while he stood praying in the chamber, announcing the birth of Yahya — a name no one before had carried. Zakariya's story is a reminder that the door of supplication is never closed by age, circumstance, or the mathematics of impossibility.",
    lesson:
      "Never let your limitations convince you to stop asking Allah — He specializes in the impossible.",
    verse:
      "My Lord, indeed my bones have weakened and my head has filled with white, and never have I been in my supplication to You, my Lord, unhappy.",
    verseRef: "Qur'an 19:4",
    quranMentions: 7,
  },
  {
    id: "yahya",
    name: "Prophet Yahya (AS)",
    arabicName: "يحيى",
    title: "The Pure-Hearted",
    tag: "Purity",
    color: "#4A8F6B",
    story:
      "Yahya was the miracle son of Zakariya — born to elderly parents, given a unique name, and granted wisdom while still a child. The Quran tells us he was given the scripture with determination, that he was full of piety and tenderness, and that he never committed sins of pride or excess. He lived an ascetic life of extraordinary spiritual clarity, eating from the wilderness and calling people to repentance and righteousness. He was the herald of Isa (Jesus), whom he declared was greater than himself. His martyrdom at the hands of a corrupt king was a tragedy, but the Quran preserves him with divine salutations: peace was upon him the day he was born, the day he would die, and the day he would be raised alive — an honor Allah bestows on the purest of souls.",
    lesson:
      "A pure heart — free from pride, envy, and excess — is the most precious possession a human can carry.",
    verse:
      "Peace be upon him the day he was born and the day he dies and the day he is raised alive.",
    verseRef: "Qur'an 19:15",
    quranMentions: 5,
  },
  {
    id: "isa",
    name: "Prophet Isa (AS)",
    arabicName: "عيسى",
    title: "The Word of Allah",
    tag: "Mercy",
    color: "#4A7FA0",
    story:
      "Isa was born to Maryam without a father — a creation of Allah's word 'Be,' and it was. He spoke from the cradle in defense of his mother's honor, performed miracles throughout his mission — healing the blind and lepers, raising the dead — and called the Children of Israel back to pure monotheism with a message of love and mercy. He never claimed divinity; he told his disciples: 'Indeed, Allah is my Lord and your Lord, so worship Him.' The Quran tells us he was neither crucified nor killed as his enemies believed, but was raised by Allah, and that he will return before the Day of Judgment to restore justice to the world. He is Ruhullah and Kalimatullah — a spirit and word from Allah — among the mightiest of prophets.",
    lesson:
      "Miracles are not the measure of a prophet's worth — his surrender to Allah and his love for humanity are.",
    verse:
      "He said, 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet.'",
    verseRef: "Qur'an 19:30",
    quranMentions: 25,
  },
  {
    id: "muhammad",
    name: "Prophet Muhammad ﷺ",
    arabicName: "محمد",
    title: "The Seal of the Prophets",
    tag: "Mercy to All Worlds",
    color: "#1A5276",
    story:
      "Muhammad ﷺ was born an orphan in Makkah, lived humbly among his people as al-Amin — the trustworthy — and at the age of forty was called in a cave on Mount Hira by the angel Jibril with the first word of the Quran: 'Read.' Over twenty-three years, the final revelation descended upon him — a complete way of life — while he transformed a fractured, tribal Arabia into a unified civilization bound by faith, justice, and mercy. He was driven from his home, lost companions he loved, buried his children, and endured mockery and war — yet he never hardened. He entered Makkah in conquest with his head bowed in gratitude, not triumph, and declared a general amnesty. Allah described him in a single verse: 'We have not sent you except as a mercy to all the worlds.'",
    lesson:
      "Mercy — to all people, in all circumstances, especially when you have power over those who wronged you — is the highest expression of prophetic character.",
    verse:
      "And We have not sent you except as a mercy to the worlds.",
    verseRef: "Qur'an 21:107",
    quranMentions: 4,
  },
];
