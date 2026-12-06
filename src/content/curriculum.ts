import { L } from "./builders";
import { alphabetLesson, greetingsLesson, pronunciationLesson } from "./lessons/unit1";
import { introductionsLesson, numbersLesson, pronounsLesson } from "./lessons/unit2";
import { countriesLesson, questionsLesson } from "./lessons/unit3";
import { presentContinuousLesson, sentencesLesson } from "./lessons/unit4";
import { familyLesson, habitsLesson, timeLesson } from "./lessons/a2-unit1";
import { comparisonLesson, restaurantLesson, shoppingLesson } from "./lessons/a2-unit2";
import { directionsLesson, futureLesson, homeLesson } from "./lessons/a2-unit3";
import { abilityLesson, memoriesLesson, pastLesson } from "./lessons/a2-unit4";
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
};

/** Levels beyond the available ones: the planned syllabus, shown honestly as "in development". */
export const ROADMAP: { level: CEFR; title: L10n; destinations: L10n; topics: L10n[] }[] = [
  {
    level: "B1",
    title: L("Intermediate", "المتوسط", "Orta"),
    destinations: L("Black Sea · Trabzon & Rize", "البحر الأسود · طرابزون وريزه", "Karadeniz · Trabzon ve Rize"),
    topics: [
      L("Opinions, experiences, storytelling with -miş", "الآراء والتجارب والسرد بـ ‎-miş", "Görüş, deneyim, -miş ile anlatım"),
      L("Education, work, health & lifestyle", "التعليم والعمل والصحة ونمط الحياة", "Eğitim, iş, sağlık"),
      L("Conditionals, necessity & obligation, relative clauses", "الشرط والضرورة والوجوب والجمل الموصولة", "Şart, gereklilik, sıfat-fiiller"),
    ],
  },
  {
    level: "B2",
    title: L("Upper intermediate", "فوق المتوسط", "Orta üstü"),
    destinations: L("Gaziantep · Hatay", "غازي عنتاب · هاتاي", "Gaziantep · Hatay"),
    topics: [
      L("Debates, news & media, academic vocabulary", "النقاشات والأخبار والإعلام والمفردات الأكاديمية", "Tartışma, haber, akademik kelimeler"),
      L("Passive & causative, formal vs. informal register", "المبني للمجهول والتعدية، والأسلوب الرسمي وغير الرسمي", "Edilgen ve ettirgen, resmî dil"),
    ],
  },
  {
    level: "C1",
    title: L("Advanced", "المتقدّم", "İleri"),
    destinations: L("Konya · Mardin", "قونية · ماردين", "Konya · Mardin"),
    topics: [L("Academic & professional Turkish, literature, idioms", "التركية الأكاديمية والمهنية والأدب والتعابير الاصطلاحية", "Akademik Türkçe, edebiyat, deyimler")],
  },
  {
    level: "C2",
    title: L("Mastery", "الإتقان", "Ustalık"),
    destinations: L("All of Türkiye", "تركيا كلها", "Bütün Türkiye"),
    topics: [L("Near-native comprehension, regional & colloquial Turkish, advanced writing", "فهم قريب من الناطق الأصلي، واللهجات والعامية، والكتابة المتقدمة", "Ana dile yakın anlama, yöresel ağızlar")],
  },
];

export function lessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}
