// Salat Stars — Amaal guides (special nights, namaz and daily amaal).
// Each guide is a list of steps in order: "do this, then that".
// A step can have `read` blocks: the dua/surah with Arabic (ar), transliteration (tr), English (en),
// an explanation (about), an optional tap-counter (count, or seq for a sequence) and a YouTube link (yt).
// English translations are our own plain renderings. Long duas show their opening and refrain;
// the full text is in Mafatih al-Jinan / duas.org and the linked YouTube recitation.
// Sources: duas.org, al-islam.org, en.wikishia.net, en.al-shia.org, imam-us.org, bayynat.org.lb, hujjat.org.

const Y = id => `https://www.youtube.com/watch?v=${id}`;
const YS = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

// ---------- reusable readings ----------
const BISM = 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ';
export const R = {
  ikhlas: {
    name: 'Surah al-Ikhlāṣ (112)',
    about: 'A tiny surah with a giant meaning: Allah is One. The Prophet (s) said it is worth a third of the Qur\'an.',
    ar: `${BISM}\nقُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ`,
    tr: 'Bismillāhir-raḥmānir-raḥīm. Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahū kufuwan aḥad.',
    en: 'In the name of Allah, the Kind, the Merciful. Say: He is Allah, the One. Allah, the One everyone needs. He has no child and no parent. And there is nothing like Him.',
    yt: [YS('Surah Ikhlas Arabic English translation'), 'Surah al-Ikhlāṣ with translation']
  },
  qadr: {
    name: 'Surah al-Qadr (97)',
    about: 'The surah about tonight! It tells us the Qur\'an came down on the Night of Qadr, which is better than 1,000 months, and that angels come down until dawn.',
    ar: `${BISM}\nإِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ۝ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ ۝ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ ۝ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ`,
    tr: 'Innā anzalnāhu fī laylatil-qadr. Wa mā adrāka mā laylatul-qadr. Laylatul-qadri khayrun min alfi shahr. Tanazzalul-malāʾikatu war-rūḥu fīhā bi-idhni rabbihim min kulli amr. Salāmun hiya ḥattā maṭlaʿil-fajr.',
    en: 'We sent it down on the Night of Qadr. And what will tell you what the Night of Qadr is? The Night of Qadr is better than a thousand months. The angels and the Spirit come down in it, by their Lord\'s permission, with every command. Peace it is, until the dawn rises.',
    yt: [Y('9YnVv0Ppg5c'), 'Surah al-Qadr with English translation']
  },
  kafirun: {
    name: 'Surah al-Kāfirūn (109)',
    about: 'A promise that we worship only Allah.',
    ar: `${BISM}\nقُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ`,
    tr: 'Qul yā ayyuhal-kāfirūn. Lā aʿbudu mā taʿbudūn. Wa lā antum ʿābidūna mā aʿbud. Wa lā ana ʿābidum-mā ʿabadtum. Wa lā antum ʿābidūna mā aʿbud. Lakum dīnukum wa liya dīn.',
    en: 'Say: O you who reject faith, I do not worship what you worship, and you do not worship what I worship. I will not worship what you worship, and you will not worship what I worship. You have your way, and I have mine.',
    yt: [YS('Surah Kafirun Arabic English translation'), 'Surah al-Kāfirūn with translation']
  },
  istighfar: {
    name: 'Istighfār — saying sorry to Allah',
    about: 'We ask Allah to forgive us and promise to try harder. Say it slowly and mean it.',
    ar: 'أَسْتَغْفِرُ اللّٰهَ رَبِّي وَأَتُوبُ إِلَيْهِ',
    tr: 'Astaghfirullāha rabbī wa atūbu ilayh.',
    en: 'I ask Allah, my Lord, to forgive me, and I turn back to Him.',
    yt: [YS('Astaghfirullah rabbi wa atubu ilayh 70 times'), 'Listen and repeat']
  },
  tasbih4: {
    name: 'Tasbīḥāt al-Arbaʿa — the four praises',
    about: 'Four short sentences that praise Allah. They are also said in the 3rd and 4th rakʿat of daily namaz.',
    ar: 'سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ',
    tr: 'Subḥānallāhi wal-ḥamdu lillāhi wa lā ilāha illallāhu wallāhu akbar.',
    en: 'Glory be to Allah, all praise is for Allah, there is no god but Allah, and Allah is the Greatest.'
  },
  salawat: {
    name: 'Ṣalawāt',
    about: 'Sending blessings on the Prophet (s) and his family, and asking Allah to bring their relief (the return of Imam al-Mahdi).',
    ar: 'اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَعَجِّلْ فَرَجَهُمْ',
    tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa āli Muḥammad, wa ʿajjil farajahum.',
    en: 'O Allah, send blessings on Muḥammad and the family of Muḥammad, and hurry their relief.'
  },
  faraj: {
    name: 'Dua al-Faraj — “Allāhumma kun li-waliyyik”',
    about: 'A short dua for the safety of our 12th Imam, Imam al-Mahdi (aj). We ask Allah to look after him every hour until he returns and fills the world with justice.',
    ar: 'اَللّٰهُمَّ كُنْ لِوَلِيِّكَ الْحُجَّةِ بْنِ الْحَسَنِ صَلَوَاتُكَ عَلَيْهِ وَعَلَىٰ آبَائِهِ فِي هٰذِهِ السَّاعَةِ وَفِي كُلِّ سَاعَةٍ وَلِيّاً وَحَافِظاً وَقَائِداً وَنَاصِراً وَدَلِيلاً وَعَيْناً حَتَّىٰ تُسْكِنَهُ أَرْضَكَ طَوْعاً وَتُمَتِّعَهُ فِيهَا طَوِيلاً',
    tr: 'Allāhumma kun li-waliyyikal-Ḥujjatibnil-Ḥasan, ṣalawātuka ʿalayhi wa ʿalā ābāʾih, fī hādhihis-sāʿati wa fī kulli sāʿah, waliyyan wa ḥāfiẓā, wa qāʾidan wa nāṣirā, wa dalīlan wa ʿaynā, ḥattā tuskinahū arḍaka ṭawʿā, wa tumattiʿahū fīhā ṭawīlā.',
    en: 'O Allah, be for Your friend, al-Ḥujjah son of al-Ḥasan — Your blessings be on him and his fathers — in this hour and in every hour: a guardian and protector, a leader and helper, a guide and a watchful eye, until You settle him on Your earth willingly and let him enjoy it for a long time.',
    yt: [Y('izUJR7mH7EU'), 'Dua al-Faraj — Arabic, transliteration, English'],
    yt2: [Y('_7D5zY7ycDg'), 'Recited by an 8-year-old (great for kids)']
  },
  ziyaratHusaynShort: {
    name: 'Salām to Imam Ḥusayn (a)',
    about: 'The full ziyārat for tonight is long (it is in Mafātīḥ — watch the video to follow along). If you are short of time or little, say these salāms facing Karbala. They are from Ziyārat ʿĀshūrāʾ.',
    ar: 'اَلسَّلَامُ عَلَيْكَ يَا أَبَا عَبْدِ اللّٰهِ وَعَلَى الْأَرْوَاحِ الَّتِي حَلَّتْ بِفِنَائِكَ عَلَيْكَ مِنِّي سَلَامُ اللّٰهِ أَبَداً مَا بَقِيتُ وَبَقِيَ اللَّيْلُ وَالنَّهَارُ\nاَلسَّلَامُ عَلَى الْحُسَيْنِ وَعَلَىٰ عَلِيِّ بْنِ الْحُسَيْنِ وَعَلَىٰ أَوْلَادِ الْحُسَيْنِ وَعَلَىٰ أَصْحَابِ الْحُسَيْنِ',
    tr: 'As-salāmu ʿalayka yā Abā ʿAbdillāh, wa ʿalal-arwāḥil-latī ḥallat bi-fināʾik, ʿalayka minnī salāmullāhi abadan mā baqītu wa baqiyal-laylu wan-nahār. As-salāmu ʿalal-Ḥusayn, wa ʿalā ʿAliyyibnil-Ḥusayn, wa ʿalā awlādil-Ḥusayn, wa ʿalā aṣḥābil-Ḥusayn.',
    en: 'Peace be on you, O Abā ʿAbdillāh, and on the souls who rest beside you. Peace from Allah be on you from me forever, as long as I live and as long as night and day remain. Peace be on al-Ḥusayn, on ʿAlī son of al-Ḥusayn, on the children of al-Ḥusayn and on the companions of al-Ḥusayn.'
  },
  jawshan: {
    name: 'Dua Jawshan al-Kabīr — “The Great Armour”',
    about: 'The Prophet (s) was taught this dua by Jibrāʾīl. It has 100 sections; each section calls Allah by 10 of His names, then ends with the same chorus asking to be saved from the Fire. Here is section 1 and the chorus. The video shows all 100 with English.',
    ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللّٰهُ يَا رَحْمٰنُ يَا رَحِيمُ يَا كَرِيمُ يَا مُقِيمُ يَا عَظِيمُ يَا قَدِيمُ يَا عَلِيمُ يَا حَلِيمُ يَا حَكِيمُ\nسُبْحَانَكَ يَا لَا إِلٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ',
    tr: 'Allāhumma innī asʾaluka bismika yā Allāh, yā Raḥmān, yā Raḥīm, yā Karīm, yā Muqīm, yā ʿAẓīm, yā Qadīm, yā ʿAlīm, yā Ḥalīm, yā Ḥakīm. — Chorus: Subḥānaka yā lā ilāha illā ant, al-ghawth al-ghawth, khalliṣnā minan-nāri yā Rabb.',
    en: 'O Allah, I ask You by Your name: O Allah, O Most Kind, O Most Merciful, O Generous, O Ever-Lasting, O Mighty, O Eternal, O All-Knowing, O Gentle, O All-Wise. — Chorus: Glory be to You, there is no god but You. Help! Help! Save us from the Fire, O Lord.',
    yt: [Y('cvTS0N8EkHA'), 'Jawshan al-Kabīr — Hajj Taheri, English subtitles']
  },
  kumayl: {
    name: 'Dua Kumayl',
    about: 'Imam ʿAlī (a) taught this dua to his friend Kumayl on the 15th night of Shaʿbān. It is a long, beautiful “sorry” to Allah that keeps returning to His mercy. Here is how it begins; follow the full dua with the video.',
    ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ وَبِقُوَّتِكَ الَّتِي قَهَرْتَ بِهَا كُلَّ شَيْءٍ وَخَضَعَ لَهَا كُلُّ شَيْءٍ وَذَلَّ لَهَا كُلُّ شَيْءٍ',
    tr: 'Allāhumma innī asʾaluka bi-raḥmatikal-latī wasiʿat kulla shayʾ, wa bi-quwwatikal-latī qaharta bihā kulla shayʾ, wa khaḍaʿa lahā kullu shayʾ, wa dhalla lahā kullu shayʾ…',
    en: 'O Allah, I ask You by Your mercy, which covers everything, and by Your power, by which You are above everything, and to which everything bows and everything is humble…',
    yt: [Y('pxZiYjxVDLA'), 'Dua Kumayl — Arabic, transliteration, English']
  }
};

