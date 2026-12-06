import { L } from "./builders";
import { alphabetLesson, greetingsLesson, pronunciationLesson } from "./lessons/unit1";
import { introductionsLesson, numbersLesson, pronounsLesson } from "./lessons/unit2";
import { countriesLesson, questionsLesson } from "./lessons/unit3";
import { presentContinuousLesson, sentencesLesson } from "./lessons/unit4";
import { familyLesson, habitsLesson, timeLesson } from "./lessons/a2-unit1";
import { comparisonLesson, restaurantLesson, shoppingLesson } from "./lessons/a2-unit2";
import { directionsLesson, futureLesson, homeLesson } from "./lessons/a2-unit3";
import { abilityLesson, memoriesLesson, pastLesson } from "./lessons/a2-unit4";
import { hearsayLesson, misLesson, storyLesson } from "./lessons/b1-unit1";
import { ifLesson, mustLesson, wishLesson } from "./lessons/b1-unit2";
import { healthLesson, relAnLesson, relDikLesson } from "./lessons/b1-unit3";
import { converbsLesson, opinionLesson, reportedLesson } from "./lessons/b1-unit4";
import { causativeLesson, newsLesson, passiveLesson } from "./lessons/b2-unit1";
import { causeEffectLesson, concessionLesson, connectorsLesson } from "./lessons/b2-unit2";
import { inferenceLesson, pluperfectLesson, unrealLesson } from "./lessons/b2-unit3";
import { derivationLesson, reflexiveLesson, timeClausesLesson } from "./lessons/b2-unit4";
import { idiomsLesson, kiLesson, proverbsLesson } from "./lessons/c1-unit1";
import { academicLesson, dataLesson, nominalizationLesson } from "./lessons/c1-unit2";
import { businessLesson, emphasisLesson, modalityLesson } from "./lessons/c1-unit3";
import { essayLesson, narrativeLesson, registerLesson } from "./lessons/c1-unit4";
import { falseFriendsLesson, legalLesson, ottomanLesson } from "./lessons/c2-unit1";
import { colloquialLesson, humourLesson, pragmaticsLesson } from "./lessons/c2-unit2";
import { dialectsLesson, mediaLesson, morphologyLesson } from "./lessons/c2-unit3";
import { capstoneLesson, poetryLesson, stylisticsLesson } from "./lessons/c2-unit4";
import type { CEFR, L10n, Lesson, Unit } from "./types";

export const LESSONS: Lesson[] = [
  alphabetLesson,
  pronunciationLesson,
  greetingsLesson,
  introductionsLesson,
  pronounsLesson,
  numbersLesson,
  countriesLesson,
  questionsLesson,
  sentencesLesson,
  presentContinuousLesson,
  familyLesson,
  timeLesson,
  habitsLesson,
  shoppingLesson,
  restaurantLesson,
  comparisonLesson,
  directionsLesson,
  homeLesson,
  futureLesson,
  pastLesson,
  abilityLesson,
  memoriesLesson,
  misLesson,
  storyLesson,
  hearsayLesson,
  mustLesson,
  ifLesson,
  wishLesson,
  healthLesson,
  relAnLesson,
  relDikLesson,
  opinionLesson,
  reportedLesson,
  converbsLesson,
  passiveLesson,
  newsLesson,
  causativeLesson,
  concessionLesson,
  causeEffectLesson,
  connectorsLesson,
  unrealLesson,
  pluperfectLesson,
  inferenceLesson,
  derivationLesson,
  reflexiveLesson,
  timeClausesLesson,
  idiomsLesson,
  proverbsLesson,
  kiLesson,
  academicLesson,
  dataLesson,
  nominalizationLesson,
  businessLesson,
  emphasisLesson,
  modalityLesson,
  narrativeLesson,
  registerLesson,
  essayLesson,
  ottomanLesson,
  falseFriendsLesson,
  legalLesson,
  humourLesson,
  colloquialLesson,
  pragmaticsLesson,
  dialectsLesson,
  morphologyLesson,
  mediaLesson,
  poetryLesson,
  stylisticsLesson,
  capstoneLesson,
];

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

