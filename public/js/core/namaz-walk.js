// Salat Stars — "Step-by-step guide" for each namaz: every position from niyyah to salām,
// with what to say in Arabic, transliteration and English.
// Positions follow the Jaʿfari method (as in Sayyid Sistani's Islamic Laws); the extra
// recitations follow the guides in amaal-data.js. Please check against your marjaʿ.
import { R } from './amaal-data.js';

const YS = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const BISM = 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ';

// ---------- what we say in each position ----------
export const P = {
  fatiha: { name: 'Surah al-Fātiḥah (al-Ḥamd)', about: 'The opening of the Qur\'an — wājib in every rakʿat.',
    ar: `${BISM} ۝ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ`,
    tr: 'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-ʿālamīn. Ar-raḥmānir-raḥīm. Māliki yawmid-dīn. Iyyāka naʿbudu wa iyyāka nastaʿīn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn.',
    en: 'In the name of Allah, the Kind, the Merciful. All praise is for Allah, Lord of all the worlds, the Kind, the Merciful, Master of the Day of Judgement. You alone we worship, and You alone we ask for help. Guide us on the straight path — the path of those You have blessed, not of those who earned Your anger, nor of those who went astray.' },
  takbir: { name: 'Takbīrat al-iḥrām', about: 'Raise your hands to your ears and say:', ar: 'اَللّٰهُ أَكْبَرُ', tr: 'Allāhu akbar.', en: 'Allah is the Greatest.' },
  ruku: { name: 'Dhikr of rukūʿ', about: 'Say it once (or “Subḥānallāh” 3 times).', ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', tr: 'Subḥāna rabbiyal-ʿaẓīmi wa bi-ḥamdih.', en: 'Glory be to my Lord, the Great, and praise be to Him.' },
  stand: { name: 'Standing up from rukūʿ', about: 'Recommended:', ar: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ', tr: 'Samiʿallāhu liman ḥamidah.', en: 'Allah hears whoever praises Him.' },
  sajdah: { name: 'Dhikr of sajdah', about: 'Forehead on the turbah; forehead, both palms, both knees and both big toes on the ground. Say it once (or “Subḥānallāh” 3 times).', ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ وَبِحَمْدِهِ', tr: 'Subḥāna rabbiyal-aʿlā wa bi-ḥamdih.', en: 'Glory be to my Lord, the Most High, and praise be to Him.' },
  sit: { name: 'Sitting between the sajdahs', about: 'Sit up calmly. Recommended:', ar: 'أَسْتَغْفِرُ اللّٰهَ رَبِّي وَأَتُوبُ إِلَيْهِ', tr: 'Astaghfirullāha rabbī wa atūbu ilayh.', en: 'I ask Allah, my Lord, to forgive me, and I turn back to Him.' },
  rise: { name: 'Getting up for the next rakʿat', about: 'Recommended while standing up:', ar: 'بِحَوْلِ اللّٰهِ وَقُوَّتِهِ أَقُومُ وَأَقْعُدُ', tr: 'Bi-ḥawlillāhi wa quwwatihī aqūmu wa aqʿud.', en: 'By Allah\'s strength and power I stand and sit.' },
  qunut: { name: 'Qunūt', about: 'Raise both hands in front of your face, palms up. Any dua is fine — this one is easy:', ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', tr: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār.', en: 'Our Lord, give us good in this world and good in the next, and protect us from the punishment of the Fire.' },
  tashahhud: { name: 'Tashahhud', about: 'Sit calmly and say:', ar: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّداً عَبْدُهُ وَرَسُولُهُ اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ', tr: 'Ashhadu an lā ilāha illallāhu waḥdahū lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh. Allāhumma ṣalli ʿalā Muḥammadin wa āli Muḥammad.', en: 'I bear witness that there is no god but Allah, alone, with no partner, and I bear witness that Muḥammad is His servant and messenger. O Allah, bless Muḥammad and the family of Muḥammad.' },
  salam: { name: 'Salām', about: 'Still sitting, say:', ar: 'اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ ۝ اَلسَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللّٰهِ الصَّالِحِينَ ۝ اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ', tr: 'As-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn. As-salāmu ʿalaykum wa raḥmatullāhi wa barakātuh.', en: 'Peace be on you, O Prophet, and the mercy of Allah and His blessings. Peace be on us and on the righteous servants of Allah. Peace be on you all, and the mercy of Allah and His blessings.' }
};

// ---------- short surahs used by these prayers ----------
const S = {
  ikhlas: R.ikhlas, qadr: R.qadr, kafirun: R.kafirun,
  nas: { name: 'Surah al-Nās (114)', about: 'Asking Allah to protect us from whispers of evil.', ar: `${BISM}\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ`, tr: 'Qul aʿūdhu bi-rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.', en: 'Say: I seek safety with the Lord of people, the King of people, the God of people, from the harm of the sneaky whisperer who whispers into people\'s hearts — from among jinn and people.' },
  falaq: { name: 'Surah al-Falaq (113)', about: 'Asking Allah to protect us from every kind of harm.', ar: `${BISM}\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ`, tr: 'Qul aʿūdhu bi-rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.', en: 'Say: I seek safety with the Lord of the dawn, from the harm of what He created, from the harm of the night when it grows dark, from the harm of those who blow on knots, and from the harm of the jealous when they envy.' },
  nasr: { name: 'Surah al-Naṣr (110)', about: 'When Allah\'s help and victory come, praise Him and ask forgiveness.', ar: `${BISM}\nإِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللّٰهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا`, tr: 'Idhā jāʾa naṣrullāhi wal-fatḥ. Wa raʾaytan-nāsa yadkhulūna fī dīnillāhi afwājā. Fa-sabbiḥ bi-ḥamdi rabbika wastaghfirh, innahū kāna tawwābā.', en: 'When Allah\'s help and victory come, and you see people entering Allah\'s religion in crowds, then glorify your Lord with praise and ask His forgiveness — He always accepts those who turn back.' },
  zalzala: { name: 'Surah al-Zalzalah (99)', about: 'On the Last Day the earth will tell its news — every tiny good or bad deed will be seen.', ar: `${BISM}\nإِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ۝ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ۝ وَقَالَ الْإِنسَانُ مَا لَهَا ۝ يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا ۝ بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا ۝ يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ ۝ فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ`, tr: 'Idhā zulzilatil-arḍu zilzālahā. Wa akhrajatil-arḍu athqālahā. Wa qālal-insānu mā lahā. Yawmaʾidhin tuḥaddithu akhbārahā. Bi-anna rabbaka awḥā lahā. Yawmaʾidhin yaṣdurun-nāsu ashtātal-liyuraw aʿmālahum. Fa-man yaʿmal mithqāla dharratin khayran yarah. Wa man yaʿmal mithqāla dharratin sharran yarah.', en: 'When the earth is shaken with its great shaking, and throws out its loads, and people say, “What is happening to it?” — on that day it will tell its news, because your Lord told it to. On that day people will come out in groups to be shown their deeds. Whoever does an atom\'s weight of good will see it, and whoever does an atom\'s weight of bad will see it.' },
  adiyat: { name: 'Surah al-ʿĀdiyāt (100)', about: 'About galloping horses — and about people forgetting to thank their Lord.', ar: `${BISM}\nوَالْعَادِيَاتِ ضَبْحًا ۝ فَالْمُورِيَاتِ قَدْحًا ۝ فَالْمُغِيرَاتِ صُبْحًا ۝ فَأَثَرْنَ بِهِ نَقْعًا ۝ فَوَسَطْنَ بِهِ جَمْعًا ۝ إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ ۝ وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ ۝ وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ ۝ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ ۝ وَحُصِّلَ مَا فِي الصُّدُورِ ۝ إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ`, tr: 'Wal-ʿādiyāti ḍabḥā. Fal-mūriyāti qadḥā. Fal-mughīrāti ṣubḥā. Fa-atharna bihī naqʿā. Fa-wasaṭna bihī jamʿā. Innal-insāna li-rabbihī la-kanūd. Wa innahū ʿalā dhālika la-shahīd. Wa innahū li-ḥubbil-khayri la-shadīd. Afalā yaʿlamu idhā buʿthira mā fil-qubūr. Wa ḥuṣṣila mā fiṣ-ṣudūr. Inna rabbahum bihim yawmaʾidhil-la-khabīr.', en: 'By the panting horses that strike sparks with their hooves and charge at dawn, raising clouds of dust and plunging into the middle of the crowd — people are truly ungrateful to their Lord, and they themselves are witness to it, and they love wealth fiercely. Don\'t they know that when what is in the graves is brought out, and what is in hearts is laid open, on that day their Lord will know them completely?' },
  takathur: { name: 'Surah al-Takāthur (102)', about: 'A reminder not to be distracted by having more and more.', ar: `${BISM}\nأَلْهَاكُمُ التَّكَاثُرُ ۝ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ ۝ كَلَّا سَوْفَ تَعْلَمُونَ ۝ ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ ۝ كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ ۝ لَتَرَوُنَّ الْجَحِيمَ ۝ ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ ۝ ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ`, tr: 'Alhākumut-takāthur. Ḥattā zurtumul-maqābir. Kallā sawfa taʿlamūn. Thumma kallā sawfa taʿlamūn. Kallā law taʿlamūna ʿilmal-yaqīn. La-tarawunnal-jaḥīm. Thumma la-tarawunnahā ʿaynal-yaqīn. Thumma la-tusʾalunna yawmaʾidhin ʿanin-naʿīm.', en: 'Competing for more and more distracts you, until you reach the graves. No! You will soon know. Again, no! You will soon know. If only you knew for certain, you would see the Fire — you will see it with your own eyes. Then on that day you will be asked about every blessing you enjoyed.' },
  kursi: { name: 'Āyat al-Kursī (2:255)', about: 'The Verse of the Throne.', ar: 'اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', tr: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā taʾkhudhuhū sinatun wa lā nawm. Lahū mā fis-samāwāti wa mā fil-arḍ. Man dhal-ladhī yashfaʿu ʿindahū illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bi-shayʾin min ʿilmihī illā bimā shāʾ. Wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhū ḥifẓuhumā, wa huwal-ʿaliyyul-ʿaẓīm.', en: 'Allah — there is no god but Him, the Ever-Living, the One who keeps everything going. Neither tiredness nor sleep touches Him. Everything in the heavens and the earth is His. Who can speak up for anyone before Him except with His permission? He knows what is in front of them and behind them, and they know nothing of His knowledge except what He wishes. His Throne spreads over the heavens and the earth, and looking after them never tires Him. He is the Most High, the Most Great.' },
  any: { name: 'Any short surah', about: 'Choose any complete surah you know well — al-Ikhlāṣ is the easiest.', ar: R.ikhlas.ar, tr: R.ikhlas.tr, en: R.ikhlas.en },
  yunus: { name: 'Qur\'an 21:87–88 — Prophet Yūnus', about: 'Read this instead of a surah.', ar: 'وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ۝ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ', tr: 'Wa dhan-nūni idh dhahaba mughāḍiban fa-ẓanna an lan naqdira ʿalayhi fa-nādā fiẓ-ẓulumāti an lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn. Fastajabnā lahū wa najjaynāhu minal-ghamm, wa kadhālika nunjil-muʾminīn.', en: 'And the Man of the Whale, when he went off angry and thought We would not hold him to account — he called out in the darknesses: “There is no god but You, glory be to You; I have done wrong.” So We answered him and saved him from sorrow. This is how We save the believers.' },
  ghayb: { name: 'Qur\'an 6:59 — the keys of the unseen', about: 'Read this instead of a surah.', ar: 'وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُّبِينٍ', tr: 'Wa ʿindahū mafātiḥul-ghaybi lā yaʿlamuhā illā hū, wa yaʿlamu mā fil-barri wal-baḥr, wa mā tasquṭu min waraqatin illā yaʿlamuhā, wa lā ḥabbatin fī ẓulumātil-arḍi wa lā raṭbin wa lā yābisin illā fī kitābin mubīn.', en: 'With Him are the keys of the unseen; no one knows them but Him. He knows what is on land and in the sea. Not a leaf falls without Him knowing it, nor a seed in the darkness of the earth, nor anything fresh or dry — it is all in a clear record.' },
  ext: (name, about) => ({ name, about: about + ' Read it from your Qur\'an, or follow the video.', yt: [YS(name.replace(/\s*\(.*\)/, '') + ' Arabic English translation'), name + ' — recitation with translation'] })
};
const rep = (r, n) => ({ ...r, count: n, name: `${r.name} — ${n} times` });

const QUNUT_GHUFAYLA = [
  { name: 'Qunūt — Part 1', about: 'Ask by the keys of the unseen, then ask for your needs in any language.', ar: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِمَفَاتِحِ الْغَيْبِ الَّتِي لَا يَعْلَمُهَا إِلَّا أَنْتَ أَنْ تُصَلِّيَ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَأَنْ تَفْعَلَ بِي …', tr: 'Allāhumma innī asʾaluka bi-mafātiḥil-ghaybil-latī lā yaʿlamuhā illā ant, an tuṣalliya ʿalā Muḥammadin wa āli Muḥammad, wa an tafʿala bī … (your needs)', en: 'O Allah, I ask You by the keys of the unseen that only You know, to bless Muḥammad and the family of Muḥammad, and to do for me … (your needs).' },
  { name: 'Qunūt — Part 2', about: 'Then finish the qunūt with:', ar: 'اَللّٰهُمَّ أَنْتَ وَلِيُّ نِعْمَتِي وَالْقَادِرُ عَلَىٰ طَلِبَتِي تَعْلَمُ حَاجَتِي فَأَسْأَلُكَ بِحَقِّ مُحَمَّدٍ وَآلِهِ عَلَيْهِ وَعَلَيْهِمُ السَّلَامُ لَمَّا قَضَيْتَهَا لِي', tr: 'Allāhumma anta waliyyu niʿmatī wal-qādiru ʿalā ṭalibatī, taʿlamu ḥājatī, fa-asʾaluka bi-ḥaqqi Muḥammadin wa ālihī ʿalayhi wa ʿalayhimus-salām lammā qaḍaytahā lī.', en: 'O Allah, You are the giver of my blessings and able to grant what I ask. You know my need, so I ask You, for the sake of Muḥammad and his family, peace be on him and on them, to fulfil it for me.' }
];
const WITR_QUNUT = [
  rep({ ...R.istighfar, name: 'Istighfār' }, 70),
  { name: 'Forgive 40 believers — 40 names', about: 'Name 40 people: family, friends, teachers, people who have passed away.', ar: 'اَللّٰهُمَّ اغْفِرْ لِـ …', tr: 'Allāhummaghfir li-… (name)', en: 'O Allah, forgive … (name).', count: 40 },
  { name: 'al-ʿAfw — 300 times', about: 'Asking Allah to wipe the slate clean.', ar: 'اَلْعَفْوَ', tr: 'al-ʿAfw', en: '(I ask for Your) pardon.', count: 300 },
  { name: 'Hādhā maqām… — 7 times', about: 'Holding on to Allah for safety.', ar: 'هٰذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارِ', tr: 'Hādhā maqāmul-ʿāʾidhi bika minan-nār.', en: 'This is the place of one who seeks safety with You from the Fire.', count: 7 }
];
const EID_QUNUT = { name: 'Eid qunūt', about: 'Read this in each qunūt (any dua is fine, but this one is narrated). Full text and recitation in the Eid guide.', ar: 'اَللّٰهُمَّ أَهْلَ الْكِبْرِيَاءِ وَالْعَظَمَةِ وَأَهْلَ الْجُودِ وَالْجَبَرُوتِ وَأَهْلَ الْعَفْوِ وَالرَّحْمَةِ وَأَهْلَ التَّقْوَىٰ وَالْمَغْفِرَةِ …', tr: 'Allāhumma ahlal-kibriyāʾi wal-ʿaẓamah, wa ahlal-jūdi wal-jabarūt, wa ahlal-ʿafwi war-raḥmah, wa ahlat-taqwā wal-maghfirah…', en: 'O Allah, the One of greatness and majesty, of generosity and might, of pardon and mercy, of piety and forgiveness…' };
const TASBIH_Z = { name: 'Tasbīḥ of Fāṭimah al-Zahrāʾ (a)', about: 'Straight after salām, before getting up.', seq: [['اَللّٰهُ أَكْبَرُ — Allāhu Akbar', 34], ['اَلْحَمْدُ لِلّٰهِ — Alḥamdulillāh', 33], ['سُبْحَانَ اللّٰهِ — Subḥānallāh', 33]] };

// ---------- the prayers ----------
// A prayer has `sets` (each a 2-rakʿat namaz, or 1 for Witr). `repeat` = how many times to pray that set.
// r1/r2 = what to read after al-Fātiḥah. qunut: false to skip, or reads to use. jafar: add the 75 tasbīḥ.
export const WALKS = {
  qadr2: { title: '2 rakʿat of Laylatul Qadr', sets: [{ niyyah: '2 rakʿat namaz of Laylatul Qadr, qurbatan ilallāh', r1: [rep(S.ikhlas, 7)], r2: [rep(S.ikhlas, 7)] }],
    after: [rep({ ...R.istighfar, name: 'Istighfār' }, 70)] },
  qadr100: { title: '100 rakʿat of Laylatul Qadr', intro: 'The 100 rakʿat are prayed as 50 separate namaz of 2 rakʿat each — just like Fajr, but with Surah al-Ikhlāṣ 10 times in every rakʿat. You don\'t have to pray them all in one go: spread them through the night, and use the set counter to keep track. Each set takes about 4–5 minutes.',
    sets: [{ repeat: 50, niyyah: '2 rakʿat of the 100-rakʿat namaz of Laylatul Qadr, qurbatan ilallāh', r1: [rep(S.ikhlas, 10)], r2: [rep(S.ikhlas, 10)] }] },
  shaban2: { title: '2 rakʿat after ʿIshāʾ — 15th Shaʿbān', sets: [{ niyyah: '2 rakʿat namaz of the 15th night of Shaʿbān, qurbatan ilallāh', r1: [S.kafirun], r2: [S.ikhlas] }], after: [TASBIH_Z] },
  ziyarat2: { title: '2 rakʿat namaz of ziyārat', sets: [{ niyyah: '2 rakʿat namaz of ziyārat for Imam Ḥusayn (a), qurbatan ilallāh', r1: [S.any], r2: [S.any] }] },
  arafah2: { title: '2 rakʿat under the sky — ʿArafah', sets: [{ niyyah: '2 rakʿat namaz of the Day of ʿArafah, qurbatan ilallāh', r1: [S.ikhlas], r2: [S.kafirun] }] },
  ghadir2: { title: '2 rakʿat of Ghadīr', sets: [{ niyyah: '2 rakʿat namaz of Eid al-Ghadīr, qurbatan ilallāh', r1: [rep(S.ikhlas, 10), rep(S.kursi, 10), rep(S.qadr, 10)], r2: [rep(S.ikhlas, 10), rep(S.kursi, 10), rep(S.qadr, 10)] }] },
  ashura4: { title: '4 rakʿat of ʿĀshūrāʾ', sets: [
    { niyyah: '2 rakʿat namaz of ʿĀshūrāʾ, qurbatan ilallāh', r1: [S.kafirun], r2: [S.ikhlas] },
    { niyyah: '2 rakʿat namaz of ʿĀshūrāʾ, qurbatan ilallāh', r1: [S.ext('Surah al-Aḥzāb (33)', 'A long surah.')], r2: [S.ext('Surah al-Munāfiqūn (63)', 'A short surah of 11 verses.')] }] },
  layl: { title: 'Ṣalāt al-Layl (11 rakʿat)', intro: 'Four namaz of 2 rakʿat (Nāfilat al-Layl), then 2 rakʿat Shafʿ, then 1 rakʿat Witr with a long qunūt. Short of time? Jump straight to Shafʿ and Witr — or just Witr.',
    sets: [
      { label: 'Nāfilat al-Layl', repeat: 4, niyyah: '2 rakʿat Nāfilat al-Layl, qurbatan ilallāh', r1: [S.any], r2: [S.any] },
      { label: 'Shafʿ', niyyah: '2 rakʿat Ṣalāt al-Shafʿ, qurbatan ilallāh', r1: [S.ikhlas, S.nas], r2: [S.ikhlas, S.falaq], qunut: false },
      { label: 'Witr', one: true, niyyah: '1 rakʿat Ṣalāt al-Witr, qurbatan ilallāh', r1: [S.ikhlas, S.falaq, S.nas], qunut: WITR_QUNUT }] },
  ghufayla: { title: 'Ṣalāt al-Ghufayla', sets: [{ niyyah: '2 rakʿat Ṣalāt al-Ghufayla, qurbatan ilallāh', r1: [S.yunus], r2: [S.ghayb], qunut: QUNUT_GHUFAYLA }] },
  jafar: { title: 'Ṣalāt Jaʿfar al-Ṭayyār', intro: 'Two namaz of 2 rakʿat. In every rakʿat the four praises are said 75 times at set places — the guide gives you a counter at each one.',
    sets: [
      { niyyah: 'the first 2 rakʿat of Ṣalāt Jaʿfar al-Ṭayyār, qurbatan ilallāh', r1: [S.zalzala], r2: [S.adiyat], jafar: true },
      { niyyah: 'the second 2 rakʿat of Ṣalāt Jaʿfar al-Ṭayyār, qurbatan ilallāh', r1: [S.nasr], r2: [S.ikhlas], jafar: true }] },
  wahshat: { title: 'Ṣalāt al-Waḥshat', sets: [{ niyyah: '2 rakʿat Ṣalāt al-Waḥshat for … (name), qurbatan ilallāh', r1: [S.kursi], r2: [rep(S.qadr, 10)] }],
    after: [{ name: 'Send the reward', about: 'Say the person\'s name at the end.', ar: 'اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَابْعَثْ ثَوَابَهَا إِلَىٰ قَبْرِ …', tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa āli Muḥammad, wabʿath thawābahā ilā qabri … (name)', en: 'O Allah, bless Muḥammad and the family of Muḥammad, and send its reward to the grave of … (name).' }] },
  eid: { title: 'Eid namaz', sets: [{ eid: true, niyyah: '2 rakʿat Eid namaz, qurbatan ilallāh', r1: [S.ext('Surah al-Aʿlā (87)', 'Or any surah you know.')], r2: [S.ext('Surah al-Shams (91)', 'Or any surah you know.')] }] },
  ayat: { title: 'Ṣalāt al-Āyāt', sets: [{ ayat: true, niyyah: 'Ṣalāt al-Āyāt, wājib, qurbatan ilallāh' }] }
};

// The four praises for Ṣalāt Jaʿfar
const JT = n => ({ ...R.tasbih4, name: `The four praises — ${n} times`, count: n });

// ---------- build the list of positions for one set ----------
export function buildSet(set) {
  const st = [];
  const add = (pos, icon, how, read = []) => st.push({ pos, icon, how, read });
  add('Stand facing the qiblah', '🧍', `Make the niyyah in your heart: “I pray ${set.niyyah}.” ${set.ayat ? 'No adhān or iqāmah — you can say “aṣ-ṣalāh” three times.' : ''}`);
  add('Takbīrat al-iḥrām', '🙌', 'Raise both hands up to your ears and say Allāhu akbar. Now you are in namaz — keep still and face the qiblah.', [P.takbir]);

  if (set.ayat) {
    const parts = [['Bismillāhir-raḥmānir-raḥīm', 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ'], ['Qul huwallāhu aḥad', 'قُلْ هُوَ اللّٰهُ أَحَدٌ'], ['Allāhuṣ-ṣamad', 'اللّٰهُ الصَّمَدُ'], ['Lam yalid wa lam yūlad', 'لَمْ يَلِدْ وَلَمْ يُولَدْ'], ['Wa lam yakun lahū kufuwan aḥad', 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ']];
    for (const rk of [1, 2]) {
      parts.forEach(([t, a], i) => {
        add(`Rakʿat ${rk} · Rukūʿ ${(rk - 1) * 5 + i + 1} of 10`, i ? '🧍' : '📖',
          `${i === 0 ? 'Read Surah al-Fātiḥah, then' : 'Stand up straight and read'} the next part of Surah al-Ikhlāṣ: “${t}”. ${rk === 2 && i === 4 ? 'Recommended: raise your hands for qunūt here. ' : ''}Then say Allāhu akbar and go into rukūʿ.`,
          [...(i === 0 ? [P.fatiha] : []), { name: `Part ${i + 1} of 5`, ar: a, tr: t + '.', en: ['In the name of Allah, the Kind, the Merciful.', 'Say: He is Allah, the One.', 'Allah, the One everyone needs.', 'He has no child and no parent.', 'And there is nothing like Him.'][i] }, ...(rk === 2 && i === 4 ? [P.qunut] : []), P.ruku]);
      });
      add(`Rakʿat ${rk} · Two sajdahs`, '🙇', 'After the 5th rukūʿ, stand up, then go down for two sajdahs with a short sit in between.', [P.stand, P.sajdah, P.sit]);
      if (rk === 1) add('Stand for rakʿat 2', '🧍', 'Stand up and do the same again: five parts, five rukūʿ.', [P.rise]);
    }
    add('Tashahhud', '🧎', 'Sit calmly.', [P.tashahhud]);
    add('Salām', '🤲', 'Finish the namaz.', [P.salam]);
    return st;
  }

  const rakats = set.one ? [1] : [1, 2];
  const J = set.jafar;
  for (const rk of rakats) {
    add(`Rakʿat ${rk} · Standing`, '📖', 'Read Surah al-Fātiḥah.', [P.fatiha]);
    (rk === 1 ? set.r1 : set.r2).forEach(r => add(`Rakʿat ${rk} · Standing`, '📖', r.count ? `Now read ${r.name.replace(/ — \d+ times$/, '')} ${r.count} times — tap the counter after each one.` : `Now read ${r.name}.`, [r]));
    if (J) add(`Rakʿat ${rk} · Still standing`, '📿', 'Before rukūʿ, say the four praises 15 times.', [JT(15)]);
    if (set.eid) {
      const n = rk === 1 ? 5 : 4;
      add(`Rakʿat ${rk} · ${n} takbīrs and qunūts`, '🙌', `Say Allāhu akbar (raising your hands), then raise your hands for qunūt. Do this ${n} times — tap after each qunūt. Then say one more Allāhu akbar and go into rukūʿ.`, [{ ...P.takbir, name: `Takbīr + qunūt — ${n} times`, count: n }, EID_QUNUT]);
    }
    const lastRak = rk === rakats[rakats.length - 1];
    if (lastRak && set.qunut !== false && !set.eid) {
      const q = Array.isArray(set.qunut) ? set.qunut : [P.qunut];
      add(`Rakʿat ${rk} · Qunūt`, '🤲', set.one ? 'Raise your hands for a long qunūt. Read each part below, tapping the counters. Take your time — this is the heart of the Night Prayer.' : 'Raise both hands in front of your face, palms up, and read:', q);
    }
    add(`Rakʿat ${rk} · Rukūʿ`, '🙇‍♂️', `Say Allāhu akbar, bow with your hands on your knees and say:${J ? ' then the four praises 10 times.' : ''}`, [P.ruku, ...(J ? [JT(10)] : [])]);
    add(`Rakʿat ${rk} · Stand up straight`, '🧍', `Stand up straight and still.${J ? ' Then the four praises 10 times.' : ''}`, [P.stand, ...(J ? [JT(10)] : [])]);
    add(`Rakʿat ${rk} · 1st sajdah`, '🙇', `Say Allāhu akbar and go into sajdah.${J ? ' Then the four praises 10 times.' : ''}`, [P.sajdah, ...(J ? [JT(10)] : [])]);
    add(`Rakʿat ${rk} · Sit up`, '🧎', `Sit up, say Allāhu akbar, and rest a moment.${J ? ' Then the four praises 10 times.' : ''}`, [P.sit, ...(J ? [JT(10)] : [])]);
    add(`Rakʿat ${rk} · 2nd sajdah`, '🙇', `Go back into sajdah.${J ? ' Then the four praises 10 times.' : ''}`, [P.sajdah, ...(J ? [JT(10)] : [])]);
    if (J) add(`Rakʿat ${rk} · Sit after the 2nd sajdah`, '🧎', 'Sit up and say the four praises 10 times (this makes 75 for this rakʿat).', [JT(10)]);
    if (rk === 1 && !set.one) add('Stand for rakʿat 2', '🧍', 'Get up for the second rakʿat.', [P.rise]);
  }
  add('Tashahhud', '🧎', 'Sit up calmly after the last sajdah and say:', [P.tashahhud]);
  add('Salām', '🤲', 'Finish the namaz:', [P.salam]);
  return st;
}