// The 15 names said 10 times each with the Qur'an on the head
const QADR_NAMES = [['بِكَ يَا اللّٰهُ', 'Bika yā Allāh', 'For Your sake, O Allah'], ['بِمُحَمَّدٍ', 'Bi-Muḥammad', 'for the sake of Muḥammad'], ['بِعَلِيٍّ', 'Bi-ʿAlī', 'for the sake of ʿAlī'], ['بِفَاطِمَةَ', 'Bi-Fāṭimah', 'for the sake of Fāṭimah'], ['بِالْحَسَنِ', 'Bil-Ḥasan', 'for the sake of al-Ḥasan'], ['بِالْحُسَيْنِ', 'Bil-Ḥusayn', 'for the sake of al-Ḥusayn'], ['بِعَلِيِّ بْنِ الْحُسَيْنِ', 'Bi-ʿAliyyibnil-Ḥusayn', 'for the sake of ʿAlī son of al-Ḥusayn'], ['بِمُحَمَّدِ بْنِ عَلِيٍّ', 'Bi-Muḥammadibni ʿAlī', 'for the sake of Muḥammad son of ʿAlī'], ['بِجَعْفَرِ بْنِ مُحَمَّدٍ', 'Bi-Jaʿfaribni Muḥammad', 'for the sake of Jaʿfar son of Muḥammad'], ['بِمُوسَى بْنِ جَعْفَرٍ', 'Bi-Mūsabni Jaʿfar', 'for the sake of Mūsā son of Jaʿfar'], ['بِعَلِيِّ بْنِ مُوسَى', 'Bi-ʿAliyyibni Mūsā', 'for the sake of ʿAlī son of Mūsā'], ['بِمُحَمَّدِ بْنِ عَلِيٍّ', 'Bi-Muḥammadibni ʿAlī', 'for the sake of Muḥammad son of ʿAlī'], ['بِعَلِيِّ بْنِ مُحَمَّدٍ', 'Bi-ʿAliyyibni Muḥammad', 'for the sake of ʿAlī son of Muḥammad'], ['بِالْحَسَنِ بْنِ عَلِيٍّ', 'Bil-Ḥasanibni ʿAlī', 'for the sake of al-Ḥasan son of ʿAlī'], ['بِالْحُجَّةِ', 'Bil-Ḥujjah', 'for the sake of al-Ḥujjah (Imam al-Mahdi)']];

const QADR_SRC = [['duas.org — common amaal of the Qadr nights', 'https://www.duas.org/urdu/months/ramadhan/shab-e-qadar_common.htm'], ['al-islam.org — Laylatul Qadr', 'https://al-islam.org/pt/node/16230'], ['al-shia.org — the Nights of Qadr', 'https://en.al-shia.org/?p=11914']];

// ---------- the shared Qadr-night steps ----------
// `extra` = steps for that night, inserted after the Qur'an steps; `late` = steps for the end of the night
function qadrSteps(extra = [], late = []) {
  return [
    { when: 'Before sunset', do: 'Have a ghusl (holy bath)',
      how: 'Make the niyyah in your heart: “I am doing the ghusl of Laylatul Qadr, to get closer to Allah.” Then wash your head and neck, then the right side of your body, then the left. You still need wuḍūʾ for namaz.',
      why: 'We get ready to meet Allah the way we get ready for a very important guest — clean outside, and thinking about being clean inside too.',
      reward: 'Imam Mūsā al-Kāẓim (a): whoever does ghusl on the Night of Qadr and stays awake in worship has their sins forgiven (Wasāʾil al-Shīʿa, via duas.org).' },
    { when: 'After sunset', do: 'Pray Maghrib and ʿIshāʾ as normal',
      how: 'The Night of Qadr begins at Maghrib. Pray your wājib namaz first — everything else comes after.',
      why: 'Wājib prayers always come first. Extra worship only counts properly when the wājib is done.',
      reward: 'Starting the night on time with your daily prayers.' },
    { when: 'After ʿIshāʾ', do: 'Pray 2 rakʿat with Surah al-Ikhlāṣ 7 times', namaz: 'qadr2',
      how: 'Niyyah: “2 rakʿat namaz of Laylatul Qadr, qurbatan ilallāh.” In EACH rakʿat: Surah al-Ḥamd once, then Surah al-Ikhlāṣ 7 times. Finish like Fajr namaz.',
      read: [{ ...R.ikhlas, seq: [['Rakʿat 1 — Surah al-Ikhlāṣ', 7], ['Rakʿat 2 — Surah al-Ikhlāṣ', 7]] }],
      why: 'Surah al-Ikhlāṣ says Allah is One — the best way to begin the most important night.',
      reward: 'A hadith says whoever prays this and then says istighfār 70 times is forgiven, with their parents, before they get up from their place (duas.org).' },
    { when: 'Straight after the 2 rakʿat', do: 'Say istighfār 70 times',
      how: 'Stay sitting where you prayed. Tap the gold button each time you say it.',
      read: [{ ...R.istighfar, count: 70 }],
      why: 'A big, honest sorry for everything we got wrong this year, before our new year is written.',
      reward: 'Forgiveness for you and your parents (hadith, duas.org) — if the sorry is sincere and you try not to repeat the mistake.' },
    { when: 'Next', do: 'Open the Qur\'an in front of you and read this dua',
      how: 'Hold the Qur\'an open (any page) in front of you and read:',
      read: [{ name: 'Dua with the Qur\'an open',
        about: 'We ask Allah by His Book — the Book that came down on this very night — to free us from the Fire.',
        ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِكِتَابِكَ الْمُنْزَلِ وَمَا فِيهِ وَفِيهِ اسْمُكَ الْأَكْبَرُ وَأَسْمَاؤُكَ الْحُسْنَىٰ وَمَا يُخَافُ وَيُرْجَىٰ أَنْ تَجْعَلَنِي مِنْ عُتَقَائِكَ مِنَ النَّارِ',
        tr: 'Allāhumma innī asʾaluka bi-kitābikal-munzal, wa mā fīh, wa fīhismukal-akbar, wa asmāʾukal-ḥusnā, wa mā yukhāfu wa yurjā, an tajʿalanī min ʿutaqāʾika minan-nār.',
        en: 'O Allah, I ask You by Your Book that You sent down, and what is in it — in it is Your Greatest Name and Your Most Beautiful Names, and what is feared and what is hoped for — to make me one of those You set free from the Fire.',
        yt: [Y('cQGyhz7PLdQ'), 'Duas & amaal of the Qadr nights (video)'] }],
      then: 'Then ask Allah for anything you need.',
      why: 'The Qur\'an is our guide. Opening it says: “This is the book I follow.”',
      reward: 'We ask the Qur\'an to speak up for us (shafāʿa) on the Day of Judgement.' },
    { when: 'Next', do: 'Put the Qur\'an on your head and call Allah by the 14 Maʿṣūmīn',
      how: 'Close the Qur\'an and gently rest it on your head (hold it with both hands). First read the dua below once. Then say each name 10 times — the counter moves to the next name for you.',
      read: [{ name: 'Dua with the Qur\'an on your head',
        about: 'We ask Allah for the sake of the Qur\'an, the Prophet (s) who brought it and every believer it praises.',
        ar: 'اَللّٰهُمَّ بِحَقِّ هٰذَا الْقُرْآنِ وَبِحَقِّ مَنْ أَرْسَلْتَهُ بِهِ وَبِحَقِّ كُلِّ مُؤْمِنٍ مَدَحْتَهُ فِيهِ وَبِحَقِّكَ عَلَيْهِمْ فَلَا أَحَدَ أَعْرَفُ بِحَقِّكَ مِنْكَ',
        tr: 'Allāhumma bi-ḥaqqi hādhal-Qurʾān, wa bi-ḥaqqi man arsaltahū bih, wa bi-ḥaqqi kulli muʾminin madaḥtahū fīh, wa bi-ḥaqqika ʿalayhim, fa-lā aḥada aʿrafu bi-ḥaqqika mink.',
        en: 'O Allah, for the sake of this Qur\'an, for the sake of the one You sent with it, for the sake of every believer You praised in it, and for the sake of Your right over them — for no one knows Your right better than You.' },
      { name: 'Then say each name 10 times',
        about: 'Like asking a teacher with the help of their very best students — the people closest to Allah.',
        list: QADR_NAMES,
        seq: QADR_NAMES.map(n => [`${n[0]} — ${n[1]}`, 10]) }],
      then: 'Keep the Qur\'an on your head and ask Allah for what you need.',
      why: 'Putting the Qur\'an above our head shows respect: Allah\'s rules come above everything else we want.',
      reward: 'Part of the common amaal of all three Qadr nights (al-islam.org, duas.org).' },
    ...extra,
    { when: 'Any time in the night', do: 'Say salām to Imam Ḥusayn (a)',
      how: 'Stand facing Karbala (roughly east-south-east from the UK). Read the full Ziyārat for the Qadr nights with the video, or say these salāms:',
      read: [{ ...R.ziyaratHusaynShort, yt: [Y('Lmo72yl-_gA'), 'Ziyārat of Imam Ḥusayn (a) for the Qadr nights'] }],
      why: 'Sending love and salām to Imam Ḥusayn (a) from far away.',
      reward: 'A hadith says an angel calls out from the Throne that Allah has forgiven everyone who visited Imam Ḥusayn (a) on this night (duas.org).' },
    { when: 'Any time in the night', do: 'Read Dua Jawshan al-Kabīr',
      how: 'Little ones: do 5–10 sections. Older children and grown-ups: try to finish all 100. Everyone joins in the chorus!',
      read: [R.jawshan],
      why: 'It is like a treasure chest of 1,000 names of Allah — each one tells us something wonderful about Him.',
      reward: 'Highly recommended on all three Qadr nights (al-shia.org, Mafātīḥ al-Jinān).' },
    { when: 'Any time in the night', do: 'Ask Allah for forgiveness and good health',
      how: 'Raise your hands and ask, in your own words and with this short dua, for you, your family and the whole world.',
      read: [{ name: 'Dua for ʿafw and ʿāfiyah',
        about: 'When the Prophet (s) was asked what to ask for on this night, he pointed to ʿāfiyah — wellbeing (duas.org).',
        ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ',
        tr: 'Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyah.',
        en: 'O Allah, I ask You for forgiveness and wellbeing.' }],
      why: 'Our year is written tonight, so it is the best time to ask for health and goodness.',
      reward: 'Allama Majlisi said the best thing on these nights is asking forgiveness and asking for your needs, with lots of ṣalawāt (duas.org).' },
    { when: 'Any time', do: 'Give sadaqah',
      how: 'Put a coin in a charity box, or a grown-up can give online. Even a small amount counts.',
      why: 'Sharing shows we care for others, just as Allah cares for us.',
      reward: 'Every good deed tonight is better than the same deed in 1,000 months (Qur\'an 97:3).' },
    { when: 'If you can — spread through the night', do: 'Pray 100 rakʿat (grown-ups) — or a few sets', namaz: 'qadr100',
      how: 'How to read it: the 100 rakʿat are 50 separate namaz of 2 rakʿat, each prayed just like Fajr. Niyyah for each one: “2 rakʿat of the 100-rakʿat namaz of Laylatul Qadr, qurbatan ilallāh.” In EVERY rakʿat: Surah al-Ḥamd once, then Surah al-Ikhlāṣ 10 times, then rukūʿ, two sajdahs. Qunūt in the 2nd rakʿat, then tashahhud and salām. Each set takes about 4–5 minutes, so all 50 take around 3–4 hours — you don\'t need to do them in one go. Children can pray 1–3 sets. Tap “Step-by-step guide” to be walked through a set, with a counter for the sets you\'ve done.',
      read: [{ ...R.ikhlas, name: 'Surah al-Ikhlāṣ — 10 times in every rakʿat', about: 'This is what you read after al-Ḥamd in each rakʿat.' }, { name: 'Sets done', about: 'Goes up by itself when you finish a set in the step-by-step guide — or tap it yourself.', count: 50, sets: true }],
      why: 'Extra namaz on a precious night is like filling a bag with gold while the shop is open.',
      reward: 'One of the recommended common amaal (duas.org, al-shia.org).' },
    ...late,
    { when: 'Until Fajr', do: 'Stay awake in worship — then pray Fajr',
      how: 'Read Qur\'an, listen to a lecture, make dua. Little ones: do your best and sleep when tired. Don\'t miss Fajr!',
      why: 'Laylatul Qadr is better than 1,000 months — more than 83 years in one night.',
      reward: 'Whoever stays awake on the Nights of Qadr has their sins forgiven, even if as many as the stars (al-islam.org).' }
  ];
}