export const UNITS: Unit[] = [
  {
    id: "a1-u1",
    level: "A1",
    order: 1,
    scene: "istanbul",
    destination: L("İstanbul", "إسطنبول", "İstanbul"),
    title: L("Sounds & First Words", "الأصوات والكلمات الأولى", "Sesler ve İlk Kelimeler"),
    description: L(
      "Start where two continents meet: learn the alphabet, the 8 vowels, vowel harmony and your first greetings.",
      "ابدأ من حيث تلتقي قارّتان: تعلّم الأبجدية والحركات الثماني والتوافق الصوتي وأولى التحيات.",
      "İki kıtanın buluştuğu yerde başla: alfabe, ünlüler, ünlü uyumu ve selamlaşma.",
    ),
    lessons: ["a1-alphabet", "a1-pronunciation", "a1-greetings"],
    checkpoint: "cp-a1-u1",
  },
  {
    id: "a1-u2",
    level: "A1",
    order: 2,
    scene: "cappadocia",
    destination: L("Kapadokya", "كابادوكيا", "Kapadokya"),
    title: L("Meeting People", "التعارف", "Tanışma"),
    description: L(
      "Among fairy chimneys and balloons: introduce yourself, use pronouns and “to be”, and handle numbers and prices.",
      "بين المداخن الخيالية والمناطيد: عرّف بنفسك واستخدم الضمائر و«الكينونة» وتعامل مع الأرقام والأسعار.",
      "Peri bacaları arasında: kendini tanıt, zamirleri ve sayıları öğren.",
    ),
    lessons: ["a1-introductions", "a1-pronouns", "a1-numbers"],
    checkpoint: "cp-a1-u2",
  },
  {
    id: "a1-u3",
    level: "A1",
    order: 3,
    scene: "ankara",
    destination: L("Ankara", "أنقرة", "Ankara"),
    title: L("The World Around You", "العالم من حولك", "Çevremizdeki Dünya"),
    description: L(
      "In the capital’s university district: talk about countries and languages, and ask every kind of question.",
      "في حيّ الجامعات بالعاصمة: تحدّث عن البلدان واللغات واطرح كل أنواع الأسئلة.",
      "Başkentte: ülkeler, diller ve soru sormak.",
    ),
    lessons: ["a1-countries", "a1-questions"],
    checkpoint: "cp-a1-u3",
  },
  {
    id: "a1-u4",
    level: "A1",
    order: 4,
    scene: "izmir",
    destination: L("İzmir", "إزمير", "İzmir"),
    title: L("Sentences in Action", "جمل في حركة", "Hareketli Cümleler"),
    description: L(
      "By the Aegean: build real sentences, say where things are, and describe what people are doing right now.",
      "على ضفاف بحر إيجه: ابنِ جملًا حقيقية وعبّر عن أماكن الأشياء وصف ما يفعله الناس الآن.",
      "Ege kıyısında: cümle kur, yer bildir, şimdiki zamanı kullan.",
    ),
    lessons: ["a1-sentences", "a1-present-continuous"],
    checkpoint: "cp-a1-u4",
  },
  {
    id: "a2-u1",
    level: "A2",
    order: 1,
    scene: "bursa",
    destination: L("Bursa", "بورصة", "Bursa"),
    title: L("Family & Everyday Life", "العائلة والحياة اليومية", "Aile ve Günlük Hayat"),
    description: L(
      "In the first Ottoman capital, below snowy Uludağ: talk about your family with possessives, tell the time, describe your routine and your habits.",
      "في أول عاصمة عثمانية، عند سفح جبل أولوداغ المكسوّ بالثلج: تحدّث عن عائلتك بلواحق الملكية، واذكر الوقت، وصف يومك وعاداتك.",
      "İlk Osmanlı başkentinde: aile, saat, günlük rutin ve alışkanlıklar.",
    ),
    lessons: ["a2-family", "a2-time", "a2-habits"],
    checkpoint: "cp-a2-u1",
  },
  {
    id: "a2-u2",
    level: "A2",
    order: 2,
    scene: "village",
    destination: L("Safranbolu", "سفرانبولو", "Safranbolu"),
    title: L("Shopping & Food", "التسوّق والطعام", "Alışveriş ve Yemek"),
    description: L(
      "Among the Ottoman wooden houses and lokum shops: buy things with the object case, order politely, say what you want and compare.",
      "بين البيوت العثمانية الخشبية ومحلات الملبن (اللوكوم): اشترِ الأشياء بحالة المفعول، واطلب بأدب، وعبّر عمّا تريد وقارن.",
      "Ahşap konaklar arasında: alışveriş, sipariş, istekler ve karşılaştırma.",
    ),
    lessons: ["a2-shopping", "a2-restaurant", "a2-comparison"],
    checkpoint: "cp-a2-u2",
  },
  {
    id: "a2-u3",
    level: "A2",
    order: 3,
    scene: "coast",
    destination: L("Antalya", "أنطاليا", "Antalya"),
    title: L("Getting Around", "التنقّل", "Yol ve Yolculuk"),
    description: L(
      "On the Turquoise Coast: ask for and give directions with “to” and “from”, describe a home and where things are, and make holiday plans in the future tense.",
      "على الساحل الفيروزي: اسأل عن الطريق ودُلّ عليه بـ«إلى» و«من»، وصف بيتًا وأماكن الأشياء فيه، وخطّط لعطلتك بزمن المستقبل.",
      "Turkuaz kıyıda: yol tarifi, ev ve eşyalar, gelecek planları.",
    ),
    lessons: ["a2-directions", "a2-home", "a2-future"],
    checkpoint: "cp-a2-u3",
  },
  {
    id: "a2-u4",
    level: "A2",
    order: 4,
    scene: "eskisehir",
    destination: L("Eskişehir", "إسكي شهير", "Eskişehir"),
    title: L("Stories & Abilities", "حكايات وقدرات", "Anılar ve Yetenekler"),
    description: L(
      "In Turkey’s student city on the Porsuk river: tell what happened with the past tense, say what you can and can’t do, and describe how things used to be.",
      "في مدينة الطلاب التركية على نهر بورسوك: احكِ ما حدث بزمن الماضي، وعبّر عمّا تستطيع وما لا تستطيع فعله، وصف كيف كانت الأمور.",
      "Öğrenci şehrinde: geçmiş zaman, yetenekler ve anılar.",
    ),
    lessons: ["a2-past", "a2-ability", "a2-memories"],
    checkpoint: "cp-a2-u4",
  },
  {
    id: "b1-u1",
    level: "B1",
    order: 1,
    scene: "trabzon",
    destination: L("Trabzon", "طرابزون", "Trabzon"),
    title: L("Stories & Hearsay", "الحكايات والأخبار المنقولة", "Hikâyeler ve Rivayetler"),
    description: L(
      "Among the misty mountains and Sümela Monastery: tell legends with -mIş, build a story with background and sequence, and pass on news you only heard about.",
      "بين الجبال الضبابية ودير سوميلا: احكِ الأساطير بـ ‎-mIş، وابنِ قصة بخلفيتها وتسلسلها، وانقل أخبارًا سمعتَ بها فقط.",
      "Sisli dağlarda: -mIş ile efsaneler, hikâye anlatımı ve rivayet.",
    ),
    lessons: ["b1-mis", "b1-story", "b1-hearsay"],
    checkpoint: "cp-b1-u1",
  },
  {
    id: "b1-u2",
    level: "B1",
    order: 2,
    scene: "rize",
    destination: L("Rize", "ريزه", "Rize"),
    title: L("Work, Study & Plans", "العمل والدراسة والخطط", "İş, Eğitim ve Planlar"),
    description: L(
      "On the tea terraces: talk about duties with must and have to, make plans with “if”, and share wishes and suggestions up on the highland pastures.",
      "على مدرّجات الشاي: تحدّث عن الواجبات بـ «يجب» و«مضطرّ»، وخطّط بـ «إذا»، وشارك أمنياتك واقتراحاتك فوق المراعي الجبلية.",
      "Çay bahçelerinde: gereklilik, şart, dilek ve öneri.",
    ),
    lessons: ["b1-must", "b1-if", "b1-wish"],
    checkpoint: "cp-b1-u2",
  },
  {
    id: "b1-u3",
    level: "B1",
    order: 3,
    scene: "amasra",
    destination: L("Amasra", "أماسرا", "Amasra"),
    title: L("Health, People & Places", "الصحة والناس والأماكن", "Sağlık, İnsanlar ve Yerler"),
    description: L(
      "In a fishing town with a Genoese castle: see a doctor and give reasons, describe people with -(y)An, and talk about things you did with -DIK.",
      "في بلدة صيد فيها قلعة جنوية: راجع الطبيب واذكر الأسباب، وصف الناس بـ ‎-(y)An، وتحدّث عمّا فعلتَه بـ ‎-DIK.",
      "Balıkçı kasabasında: sağlık, sebep-amaç ve sıfat-fiiller.",
    ),
    lessons: ["b1-health", "b1-rel-an", "b1-rel-dik"],
    checkpoint: "cp-b1-u3",
  },
  {
    id: "b1-u4",
    level: "B1",
    order: 4,
    scene: "sinop",
    destination: L("Sinop", "سينوب", "Sinop"),
    title: L("Opinions & Reporting", "الآراء ونقل الكلام", "Görüşler ve Aktarma"),
    description: L(
      "At Türkiye’s northern tip: give and defend opinions, report what others said and asked, and link actions smoothly with converbs.",
      "في أقصى شمال تركيا: أبدِ رأيك ودافع عنه، وانقل ما قاله الآخرون وسألوا عنه، واربط الأفعال بسلاسة.",
      "En kuzeyde: görüş bildirmek, dolaylı anlatım ve zarf-fiiller.",
    ),
    lessons: ["b1-opinion", "b1-reported", "b1-converbs"],
    checkpoint: "cp-b1-u4",
  },
  {
    id: "b2-u1",
    level: "B2",
    order: 1,
    scene: "gaziantep",
    destination: L("Gaziantep", "غازي عنتاب", "Gaziantep"),
    title: L("Processes, News & Services", "العمليات والأخبار والخدمات", "Süreçler, Haberler ve Hizmetler"),
    description: L(
      "In the city of baklava and copper: describe how things are made with the passive, read the news in formal Turkish, and get things done for you with the causative.",
      "في مدينة البقلاوة والنحاس: صف كيف تُصنع الأشياء بالمبني للمجهول، واقرأ الأخبار بالتركية الرسمية، واطلب إنجاز الأشياء لك بصيغة التعدية.",
      "Baklava ve bakır şehrinde: edilgen, haber dili ve ettirgen.",
    ),
    lessons: ["b2-passive", "b2-news", "b2-causative"],
    checkpoint: "cp-b2-u1",
  },
  {
    id: "b2-u2",
    level: "B2",
    order: 2,
    scene: "hatay",
    destination: L("Hatay", "هاتاي", "Hatay"),
    title: L("Arguing a Point", "عرض الحجّة", "Fikir Savunmak"),
    description: L(
      "In Antakya, the city of many faiths: say “despite” and “although”, explain causes and results, and build a clear argument with connectors.",
      "في أنطاكية مدينة الأديان: عبّر عن «رغم» و«مع أنّ»، واشرح الأسباب والنتائج، وابنِ حجّة واضحة بأدوات الربط.",
      "Antakya'da: karşıtlık, sebep-sonuç ve bağlaçlar.",
    ),
    lessons: ["b2-concession", "b2-cause-effect", "b2-connectors"],
    checkpoint: "cp-b2-u2",
  },
  {
    id: "b2-u3",
    level: "B2",
    order: 3,
    scene: "urfa",
    destination: L("Şanlıurfa", "شانلي أورفا", "Şanlıurfa"),
    title: L("Past & Possible Worlds", "عوالم ماضية وممكنة", "Geçmiş ve Olası Dünyalar"),
    description: L(
      "From Balıklıgöl to Göbeklitepe: imagine with unreal conditionals, tell what had happened before, and reason like a detective.",
      "من بحيرة السمك المقدّس إلى غوبكلي تبه: تخيّل بالشرط غير الواقعي، واروِ ما كان قد حدث، وفكّر كالمحقّق.",
      "Balıklıgöl'den Göbeklitepe'ye: gerçek dışı koşul, -mIştI ve çıkarım.",
    ),
    lessons: ["b2-unreal", "b2-pluperfect", "b2-inference"],
    checkpoint: "cp-b2-u3",
  },
  {
    id: "b2-u4",
    level: "B2",
    order: 4,
    scene: "mersin",
    destination: L("Mersin", "مرسين", "Mersin"),
    title: L("Words, Relations & Time", "الكلمات والعلاقات والزمن", "Kelimeler, İlişkiler ve Zaman"),
    description: L(
      "In the Mediterranean port of the sun: build new words with suffixes, talk about yourself and each other, and link events in time.",
      "في ميناء الشمس المتوسطي: ابنِ كلمات جديدة باللواحق، وتحدّث عن نفسك وعن الآخرين، واربط الأحداث زمنيًّا.",
      "Akdeniz limanında: yapım ekleri, dönüşlü-işteş fiiller ve zaman yan cümleleri.",
    ),
    lessons: ["b2-derivation", "b2-reflexive", "b2-time-clauses"],
    checkpoint: "cp-b2-u4",
  },
  {
    id: "c1-u1",
    level: "C1",
    order: 1,
    scene: "konya",
    destination: L("Konya", "قونية", "Konya"),
    title: L("Wisdom in Words", "الحكمة في الكلمات", "Sözün Hikmeti"),
    description: L(
      "In Rumi’s city: speak in idioms, quote proverbs at the right moment, and master the many faces of ki.",
      "في مدينة جلال الدين الرومي: تكلّم بالتعابير الاصطلاحية، واستشهد بالأمثال في موضعها، وأتقن وجوه ki المتعدّدة.",
      "Mevlânâ'nın şehrinde: deyimler, atasözleri ve ki.",
    ),
    lessons: ["c1-idioms", "c1-proverbs", "c1-ki"],
    checkpoint: "cp-c1-u1",
  },
  {
    id: "c1-u2",
    level: "C1",
    order: 2,
    scene: "mardin",
    destination: L("Mardin", "ماردين", "Mardin"),
    title: L("Academic Turkish", "التركية الأكاديمية", "Akademik Türkçe"),
    description: L(
      "Above the Mesopotamian plain: write in the academic voice, describe data and trends, and turn sentences into nouns.",
      "فوق سهل ما بين النهرين: اكتب بالأسلوب الأكاديمي، وصف البيانات والاتجاهات، وحوّل الجمل إلى أسماء.",
      "Mezopotamya ovasına bakan şehirde: akademik dil, veri anlatımı ve adlaştırma.",
    ),
    lessons: ["c1-academic", "c1-data", "c1-nominalization"],
    checkpoint: "cp-c1-u2",
  },
  {
    id: "c1-u3",
    level: "C1",
    order: 3,
    scene: "edirne",
    destination: L("Edirne", "أدرنة", "Edirne"),
    title: L("Business & Nuance", "الأعمال والفروق الدقيقة", "İş Dünyası ve İncelikler"),
    description: L(
      "In the old Ottoman capital: write business correspondence, add emphasis with style, and express fine shades of possibility.",
      "في العاصمة العثمانية القديمة: اكتب المراسلات التجارية، وأضف التوكيد بأسلوب، وعبّر عن درجات الاحتمال الدقيقة.",
      "Eski başkentte: iş yazışmaları, vurgu ve kiplik.",
    ),
    lessons: ["c1-business", "c1-emphasis", "c1-modality"],
    checkpoint: "cp-c1-u3",
  },
  {
    id: "c1-u4",
    level: "C1",
    order: 4,
    scene: "canakkale",
    destination: L("Çanakkale", "جناق قلعة", "Çanakkale"),
    title: L("Literature & Style", "الأدب والأسلوب", "Edebiyat ve Üslup"),
    description: L(
      "Between Troy and Gallipoli: tell a story like a novelist, shift register from slang to ceremony, and write an argumentative essay.",
      "بين طروادة وغاليبولي: احكِ القصة كالروائي، وتنقّل بين العامّية والرسمية، واكتب مقالة حِجاجية.",
      "Truva ile Gelibolu arasında: edebî anlatım, üslup ve deneme.",
    ),
    lessons: ["c1-narrative", "c1-register", "c1-essay"],
    checkpoint: "cp-c1-u4",
  },
  {
    id: "c2-u1",
    level: "C2",
    order: 1,
    scene: "topkapi",
    destination: L("Topkapı, Istanbul", "طوب قابي، إسطنبول", "Topkapı, İstanbul"),
    title: L("The Ottoman Layer", "الطبقة العثمانية", "Osmanlı Katmanı"),
    description: L(
      "In the sultans’ palace: read the Ottoman layer of Turkish, avoid Arabic–Turkish false friends, and understand the language of the law.",
      "في قصر السلاطين: اقرأ الطبقة العثمانية من التركية، وتجنّب الأصدقاء المخادعين بين العربية والتركية، وافهم لغة القانون.",
      "Sultanların sarayında: Osmanlıca mirası, yalancı eşdeğerler ve hukuk dili.",
    ),
    lessons: ["c2-ottoman", "c2-false-friends", "c2-legal"],
    checkpoint: "cp-c2-u1",
  },
  {
    id: "c2-u2",
    level: "C2",
    order: 2,
    scene: "aksehir",
    destination: L("Akşehir", "آق شهر", "Akşehir"),
    title: L("Humour & Hidden Meanings", "الفكاهة والمعاني الخفيّة", "Mizah ve Örtük Anlamlar"),
    description: L(
      "In Nasreddin Hoca’s town: get the joke, follow fast colloquial speech, and master the social formulas that say more than words.",
      "في بلدة نصر الدين خوجة: افهم النكتة، وتابع الكلام العامّي السريع، وأتقن العبارات الاجتماعية التي تقول أكثر من الكلمات.",
      "Nasreddin Hoca'nın şehrinde: fıkra, konuşma dili ve kalıp sözler.",
    ),
    lessons: ["c2-humour", "c2-colloquial", "c2-pragmatics"],
    checkpoint: "cp-c2-u2",
  },
  {
    id: "c2-u3",
    level: "C2",
    order: 3,
    scene: "kars",
    destination: L("Kars", "قارص", "Kars"),
    title: L("Variation & Form", "التنوّع والبنية", "Çeşitlilik ve Biçim"),
    description: L(
      "At the eastern frontier: hear the dialects, decode the longest words, and read the media with a critical eye.",
      "على الحدود الشرقية: استمع إلى اللهجات، وفكّ أطول الكلمات، واقرأ الإعلام بعين ناقدة.",
      "Doğu sınırında: ağızlar, ek zincirleri ve eleştirel medya okuması.",
    ),
    lessons: ["c2-dialects", "c2-morphology", "c2-media"],
    checkpoint: "cp-c2-u3",
  },
  {
    id: "c2-u4",
    level: "C2",
    order: 4,
    scene: "galata",
    destination: L("Galata, Istanbul", "غلطة، إسطنبول", "Galata, İstanbul"),
    title: L("Mastery", "الإتقان", "Ustalık"),
    description: L(
      "Back in Istanbul, at the top of the tower: read poetry, polish your style, and bring every skill together in the capstone.",
      "عودة إلى إسطنبول، إلى أعلى البرج: اقرأ الشعر، وصقل أسلوبك، واجمع كل مهاراتك في المشروع الختامي.",
      "İstanbul'a dönüş: şiir, üslup ve bitirme dersi.",
    ),
    lessons: ["c2-poetry", "c2-stylistics", "c2-capstone"],
    checkpoint: "cp-c2-u4",
  },
];

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

