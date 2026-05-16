export interface Companion {
  id: string;
  name: string;
  title: string;
  tag: string;
  color: string;
  gender: "male" | "female";
  story: string;
  lesson: string;
  verse: string;
  verseRef: string;
}

export const COMPANIONS: Companion[] = [
  {
    id: "abu-bakr",
    name: "Abu Bakr As-Siddiq (RA)",
    title: "The Truthful",
    tag: "Loyalty",
    color: "#4A7FA5",
    gender: "male",
    story:
      "Abu Bakr was the first adult man to accept Islam, and from the very first moment he never wavered — not when he was mocked, not when he was beaten, not when his wealth was stripped from him. He earned the title As-Siddiq — the Truthful — because when the Prophet ﷺ described the Night Journey and everyone else called it impossible, Abu Bakr said simply: 'If he said it, it is true.' He sat in the cave of Thawr with the Prophet ﷺ during the Hijra, terrified for his beloved companion's safety not his own, and when he became Khalifah after the Prophet's death, he held the fragile ummah together with the gravity of a man who had always understood the weight of faith. His entire treasury — everything he possessed — was given to the cause of Islam, leaving nothing for himself except Allah and His Messenger.",
    lesson:
      "True loyalty to truth never wavers, not in ease, not in hardship, not even when the world calls you a fool.",
    verse:
      "If you do not aid the Prophet — Allah has already aided him when those who disbelieved had driven him out as one of two, when they were in the cave and he said to his companion, 'Do not grieve; indeed Allah is with us.'",
    verseRef: "Qur'an 9:40",
  },
  {
    id: "umar",
    name: "Umar ibn Al-Khattab (RA)",
    title: "Al-Farouq — The Distinguisher",
    tag: "Justice",
    color: "#5A4A8A",
    gender: "male",
    story:
      "Umar came to Islam as he came to everything — fully, ferociously, and without looking back. He had set out to kill the Prophet ﷺ and returned a Muslim, and the companions wept for joy when the news spread because they knew: the man whose conviction had once made him their fiercest enemy would now make him their strongest shield. As Khalifah he built an empire held together not by fear but by accountability — he walked the streets of Madinah at night checking on the poor, carried sacks of flour on his own shoulders to widowed families, and trembled before Allah with the awareness that every injustice in his vast domain was his responsibility. He wept often, this towering man whom shaytan crossed the road to avoid, because he understood that great power before Allah is great risk.",
    lesson:
      "True strength is the power to hold yourself accountable before you hold others accountable.",
    verse:
      "O you who have believed, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives.",
    verseRef: "Qur'an 4:135",
  },
  {
    id: "uthman",
    name: "Uthman ibn Affan (RA)",
    title: "Dhul-Nurayn — Possessor of Two Lights",
    tag: "Generosity",
    color: "#6B8F71",
    gender: "male",
    story:
      "Uthman was one of the wealthiest men in Makkah, but his wealth never owned him — he gave it away with the ease of a man who had found something far more valuable. He earned his title 'Dhul-Nurayn' by marrying two of the Prophet's ﷺ daughters, one after the other, a distinction held by no other companion. When the Muslim army lacked resources for the campaign of Tabuk, Uthman equipped and financed a third of the entire army from his own pocket. He was chosen as the third Khalifah and compiled the Quran into a single standardized mushaf, protecting the word of Allah for all generations to come. When rebels surrounded his home and his supporters urged him to fight, he refused to shed Muslim blood, choosing martyrdom over civil war with a quiet dignity that shook the companions to their core.",
    lesson:
      "True generosity is giving until it costs you something — your comfort, your safety, or your life.",
    verse:
      "Who is it that would loan Allah a goodly loan so He will multiply it for him and he will have a noble reward?",
    verseRef: "Qur'an 57:11",
  },
  {
    id: "ali",
    name: "Ali ibn Abi Talib (RA)",
    title: "The Lion of Allah",
    tag: "Knowledge",
    color: "#8A3A3A",
    gender: "male",
    story:
      "Ali grew up in the Prophet's ﷺ own household, raised under the direct light of prophethood from childhood, and that proximity produced a man of extraordinary depth — a warrior of legendary courage who could also move crowds to tears with his wisdom. He accepted Islam as a young boy, slept in the Prophet's bed on the night of the Hijra as a human shield, and stood at the front of every great battle. The Prophet ﷺ said of him: 'I am the city of knowledge and Ali is its gate.' As the fourth Khalifah, he faced the heartbreak of a divided ummah and bore it with the grief of a man who loved every Muslim and watched them wound one another. He was struck down in prayer, and with his last breath he instructed that his killer be treated justly — not brutalized — because mercy was the spine of everything he had learned.",
    lesson:
      "The deepest courage is not what you show on the battlefield — it is what you carry in your chest when justice costs you everything.",
    verse:
      "Allah only wants to remove from you the impurity of sin, O people of the Prophet's household, and to purify you with extensive purification.",
    verseRef: "Qur'an 33:33",
  },
  {
    id: "khadijah",
    name: "Khadijah bint Khuwaylid (RA)",
    title: "The Mother of Believers",
    tag: "Faith",
    color: "#C4843A",
    gender: "female",
    story:
      "Khadijah was a woman of remarkable independence — a respected businesswoman, twice widowed, who chose her own husband and chose wisely: Muhammad ﷺ, before the revelation. When he came to her trembling from the cave of Hira, terrified of what he had encountered, she was his shelter. She wrapped him in a cloak, held him steady, and spoke the words that shaped the beginning of Islam: 'By Allah, Allah will never disgrace you — you maintain ties of kinship, you speak the truth, you bear the burdens of others.' She was the first Muslim, the first to believe, and for twenty-five years she was the Prophet's ﷺ closest companion, his comfort in every storm. Even after her death, he remembered her with such love and longing that Aisha (RA) once said she was more jealous of Khadijah than any living woman.",
    lesson:
      "The greatest gift you can give another person is to believe in them when they are most afraid.",
    verse:
      "And Allah presents an example of those who believed: the wife of Pharaoh, when she said, 'My Lord, build for me near You a house in Paradise.'",
    verseRef: "Qur'an 66:11",
  },
  {
    id: "aisha",
    name: "Aisha bint Abi Bakr (RA)",
    title: "Mother of Believers, Scholar of Islam",
    tag: "Knowledge",
    color: "#7A5A8A",
    gender: "female",
    story:
      "Aisha was one of the greatest scholars in Islamic history — a woman to whom companions, men and women alike, traveled from across Arabia to learn from after the Prophet's ﷺ death. She narrated over two thousand hadiths, challenged rulings she believed were based on incomplete narration, and corrected even senior companions without hesitation. When she was falsely accused of impropriety during the incident of the Ifk, she remained patient in one of the most painful trials of her life, and Allah Himself revealed verses in the Quran exonerating her — an honor unlike any other. She was the Prophet's ﷺ most beloved wife in his later years, and he died with his head resting in her arms, in her room, on her day. Her grief was as immense as her privilege.",
    lesson:
      "A woman of knowledge who speaks truth boldly, lives with integrity, and seeks Allah's pleasure is among the most honored of creation.",
    verse:
      "Indeed, those who came with the falsehood are a group among you. Do not think it bad for you; rather it is good for you.",
    verseRef: "Qur'an 24:11",
  },
  {
    id: "fatimah",
    name: "Fatimah Az-Zahra (RA)",
    title: "The Luminous — Leader of Women in Paradise",
    tag: "Purity",
    color: "#8F4A6B",
    gender: "female",
    story:
      "Fatimah was the youngest and most beloved daughter of the Prophet ﷺ, the one who most resembled him in character and manner, and whenever she entered a room, he would stand — as a father and as a sign of deep respect. She endured poverty in the household of Ali with a patience and grace that was not resignation but active trust in Allah. When she asked her father for a servant to ease the physical labor of her days, he gave her instead the Tasbih of Fatimah — a remembrance so beloved it has been recited by millions for fourteen centuries. She is the 'leader of the women of Paradise' and the mother of Al-Hasan and Al-Husayn, the Prophet's ﷺ beloved grandsons. She died within six months of her father, her grief for him so consuming that the world without him felt like it could not hold her.",
    lesson:
      "When worldly comforts are withheld, the riches of dhikr — remembrance of Allah — are a wealth that never runs out.",
    verse:
      "So the ones who believed and did righteous deeds will have gardens of refuge as accommodation for what they used to do.",
    verseRef: "Qur'an 32:19",
  },
  {
    id: "bilal",
    name: "Bilal ibn Rabah (RA)",
    title: "The First Muezzin of Islam",
    tag: "Resilience",
    color: "#3A5A7A",
    gender: "male",
    story:
      "Bilal was an Abyssinian slave whose voice would one day echo from the highest minarets in history — but first, it was used in the only way his masters would allow: in agony, as they laid him on the scorching sand of Makkah under the blazing sun and pressed boulders on his chest, demanding he renounce his faith. His answer, through cracked lips and a breaking body, was always the same single word: 'Ahad. Ahad.' — 'One. One.' Abu Bakr (RA) bought his freedom, and the Prophet ﷺ chose him to be the first muezzin of Islam — this man whose voice had only ever cried in pain now rang out over all of Madinah calling the world to prayer. He could not bring himself to call the adhan after the Prophet's ﷺ death; the words caught in his throat, undone by grief. But his legacy lives in every adhan ever called.",
    lesson:
      "Ahad — the Oneness of Allah — is worth holding onto even when it costs you everything.",
    verse:
      "Indeed, those who have said, 'Our Lord is Allah,' and then remained firm — the angels will descend upon them.",
    verseRef: "Qur'an 41:30",
  },
  {
    id: "salman-al-farisi",
    name: "Salman Al-Farisi (RA)",
    title: "The Seeker",
    tag: "Spiritual Quest",
    color: "#6B5A3A",
    gender: "male",
    story:
      "Salman was born a Persian Zoroastrian, became a Christian in his search for truth, served several Christian monks and followed every righteous clue they gave him — traveling from Persia to Syria to Arabia — until he arrived in Madinah in chains, a slave, and recognized the Prophet ﷺ by the signs that had been described to him. He wept and believed instantly, and the Prophet ﷺ said of him: 'Salman is from us, the people of the household.' He was a man who crossed every boundary — language, culture, religion, servitude — in pursuit of truth, and found it. It was his idea to dig the Trench around Madinah before the Battle of Ahzab, a Persian military strategy that bewildered the Arabian attackers, and saved Madinah. The Prophet ﷺ declared: 'Were faith to be at the Pleiades, Salman would reach it.'",
    lesson:
      "No distance, no barrier, and no chain can stop a heart that is genuinely seeking the truth.",
    verse:
      "Those who strive for Us — We will surely guide them to Our ways. And indeed, Allah is with the doers of good.",
    verseRef: "Qur'an 29:69",
  },
  {
    id: "khalid-ibn-walid",
    name: "Khalid ibn Al-Walid (RA)",
    title: "Sayfullah — The Sword of Allah",
    tag: "Transformation",
    color: "#8A3A5A",
    gender: "male",
    story:
      "Khalid was the brilliant general who had dealt the Muslims their most painful military setback at Uhud — and years later, he knelt before the Prophet ﷺ to take his shahada, his sword sheathed, his eyes full. The Prophet ﷺ said: 'I always knew there was something good in you, Khalid.' From that day forward, Khalid turned his extraordinary tactical genius entirely in the service of Islam. He never lost a battle as a Muslim commander — not one — earning the title 'Sayfullah, the Sword of Allah' from the Prophet's ﷺ own mouth. He died in bed, not on the battlefield, and wept over his own body, frustrated: 'I fought in so many battles seeking martyrdom, yet here I am dying like a camel.' His transformation from enemy of Islam to its greatest general remains one of the most stunning of any companion.",
    lesson:
      "It is never too late to turn your talents entirely toward Allah — what once was used against truth can become its greatest instrument.",
    verse:
      "Say to those who have disbelieved: if they cease, what has previously occurred will be forgiven for them.",
    verseRef: "Qur'an 8:38",
  },
  {
    id: "abu-dharr",
    name: "Abu Dharr Al-Ghifari (RA)",
    title: "The Truthful Ascetic",
    tag: "Simplicity",
    color: "#5A7A5A",
    gender: "male",
    story:
      "Abu Dharr heard a rumor about a man in Makkah claiming prophethood and traveled alone to investigate — a feat of courage for someone entering enemy tribal territory. He found the Prophet ﷺ and accepted Islam on the spot, then stood in the middle of the Kaaba and declared his faith publicly, knowing he would be beaten, and he was. He was a fierce champion of the poor and a fierce critic of wealth hoarding, quoting the Prophet's ﷺ warnings about those who accumulate riches without giving in the way of Allah. He lived with almost nothing by choice — he said he needed no more than bread, water, and a garment — and he gave away everything else. The Prophet ﷺ described him: 'The earth does not carry on its surface and the sky does not shade any man who is more truthful than Abu Dharr.'",
    lesson:
      "True wealth is in the heart that wants little and gives much, not in the hand that hoards and accumulates.",
    verse:
      "And those who hoard gold and silver and spend it not in the way of Allah — give them tidings of a painful punishment.",
    verseRef: "Qur'an 9:34",
  },
  {
    id: "abdullah-ibn-masud",
    name: "Abdullah ibn Masud (RA)",
    title: "The Companion of Two Shoes",
    tag: "Quran",
    color: "#4A6B8A",
    gender: "male",
    story:
      "Abdullah ibn Masud was a slight, thin young man who had served as the Prophet's ﷺ personal assistant — holding his sandals, accompanying him everywhere — and through that closeness absorbed the Quran in a way that made him one of its most authoritative reciters. When the companions urged him to stand on a tree to call something down, they laughed at his spindle-thin legs, and the Prophet ﷺ said quietly: 'Are you laughing at his legs? By Allah, they are heavier in the scale than Mount Uhud.' He was among the first to recite Quran publicly in Makkah before it was safe to do so, and when the Quraysh beat him until he bled, he returned the next day and recited again. His understanding of the Quran was so deep that he said: 'There is no verse in the Book of Allah about which I do not know when it was revealed and why.'",
    lesson:
      "Sitting close to knowledge and carrying it faithfully is among the greatest acts of service to the ummah.",
    verse:
      "Indeed, those who recite the Book of Allah and establish prayer and spend in charity from what We have provided them, secretly and publicly, expect a transaction that will never perish.",
    verseRef: "Qur'an 35:29",
  },
  {
    id: "musab-ibn-umayr",
    name: "Mus'ab ibn Umayr (RA)",
    title: "The First Ambassador of Islam",
    tag: "Sacrifice",
    color: "#8A6B3A",
    gender: "male",
    story:
      "Mus'ab had been one of Makkah's most elegant young men — draped in fine clothes, perfumed, indulged by wealthy parents — and when he accepted Islam his family cut him off completely, imprisoning him, and he went from luxury to eating the bark of trees. The Prophet ﷺ sent him to Madinah as the first Islamic ambassador to teach the Ansar before the Hijra, and Mus'ab's character and recitation were so compelling that entire tribes accepted Islam through him. He died at Uhud carrying the flag, and when his arms were severed he held the banner with his bleeding stumps. When the Prophet ﷺ passed his grave and saw how they had buried him — his shroud too short to cover both his head and his feet — his eyes filled with tears. Mus'ab died with nothing, and Allah gave him paradise.",
    lesson:
      "What you give up for Allah's sake is never truly lost — it is traded for something no worldly wealth could buy.",
    verse:
      "Among the believers are men true to what they promised Allah. Among them is he who has fulfilled his vow to the death.",
    verseRef: "Qur'an 33:23",
  },
  {
    id: "abdur-rahman-ibn-awf",
    name: "Abdur-Rahman ibn Awf (RA)",
    title: "The Merchant of Paradise",
    tag: "Generosity",
    color: "#6B8A3A",
    gender: "male",
    story:
      "When Abdur-Rahman arrived in Madinah after the Hijra, the Ansar companion paired with him offered to share his wealth and even offer one of his two wives in marriage. Abdur-Rahman smiled and said: 'May Allah bless your family and wealth — just show me where the marketplace is.' Within a short time, using only his trader's acumen and Allah's blessing, he built a new fortune. He became one of the wealthiest men in Arabia and gave in a way that took the Prophet's ﷺ breath away — on one occasion he donated seven hundred camels laden with goods entirely in the way of Allah. Yet he wept when told that most of the wealthy will enter Paradise crawling, and he longed to die poor. He gave so much that when his funeral caravan passed, Aisha (RA) said: 'How I wish he had left this wealth behind him in this world.'",
    lesson:
      "Halal wealth given generously for Allah's sake is not an obstacle to paradise — it is a vehicle toward it.",
    verse:
      "The example of those who spend their wealth in the way of Allah is like a seed of grain that sprouts seven ears; in each ear is a hundred grains.",
    verseRef: "Qur'an 2:261",
  },
  {
    id: "zayd-ibn-haritha",
    name: "Zayd ibn Haritha (RA)",
    title: "The Beloved of the Prophet ﷺ",
    tag: "Love",
    color: "#5A8A7A",
    gender: "male",
    story:
      "Zayd came to the Prophet ﷺ as a slave, a gift from Khadijah (RA), and the Prophet ﷺ freed him and treated him as a son. When Zayd's father came to Makkah to take him home, Zayd chose to stay with Muhammad ﷺ — one of the most moving expressions of love and belonging in all of early Islamic history. The Prophet ﷺ adopted him formally and he was known as 'Zayd ibn Muhammad' until adoption of this kind was prohibited by revelation. He was given command of armies — a mark of extraordinary trust — and at the Battle of Mu'tah he carried the banner until he fell, killed while pressing forward. The Prophet ﷺ wept openly when Jibril brought him the news, and the companions had never seen him grieve a companion's death so visibly. Zayd is the only companion named by name in the Quran.",
    lesson:
      "The greatest honor is not wealth or rank — it is to be known as someone beloved by the righteous.",
    verse:
      "So when Zayd had no longer any need for her, We married her to you in order that there not be upon the believers any discomfort concerning the wives of their adopted sons.",
    verseRef: "Qur'an 33:37",
  },
  {
    id: "hamza",
    name: "Hamza ibn Abd Al-Muttalib (RA)",
    title: "Sayyid Al-Shuhada — Master of Martyrs",
    tag: "Bravery",
    color: "#7A3A3A",
    gender: "male",
    story:
      "Hamza was the Prophet's ﷺ uncle and among the most physically powerful men in Makkah — a lion of a man who accepted Islam in a moment of righteous fury after seeing the Prophet ﷺ humiliated. From that day forward his conversion was total, his presence on the battlefield a source of reassurance to every Muslim who stood beside him. At the Battle of Uhud, he fought with the ferocity of a man who feared nothing but failing his Lord — until he was struck down by a spear thrown by Wahshi, a mercenary hired specifically to kill him. His body was mutilated by the Quraysh in their rage, and when the Prophet ﷺ saw what had been done to his beloved uncle, he wept in grief unlike any other the companions witnessed. He named him Sayyid Al-Shuhada — the Master of the Martyrs — and the title has never left him.",
    lesson:
      "Courage rooted in love — for Allah, for His Messenger ﷺ, and for the believers — is the purest form of bravery.",
    verse:
      "And never think of those who have been killed in the cause of Allah as dead. Rather, they are alive with their Lord, receiving provision.",
    verseRef: "Qur'an 3:169",
  },
  {
    id: "abu-ubayda",
    name: "Abu Ubayda ibn Al-Jarrah (RA)",
    title: "Trustee of the Ummah",
    tag: "Trustworthiness",
    color: "#3A6B7A",
    gender: "male",
    story:
      "The Prophet ﷺ declared Abu Ubayda the 'Trustee of this nation' — a title so weighty it defined his entire life. He was a man of extraordinary reliability and gentleness, someone the companions always felt safe placing their trust in, their resources, and their leadership. At the Battle of Badr, he was forced to fight his own father who had come against the Muslims, and he did what his faith required — a sacrifice that speaks to the absolute nature of his conviction. As commander in Syria, he conquered city after city with a statesmanship that married military precision with justice and mercy toward the conquered. He died during the plague of Amwas, refusing to leave his troops, choosing to stay among the sick rather than flee to safety, and his death broke the hearts of Umar (RA) and the entire ummah.",
    lesson:
      "To be trusted completely by the people who know you best is a mark of character no title or rank can confer.",
    verse:
      "Indeed, Allah commands you to render trusts to whom they are due.",
    verseRef: "Qur'an 4:58",
  },
  {
    id: "sad-ibn-abi-waqqas",
    name: "Sa'd ibn Abi Waqqas (RA)",
    title: "The First Archer of Islam",
    tag: "Devotion",
    color: "#5A4A6B",
    gender: "male",
    story:
      "Sa'd was one of the earliest Muslims — he accepted Islam as a teenager — and his mother threatened to starve herself to death if he did not abandon his new faith. Sa'd wept at her bedside, loving her deeply, but told her gently: 'O mother, by Allah, if you had a hundred souls and they departed one by one, I would not leave my religion for anything.' Allah revealed a verse directly about his situation, commanding honor of parents while affirming that no creation's command supersedes the Creator's. He became the first Muslim to shoot an arrow in the way of Allah, and the Prophet ﷺ prayed specifically that his arrows and supplications would both find their mark. His duas were famously answered — so consistently that companions would ask him to pray for them.",
    lesson:
      "Love for Allah must come before all other loves — not because other loves are wrong, but because His love perfects them all.",
    verse:
      "And We have enjoined upon man the care of his parents. His mother carried him in weakness upon weakness.",
    verseRef: "Qur'an 31:14",
  },
  {
    id: "talhah",
    name: "Talhah ibn Ubaydillah (RA)",
    title: "The Living Martyr",
    tag: "Sacrifice",
    color: "#7A6B3A",
    gender: "male",
    story:
      "Talhah was one of the ten companions promised Paradise by name, and he earned that promise with his body at the Battle of Uhud. When the Prophet ﷺ was in danger and arrows flew toward him, Talhah became a human shield — he used his hand to block a spear and lost the use of his fingers, and his body took so many wounds protecting the Prophet ﷺ that he was referred to as a living martyr by the companions. Abu Bakr (RA) used to say: 'The Day of Uhud was Talhah's day entirely — he gave everything he had to protect the Messenger of Allah.' He was also known for extraordinary generosity: he once gave away all the tribute that arrived from Hadhramaut — hundreds of thousands of dirhams — before the sun set, keeping nothing for himself.",
    lesson:
      "The body of a believer is not too great a price to pay for the protection of what is sacred.",
    verse:
      "Among the believers are men true to what they promised Allah. Among them is he who has fulfilled his vow to the death.",
    verseRef: "Qur'an 33:23",
  },
  {
    id: "az-zubayr",
    name: "Az-Zubayr ibn Al-Awwam (RA)",
    title: "Disciple of the Prophet ﷺ",
    tag: "Courage",
    color: "#6B3A5A",
    gender: "male",
    story:
      "Az-Zubayr was the nephew of Khadijah (RA) and one of the earliest Muslims, accepting Islam at the age of fifteen or sixteen — a boy whose faith was older than most men's. He was among the ten promised Paradise and was described by the Prophet ﷺ as his 'Hawari' — his disciple, in the same tradition as the disciples of Isa (AS). He carried two swords at Uhud and fought with the fierce elegance of a man who had grown up watching the greatest warriors of his age. He was the first to draw his sword in the cause of Allah, according to some narrations — a young boy who drew steel in defense of his Prophet before anyone else dared. His entire life was a drawn sword in the service of truth.",
    lesson:
      "Faith that acts — that picks up the sword, takes the risk, steps forward — is the faith that shapes history.",
    verse:
      "And how many a prophet fought and with him many religious scholars. But they never lost assurance due to what afflicted them in the cause of Allah.",
    verseRef: "Qur'an 3:146",
  },
  {
    id: "ruqayyah",
    name: "Ruqayyah bint Muhammad (RA)",
    title: "Daughter of the Prophet ﷺ",
    tag: "Sacrifice",
    color: "#A06B8A",
    gender: "female",
    story:
      "Ruqayyah was the daughter of the Prophet ﷺ and Khadijah (RA), and her life was marked early by the cruelties of the Quraysh. She had been married to Utbah ibn Abi Lahab, but when Allah revealed verses condemning his father Abu Lahab, Utbah was pressured to divorce her — a public humiliation she bore with quiet dignity. She then married the tender and generous Uthman ibn Affan (RA) and made the Hijra to Abyssinia with him, a couple in exile holding their faith together across an ocean. She became gravely ill when the army departed for Badr, and Uthman stayed behind to care for her. She died as the Muslim victory at Badr was being celebrated, and the Prophet ﷺ arrived at her grave just as the last earth was being placed — his grief visible and deep, his love for his daughter boundless.",
    lesson:
      "The sacrifices of those who quietly endure hardship for the sake of faith are never unseen by Allah.",
    verse:
      "And Allah has promised the believing men and believing women gardens beneath which rivers flow, wherein they abide eternally.",
    verseRef: "Qur'an 9:72",
  },
  {
    id: "umm-salamah",
    name: "Umm Salamah (RA)",
    title: "The Wise Mother of Believers",
    tag: "Wisdom",
    color: "#8A7A3A",
    gender: "female",
    story:
      "Umm Salamah endured one of the cruelest separations of early Islam: when she and her husband Abu Salamah attempted to emigrate to Madinah, her family seized her and his family seized their son, and she spent a year alone — separated from both husband and child — before her son was finally returned to her and she emigrated alone. When Abu Salamah died, she made a dua she had learned from the Prophet ﷺ — 'O Allah, reward me for my affliction and replace what I have lost with something better' — though she could not imagine who could be better. The Prophet ﷺ himself proposed to her, and she became his wife. At the Treaty of Hudaybiyah, when the companions were too grief-stricken to obey the order to sacrifice and cut their hair, it was Umm Salamah who advised the Prophet ﷺ to do it first without a word — and the companions followed.",
    lesson:
      "Wisdom in crisis — speaking the right word at the right moment — can move an entire community forward.",
    verse:
      "Whoever does righteousness, whether male or female, while he is a believer — We will surely cause him to live a good life.",
    verseRef: "Qur'an 16:97",
  },
  {
    id: "sumayya",
    name: "Sumayya bint Khayyat (RA)",
    title: "The First Martyr of Islam",
    tag: "Steadfastness",
    color: "#8A4A3A",
    gender: "female",
    story:
      "Sumayya was among the very first people to accept Islam — an elderly woman, a freed slave, with no tribal protection and no worldly power to shield her from Abu Jahl's wrath. When he came with his spear to torture her and her family, demanding they renounce their faith, Sumayya refused. She is recorded as the first person — man or woman — to be martyred in the cause of Islam, killed by Abu Jahl's spear thrust. The Prophet ﷺ passed by her family as they were being tortured under the scorching Makkan sun and said: 'Patience, family of Yasir — your appointment is with Paradise.' She held onto that promise with everything she had, and she left this world as the first shaheed of the ummah she had joined when it was barely more than a whisper.",
    lesson:
      "The first act of courage is always the hardest — and it opens the door for everyone who comes after.",
    verse:
      "Indeed, those who have said, 'Our Lord is Allah,' and then remained firm — the angels will descend upon them, saying: Fear not, nor grieve, but receive good tidings of Paradise which you were promised.",
    verseRef: "Qur'an 41:30",
  },
  {
    id: "asma-bint-abi-bakr",
    name: "Asma bint Abi Bakr (RA)",
    title: "Dhat Al-Nitaqayn — She of the Two Belts",
    tag: "Bravery",
    color: "#6B8A4A",
    gender: "female",
    story:
      "Asma earned her legendary title on the night of the Hijra: when she brought provisions to her father Abu Bakr (RA) and the Prophet ﷺ hiding in the cave of Thawr, she had nothing to tie the food bag with, so she tore her own belt in two — one half to tie the bag, one half for herself. The Prophet ﷺ prayed that Allah give her two belts in Paradise. Her courage during that night — walking to a cave where her father was hiding from men who would have killed her to learn the location — was not the last of her acts of extraordinary bravery. When the tyrant Al-Hajjaj threatened her and demanded she dishonor her son Abdullah ibn Az-Zubayr, she was a hundred years old and blind, and she refused him without flinching, telling him: 'A goat only knows the smell of its own skin.'",
    lesson:
      "Bravery is not the absence of fear — it is carrying forward the mission when fear is most justified.",
    verse:
      "Indeed, the Muslim men and Muslim women, and the believing men and believing women — Allah has prepared for them forgiveness and a great reward.",
    verseRef: "Qur'an 33:35",
  },
  {
    id: "umm-ayman",
    name: "Umm Ayman (RA)",
    title: "The Mother After Aminah",
    tag: "Devotion",
    color: "#7A8A3A",
    gender: "female",
    story:
      "Umm Ayman — whose name was Barakah — was an Abyssinian woman who had served in the Prophet's ﷺ household from before he was born. She was there at his birth, she cared for him as a child after his mother Aminah died, and she was among the very first people to accept his prophethood. The Prophet ﷺ called her 'my mother after my mother' and visited her regularly, honoring her with a tenderness that moved the companions deeply. She made the Hijra to Madinah on foot — a treacherous journey — alone, and the Prophet ﷺ said of her: 'She is one of the people of Paradise.' She outlived him and wept so bitterly at his death that the companions asked her why she cried when he was with Allah. She said: 'I weep because the revelation from the heavens has been cut off.'",
    lesson:
      "Devoted, unsung service — simply loving and caring for the Prophet ﷺ across an entire lifetime — is itself a path to Paradise.",
    verse:
      "Whoever does righteousness, whether male or female, while he is a believer — We will surely cause him to live a good life.",
    verseRef: "Qur'an 16:97",
  },
  {
    id: "nusaybah-bint-kab",
    name: "Nusaybah bint Ka'b (RA)",
    title: "The Shield at Uhud",
    tag: "Courage",
    color: "#8A3A6B",
    gender: "female",
    story:
      "Nusaybah — also known as Umm Umarah — had gone to the Battle of Uhud to tend to the wounded, carrying a water skin and bandages. But when the tide of battle turned and Muslim lines broke, she dropped everything, drew her sword, and placed herself physically between the enemy and the Prophet ﷺ, taking eleven wounds on her body. The Prophet ﷺ saw her fighting and said: 'Wherever I turned — right or left — I saw Umm Umarah fighting to protect me.' She lost her son in battle and when asked what she wished, she said she wanted to be with the Prophet ﷺ in Paradise. She also fought at Yamama years later, losing her hand in the battle, returning to the Prophet's ﷺ city afterward as a woman who had given almost everything she had for this faith.",
    lesson:
      "Protection of what is sacred is not a responsibility limited by gender — it is a calling that every believer can answer.",
    verse:
      "The believing men and believing women are allies of one another. They enjoin what is right and forbid what is wrong.",
    verseRef: "Qur'an 9:71",
  },
  {
    id: "safiyyah-bint-abd-al-muttalib",
    name: "Safiyyah bint Abd Al-Muttalib (RA)",
    title: "The Lioness of the Prophet's ﷺ Household",
    tag: "Strength",
    color: "#5A3A8A",
    gender: "female",
    story:
      "Safiyyah was the Prophet's ﷺ paternal aunt, a woman of fierce spirit and immovable faith. She accepted Islam and emigrated to Madinah as a widow in her late years, never allowing age to diminish her commitment to the ummah. During the siege of the last Jewish fortress of Banu Nadir, when an enemy scout was spying near the compound where the Muslim women and children were sheltered, Safiyyah did not wait for a man to act — she seized a tent pole, tracked down the spy, and killed him herself. When Umar (RA) later offered to double the stipend of the Prophet's ﷺ aunts, she accepted on behalf of the women of the household with a dignity that commanded respect. She was the only companion who slapped the cheek of grief itself and kept moving.",
    lesson:
      "Strength of faith does not diminish with age — it deepens, and it finds expression in the most unexpected moments.",
    verse:
      "The believing men and believing women are allies of one another.",
    verseRef: "Qur'an 9:71",
  },
  {
    id: "juwayriyya",
    name: "Juwayriyya bint Al-Harith (RA)",
    title: "The Blessing of the Banu Mustaliq",
    tag: "Dignity",
    color: "#3A7A6B",
    gender: "female",
    story:
      "Juwayriyya was the daughter of the chief of Banu Mustaliq, taken captive after her tribe's conflict with the Muslims. Rather than accept the ordinary fate of a captive, she came directly to the Prophet ﷺ and asked for his help in securing her own freedom through a kitabah — a formal manumission contract. The Prophet ﷺ was struck by her dignity and offered something more: to pay her ransom himself and marry her. When word spread through the Muslim camp that the Prophet ﷺ had married a daughter of Banu Mustaliq, the companions immediately freed every captive related to the tribe — releasing a hundred families in a single act of generosity. Aisha (RA) said: 'I know of no woman who was a greater blessing to her people than Juwayriyya.'",
    lesson:
      "One person's dignity — protected and honored — can become the source of liberation for an entire community.",
    verse:
      "And if those who seek a contract of emancipation among those your right hands possess desire such a contract, then make a contract with them if you know there is within them goodness.",
    verseRef: "Qur'an 24:33",
  },
  {
    id: "zaynab-bint-jahsh",
    name: "Zaynab bint Jahsh (RA)",
    title: "She Whose Marriage Allah Decreed",
    tag: "Submission",
    color: "#7A3A7A",
    gender: "female",
    story:
      "Zaynab was the Prophet's ﷺ cousin, a woman of great nobility and pride, who initially resisted her marriage to Zayd ibn Haritha (RA) — a freed slave — until the Quran made clear that submission to Allah and His Messenger ﷺ left no room for personal pride in such matters. She married Zayd, but their marriage ended in divorce, and then Allah revealed in the Quran Itself that she would marry the Prophet ﷺ — making her the only woman whose marriage to the Prophet was decreed in revelation. She took extraordinary pride in this, saying to the other wives: 'Your families gave you in marriage, but Allah gave me in marriage from above the seven heavens.' She was known for her extensive fasting, prayer, and charity — always keeping a loom in her home and giving every dirham of her earnings to the poor.",
    lesson:
      "True submission to Allah's decree, even when it challenges your pride, opens doors whose existence you could never have imagined.",
    verse:
      "It is not for a believing man or a believing woman, when Allah and His Messenger have decided a matter, to have any choice about their affair.",
    verseRef: "Qur'an 33:36",
  },
];