export const CATS = { nights: 'Special nights & days', namaz: 'Namaz', daily: 'Daily amaal' };

export const GUIDES = [
  // ================= SPECIAL NIGHTS =================
  { id: 'qadr-19', cat: 'nights', icon: '🌙', hm: 9, hd: 19, eve: true,
    title: '19th Night of Ramadhan', when: 'Night of Qadr 1 · starts at Maghrib on the 18th of Ramadhan',
    intro: 'The first of the three Nights of Qadr. On this night Imam ʿAlī (a) was struck while praying in the mosque of Kufa.',
    kid: 'Tonight your year\'s story starts to be written. Every step lights a star — let\'s see how many you can light!',
    need: ['A Qur\'an', 'A prayer mat', 'Tasbīḥ beads (or use the counter)', 'A coin for sadaqah'],
    steps: () => qadrSteps([
      { when: 'After the Qur\'an steps', do: 'Say istighfār 100 times', how: 'Special for the 19th night. Tap for each one.',
        read: [{ ...R.istighfar, count: 100 }], why: 'A clean page for the new year.', reward: 'Specific amal of the 19th night (al-shia.org).' },
      { when: 'Then', do: 'Ask Allah to curse the killers of Imam ʿAlī (a) — 100 times',
        how: 'Tap for each one.',
        read: [{ name: 'Laʿnah on the killers of Amīr al-Muʾminīn', about: 'We show that we stand with goodness and against cruelty. Tonight Imam ʿAlī (a) was struck while praying.',
          ar: 'اَللّٰهُمَّ الْعَنْ قَتَلَةَ أَمِيرِ الْمُؤْمِنِينَ', tr: 'Allāhummal-ʿan qatalata Amīril-Muʾminīn.', en: 'O Allah, keep Your mercy away from the killers of Amīr al-Muʾminīn (the Commander of the Faithful).', count: 100 }],
        why: 'Loving the good and rejecting injustice go together.', reward: 'Specific amal of the 19th night (al-shia.org).' },
      { when: 'Then', do: 'Read the Munājāt of Imam ʿAlī (a)',
        how: 'Read it with the video. It has a chorus everyone can join in:',
        read: [{ name: 'Munājāt of Imam ʿAlī (a) in Masjid al-Kufa',
          about: 'A whispered prayer Imam ʿAlī (a) said in the mosque of Kufa. After each part comes this chorus: Allah is the Master and I am His servant — who will have mercy on a servant except his Master?',
          ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْأَمَانَ يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللّٰهَ بِقَلْبٍ سَلِيمٍ\nمَوْلَايَ يَا مَوْلَايَ أَنْتَ الْمَوْلَىٰ وَأَنَا الْعَبْدُ وَهَلْ يَرْحَمُ الْعَبْدَ إِلَّا الْمَوْلَىٰ',
          tr: 'Allāhumma innī asʾalukal-amāna yawma lā yanfaʿu mālun wa lā banūn, illā man atallāha bi-qalbin salīm. — Chorus: Mawlāya yā mawlāy, antal-mawlā wa anal-ʿabd, wa hal yarḥamul-ʿabda illal-mawlā.',
          en: 'O Allah, I ask You for safety on the day when neither wealth nor children help, except whoever comes to Allah with a pure heart. — Chorus: My Master, O my Master! You are the Master and I am the servant; and who has mercy on the servant except the Master?',
          yt: [Y('IaEmYEqceNs'), 'Munājāt Imam ʿAlī (a) — Arabic with English'] }],
        why: 'We talk to Allah in the words of the Imam we remember tonight.', reward: 'Listed in the 19th night amaal (al-shia.org).' }
    ]),
    src: QADR_SRC },

  { id: 'qadr-21', cat: 'nights', icon: '🌙', hm: 9, hd: 21, eve: true,
    title: '21st Night of Ramadhan', when: 'Night of Qadr 2 · starts at Maghrib on the 20th of Ramadhan',
    intro: 'The night Imam ʿAlī (a) returned to Allah. It is a night of sadness and hope — and the start of the last ten nights of Ramadhan.',
    kid: 'Imam ʿAlī (a) secretly carried food to orphans at night. Tonight, do one kind thing like him.',
    need: ['A Qur\'an', 'A prayer mat', 'Tasbīḥ beads (or use the counter)', 'A coin for sadaqah'],
    steps: () => qadrSteps([
      { when: 'After the Qur\'an steps', do: 'Say salām to Imam ʿAlī (a) — Ziyārat Amīnullāh',
        how: 'Face towards Najaf (roughly the same direction as Karbala). Read it with the video. It begins:',
        read: [{ name: 'Ziyārat Amīnullāh (opening)',
          about: 'A ziyārat Imam Zayn al-ʿĀbidīn (a) recited at the grave of his grandfather Imam ʿAlī (a). “Amīnullāh” means the one Allah trusted.',
          ar: 'اَلسَّلَامُ عَلَيْكَ يَا أَمِينَ اللّٰهِ فِي أَرْضِهِ وَحُجَّتَهُ عَلَىٰ عِبَادِهِ',
          tr: 'As-salāmu ʿalayka yā amīnallāhi fī arḍih, wa ḥujjatahū ʿalā ʿibādih.',
          en: 'Peace be on you, O the one Allah trusted on His earth, and His proof over His servants.',
          yt: [Y('1qi8ES_u86g'), 'Ziyārat Amīnullāh — Arabic with English'] }],
        why: 'We say salām to Imam ʿAlī (a) on the night he passed away.', reward: 'Specific amal of the 21st night (al-shia.org, duas.org).' },
      { when: 'Then', do: 'Read the Munājāt of Imam ʿAlī (a)',
        how: 'Join in the chorus “Mawlāya yā mawlāy…”.',
        read: [{ name: 'Munājāt of Imam ʿAlī (a)', about: 'His whispered prayer in the mosque of Kufa.',
          ar: 'مَوْلَايَ يَا مَوْلَايَ أَنْتَ الْمَوْلَىٰ وَأَنَا الْعَبْدُ وَهَلْ يَرْحَمُ الْعَبْدَ إِلَّا الْمَوْلَىٰ',
          tr: 'Mawlāya yā mawlāy, antal-mawlā wa anal-ʿabd, wa hal yarḥamul-ʿabda illal-mawlā.',
          en: 'My Master, O my Master! You are the Master and I am the servant; and who has mercy on the servant except the Master?',
          yt: [Y('IaEmYEqceNs'), 'Munājāt Imam ʿAlī (a) — Arabic with English'] }],
        why: 'Learning to speak to Allah the way Imam ʿAlī (a) did.', reward: 'Listed in the 21st night amaal (al-shia.org).' }
    ]),
    src: QADR_SRC },

  { id: 'qadr-23', cat: 'nights', icon: '⭐', hm: 9, hd: 23, eve: true,
    title: '23rd Night of Ramadhan', when: 'The greatest Night of Qadr · starts at Maghrib on the 22nd of Ramadhan',
    intro: 'Many narrations say this is the Night of Qadr, when the year\'s matters are finalised. The Prophet (s) kept his family awake on this night.',
    kid: 'The angels come down tonight and visit our Imam. Let\'s make our page shine!',
    need: ['A Qur\'an', 'A prayer mat', 'Tasbīḥ beads (or use the counter)', 'A coin for sadaqah', 'Share out the 1,000 Surah al-Qadr between the family!'],
    steps: () => qadrSteps([
      { when: 'After the Qur\'an steps', do: 'Read Surah al-ʿAnkabūt (29) and Surah al-Rūm (30)',
        how: 'Share them between the family — each person reads a page or two.',
        read: [{ name: 'Surahs al-ʿAnkabūt and al-Rūm', about: 'Two surahs about staying strong and patient when life is hard, and trusting that Allah\'s promise always comes true.',
          yt: [YS('Surah Ankabut Arabic English translation'), 'Surah al-ʿAnkabūt with translation'], yt2: [YS('Surah Rum Arabic English translation'), 'Surah al-Rūm with translation'] }],
        why: 'Imam al-Ṣādiq (a) gave these two surahs a special promise for this night.',
        reward: 'Imam al-Ṣādiq (a): whoever recites these two surahs on this night will be among the people of Paradise (duas.org).' },
      { when: 'Then', do: 'Read Surah al-Dukhān (44)',
        how: 'Read it together.',
        read: [{ name: 'Surah al-Dukhān', about: 'It opens by describing “a blessed night” in which every wise matter is decided.', yt: [YS('Surah Dukhan Arabic English translation'), 'Surah al-Dukhān with translation'] }],
        why: 'It describes exactly what happens tonight.', reward: 'Specific amal of the 23rd night (duas.org, al-shia.org).' },
      { when: 'Then', do: 'Read Surah al-Qadr 1,000 times — or as many as you can',
        how: 'Team effort! If 5 people do 200 each, the family reaches 1,000. Tap the counter each time.',
        read: [{ ...R.qadr, count: 1000 }],
        why: 'This is the surah all about this very night.', reward: 'Recommended 1,000 times, or as many as possible (al-shia.org).' },
      { when: 'Then — and again and again through the night', do: 'Read Dua al-Faraj for Imam al-Mahdi (aj)',
        how: 'Say it standing, sitting, in rukūʿ and in sajdah — as many times as you can.',
        read: [R.faraj],
        why: 'The angels visit our Imam tonight, so we pray for him too.', reward: 'duas.org recommends it as much as possible tonight.' },
      { when: 'Then', do: 'Read Dua Makārim al-Akhlāq',
        how: 'Dua 20 of al-Ṣaḥīfa al-Sajjādiyya. Older children can read a few lines with the meaning. It begins:',
        read: [{ name: 'Dua Makārim al-Akhlāq (opening)', about: 'Imam Zayn al-ʿĀbidīn (a) asks Allah for the very best manners and character.',
          ar: 'اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِهِ وَبَلِّغْ بِإِيمَانِي أَكْمَلَ الْإِيمَانِ وَاجْعَلْ يَقِينِي أَفْضَلَ الْيَقِينِ وَانْتَهِ بِنِيَّتِي إِلَىٰ أَحْسَنِ النِّيَّاتِ وَبِعَمَلِي إِلَىٰ أَحْسَنِ الْأَعْمَالِ',
          tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa ālih, wa balligh bi-īmānī akmalal-īmān, wajʿal yaqīnī afḍalal-yaqīn, wantahi bi-niyyatī ilā aḥsanin-niyyāt, wa bi-ʿamalī ilā aḥsanil-aʿmāl.',
          en: 'O Allah, bless Muḥammad and his family, make my faith the most complete faith, make my certainty the best certainty, and bring my intentions to the best intentions and my actions to the best actions.',
          yt: [Y('lUPQ7SBNCFQ'), 'Makārim al-Akhlāq — Arabic with English'] }],
        why: 'Good character is what makes worship beautiful.', reward: 'Recommended on the 23rd night (al-shia.org).' }
    ], [
      { when: 'In the last part of the night (before Fajr)', do: 'Have a second ghusl',
        how: 'A fresh ghusl, separate from the one at sunset.',
        why: 'A fresh start for the most precious hours of the year.', reward: 'Specific amal of the 23rd night (duas.org).' }
    ]),
    src: [['duas.org — 23rd night amaal', 'https://www.duas.org/23Ramadhanaamal.htm'], ...QADR_SRC, ['WikiShia — Eve of the 23rd', 'https://en.wikishia.net/view/Eve_of_the_23rd_of_Ramadan']] },

  { id: 'shaban-15', cat: 'nights', icon: '🌸', hm: 8, hd: 15, eve: true,
    title: '15th Night of Shaʿbān', when: 'Starts at Maghrib on the 14th of Shaʿbān · birthday of Imam al-Mahdi (aj)',
    intro: 'The most blessed night after Laylatul Qadr, and the birthday of our 12th Imam. The Prophet (s) said Allah decides matters of sustenance, life and death on this night.',
    kid: 'It\'s our Imam\'s birthday! Our worship and duas are our birthday presents to him.',
    need: ['A prayer mat', 'Tasbīḥ beads (or use the counter)'],
    steps: () => [
      { when: 'Before sunset', do: 'Have a ghusl', how: 'Niyyah: “Ghusl of the 15th night of Shaʿbān, qurbatan ilallāh.”', why: 'Washing away sins and getting ready for a blessed night.', reward: 'Part of the night\'s amaal (duas.org).' },
      { when: 'After sunset', do: 'Pray Maghrib and ʿIshāʾ', how: 'Wājib first.', why: 'Everything else builds on the wājib.', reward: '—' },
      { when: 'After ʿIshāʾ', do: 'Pray 2 rakʿat, then the tasbīḥ', namaz: 'shaban2',
        how: 'Rakʿat 1: al-Ḥamd + al-Kāfirūn. Rakʿat 2: al-Ḥamd + al-Ikhlāṣ. Then say Subḥānallāh 33, Alḥamdulillāh 33, Allāhu Akbar 34.',
        read: [R.kafirun, R.ikhlas, { name: 'Tasbīḥ after the 2 rakʿat', about: 'Praise straight after the namaz.', seq: [['سُبْحَانَ اللّٰهِ — Subḥānallāh', 33], ['اَلْحَمْدُ لِلّٰهِ — Alḥamdulillāh', 33], ['اَللّٰهُ أَكْبَرُ — Allāhu Akbar', 34]] }],
        why: 'Opening the night with namaz and praise.', reward: 'Narrated in the night\'s amaal (duas.org; Mafātīḥ al-Jinān).' },
      { when: 'Then', do: 'Say salām to Imam Ḥusayn (a), then pray 2 rakʿat of ziyārat', namaz: 'ziyarat2',
        how: 'There is a special ziyārat for tonight — follow it with the video. Short version: the salāms below.',
        read: [{ ...R.ziyaratHusaynShort, yt: [Y('QkytW5vXCxI'), 'Special Ziyārat of Imam Ḥusayn (a) for 15th Shaʿbān'] }],
        why: 'The souls of the prophets visit Imam Ḥusayn (a) tonight.',
        reward: 'Imam al-Sajjād (a): whoever wants 124,000 prophets to shake hands with him should do the ziyārat of Imam Ḥusayn (a) on 15th Shaʿbān (Kāmil al-Ziyārāt, al-islam.org).' },
      { when: 'Then', do: 'Say the four praises 100 times', how: 'Tap for each one.', read: [{ ...R.tasbih4, count: 100 }],
        why: 'Filling the night with Allah\'s praise.', reward: 'So that Allah may forgive past sins and grant wishes of this world and the next (duas.org).' },
      { when: 'Then', do: 'Say Astaghfirullāh 100 times', how: 'Tap for each one.',
        read: [{ name: 'Astaghfirullāh', about: 'A short sorry to Allah.', ar: 'أَسْتَغْفِرُ اللّٰهَ', tr: 'Astaghfirullāh.', en: 'I ask Allah to forgive me.', count: 100 }],
        why: 'Saying sorry with attention.', reward: 'Recommended tonight (duas.org).' },
      { when: 'Then', do: 'Read Dua Kumayl', how: 'Read or listen together.', read: [R.kumayl],
        why: 'Imam ʿAlī (a) taught it to Kumayl on this very night.', reward: 'Taught on the 15th of Shaʿbān (duas.org).' },
      { when: 'Then', do: 'Pray for Imam al-Mahdi (aj) — it\'s his birthday', how: 'Read Dua al-Faraj, and ask Allah to make you one of his helpers.', read: [R.faraj],
        why: 'On a birthday we give presents — our duas are our present to him.', reward: 'The best night after Laylatul Qadr (WikiShia).' }
    ],
    src: [['duas.org — 15th Shaʿbān', 'https://duas.org/15shaban.htm'], ['duas.org — 15 Shaʿbān amaal (Arabic/English)', 'https://www.duas.org/ppt/Amaal_15_Shabaan_Ara_Eng_Transliteration.pdf'], ['al-islam.org — Kāmil al-Ziyārāt ch. 72', 'https://al-islam.org/kamil-az-ziyarah-al-mirza-abu-al-qasim-al-qummi/chapter-72-reward-ziyarah-imam-al-husayn-fifteenth']] },

  { id: 'eid-fitr', cat: 'nights', icon: '🎉', hm: 10, hd: 1,
    title: 'Night & Day of Eid al-Fiṭr', when: 'Starts at Maghrib on the last day of Ramadhan',
    intro: 'Our reward day after a month of fasting.', kid: 'Wear your best clothes, smell nice and say the Eid takbīr loudly!',
    need: ['Your best clothes', 'Dates', 'Zakāt al-Fiṭrah for each family member (grown-ups)'],
    steps: () => [
      { when: 'Eid night, at sunset', do: 'Have a ghusl and say salām to Imam Ḥusayn (a)', how: 'Ghusl, then the salāms:', read: [R.ziyaratHusaynShort],
        why: 'Ending Ramadhan close to the Ahlul Bayt.', reward: 'Among the recommended acts of Eid night (al-islam.org).' },
      { when: 'After Maghrib & ʿIshāʾ on Eid night, after Fajr, and after the Eid namaz', do: 'Say the Eid takbīr',
        read: [{ name: 'Eid takbīr', about: 'Thanking Allah for guiding us and helping us finish the fast.',
          ar: 'اَللّٰهُ أَكْبَرُ اَللّٰهُ أَكْبَرُ لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ اَللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ اَلْحَمْدُ لِلّٰهِ عَلَىٰ مَا هَدَانَا وَلَهُ الشُّكْرُ عَلَىٰ مَا أَوْلَانَا',
          tr: 'Allāhu akbar, Allāhu akbar, lā ilāha illallāhu wallāhu akbar, Allāhu akbar wa lillāhil-ḥamd, al-ḥamdu lillāhi ʿalā mā hadānā, wa lahush-shukru ʿalā mā awlānā.',
          en: 'Allah is the Greatest, Allah is the Greatest. There is no god but Allah, and Allah is the Greatest. Allah is the Greatest, and all praise is for Allah. Praise be to Allah for guiding us, and thanks be to Him for what He has given us.' }],
        why: 'The sound of Eid is takbīr!', reward: 'Recommended before and after the Eid namaz (al-islam.org, WikiShia).' },
      { when: 'Eid morning', do: 'Have a ghusl and wear your best clothes', how: 'Use perfume (ʿiṭr) too.', why: 'Looking our best for Allah on a happy day.', reward: 'Going out in your best clothes and perfume is recommended (WikiShia).' },
      { when: 'Before the Eid namaz', do: 'Pay Zakāt al-Fiṭrah', how: 'A grown-up pays it for each person in the household — check your mosque or marjaʿ for this year\'s amount.', why: 'So that poor families can celebrate Eid too.', reward: 'The Qur\'an links purifying yourself before praying to Zakāt al-Fiṭrah (87:14–15, WikiShia).' },
      { when: 'Before the Eid namaz', do: 'Eat a date or something sweet', how: '—', why: 'Today we don\'t fast — it\'s a celebration.', reward: 'Recommended on Eid al-Fiṭr (WikiShia).' },
      { when: 'After sunrise, before midday', do: 'Pray the Eid namaz', namaz: 'eid', how: 'Open the “Eid Namaz” guide in the Namaz section for every step.', link: 'eid-prayer', why: 'The believers praying together on their happiest day.', reward: 'On Eid days Allah looks upon the earth with grace (WikiShia).' }
    ],
    src: [['al-islam.org — Eve & Day of Eid', 'https://al-islam.org/media/10-important-tips-eve-day-eid-ramadan'], ['WikiShia — Eid Prayer', 'https://en.wikishia.net/view/Eid_Prayer']] },

  { id: 'arafah', cat: 'nights', icon: '🕋', hm: 12, hd: 9,
    title: 'Day of ʿArafah', when: '9th of Dhul-Ḥijjah (the day before Eid al-Aḍḥā)',
    intro: 'The day the pilgrims stand at ʿArafāt — one of the greatest days for dua and forgiveness.', kid: 'Imam Ḥusayn (a) made a beautiful dua on this day in the desert of ʿArafāt. We read it too!',
    need: ['A prayer mat', 'Some open sky (garden or balcony)'],
    steps: () => [
      { when: 'Morning', do: 'Fast — if it won\'t make you too weak for dua', how: 'Grown-ups and older children who can.', why: 'Making the day special.', reward: 'Recommended unless it weakens you from making dua (IMAM).' },
      { when: 'Around midday', do: 'Have a ghusl', how: 'Wherever you are.', why: 'Washing away the weight of our mistakes.', reward: 'Imam al-Ṣādiq (a) recommended ghusl on ʿArafah wherever you may be (IMAM, Wasāʾil al-Shīʿa).' },
      { when: 'After Ẓuhr and ʿAṣr', do: 'Pray 2 rakʿat under the open sky', namaz: 'arafah2',
        how: 'Rakʿat 1: al-Ḥamd + al-Ikhlāṣ. Rakʿat 2: al-Ḥamd + al-Kāfirūn. Then tell Allah your mistakes honestly.',
        read: [R.ikhlas, R.kafirun],
        why: 'Standing under Allah\'s big sky and owning up to our mistakes.', reward: 'To gain a share of the reward of ʿArafāt and forgiveness (Bayynat).' },
      { when: 'Afternoon', do: 'Read Dua ʿArafah of Imam Ḥusayn (a)', how: 'Read together with the video — even part of it.',
        read: [{ name: 'Dua ʿArafah (opening)', about: 'Imam Ḥusayn (a) recited this in ʿArafāt. It thanks Allah for every blessing, from before we were born.',
          ar: 'اَلْحَمْدُ لِلّٰهِ الَّذِي لَيْسَ لِقَضَائِهِ دَافِعٌ وَلَا لِعَطَائِهِ مَانِعٌ وَلَا كَصُنْعِهِ صُنْعُ صَانِعٍ وَهُوَ الْجَوَادُ الْوَاسِعُ',
          tr: 'Al-ḥamdu lillāhil-ladhī laysa li-qaḍāʾihī dāfiʿ, wa lā li-ʿaṭāʾihī māniʿ, wa lā ka-ṣunʿihī ṣunʿu ṣāniʿ, wa huwal-jawādul-wāsiʿ.',
          en: 'All praise is for Allah, whose decision no one can push away, whose gift no one can block, and whose making no maker can match. He is the Generous, the Limitless.',
          yt: [Y('PgytcHWPfIM'), 'Dua ʿArafah — English & transliteration'] }],
        why: 'It is full of thanks for every blessing.', reward: 'The most important Shia dua of this day (WikiShia).' },
      { when: 'Any time today', do: 'Say salām to Imam Ḥusayn (a)', how: 'There is a special ziyārat for ʿArafah in Mafātīḥ.',
        read: [{ ...R.ziyaratHusaynShort, yt: [YS('Ziyarat Imam Hussain day of Arafah English'), 'Ziyārat of Imam Ḥusayn (a) on ʿArafah'] }],
        why: 'The Ahlul Bayt greatly emphasised this ziyārat today.', reward: 'Strongly emphasised by the Ahlul Bayt (al-islam.org).' }
    ],
    src: [['al-islam.org — 10 things on ʿArafah', 'https://www.al-islam.org/media/10-things-do-arafah-day'], ['IMAM — The Day of ʿArafah', 'https://imam-us.org/the-day-of-arafah'], ['Bayynat — Day of ʿArafah', 'https://www.bayynat.org.lb/article/recommended-acts-of-worship/57198/recommended-acts-for-the-day-of-arafah/en']] },

  { id: 'ghadir', cat: 'nights', icon: '🎉', hm: 12, hd: 18,
    title: 'Eid al-Ghadīr', when: '18th of Dhul-Ḥijjah',
    intro: 'The day the Prophet (s) announced at Ghadīr Khumm: “Whoever I am master of, ʿAlī is his master.”', kid: 'The greatest Eid! Give gifts, smile and say Eid Mubārak to everyone.',
    need: ['Nice clothes', 'Small gifts or sweets to share'],
    steps: () => [
      { when: 'Morning', do: 'Fast (if you can)', how: 'Grown-ups and older children.', why: 'To thank Allah for guiding us to Imam ʿAlī (a).', reward: 'Imam al-Ṣādiq (a): fasting the day of Ghadīr is atonement for 60 years (Iqbāl al-Aʿmāl, via IMAM).' },
      { when: 'Morning', do: 'Have a ghusl', how: 'With the hope of Allah\'s blessings. It does not replace wuḍūʾ.', why: 'Getting ready to celebrate.', reward: 'Recommended by Sayyid Sistani (Minhāj al-Ṣāliḥīn vol. 1 p. 121, via IMAM).' },
      { when: 'Morning', do: 'Pray the 2 rakʿat of Ghadīr', namaz: 'ghadir2',
        how: 'In EACH rakʿat: al-Ḥamd, then Surah al-Ikhlāṣ 10×, Āyat al-Kursī 10×, Surah al-Qadr 10×. Use the counter.',
        read: [R.ikhlas, { name: 'Āyat al-Kursī (2:255)', about: 'The “Verse of the Throne” — it describes Allah\'s power and knowledge, and protects whoever reads it.',
          ar: 'اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
          tr: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā taʾkhudhuhū sinatun wa lā nawm. Lahū mā fis-samāwāti wa mā fil-arḍ. Man dhal-ladhī yashfaʿu ʿindahū illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bi-shayʾin min ʿilmihī illā bimā shāʾ. Wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhū ḥifẓuhumā, wa huwal-ʿaliyyul-ʿaẓīm.',
          en: 'Allah — there is no god but Him, the Ever-Living, the One who keeps everything going. Neither tiredness nor sleep touches Him. Everything in the heavens and the earth is His. Who can speak up for anyone before Him except with His permission? He knows what is in front of them and what is behind them, and they know nothing of His knowledge except what He wishes. His Throne spreads over the heavens and the earth, and looking after them never tires Him. He is the Most High, the Most Great.',
          yt: [YS('Ayatul Kursi Arabic English translation'), 'Āyat al-Kursī with translation'] }, R.qadr,
        { name: 'Counter for one rakʿat', about: 'Use this for each rakʿat (press “Reset count” before the 2nd rakʿat).', seq: [['Surah al-Ikhlāṣ', 10], ['Āyat al-Kursī', 10], ['Surah al-Qadr', 10]] }],
        why: 'A thank-you namaz.', reward: 'Attributed to Imam al-Ṣādiq (a) (WikiShia; IMAM).' },
      { when: 'Through the day', do: 'Say the Ghadīr dhikr 100 times',
        read: [{ name: 'Thanks for the wilāyah', about: 'Thanking Allah for making us followers of Imam ʿAlī (a) and the Imams.',
          ar: 'اَلْحَمْدُ لِلّٰهِ الَّذِي جَعَلَنَا مِنَ الْمُتَمَسِّكِينَ بِوِلَايَةِ أَمِيرِ الْمُؤْمِنِينَ وَالْأَئِمَّةِ عَلَيْهِمُ السَّلَامُ',
          tr: 'Al-ḥamdu lillāhil-ladhī jaʿalanā minal-mutamassikīna bi-wilāyati Amīril-Muʾminīna wal-aʾimmati ʿalayhimus-salām.',
          en: 'All praise is for Allah, who made us among those who hold firmly to the guardianship of Amīr al-Muʾminīn and the Imams, peace be on them.', count: 100 }],
        why: 'Being grateful for the greatest gift.', reward: 'One of the narrated acts of the day (duas.org — Eid ul-Ghadir).' },
      { when: 'All day', do: 'Celebrate — gifts, sweets and visits', how: 'Wear nice clothes, visit family, share food and congratulate people.', why: 'Imam al-Ṣādiq (a) called Ghadīr the greatest Eid of Allah.', reward: 'Every prophet celebrated this Eid (WikiShia).',
        read: [{ name: 'Learn the story', about: 'Watch the story of Ghadīr Khumm made for children.', yt: [Y('nCv47SNNpd0'), 'Eid al-Ghadīr for Kids (Al Hujjah)'] }] }
    ],
    src: [['IMAM — The Day of al-Ghadīr', 'https://imam-us.org/the-day-of-al-ghadir'], ['WikiShia — Eid al-Ghadīr', 'https://en.wikishia.net/view/Eid_of_Ghadir'], ['duas.org — Eid ul-Ghadir', 'https://www.duas.org/pdfs/Eid%20ul-Ghadir%20-%20duas.org.pdf']] },

  { id: 'ashura', cat: 'nights', icon: '🖤', hm: 1, hd: 10,
    title: 'Day of ʿĀshūrāʾ', when: '10th of Muḥarram',
    intro: 'The day Imam Ḥusayn (a), his family and companions stood for truth in Karbala.', kid: 'Today we are sad with Imam Ḥusayn (a), and we learn from him to always stand up for what is right.',
    need: ['A prayer mat', 'Some open sky if possible'],
    steps: () => [
      { when: 'All day', do: 'Keep the day for remembrance', how: 'No games, TV or parties. Go to the majlis. Greet people with the ʿĀshūrāʾ condolence:',
        read: [{ name: 'Condolence greeting for ʿĀshūrāʾ', about: 'What believers say to each other today instead of “hello”.',
          ar: 'أَعْظَمَ اللّٰهُ أُجُورَنَا بِمُصَابِنَا بِالْحُسَيْنِ عَلَيْهِ السَّلَامُ وَجَعَلَنَا وَإِيَّاكُمْ مِنَ الطَّالِبِينَ بِثَارِهِ مَعَ وَلِيِّهِ الْإِمَامِ الْمَهْدِيِّ مِنْ آلِ مُحَمَّدٍ عَلَيْهِمُ السَّلَامُ',
          tr: 'Aʿẓamallāhu ujūranā bi-muṣābinā bil-Ḥusayni ʿalayhis-salām, wa jaʿalanā wa iyyākum minaṭ-ṭālibīna bi-thārihī maʿa waliyyihil-Imāmil-Mahdiyyi min āli Muḥammadin ʿalayhimus-salām.',
          en: 'May Allah make our reward great for our grief over al-Ḥusayn, peace be on him, and make us and you among those who seek justice for him with his successor, Imam al-Mahdi from the family of Muḥammad, peace be on them.' }],
        why: 'We show love by sharing the Imam\'s sadness.', reward: 'Recommended in the ʿĀshūrāʾ amaal (duas.org).' },
      { when: 'Until late afternoon', do: 'Stay away from food and drink (fāqa)', how: 'This is NOT a fast — don\'t make the niyyah of fasting. Young children eat normally.', why: 'To remember the thirst of Imam Ḥusayn (a) and the children of Karbala.', reward: 'A recommended half-day act of grief (al-islam.org, duas.org).' },
      { when: 'After Fajr, before Ẓuhr', do: 'Pray 4 rakʿat (2 + 2)', namaz: 'ashura4',
        how: 'First namaz — Rakʿat 1: al-Ḥamd + al-Kāfirūn. Rakʿat 2: al-Ḥamd + al-Ikhlāṣ. Second namaz — Rakʿat 1: al-Ḥamd + al-Aḥzāb. Rakʿat 2: al-Ḥamd + al-Munāfiqūn. (Check the last two in your Mafātīḥ.)',
        read: [R.kafirun, R.ikhlas], why: 'A namaz of sadness and love.', reward: 'Part of the ʿĀshūrāʾ amaal (duas.org; Hujjat).' },
      { when: 'Morning — best under the sky, facing Karbala', do: 'Read Ziyārat ʿĀshūrāʾ',
        how: 'Follow the full ziyārat with the video. It has three parts: the salāms, then two lines said 100 times each, then a sajdah.',
        read: [{ name: 'Ziyārat ʿĀshūrāʾ — opening', about: 'Narrated from Imam al-Bāqir (a). It teaches us to love the Ahlul Bayt and stay away from injustice.',
          ar: 'اَلسَّلَامُ عَلَيْكَ يَا أَبَا عَبْدِ اللّٰهِ اَلسَّلَامُ عَلَيْكَ يَا ابْنَ رَسُولِ اللّٰهِ اَلسَّلَامُ عَلَيْكَ يَا ابْنَ أَمِيرِ الْمُؤْمِنِينَ وَابْنَ سَيِّدِ الْوَصِيِّينَ اَلسَّلَامُ عَلَيْكَ يَا ابْنَ فَاطِمَةَ سَيِّدَةِ نِسَاءِ الْعَالَمِينَ',
          tr: 'As-salāmu ʿalayka yā Abā ʿAbdillāh. As-salāmu ʿalayka yabna Rasūlillāh. As-salāmu ʿalayka yabna Amīril-Muʾminīna wabna sayyidil-waṣiyyīn. As-salāmu ʿalayka yabna Fāṭimata sayyidati nisāʾil-ʿālamīn.',
          en: 'Peace be on you, O Abā ʿAbdillāh. Peace be on you, O son of the Messenger of Allah. Peace be on you, O son of Amīr al-Muʾminīn and son of the master of successors. Peace be on you, O son of Fāṭimah, the leader of the women of the worlds.',
          yt: [Y('c-t7VNYZMr0'), 'Ziyārat ʿĀshūrāʾ — Ali Fani, Arabic/English/transliteration'] },
        { ...R.ziyaratHusaynShort, name: '100 × salām', about: 'Later in the ziyārat this salām (with “lā jaʿalahullāhu ākhiral-ʿahdi minnī li-ziyāratikum”) is said 100 times. Tap for each.', count: 100 }],
        then: 'Finish with the sajdah and 2 rakʿat of ziyārat, then Dua ʿAlqama.',
        why: 'Like visiting Imam Ḥusayn (a) from far away.', reward: 'Whoever does the ziyārat of Imam Ḥusayn (a) on ʿĀshūrāʾ is like one stained with his blood in his presence (Kāmil al-Ziyārāt, al-islam.org).' },
      { when: 'After Ziyārat ʿĀshūrāʾ', do: 'Read Dua ʿAlqama (Dua Ṣafwān)', how: 'Follow it with the video.',
        read: [{ name: 'Dua ʿAlqama', about: 'Recited by Imam al-Ṣādiq (a) after Ziyārat ʿĀshūrāʾ; asks Allah to solve our worries.', yt: [Y('rQShP9lc7IE'), 'Dua Ṣafwān / ʿAlqama — Arabic with English'] }],
        why: 'Completing the ziyārat.', reward: 'Part of the ʿĀshūrāʾ amaal (Hujjat).' },
      { when: 'Many times through the day', do: 'Say: “If only we had been with you”',
        read: [{ name: 'Yā laytanā', about: 'Telling Imam Ḥusayn (a) we would have stood with him.', ar: 'يَا لَيْتَنَا كُنَّا مَعَكُمْ فَنَفُوزَ فَوْزاً عَظِيماً', tr: 'Yā laytanā kunnā maʿakum fa-nafūza fawzan ʿaẓīmā.', en: 'If only we had been with you, then we would have won a great victory.' }],
        why: 'Promising to stand for truth today.', reward: 'Recommended on the day of ʿĀshūrāʾ (duas.org).' },
      { when: 'After ʿAṣr', do: 'Read the Ziyārat of Taʿziyah (condolence)', how: 'Then pray 2 rakʿat.',
        read: [{ name: 'Ziyārat of Taʿziyah', about: 'Said at the time Imam Ḥusayn (a) was martyred.', yt: [YS('Ziyarat Taziyah Ashura English'), 'Ziyārat of Taʿziyah'] }],
        why: 'Remembering the moment of martyrdom.', reward: 'Part of the day\'s amaal (duas.org; Hujjat).' }
    ],
    src: [['duas.org — Amaal of ʿĀshūrāʾ', 'https://www.duas.org/pdfs/amaal%20of%20ashura.pdf'], ['al-islam.org — 10 things on ʿĀshūrāʾ', 'https://www.al-islam.org/media/10-things-recommended-do-day-ashura'], ['Hujjat — Amaal of ʿĀshūrāʾ', 'https://archive.hujjat.org/articles/general/amaal-of-ashura/']] },

  { id: 'jumuah', cat: 'nights', icon: '🕌', weekly: true,
    title: 'Thursday Night & Friday', when: 'Every week · Thursday after Maghrib until Friday sunset',
    intro: 'Every Thursday night and Friday is a mini-Eid for believers.', kid: 'A weekly family mini-celebration!',
    need: ['A prayer mat'],
    steps: () => [
      { when: 'Thursday (all day)', do: 'Send lots of ṣalawāt', how: 'Shaykh al-Ṭūsī recommended 1,000 on Thursday — start with 100.', read: [{ ...R.salawat, count: 100 }], why: 'Sending love to the Prophet (s) and his family.', reward: 'Recommended 1,000 times on Thursday (Shaykh al-Ṭūsī, via duas.org).' },
      { when: 'Thursday night, after Maghrib & ʿIshāʾ', do: 'Read Dua Kumayl', how: 'Many mosques read it together — or at home with the video.', read: [R.kumayl], why: 'A night of saying sorry and hoping in Allah\'s mercy.', reward: 'Among the recommended acts of Friday night (duas.org).' },
      { when: 'Friday morning', do: 'Pray for Imam al-Mahdi (aj)', how: 'Friday is his day — read Dua al-Faraj or Dua Nudba.', read: [R.faraj, { name: 'Dua Nudba', about: 'A heartfelt dua longing for the Imam\'s return, recommended on Friday.', yt: [YS('Dua Nudba Arabic English translation'), 'Dua Nudba with translation'] }], why: 'Friday is the day of the Imam of our time.', reward: 'Highly recommended throughout Friday (al-islam.org).' },
      { when: 'Friday after ʿAṣr', do: 'Say ṣalawāt 100 times', read: [{ ...R.salawat, count: 100 }], why: 'Friday afternoon is a special time for ṣalawāt.', reward: 'The Imam said: a hundred times, and the best time is after ʿAṣr (al-islam.org).' }
    ],
    src: [['duas.org — Friday night rites', 'https://www.duas.org/pdfs/Friday%20Night%20Rites.pdf'], ['duas.org — Sahifa Mahdi (Thursday)', 'https://duas.org/SahifaMahdi/IndexD.htm'], ['al-islam.org — Friday', 'https://al-islam.org/node/35839']] },

  // ================= NAMAZ =================
  { id: 'layl', cat: 'namaz', walk: 'layl', icon: '🌌',
    title: 'Ṣalāt al-Layl (Night Prayer)', when: 'After midnight until Fajr — best just before Fajr',
    intro: '11 rakʿat in the quiet of the night. It is optional, but called the closest to wājib of all the extra prayers.', kid: 'Start small: wake 10 minutes before Fajr and pray just the 1-rakʿat Witr. That counts!',
    need: ['An alarm', 'Wuḍūʾ', 'Tasbīḥ beads (or use the counter)'],
    steps: () => [
      { when: 'Before Fajr', do: 'Wake up and make wuḍūʾ', how: 'Short of time? Skip to the Witr step — even just Witr is a big reward.', why: 'Leaving a warm bed for Allah shows real love.', reward: 'The Prophet (s) told Imam ʿAlī (a) three times: “Upon you is Ṣalāt al-Layl.”', yt: [Y('lq2YTEbnxoc'), 'How to pray Ṣalāt al-Layl — the Shia way'] },
      { when: 'Step 1', do: 'Pray 8 rakʿat Nāfilat al-Layl (4 × 2)', how: 'Four namaz of 2 rakʿat, each just like Fajr. Niyyah: “2 rakʿat Nāfilat al-Layl, qurbatan ilallāh.” Any short surah after al-Ḥamd.', why: 'Talking to Allah while the world sleeps.', reward: 'The Night Prayer brings light to your face and heart (al-islam.org).' },
      { when: 'Step 2', do: 'Pray 2 rakʿat Shafʿ', how: 'Rakʿat 1: al-Ḥamd, al-Ikhlāṣ, al-Nās. Rakʿat 2: al-Ḥamd, al-Ikhlāṣ, al-Falaq. No qunūt needed.', read: [R.ikhlas], why: '“Shafʿ” means pair — it prepares you for the Witr.', reward: 'Part of the 11 rakʿat (al-islam.org).' },
      { when: 'Step 3', do: 'Pray 1 rakʿat Witr — stand for a long qunūt', namaz: 'layl', how: 'Al-Ḥamd, then al-Ikhlāṣ (many say it 3 times), al-Falaq and al-Nās. Then raise your hands for qunūt and do the next four steps inside the qunūt.', why: 'The heart of the Night Prayer.', reward: 'If short of time, pray at least the last 3 rakʿat — or just Witr (al-islam.org).' },
      { when: 'In the qunūt', do: 'Say istighfār 70 times', read: [{ ...R.istighfar, count: 70 }], why: 'Seventy sorries in the quietest time.', reward: 'Recommended in the Witr qunūt (al-islam.org).' },
      { when: 'In the qunūt', do: 'Pray for 40 believers by name', how: 'Say “Allāhummaghfir li…” and a name — family, friends, teachers, people who have passed away. Count 40 on the counter.',
        read: [{ name: 'Allāhummaghfir li…', about: 'A short dua of forgiveness for someone else.', ar: 'اَللّٰهُمَّ اغْفِرْ لِـ …', tr: 'Allāhummaghfir li-… (name)', en: 'O Allah, forgive … (name).', count: 40 }], why: 'Caring for others in your secret prayers.', reward: 'Recommended in the Witr qunūt (al-islam.org).' },
      { when: 'In the qunūt', do: 'Say “al-ʿAfw” 300 times', read: [{ name: 'al-ʿAfw', about: 'Asking Allah to wipe the slate clean.', ar: 'اَلْعَفْوَ', tr: 'al-ʿAfw', en: '(I ask for Your) pardon.', count: 300 }], why: 'One word, said with the whole heart.', reward: 'Part of the Witr qunūt (al-islam.org).' },
      { when: 'In the qunūt', do: 'Say this 7 times, then finish the Witr', how: 'Then rukūʿ, two sajdahs, tashahhud and salām.',
        read: [{ name: 'Hādhā maqām…', about: 'Holding on to Allah for safety.', ar: 'هٰذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارِ', tr: 'Hādhā maqāmul-ʿāʾidhi bika minan-nār.', en: 'This is the place of one who seeks safety with You from the Fire.', count: 7 }], why: 'Ending the qunūt by running to Allah.', reward: 'Part of the Witr method (al-islam.org).' },
      { when: 'Then', do: 'Pray Fajr', how: 'Ṣalāt al-Layl ends when Fajr begins.', why: 'Your night prayer leads straight into your wājib.', reward: 'Praying Ṣalāt al-Layl follows the path of the prophets and the Maʿṣūmīn (al-islam.org).', yt: [Y('xypYGXRK78g'), 'Short pray-along version'] }
    ],
    src: [['al-islam.org — Ṣalāt al-Layl method', 'https://al-islam.org/node/17221'], ['al-islam.org — Ṣalāt al-Layl tutorial', 'https://al-islam.org/node/95156']] },

  { id: 'ghufayla', cat: 'namaz', walk: 'ghufayla', icon: '🐋',
    title: 'Ṣalāt al-Ghufayla', when: 'Every day, between Maghrib and ʿIshāʾ',
    intro: '2 rakʿat at a time when people are often busy and forget Allah (“ghafla” means forgetfulness).', kid: 'It tells the story of Prophet Yūnus (a) inside the whale, calling to Allah in the dark — and Allah saved him!',
    need: ['Wuḍūʾ', 'Learn the two short passages below (or read them from the screen)'],
    steps: () => [
      { when: 'After Maghrib', do: 'Make the niyyah', how: '“I pray 2 rakʿat Ṣalāt al-Ghufayla, qurbatan ilallāh.” Then say takbīr.', why: 'Every namaz starts with an intention.', reward: '—', yt: [Y('Xrti9CjJ-rY'), 'Ghufayla animation (great for kids)'] },
      { when: 'Rakʿat 1', do: 'Read al-Ḥamd, then the verses of Prophet Yūnus', how: 'Read these instead of a surah, then rukūʿ and sajdahs as normal.',
        read: [{ name: 'Qur\'an 21:87–88', about: 'Prophet Yūnus (a) was swallowed by a whale. In three darknesses — night, sea and the whale — he called out to Allah, and Allah saved him.',
          ar: 'وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ۝ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ',
          tr: 'Wa dhan-nūni idh dhahaba mughāḍiban fa-ẓanna an lan naqdira ʿalayhi fa-nādā fiẓ-ẓulumāti an lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn. Fastajabnā lahū wa najjaynāhu minal-ghamm, wa kadhālika nunjil-muʾminīn.',
          en: 'And remember the Man of the Whale, when he went off angry and thought We would not hold him to account. Then he called out in the darknesses: “There is no god but You, glory be to You — I have done wrong.” So We answered him and saved him from his sorrow. And this is how We save the believers.' }],
        why: 'If Allah could hear Yūnus (a) in the belly of a whale, He can always hear you.', reward: '“And this is how We save the believers.”' },
      { when: 'Rakʿat 2', do: 'Read al-Ḥamd, then “Wa ʿindahū mafātiḥul-ghayb”',
        read: [{ name: 'Qur\'an 6:59', about: 'Allah knows everything — even every leaf that falls and every seed in the dark earth.',
          ar: 'وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُّبِينٍ',
          tr: 'Wa ʿindahū mafātiḥul-ghaybi lā yaʿlamuhā illā hū, wa yaʿlamu mā fil-barri wal-baḥr, wa mā tasquṭu min waraqatin illā yaʿlamuhā, wa lā ḥabbatin fī ẓulumātil-arḍi wa lā raṭbin wa lā yābisin illā fī kitābin mubīn.',
          en: 'With Him are the keys of the unseen; no one knows them but Him. He knows what is on land and in the sea. Not a leaf falls without Him knowing it, nor a seed in the darkness of the earth, nor anything fresh or dry — it is all in a clear record.' }],
        why: 'Nothing is too small for Allah — including what you need.', reward: 'Builds trust that Allah knows exactly what you need.' },
      { when: 'Rakʿat 2 — raise your hands for qunūt', do: 'Read the qunūt and ask for your needs', how: 'Read Part 1, then ask for what you want in any language, then read Part 2. Then rukūʿ, sajdahs, tashahhud and salām.',
        read: [{ name: 'Qunūt — Part 1', about: 'We ask Allah by the “keys of the unseen” from the verse we just read.',
          ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِمَفَاتِحِ الْغَيْبِ الَّتِي لَا يَعْلَمُهَا إِلَّا أَنْتَ أَنْ تُصَلِّيَ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَأَنْ تَفْعَلَ بِي …',
          tr: 'Allāhumma innī asʾaluka bi-mafātiḥil-ghaybil-latī lā yaʿlamuhā illā ant, an tuṣalliya ʿalā Muḥammadin wa āli Muḥammad, wa an tafʿala bī … (ask your needs)',
          en: 'O Allah, I ask You by the keys of the unseen that only You know, to bless Muḥammad and the family of Muḥammad, and to do for me … (ask your needs).' },
        { name: 'Qunūt — Part 2', about: 'We remind ourselves that Allah already knows what we need.',
          ar: 'اَللّٰهُمَّ أَنْتَ وَلِيُّ نِعْمَتِي وَالْقَادِرُ عَلَىٰ طَلِبَتِي تَعْلَمُ حَاجَتِي فَأَسْأَلُكَ بِحَقِّ مُحَمَّدٍ وَآلِهِ عَلَيْهِ وَعَلَيْهِمُ السَّلَامُ لَمَّا قَضَيْتَهَا لِي',
          tr: 'Allāhumma anta waliyyu niʿmatī wal-qādiru ʿalā ṭalibatī, taʿlamu ḥājatī, fa-asʾaluka bi-ḥaqqi Muḥammadin wa ālihī ʿalayhi wa ʿalayhimus-salām lammā qaḍaytahā lī.',
          en: 'O Allah, You are the giver of my blessings and the One able to grant what I ask. You know my need, so I ask You, for the sake of Muḥammad and his family, peace be on him and on them, to fulfil it for me.',
          yt: [Y('L3KiKPr0crY'), 'How to pray Ṣalāt al-Ghufayla — the Shia way'] }],
        why: 'We ask the One who holds the keys to everything.', reward: 'Imam al-Ṣādiq (a): whoever prays it this way and asks, Allah will grant their needs (reliable chain, WikiShia).' }
    ],
    src: [['WikiShia — Ghufayla Prayer', 'https://en.wikishia.net/view/Ghufayla_prayer'], ['al-islam.org — How to pray Ghufayla', 'https://al-islam.org/node/113056']] },

  { id: 'jafar', cat: 'namaz', walk: 'jafar', icon: '🎁',
    title: 'Ṣalāt Jaʿfar al-Ṭayyār', when: 'Any time — especially when you have an important need',
    intro: 'A 4-rakʿat prayer the Prophet (s) gave as a gift to his cousin Jaʿfar when he came back from Abyssinia.', kid: 'It\'s a present from the Prophet (s): 300 praises of Allah hidden inside 4 rakʿat!',
    need: ['Wuḍūʾ', 'Tasbīḥ beads or the counter', 'About 20 minutes'],
    steps: () => [
      { when: 'Before you start', do: 'Learn the tasbīḥ and where it goes', how: 'In EVERY rakʿat say it 75 times: 15 after the surah (before rukūʿ) · 10 in rukūʿ · 10 standing up after rukūʿ · 10 in 1st sajdah · 10 sitting between sajdahs · 10 in 2nd sajdah · 10 sitting after the 2nd sajdah.',
        read: [{ ...R.tasbih4, about: 'The four praises — the same words as in the 3rd and 4th rakʿat of daily namaz.' }], why: 'Filling every position of namaz with praise.', reward: '300 tasbīḥ in total (WikiShia).', yt: [Y('33g6YY-lXTo'), 'How to pray Ṣalāt Jaʿfar (English)'] },
      { when: 'First namaz', do: 'Pray rakʿat 1 and 2', how: 'Niyyah: “2 rakʿat of Ṣalāt Jaʿfar al-Ṭayyār, qurbatan ilallāh.” Rakʿat 1: al-Ḥamd + al-Zalzala. Rakʿat 2: al-Ḥamd + al-ʿĀdiyāt. Tasbīḥ 75 in each. Then tashahhud and salām.',
        read: [{ name: 'Tasbīḥ counter — rakʿat 1', about: 'Follow the counter position by position.', seq: [['After the surah', 15], ['In rukūʿ', 10], ['Standing after rukūʿ', 10], ['1st sajdah', 10], ['Sitting', 10], ['2nd sajdah', 10], ['Sitting after 2nd sajdah', 10]] }],
        why: 'Two short surahs about the Day of Judgement.', reward: 'Method from WikiShia / Mafātīḥ.' },
      { when: 'Second namaz', do: 'Pray rakʿat 3 and 4', how: 'Rakʿat 3: al-Ḥamd + al-Naṣr. Rakʿat 4: al-Ḥamd + al-Ikhlāṣ. Tasbīḥ 75 in each. Then tashahhud and salām. (Press “Reset count” to reuse the counter for each rakʿat.)',
        read: [R.ikhlas], why: 'Ending with victory and Allah\'s Oneness.', reward: 'Method from WikiShia / Mafātīḥ.' },
      { when: 'In the last sajdah', do: 'Ask Allah for your need', how: 'After the tasbīḥ in the last sajdah, ask Allah — in any language — by His Greatest Name, to bless Muḥammad and his family and grant your need. Short of time? Pray the 4 rakʿat normally and say the 300 tasbīḥ afterwards.',
        why: 'Missed a few? Say the missed number when you remember — the prayer still counts.', reward: 'The Prophet (s): it forgives sins even as many as the sands and the sea, and is better than the world and everything in it (WikiShia).' }
    ],
    src: [['WikiShia — Jaʿfar al-Ṭayyār Prayer', 'https://en.wikishia.net/view/Ja%27far_al-Tayyar_Prayer']] },

  { id: 'wahshat', cat: 'namaz', walk: 'wahshat', icon: '🕯️',
    title: 'Ṣalāt al-Waḥshat', when: 'The first night after someone is buried — best after ʿIshāʾ',
    intro: '2 rakʿat we pray as a gift for someone who has just passed away.', kid: 'The first night in the grave can feel lonely. This namaz sends that person a gift of light.',
    need: ['The name of the person who passed away'],
    steps: () => [
      { when: 'After ʿIshāʾ', do: 'Make the niyyah', how: '“2 rakʿat Ṣalāt al-Waḥshat for … (name), qurbatan ilallāh.”', why: 'You are praying for someone else.', reward: '—', yt: [Y('gUCSVzXUscc'), 'How to pray Namaz-e-Waḥshat (Urdu)'] },
      { when: 'Rakʿat 1', do: 'Al-Ḥamd, then Āyat al-Kursī once', how: 'Then rukūʿ and sajdahs.', why: 'The great verse of Allah\'s protection.', reward: 'Method 2 (WikiShia). Method 1 is also fine: rakʿat 1 al-Ikhlāṣ 2×, rakʿat 2 al-Takāthur 10× — doing both ways is best.' },
      { when: 'Rakʿat 2', do: 'Al-Ḥamd, then Surah al-Qadr 10 times', read: [{ ...R.qadr, count: 10 }], how: 'Then rukūʿ, sajdahs, tashahhud, salām.', why: 'The surah of the blessed night, sent as light.', reward: 'If one is missed by mistake, the namaz should be repeated (WikiShia).' },
      { when: 'After salām', do: 'Send the reward to the person', read: [{ name: 'Dua after Waḥshat', about: 'Asking Allah to send the reward of this namaz to the person\'s grave.', ar: 'اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَابْعَثْ ثَوَابَهَا إِلَىٰ قَبْرِ …', tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa āli Muḥammad, wabʿath thawābahā ilā qabri … (name)', en: 'O Allah, bless Muḥammad and the family of Muḥammad, and send its reward to the grave of … (name).' }],
        why: 'So the gift reaches them.', reward: 'Allah sends 1,000 angels to the grave, each with a gift, and widens the grave (WikiShia).' }
    ],
    src: [['WikiShia — Prayer of Burial Night', 'https://en.wikishia.net/view/Prayer_of_Burial_Night']] },

  { id: 'ayat', cat: 'namaz', walk: 'ayat', icon: '🌘',
    title: 'Ṣalāt al-Āyāt', when: 'Wājib after an eclipse, an earthquake or a frightening natural event',
    intro: 'When nature shows Allah\'s power, we turn to Him instead of being scared.', kid: 'An eclipse or earthquake reminds us how great Allah is. This namaz helps us feel calm.',
    note: 'This is a wājib prayer with detailed rulings (timing, missed eclipses, women in ḥayḍ). Check your marjaʿ\'s rulings.',
    need: ['Wuḍūʾ', 'Choose a short surah, e.g. al-Ikhlāṣ, split into 5 parts'],
    steps: () => [
      { when: 'Start', do: 'Make the niyyah', how: '“I pray Ṣalāt al-Āyāt, wājib, qurbatan ilallāh.” No adhān or iqāmah — you can say “aṣ-ṣalāh” 3 times.', why: 'This one is wājib.', reward: '—', yt: [Y('qdYlRGWo840'), 'Ṣalāt al-Āyāt — short version'] },
      { when: 'Rakʿat 1 — 5 rukūʿ', do: 'Recite and bow 5 times', how: 'Al-Ḥamd + “Bismillāhir-raḥmānir-raḥīm” → rukūʿ → stand: “Qul huwallāhu aḥad” → rukūʿ → stand: “Allāhuṣ-ṣamad” → rukūʿ → stand: “Lam yalid wa lam yūlad” → rukūʿ → stand: “Wa lam yakun lahū kufuwan aḥad” → rukūʿ. Then 2 sajdahs.',
        read: [{ ...R.ikhlas, about: 'Split into 5 parts — one part before each rukūʿ.' }, { name: 'Rukūʿ counter', about: 'Tap after each rukūʿ.', count: 5 }], why: 'Lots of bowing to the One who controls the sun, moon and earth.', reward: 'It calms fear and turns us to Allah (WikiShia).' },
      { when: 'Rakʿat 2 — 5 rukūʿ', do: 'Do the same again', how: 'Same as rakʿat 1. Recommended qunūt before the 10th rukūʿ (or before the 2nd, 4th, 6th, 8th and 10th). After the 5th rukūʿ: 2 sajdahs, tashahhud, salām.',
        read: [{ name: 'Rukūʿ counter', about: 'Tap after each rukūʿ.', count: 5 }], why: 'The 2nd rakʿat mirrors the 1st.', reward: 'Method from WikiShia.' }
    ],
    src: [['WikiShia — Al-Āyāt Prayer', 'https://en.wikishia.net/view/Al-Ayat_Prayer'], ['sistani.org — Islamic Laws', 'https://www.sistani.org/english/book/48/']] },

  { id: 'eid-prayer', cat: 'namaz', walk: 'eid', icon: '🎉',
    title: 'Eid Namaz (al-Fiṭr & al-Aḍḥā)', when: 'Eid day, from sunrise until midday',
    intro: '2 rakʿat with extra takbīrs and qunūts. During the Imam\'s occultation it is mustaḥab (recommended).', kid: 'Count on your fingers: 5 takbīrs in the first rakʿat, 4 in the second!',
    need: ['Ghusl', 'Wuḍūʾ'],
    steps: () => [
      { when: 'After sunrise', do: 'Make the niyyah', how: '“2 rakʿat Eid namaz, qurbatan ilallāh.” No adhān or iqāmah.', why: 'A special namaz for a special day.', reward: '—', yt: [Y('Jpr-KF48Q8M'), 'Praying Eid namaz at home — Sheikh Mohammed Al-Hilli'] },
      { when: 'Rakʿat 1', do: 'Al-Ḥamd + a surah, then 5 takbīrs each with a qunūt', how: 'Suggested surah: al-Aʿlā or al-Shams. Then: takbīr → qunūt, five times. Then one more takbīr and go into rukūʿ.',
        read: [{ name: 'Eid qunūt dua', about: 'Read it in each qunūt (any dua is fine, but this one is narrated).',
          ar: 'اَللّٰهُمَّ أَهْلَ الْكِبْرِيَاءِ وَالْعَظَمَةِ وَأَهْلَ الْجُودِ وَالْجَبَرُوتِ وَأَهْلَ الْعَفْوِ وَالرَّحْمَةِ وَأَهْلَ التَّقْوَىٰ وَالْمَغْفِرَةِ أَسْأَلُكَ بِحَقِّ هٰذَا الْيَوْمِ الَّذِي جَعَلْتَهُ لِلْمُسْلِمِينَ عِيداً وَلِمُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَآلِهِ ذُخْراً وَشَرَفاً وَكَرَامَةً وَمَزِيداً أَنْ تُصَلِّيَ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَأَنْ تُدْخِلَنِي فِي كُلِّ خَيْرٍ أَدْخَلْتَ فِيهِ مُحَمَّداً وَآلَ مُحَمَّدٍ وَأَنْ تُخْرِجَنِي مِنْ كُلِّ سُوءٍ أَخْرَجْتَ مِنْهُ مُحَمَّداً وَآلَ مُحَمَّدٍ صَلَوَاتُكَ عَلَيْهِ وَعَلَيْهِمْ اَللّٰهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ مَا سَأَلَكَ بِهِ عِبَادُكَ الصَّالِحُونَ وَأَعُوذُ بِكَ مِمَّا اسْتَعَاذَ مِنْهُ عِبَادُكَ الْمُخْلَصُونَ',
          tr: 'Allāhumma ahlal-kibriyāʾi wal-ʿaẓamah, wa ahlal-jūdi wal-jabarūt, wa ahlal-ʿafwi war-raḥmah, wa ahlat-taqwā wal-maghfirah. Asʾaluka bi-ḥaqqi hādhal-yawmil-ladhī jaʿaltahū lil-muslimīna ʿīdā, wa li-Muḥammadin ṣallallāhu ʿalayhi wa ālihī dhukhran wa sharafan wa karāmatan wa mazīdā, an tuṣalliya ʿalā Muḥammadin wa āli Muḥammad, wa an tudkhilanī fī kulli khayrin adkhalta fīhi Muḥammadan wa āla Muḥammad, wa an tukhrijanī min kulli sūʾin akhrajta minhu Muḥammadan wa āla Muḥammad, ṣalawātuka ʿalayhi wa ʿalayhim. Allāhumma innī asʾaluka khayra mā saʾalaka bihī ʿibādukaṣ-ṣāliḥūn, wa aʿūdhu bika mimmasta-ʿādha minhu ʿibādukal-mukhlaṣūn.',
          en: 'O Allah, the One of greatness and majesty, of generosity and might, of pardon and mercy, of piety and forgiveness: I ask You by this day, which You made an Eid for the Muslims and a treasure, honour and increase for Muḥammad (blessings on him and his family), to bless Muḥammad and the family of Muḥammad, to bring me into every good You brought Muḥammad and his family into, and to take me out of every evil You took Muḥammad and his family out of — Your blessings on him and on them. O Allah, I ask You for the best of what Your good servants asked You for, and I seek safety with You from what Your sincere servants sought safety from.',
          yt: [Y('7f1ecgvmZzI'), 'Eid qunūt dua recitation'] },
        { name: 'Takbīr / qunūt counter — rakʿat 1', about: 'Tap after each qunūt.', count: 5 }],
        why: 'Saying “Allah is the Greatest” again and again on our happiest day.', reward: '5 takbīrs, each followed by a qunūt (WikiShia).' },
      { when: 'Rakʿat 2', do: 'Al-Ḥamd + a surah, then 4 takbīrs each with a qunūt', how: 'Suggested surah: al-Shams or al-Ghāshiya. Then one more takbīr, rukūʿ, sajdahs, tashahhud and salām.',
        read: [{ name: 'Takbīr / qunūt counter — rakʿat 2', about: 'Tap after each qunūt.', count: 4 }], why: 'Finishing with thanks.', reward: '4 takbīrs, each followed by a qunūt (WikiShia).' },
      { when: 'After the namaz', do: 'Say the Eid takbīr and hug your family', how: '“Eid Mubārak!”', why: 'Sharing the happiness.', reward: 'On Eid days Allah looks upon the earth with grace (WikiShia).' }
    ],
    src: [['WikiShia — Eid Prayer', 'https://en.wikishia.net/view/Eid_Prayer'], ['duas.org — Eid qunūt dua (PDF)', 'http://www.duas.org/pdfs/iddqunootdua.pdf']] },

  // ================= DAILY =================
  { id: 'tasbih', cat: 'daily', icon: '📿',
    title: 'Tasbīḥ of Fāṭimah al-Zahrāʾ (a)', when: 'After every namaz, and at bedtime',
    intro: '100 praises the Prophet (s) taught his daughter Fāṭimah (a) — better, he said, than a servant to help her.', kid: 'Use the big gold button like tasbīḥ beads. It tells you when to switch!',
    need: ['Stay sitting where you prayed — don\'t get up first'],
    steps: () => [
      { when: 'Straight after salām', do: 'Say Allāhu Akbar 34, Alḥamdulillāh 33, Subḥānallāh 33',
        how: 'Don\'t change position first. Tap once for each.',
        read: [{ name: 'Tasbīḥ al-Zahrāʾ', about: 'Allah is the Greatest · All praise is for Allah · Glory be to Allah. Together they make 100.',
          ar: 'اَللّٰهُ أَكْبَرُ (٣٤) · اَلْحَمْدُ لِلّٰهِ (٣٣) · سُبْحَانَ اللّٰهِ (٣٣)', tr: 'Allāhu Akbar ×34 · Alḥamdulillāh ×33 · Subḥānallāh ×33', en: 'Allah is the Greatest ×34 · All praise is for Allah ×33 · Glory be to Allah ×33',
          seq: [['اَللّٰهُ أَكْبَرُ — Allāhu Akbar', 34], ['اَلْحَمْدُ لِلّٰهِ — Alḥamdulillāh', 33], ['سُبْحَانَ اللّٰهِ — Subḥānallāh', 33]],
          yt: [Y('RarJbGgdIdM'), '10 tips on the Tasbīḥ of Fāṭimah (a) — al-islam.org'], yt2: [Y('QMb3BfOnS4A'), 'Tasbīḥ al-Zahrāʾ song for kids'] }],
        why: 'Allah is the Greatest, we thank Him, and He is perfect.',
        reward: 'Imam al-Ṣādiq (a): saying it after every namaz is dearer to me than 1,000 rakʿat of extra prayer. Said before changing position, Allah forgives (al-islam.org, WikiShia).' }
    ],
    src: [['al-islam.org — Tasbīḥ Fāṭimah al-Zahrāʾ', 'https://al-islam.org/node/138242'], ['WikiShia — Tasbīḥ of Lady Fāṭimah', 'https://en.wikishia.net/view/Tasbihat_Fatima_al-Zahra_(a)']] },

  { id: 'istighfar', cat: 'daily', icon: '💧',
    title: 'Daily Istighfār', when: 'Any time — after namaz or before bed',
    intro: 'Saying sorry to Allah keeps our hearts shiny.', kid: 'Everyone makes mistakes. Saying sorry to Allah makes Him happy with us.', need: [],
    steps: () => [{ when: 'Any time', do: 'Say istighfār 70 times', read: [{ ...R.istighfar, count: 70 }], why: 'Like brushing your heart.', reward: 'The same istighfār is said 70 times in the Witr of Ṣalāt al-Layl and after the Qadr 2 rakʿat (al-islam.org; duas.org).' }],
    src: [['al-islam.org — Ṣalāt al-Layl', 'https://al-islam.org/node/17221']] },

  { id: 'salawat', cat: 'daily', icon: '💚',
    title: 'Ṣalawāt', when: 'Any time — lots on Thursdays and Fridays',
    intro: 'Sending blessings on the Prophet (s) and his family.', kid: 'Every ṣalawāt is a present of love you send to the Prophet (s).', need: [],
    steps: () => [{ when: 'Any time', do: 'Say ṣalawāt 100 times', read: [{ ...R.salawat, count: 100 }], why: 'Allah and His angels send blessings on the Prophet (Qur\'an 33:56).', reward: '100 after ʿAṣr on Friday is especially recommended (al-islam.org).' }],
    src: [['al-islam.org — Friday', 'https://al-islam.org/node/35839']] },

  { id: 'faraj-daily', cat: 'daily', icon: '🤲',
    title: 'Dua for Imam al-Mahdi (aj)', when: 'Every day — a great habit after Fajr or ʿIshāʾ',
    intro: 'A short dua for the safety of the Imam of our time.', kid: 'Our Imam is alive and looks after us. We can look after him with our dua!', need: [],
    steps: () => [{ when: 'After namaz', do: 'Read Dua al-Faraj', read: [R.faraj], why: 'Remembering our Imam every day.', reward: 'Recommended as much as possible, especially on the 23rd night (duas.org).' }],
    src: [['duas.org — 23rd night amaal', 'https://www.duas.org/23Ramadhanaamal.htm']] }
];

// Steps are built once and cached
const _cache = {};
export const stepsOf = g => (_cache[g.id] ||= g.steps());
export const guideById = id => GUIDES.find(g => g.id === id);
// Guides linked to a Hijri date (for the calendar and the Today card)
export const guideForDate = (hm, hd) => GUIDES.find(g => g.hm === hm && g.hd === hd);