/** Levels with content. */
export const LEVEL_INFO: Partial<Record<CEFR, { title: L10n; summary: L10n }>> & Record<"A1" | "A2", { title: L10n; summary: L10n }> = {
  A1: {
    title: L("Beginner", "المبتدئ", "Başlangıç"),
    summary: L("Sounds, greetings, introductions, numbers, questions and the present continuous.", "الأصوات والتحيات والتعارف والأرقام والأسئلة والمضارع المستمر.", "Sesler, selamlaşma, tanışma, sayılar, sorular ve şimdiki zaman."),
  },
  A2: {
    title: L("Elementary", "ما قبل المتوسط", "Temel"),
    summary: L(
      "Family, time, shopping, food, directions and travel — with possessives, noun cases, past, future and the aorist.",
      "العائلة والوقت والتسوّق والطعام والاتجاهات والسفر — مع لواحق الملكية وحالات الاسم والماضي والمستقبل والمضارع العام.",
      "Aile, saat, alışveriş, yemek, yol tarifi — iyelik, hâl ekleri, geçmiş, gelecek ve geniş zaman.",
    ),
  },
  B1: {
    title: L("Intermediate", "المتوسط", "Orta"),
    summary: L(
      "Stories, hearsay, work, health and opinions — with -mIş, conditionals, necessity, relative clauses, reported speech and converbs.",
      "الحكايات والأخبار المنقولة والعمل والصحة والآراء — مع ‎-mIş والشرط والوجوب وجمل الصلة والكلام المنقول والأحوال الفعلية.",
      "Hikâye, rivayet, iş, sağlık ve görüşler — -mIş, şart, gereklilik, sıfat-fiil, dolaylı anlatım.",
    ),
  },
  B2: {
    title: L("Upper intermediate", "فوق المتوسط", "Orta üstü"),
    summary: L(
      "Processes, news, debate, hypotheticals and history — with the passive, causative, formal register, concession, unreal conditionals and derivation.",
      "العمليات والأخبار والنقاش والفرضيات والتاريخ — مع المبني للمجهول والتعدية والأسلوب الرسمي والتنازل والشرط غير الواقعي والاشتقاق.",
      "Süreç, haber, tartışma, varsayım ve tarih — edilgen, ettirgen, resmî dil, karşıtlık, gerçek dışı koşul, yapım ekleri.",
    ),
  },
  C1: {
    title: L("Advanced", "المتقدّم", "İleri"),
    summary: L(
      "Idioms, proverbs, academic and business Turkish, literature and essays — with nominalization, emphasis, modality, literary tenses and register.",
      "التعابير الاصطلاحية والأمثال والتركية الأكاديمية والتجارية والأدب والمقالة — مع التسمية (التحويل إلى اسم) والتوكيد والصيغ الاحتمالية وأزمنة السرد الأدبي والمستويات اللغوية.",
      "Deyimler, atasözleri, akademik ve iş Türkçesi, edebiyat ve deneme — adlaştırma, vurgu, kiplik, anlatı zamanları ve üslup.",
    ),
  },
  C2: {
    title: L("Mastery", "الإتقان", "Ustalık"),
    summary: L(
      "Ottoman heritage, false friends, law, humour, colloquial speech, pragmatics, dialects, media, poetry and style — near-native comprehension and expression.",
      "الإرث العثماني والأصدقاء المخادعون والقانون والفكاهة والكلام العامّي والتداولية واللهجات والإعلام والشعر والأسلوب — فهم وتعبير قريبان من الناطق الأصلي.",
      "Osmanlıca mirası, yalancı eşdeğerler, hukuk, mizah, konuşma dili, edimbilim, ağızlar, medya, şiir ve üslup — ana dile yakın anlama ve anlatım.",
    ),
  },
};

/** Levels beyond the available ones: the planned syllabus, shown honestly as "in development". */
export const ROADMAP: { level: CEFR; title: L10n; destinations: L10n; topics: L10n[] }[] = [
];

export function lessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}
