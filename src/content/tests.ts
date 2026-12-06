import { L, G, P, ROLE, arrange, choice, dialogue, dictation, fill, listenText, listenWord, suffix, translate, turkishChoice } from "./builders";
import { cpA2u1, cpA2u2, cpA2u3, cpA2u4, readingA2 } from "./tests-a2";
import type { Exercise, Test } from "./types";

/* ─────────────── Unit checkpoints: new items, not copies of lesson items ─────────────── */

const cp1: Exercise[] = [
  listenWord("ekmek", ["elma", "kedi"], undefined, "cp1-l1"),
  choice({ id: "cp1-pl1", skill: "grammar", tag: "plural", prompt: L("Plural of “ağaç” (tree)?", "ما جمع «ağaç» (شجرة)؟", "“ağaç” çoğulu?"), options: [{ tr: "ağaçlar" }, { tr: "ağaçler" }, { tr: "ağaçs" }], answer: 0, explain: L("Last vowel a → -lar: ağaçlar.", "آخر حركة a ← ‎-lar: ağaçlar.", "ağaçlar") }),
  choice({ id: "cp1-pl2", skill: "grammar", tag: "plural", prompt: L("Plural of “üzüm” (grapes)?", "ما جمع «üzüm»؟", "“üzüm” çoğulu?"), options: [{ tr: "üzümler" }, { tr: "üzümlar" }, { tr: "üzüme" }], answer: 0, explain: L("Last vowel ü (front) → -ler: üzümler.", "آخر حركة ü (أمامية) ← ‎-ler: üzümler.", "üzümler") }),
  dialogue({ id: "cp1-d1", skill: "speaking", tag: "greetings", lines: [{ speaker: "Ayşe teyze", tr: "Hoş geldin, kızım!", gloss: G("Welcome, dear!", "أهلًا يا ابنتي!") }, { speaker: "Sen", tr: "Hoş bulduk!", gloss: G("Glad to be here!", "أهلًا بكِ!") }], gap: 1, options: ["Hoş bulduk!", "Güle güle!", "İyi geceler!"], answer: 0, explain: L("“Hoş geldin” → “Hoş bulduk”.", "«Hoş geldin» ← «Hoş bulduk».", "Hoş bulduk!") }),
  choice({ id: "cp1-gn", skill: "vocabulary", tag: "greetings", prompt: L("When do you say “İyi geceler”?", "متى تقول «İyi geceler»؟", "“İyi geceler” ne zaman söylenir?"), options: [{ text: L("Before going to bed / late at night", "قبل النوم / في آخر الليل", "Yatmadan önce") }, { text: L("In the morning", "في الصباح", "Sabah") }, { text: L("When you arrive", "عند الوصول", "Gelince") }], answer: 0, explain: L("“İyi geceler” = good night, said when parting at night.", "«İyi geceler» = تصبح على خير، تُقال عند الافتراق ليلًا.", "İyi geceler = gece vedası") }),
  dictation("cicek", "cp1-dc"),
  turkishChoice("gorusuruz", ["gule-gule", "merhaba", "tesekkur-ederim"], "cp1-tc"),
  choice({ id: "cp1-sh", skill: "grammar", tag: "alphabet", prompt: L("Which word begins with the “sh” sound?", "أيّ كلمة تبدأ بصوت «ش»؟", "Hangi kelime “ş” ile başlar?"), options: [{ tr: "şehir" }, { tr: "sehpa" }, { tr: "cami" }], answer: 0, explain: L("Ş = sh: şehir (city).", "Ş = ش: şehir (مدينة).", "şehir") }),
  choice({ id: "cp1-formal", skill: "grammar", tag: "greetings", prompt: L("Thank a hotel receptionist politely.", "اشكر موظف الاستقبال في الفندق بأدب.", "Otel resepsiyonistine kibarca teşekkür et."), options: [{ tr: "Teşekkür ederim." }, { tr: "Sağ ol, kanka." }, { tr: "Güle güle." }], answer: 0, explain: L("“Teşekkür ederim” is the polite choice; “sağ ol, kanka” is very casual slang between friends.", "«Teşekkür ederim» هي المهذبة؛ أما «sağ ol, kanka» فعامية جدًّا بين الأصدقاء.", "Teşekkür ederim.") }),
];

const cp2: Exercise[] = [
  fill({ id: "cp2-f1", skill: "grammar", tag: "to-be", sentence: "Siz öğretmen___ .", gloss: G("You are teachers.", "أنتم معلّمون."), options: ["siniz", "sınız", "sunuz"], answer: 0, explain: L("öğretmen: last vowel e → -siniz.", "öğretmen: آخر حركة e ← ‎-siniz.", "öğretmensiniz") }),
  translate({ id: "cp2-t1", skill: "writing", tag: "negation", source: G("We are not doctors.", "نحن لسنا أطباء."), accept: ["Biz doktor değiliz", "Doktor değiliz"], explain: L("noun + değil + -iz: Biz doktor değiliz.", "الاسم + değil + ‎-iz: Biz doktor değiliz.", "Biz doktor değiliz.") }),
  listenText("cp2-l1", "otuz sekiz", ["otuz sekiz", "sekiz otuz", "seksen üç"], L("otuz (30) + sekiz (8) = 38.", "otuz (30) + sekiz (8) = 38.", "38"), "numbers"),
  choice({ id: "cp2-63", skill: "vocabulary", tag: "numbers", prompt: L("How do you say 63?", "كيف تقول 63؟", "63?"), stimulus: { emoji: "63" }, options: [{ tr: "altmış üç" }, { tr: "üç altmış" }, { tr: "otuz altı" }], answer: 0, explain: L("altmış (60) + üç (3).", "altmış (60) + üç (3).", "altmış üç") }),
  fill({ id: "cp2-f2", skill: "grammar", tag: "numbers", sentence: "Masada beş ___ var.", gloss: G("There are five books on the table.", "على الطاولة خمسة كتب."), options: ["kitap", "kitaplar", "kitabı"], answer: 0, explain: L("After a number, singular: beş kitap.", "بعد العدد مفرد: beş kitap.", "beş kitap") }),
  dialogue({ id: "cp2-d1", skill: "speaking", tag: "to-be", lines: [{ speaker: "Memur", tr: "Adınız ne?", gloss: G("What is your name?", "ما اسم حضرتك؟") }, { speaker: "Sen", tr: "Benim adım Samir.", gloss: G("My name is Samir.", "اسمي سمير.") }], gap: 1, options: ["Benim adım Samir.", "Senin adın Samir.", "Adınız Samir mi?"], answer: 0, explain: L("Answer about yourself: Benim adım…", "أجب عن نفسك: Benim adım…", "Benim adım Samir.") }),
  choice({ id: "cp2-age", skill: "reading", tag: "numbers", prompt: P.meaning, stimulus: { tr: "Kaç yaşındasınız?", audio: true }, options: [{ gloss: G("How old are you?", "كم عمرك؟") }, { gloss: G("How much is it?", "بكم هذا؟") }, { gloss: G("What time is it?", "كم الساعة؟") }], answer: 0, explain: L("“Kaç yaşındasınız?” = How old are you? (polite)", "«Kaç yaşındasınız?» = كم عمر حضرتك؟", "yaş = age") }),
  arrange({ id: "cp2-a1", skill: "writing", tag: "negation", gloss: G("He is not a teacher.", "هو ليس معلّمًا."), words: ["O", "öğretmen", "değil"], distractors: ["değilim"], explain: L("“o” has no ending: O öğretmen değil.", "صيغة «o» بلا لاحقة: O öğretmen değil.", "O öğretmen değil.") }),
  suffix({ id: "cp2-s1", skill: "grammar", tag: "to-be", root: "hasta", rootGloss: G("ill", "مريض"), target: G("I am ill", "أنا مريض"), slots: [{ options: ["y", "—"], answer: "y", role: L("buffer", "حرف وصل", "kaynaştırma") }, { options: ["ım", "im", "um"], answer: "ım", role: ROLE.person }], explain: L("hasta ends in a vowel → buffer y; last vowel a → -ım: hastayım.", "hasta تنتهي بحركة ← y؛ آخر حركة a ← ‎-ım: hastayım.", "hastayım") }),
];

const cp3: Exercise[] = [
  fill({ id: "cp3-f1", skill: "grammar", tag: "nationality", sentence: "Ali Mısır___ .", gloss: G("Ali is Egyptian.", "علي مصري."), options: ["lı", "li", "lu"], answer: 0, explain: L("Mısır: last vowel ı → -lı.", "Mısır: آخر حركة ı ← ‎-lı.", "Mısırlı") }),
  fill({ id: "cp3-f2", skill: "grammar", tag: "question-particle", sentence: "Siz Türk ___ ?", gloss: G("Are you Turkish? (polite)", "هل حضرتك تركي؟"), options: ["müsünüz", "musunuz", "misiniz"], answer: 0, explain: L("Türk: ü → mü + sünüz.", "Türk: ü ← mü + sünüz.", "Türk müsünüz?") }),
  translate({ id: "cp3-t1", skill: "writing", tag: "var-yok", source: G("Is there tea?", "هل يوجد شاي؟"), accept: ["Çay var mı"], explain: L("thing + var + mı: Çay var mı?", "الشيء + var + mı: Çay var mı?", "Çay var mı?") }),
  choice({ id: "cp3-de", skill: "vocabulary", tag: "nationality", prompt: L("The language of Germany?", "لغة ألمانيا؟", "Almanya'nın dili?"), options: [{ tr: "Almanca" }, { tr: "Almanlı" }, { tr: "Almanya" }], answer: 0, explain: L("Languages end in -ca/-ce: Almanca.", "أسماء اللغات تنتهي بـ ‎-ca/-ce: Almanca.", "Almanca") }),
  listenText("cp3-l1", "Nerelisiniz?", ["Nerelisiniz?", "Neredesiniz?", "Nasılsınız?"], L("“Nerelisiniz?” = Where are you from? (polite)", "«Nerelisiniz?» = من أين حضرتك؟", "Nerelisiniz?"), "questions"),
  choice({ id: "cp3-q", skill: "grammar", tag: "question-particle", prompt: L("Which question is correct?", "أيّ سؤال صحيح؟", "Hangisi doğru?"), options: [{ tr: "Sen öğrenci misin?" }, { tr: "Mi sen öğrencisin?" }, { tr: "Sen öğrencisin mi?" }], answer: 0, explain: L("mi goes after the word asked about and takes the person ending: öğrenci misin?", "mi تأتي بعد الكلمة المسؤول عنها وتأخذ لاحقة الشخص: öğrenci misin?", "öğrenci misin?") }),
  choice({ id: "cp3-ans", skill: "reading", tag: "questions", prompt: L("Choose the best answer to “Bu ne?”", "اختر أفضل إجابة عن «Bu ne?»", "“Bu ne?” sorusunun cevabı?"), options: [{ tr: "Bu bir kalem." }, { tr: "Bu Ali." }, { tr: "Burada." }], answer: 0, explain: L("“Bu ne?” = What is this? → a thing: Bu bir kalem. (“Bu Ali” answers “Bu kim?”)", "«Bu ne?» = ما هذا؟ ← شيء: Bu bir kalem. («Bu Ali» تجيب عن «Bu kim?»)", "Bu bir kalem.") }),
  arrange({ id: "cp3-a1", skill: "writing", tag: "questions", gloss: G("When is the lesson?", "متى الدرس؟"), words: ["Ders", "ne", "zaman?"], distractors: ["mi"], explain: L("Ders ne zaman?", "Ders ne zaman?", "Ders ne zaman?") }),
];

const cp4: Exercise[] = [
  suffix({ id: "cp4-s1", skill: "grammar", tag: "locative", root: "park", rootGloss: G("park", "حديقة"), target: G("in the park", "في الحديقة"), slots: [{ options: ["ta", "da", "te"], answer: "ta", role: ROLE.locative }], explain: L("ends in k (hard) → t; a → -ta: parkta.", "تنتهي بـ k (قاسٍ) ← t؛ a ← ‎-ta: parkta.", "parkta") }),
  fill({ id: "cp4-f1", skill: "grammar", tag: "locative", sentence: "Kedi masa___ .", gloss: G("The cat is on the table.", "القطة على الطاولة."), options: ["da", "de", "ta"], answer: 0, explain: L("masa: last vowel a, ends in a vowel → -da.", "masa: آخر حركة a ← ‎-da.", "masada") }),
  choice({ id: "cp4-adj", skill: "grammar", tag: "word-order", prompt: P.meaning, stimulus: { tr: "büyük bir şehir", audio: true }, options: [{ gloss: G("a big city", "مدينة كبيرة") }, { gloss: G("The city is big.", "المدينة كبيرة.") }, { gloss: G("big cities", "مدن كبيرة") }], answer: 0, explain: L("adjective + bir + noun = “a big city”.", "صفة + bir + اسم = «مدينة كبيرة».", "büyük bir şehir") }),
  fill({ id: "cp4-f2", skill: "grammar", tag: "present-continuous", sentence: "Sen ne ___ ?", gloss: G("What are you doing?", "ماذا تفعل؟"), options: ["yapıyorsun", "yapıyorum", "yapıyor"], answer: 0, explain: L("sen → -sun: yapıyorsun.", "sen ← ‎-sun: yapıyorsun.", "yapıyorsun") }),
  translate({ id: "cp4-t1", skill: "writing", tag: "negation", source: G("I'm not coming.", "لست قادمًا."), accept: ["Gelmiyorum", "Ben gelmiyorum"], explain: L("gel + mi + yor + um.", "gel + mi + yor + um.", "Gelmiyorum.") }),
  arrange({ id: "cp4-a1", skill: "writing", tag: "word-order", gloss: G("My mother works at the hospital.", "أمي تعمل في المستشفى."), words: ["Annem", "hastanede", "çalışıyor"], distractors: ["çalışıyorum"], explain: L("Subject – place – verb.", "الفاعل – المكان – الفعل.", "Annem hastanede çalışıyor.") }),
  listenText("cp4-l1", "Kitap okuyoruz.", ["Kitap okuyoruz.", "Kitap okuyorum.", "Kitap okumuyoruz."], L("-uz = we: okuyoruz = we are reading.", "‎-uz = نحن: okuyoruz = نحن نقرأ.", "okuyoruz"), "present-continuous"),
  choice({ id: "cp4-ye", skill: "grammar", tag: "present-continuous", prompt: L("“yemek” (to eat) → “I am eating”", "«yemek» (يأكل) ← «أنا آكل»", "yemek → ben?"), options: [{ tr: "yiyorum" }, { tr: "yemiyorum" }, { tr: "yeyorum" }], answer: 0, explain: L("yemek is irregular: ye → yi-yor-um. “yemiyorum” = I'm not eating.", "yemek شاذ: ye ← yi-yor-um. و«yemiyorum» = لا آكل.", "yiyorum") }),
];

/* ─────────────── Reading passages ─────────────── */

const karim = {
  tr: "Merhaba! Benim adım Kerim. Ben Faslıyım ama şimdi Bursa'da oturuyorum. Bursa'da bir üniversitede Türkçe öğreniyorum. Öğretmenim çok iyi. Sınıfta on iki öğrenci var. Akşamları kitap okuyorum ve Türk filmleri izliyorum.",
  gloss: G(
    "Hello! My name is Kerim. I'm Moroccan but I live in Bursa now. I'm learning Turkish at a university in Bursa. My teacher is very good. There are twelve students in the class. In the evenings I read books and watch Turkish films.",
    "مرحبًا! اسمي كريم. أنا مغربي لكنني أسكن الآن في بورصة. أتعلم التركية في جامعة في بورصة. معلّمي جيد جدًّا. في الصف اثنا عشر طالبًا. في المساء أقرأ الكتب وأشاهد الأفلام التركية.",
  ),
};

const breakfast = {
  tr: "Saat sabah sekiz. Elif bir kafede kahvaltı yapıyor. Masada çay, peynir, ekmek ve zeytin var. Elif'in arkadaşı Murat geliyor. Murat çay içmiyor, kahve içiyor. Onlar şimdi denizi izliyorlar.",
  gloss: G(
    "It's eight in the morning. Elif is having breakfast at a café. On the table there is tea, cheese, bread and olives. Elif's friend Murat is coming. Murat isn't drinking tea, he's drinking coffee. Now they are watching the sea.",
    "الساعة الثامنة صباحًا. إليف تتناول الفطور في مقهى. على الطاولة شاي وجبن وخبز وزيتون. صديقها مراد قادم. مراد لا يشرب الشاي، بل يشرب القهوة. هما الآن يشاهدان البحر.",
  ),
};

const readingItems: Exercise[] = [
  choice({ id: "rd-k1", skill: "reading", tag: "nationality", prompt: P.read, passage: karim, stimulus: { tr: "Kerim nereli?" }, options: [{ tr: "Faslı" }, { tr: "Türk" }, { tr: "Bursalı" }], answer: 0, explain: L("“Ben Faslıyım” = I'm Moroccan. He lives in Bursa, but he is not from Bursa.", "«Ben Faslıyım» = أنا مغربي. هو يسكن في بورصة لكنه ليس منها.", "Faslı") }),
  choice({ id: "rd-k2", skill: "reading", tag: "numbers", prompt: P.read, passage: karim, stimulus: { tr: "Sınıfta kaç öğrenci var?" }, options: [{ tr: "12" }, { tr: "2" }, { tr: "20" }], answer: 0, explain: L("“on iki öğrenci” = 12 students.", "«on iki öğrenci» = 12 طالبًا.", "on iki = 12") }),
  choice({ id: "rd-k3", skill: "reading", tag: "present-continuous", prompt: P.read, passage: karim, stimulus: { tr: "Kerim akşamları ne yapıyor?" }, options: [{ gloss: G("He reads books and watches Turkish films.", "يقرأ الكتب ويشاهد الأفلام التركية.") }, { gloss: G("He works at a hospital.", "يعمل في مستشفى.") }, { gloss: G("He teaches Turkish.", "يدرّس التركية.") }], answer: 0, explain: L("“Akşamları kitap okuyorum ve Türk filmleri izliyorum.”", "«Akşamları kitap okuyorum ve Türk filmleri izliyorum.»", "kitap okuyor, film izliyor") }),
  choice({ id: "rd-b1", skill: "reading", tag: "numbers", prompt: P.read, passage: breakfast, stimulus: { tr: "Saat kaç?" }, options: [{ tr: "sekiz" }, { tr: "on" }, { tr: "dokuz" }], answer: 0, explain: L("“Saat sabah sekiz.” = It's 8 in the morning.", "«Saat sabah sekiz» = الساعة الثامنة صباحًا.", "sekiz") }),
  choice({ id: "rd-b2", skill: "reading", tag: "negation", prompt: P.read, passage: breakfast, stimulus: { tr: "Murat ne içiyor?" }, options: [{ tr: "kahve" }, { tr: "çay" }, { tr: "süt" }], answer: 0, explain: L("“Murat çay içmiyor, kahve içiyor.” — he does NOT drink tea.", "«Murat çay içmiyor, kahve içiyor» — هو لا يشرب الشاي.", "kahve") }),
  choice({ id: "rd-b3", skill: "reading", tag: "var-yok", prompt: P.read, passage: breakfast, stimulus: { tr: "Masada ne yok?" }, options: [{ tr: "yumurta" }, { tr: "peynir" }, { tr: "zeytin" }], answer: 0, explain: L("The text lists tea, cheese, bread and olives — no eggs.", "النص يذكر الشاي والجبن والخبز والزيتون — لا بيض.", "yumurta yok") }),
];

/* ─────────────── Placement test (each item tagged with the unit it probes) ─────────────── */

export const PLACEMENT_UNIT: Record<string, string> = {};
const placementItems: Exercise[] = [];
function pl(unit: string, ex: Exercise) {
  PLACEMENT_UNIT[ex.id] = unit;
  placementItems.push(ex);
}
pl("a1-u1", { ...cp1[0], id: "pl-1" });
pl("a1-u1", { ...cp1[1], id: "pl-2" });
pl("a1-u1", { ...cp1[3], id: "pl-3" });
pl("a1-u1", { ...cp1[7], id: "pl-4" });
pl("a1-u2", { ...cp2[0], id: "pl-5" });
pl("a1-u2", { ...cp2[3], id: "pl-6" });
pl("a1-u2", { ...cp2[4], id: "pl-7" });
pl("a1-u2", { ...cp2[7], id: "pl-8" });
pl("a1-u3", { ...cp3[0], id: "pl-9" });
pl("a1-u3", { ...cp3[1], id: "pl-10" });
pl("a1-u3", { ...cp3[5], id: "pl-11" });
pl("a1-u4", { ...cp4[1], id: "pl-12" });
pl("a1-u4", { ...cp4[3], id: "pl-13" });
pl("a1-u4", { ...cp4[4], id: "pl-14" });
pl("a1-u4", { ...readingItems[2], id: "pl-15" });
pl("a2-u1", { ...cpA2u1[1], id: "pl-16" });
pl("a2-u1", { ...cpA2u1[4], id: "pl-17" });
pl("a2-u1", { ...cpA2u1[6], id: "pl-18" });
pl("a2-u2", { ...cpA2u2[0], id: "pl-19" });
pl("a2-u2", { ...cpA2u2[4], id: "pl-20" });
pl("a2-u2", { ...cpA2u2[6], id: "pl-21" });
pl("a2-u3", { ...cpA2u3[2], id: "pl-22" });
pl("a2-u3", { ...cpA2u3[4], id: "pl-23" });
pl("a2-u3", { ...cpA2u3[5], id: "pl-24" });
pl("a2-u4", { ...cpA2u4[1], id: "pl-25" });
pl("a2-u4", { ...cpA2u4[3], id: "pl-26" });
pl("a2-u4", { ...cpA2u4[5], id: "pl-27" });

export const TESTS: Test[] = [
  {
    id: "placement",
    kind: "placement",
    title: L("Placement Test", "اختبار تحديد المستوى", "Seviye Belirleme Sınavı"),
    description: L(
      "27 questions from A1 to A2 that get harder. We use your results to unlock the units you already know — skip nothing you need, repeat nothing you know.",
      "27 سؤالًا من A1 إلى A2 تزداد صعوبة. نستخدم نتيجتك لفتح الوحدات التي تعرفها مسبقًا — لا تتجاوز ما تحتاجه ولا تكرر ما تعرفه.",
      "A1'den A2'ye giderek zorlaşan 27 soru. Bildiğin üniteleri açarız.",
    ),
    passMark: 0.75,
    minutes: 18,
    exercises: placementItems,
  },
  { id: "cp-a1-u1", kind: "checkpoint", unit: "a1-u1", level: "A1", title: L("Checkpoint: İstanbul", "نقطة تفتيش: إسطنبول", "Kontrol Noktası: İstanbul"), description: L("Alphabet, vowel harmony and greetings. Pass with 70% to unlock Kapadokya.", "الأبجدية والتوافق الصوتي والتحيات. انجح بنسبة 70% لفتح كابادوكيا.", "Kapadokya'yı açmak için %70."), passMark: 0.7, minutes: 6, exercises: cp1 },
  { id: "cp-a1-u2", kind: "checkpoint", unit: "a1-u2", level: "A1", title: L("Checkpoint: Kapadokya", "نقطة تفتيش: كابادوكيا", "Kontrol Noktası: Kapadokya"), description: L("Introductions, “to be” and numbers. Pass with 70% to unlock Ankara.", "التعارف و«الكينونة» والأرقام. انجح بنسبة 70% لفتح أنقرة.", "Ankara'yı açmak için %70."), passMark: 0.7, minutes: 6, exercises: cp2 },
  { id: "cp-a1-u3", kind: "checkpoint", unit: "a1-u3", level: "A1", title: L("Checkpoint: Ankara", "نقطة تفتيش: أنقرة", "Kontrol Noktası: Ankara"), description: L("Nationalities and questions. Pass with 70% to unlock İzmir.", "الجنسيات والأسئلة. انجح بنسبة 70% لفتح إزمير.", "İzmir'i açmak için %70."), passMark: 0.7, minutes: 6, exercises: cp3 },
  { id: "cp-a1-u4", kind: "checkpoint", unit: "a1-u4", level: "A1", title: L("Checkpoint: İzmir", "نقطة تفتيش: إزمير", "Kontrol Noktası: İzmir"), description: L("Sentences, -de/-da and present continuous. Pass with 70% to unlock the A1 final exam.", "الجمل و‎-de/-da والمضارع المستمر. انجح بنسبة 70% لفتح الاختبار النهائي لـ A1.", "A1 final sınavı için %70."), passMark: 0.7, minutes: 6, exercises: cp4 },
  {
    id: "final-a1",
    kind: "final",
    level: "A1",
    title: L("A1 Final Examination", "الاختبار النهائي لمستوى A1", "A1 Final Sınavı"),
    description: L(
      "Covers all four A1 units: vocabulary, grammar, listening, reading and writing. Pass with 80% to earn your A1 certificate of completion.",
      "يغطي وحدات A1 الأربع: المفردات والقواعد والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على شهادة إتمام A1.",
      "Dört ünitenin tamamı. A1 belgesi için %80.",
    ),
    passMark: 0.8,
    minutes: 20,
    exercises: [cp1[1], cp1[5], cp1[8], cp2[1], cp2[2], cp2[4], cp2[8], cp3[1], cp3[2], cp3[4], cp3[6], cp4[0], cp4[3], cp4[4], cp4[5], cp4[7], ...readingItems.slice(0, 4)],
  },
  {
    id: "reading-a1",
    kind: "reading",
    level: "A1",
    title: L("Reading Comprehension · A1", "الفهم القرائي · A1", "Okuduğunu Anlama · A1"),
    description: L("Two short texts about everyday life, six questions.", "نصّان قصيران عن الحياة اليومية وستة أسئلة.", "İki kısa metin, altı soru."),
    passMark: 0.7,
    minutes: 8,
    exercises: readingItems,
  },
  { id: "cp-a2-u1", kind: "checkpoint", unit: "a2-u1", level: "A2", title: L("Checkpoint: Bursa", "نقطة تفتيش: بورصة", "Kontrol Noktası: Bursa"), description: L("Possessives, time and the aorist. Pass with 70% to unlock Safranbolu.", "الملكية والوقت والمضارع العام. انجح بنسبة 70% لفتح سافرانبولو.", "Safranbolu'yu açmak için %70."), passMark: 0.7, minutes: 7, exercises: cpA2u1 },
  { id: "cp-a2-u2", kind: "checkpoint", unit: "a2-u2", level: "A2", title: L("Checkpoint: Safranbolu", "نقطة تفتيش: سافرانبولو", "Kontrol Noktası: Safranbolu"), description: L("The definite object, wanting and comparing. Pass with 70% to unlock Antalya.", "المفعول المعرّف والرغبة والمقارنة. انجح بنسبة 70% لفتح أنطاليا.", "Antalya'yı açmak için %70."), passMark: 0.7, minutes: 7, exercises: cpA2u2 },
  { id: "cp-a2-u3", kind: "checkpoint", unit: "a2-u3", level: "A2", title: L("Checkpoint: Antalya", "نقطة تفتيش: أنطاليا", "Kontrol Noktası: Antalya"), description: L("To / from, directions, position and the future. Pass with 70% to unlock Eskişehir.", "إلى / من والاتجاهات والمكان والمستقبل. انجح بنسبة 70% لفتح أسكي شهير.", "Eskişehir'i açmak için %70."), passMark: 0.7, minutes: 7, exercises: cpA2u3 },
  { id: "cp-a2-u4", kind: "checkpoint", unit: "a2-u4", level: "A2", title: L("Checkpoint: Eskişehir", "نقطة تفتيش: أسكي شهير", "Kontrol Noktası: Eskişehir"), description: L("Past tense, can / can't and “was / used to”. Pass with 70% to unlock the A2 final exam.", "الماضي والقدرة و«كان / كان يفعل». انجح بنسبة 70% لفتح الاختبار النهائي لـ A2.", "A2 final sınavı için %70."), passMark: 0.7, minutes: 7, exercises: cpA2u4 },
  {
    id: "final-a2",
    kind: "final",
    level: "A2",
    title: L("A2 Final Examination", "الاختبار النهائي لمستوى A2", "A2 Final Sınavı"),
    description: L(
      "Covers all four A2 units: grammar, vocabulary, listening, reading and writing. Pass with 80% to earn your A2 certificate of completion.",
      "يغطي وحدات A2 الأربع: القواعد والمفردات والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على شهادة إتمام A2.",
      "Dört A2 ünitesinin tamamı. A2 belgesi için %80.",
    ),
    passMark: 0.8,
    minutes: 25,
    exercises: [cpA2u1[0], cpA2u1[2], cpA2u1[3], cpA2u1[5], cpA2u1[8], cpA2u2[1], cpA2u2[2], cpA2u2[3], cpA2u2[5], cpA2u2[7], cpA2u3[0], cpA2u3[1], cpA2u3[3], cpA2u3[6], cpA2u3[7], cpA2u4[0], cpA2u4[2], cpA2u4[4], cpA2u4[6], cpA2u4[7], readingA2[0], readingA2[3]],
  },
  {
    id: "reading-a2",
    kind: "reading",
    level: "A2",
    title: L("Reading Comprehension · A2", "الفهم القرائي · A2", "Okuduğunu Anlama · A2"),
    description: L("A letter and a memory of an old bazaar, six questions.", "رسالة وذكرى عن سوق قديم، وستة أسئلة.", "Bir mektup ve bir anı, altı soru."),
    passMark: 0.7,
    minutes: 10,
    exercises: readingA2,
  },
  { id: "vocab-test", kind: "vocabulary", title: L("Vocabulary Test", "اختبار المفردات", "Kelime Sınavı"), description: L("15 questions built from the words you have studied.", "15 سؤالًا من الكلمات التي درستها.", "Çalıştığın kelimelerden 15 soru."), passMark: 0.7, minutes: 6 },
  { id: "listening-test", kind: "listening", title: L("Listening Test", "اختبار الاستماع", "Dinleme Sınavı"), description: L("12 audio questions: words and sentences, no text shown.", "12 سؤالًا صوتيًّا: كلمات وجمل بدون نص.", "12 dinleme sorusu."), passMark: 0.7, minutes: 6 },
  { id: "grammar-test", kind: "grammar", title: L("Grammar Assessment", "تقييم القواعد", "Dilbilgisi Değerlendirmesi"), description: L("12 questions drawn from the grammar topics you have unlocked.", "12 سؤالًا من موضوعات القواعد التي فتحتها.", "Açtığın konulardan 12 soru."), passMark: 0.7, minutes: 8 },
];

export const TEST_BY_ID: Record<string, Test> = Object.fromEntries(TESTS.map((t) => [t.id, t]));

export const WRITING_TASKS = [
  {
    id: "w-intro",
    unit: "a1-u2",
    title: L("Introduce yourself", "عرّف بنفسك", "Kendini tanıt"),
    prompt: L(
      "Write 3–5 sentences: greet the reader, say your name, your nationality, your job or studies, and say goodbye.",
      "اكتب من 3 إلى 5 جمل: حيِّ القارئ واذكر اسمك وجنسيتك وعملك أو دراستك ثم ودّعه.",
      "3–5 cümle yaz: selam ver, adını, milliyetini, mesleğini söyle ve vedalaş.",
    ),
    model: "Merhaba! Benim adım Omar. Ben Suriyeliyim. Öğrenciyim ve Türkçe öğreniyorum. Görüşürüz!",
    checks: [
      { id: "greet", label: L("A greeting (merhaba, selam…)", "تحية (merhaba، selam…)", "Selamlaşma"), any: ["merhaba", "selam", "günaydın", "iyi akşamlar"] },
      { id: "name", label: L("Your name (adım…)", "اسمك (adım…)", "Adın (adım…)"), any: ["adım", "ismim"] },
      { id: "nat", label: L("Nationality with -li/-lı/-lu/-lü or Türk/Arap…", "جنسية بـ ‎-li أو Türk/Arap…", "Milliyet"), regex: "(l[iıuü]y[iıuü]m|türküm|arabım|ingilizim|almanım|l[iıuü]\\b)" },
      { id: "be", label: L("A “to be” ending (…yim, …um, …im)", "لاحقة كينونة (…yim، …um، …im)", "Ek fiil (-im)"), regex: "\\w(y?[iıuü]m)\\b" },
      { id: "bye", label: L("A goodbye (görüşürüz, hoşça kal…)", "وداع (görüşürüz، hoşça kal…)", "Veda"), any: ["görüşürüz", "hoşça kal", "güle güle", "iyi günler"] },
    ],
  },
  {
    id: "w-room",
    unit: "a1-u4",
    title: L("Describe your room right now", "صف غرفتك الآن", "Odanı anlat"),
    prompt: L(
      "Write 3–5 sentences: what is (and isn’t) in your room, and what you and others are doing now.",
      "اكتب من 3 إلى 5 جمل: ما الموجود (وغير الموجود) في غرفتك، وما الذي تفعله أنت والآخرون الآن.",
      "Odanda ne var, ne yok? Şimdi ne yapıyorsun?",
    ),
    model: "Odamda bir masa ve bir sandalye var. Masada bilgisayar var ama televizyon yok. Şimdi Türkçe öğreniyorum. Kedim uyuyor.",
    checks: [
      { id: "var", label: L("Uses “var”", "استخدام «var»", "“var” kullan"), any: [" var"] },
      { id: "yok", label: L("Uses “yok”", "استخدام «yok»", "“yok” kullan"), any: [" yok"] },
      { id: "loc", label: L("A place with -de/-da/-te/-ta", "مكان بـ ‎-de/-da/-te/-ta", "-de/-da eki"), regex: "\\w{2,}(d|t)(e|a)(y[iıuü]m)?\\b" },
      { id: "yor", label: L("A verb in -iyor", "فعل بصيغة ‎-iyor", "-iyor fiili"), regex: "[iıuü]?yor" },
    ],
  },
  {
    id: "w-plans",
    unit: "a2-u3",
    title: L("Your plans for the holidays", "خططك للعطلة", "Tatil planların"),
    prompt: L(
      "Write 4–6 sentences: where you will go next holiday, how you will travel, what you will (and won’t) do there, and what the weather will be like.",
      "اكتب من 4 إلى 6 جمل: إلى أين ستذهب في العطلة القادمة، وكيف ستسافر، وماذا ستفعل هناك (وما لن تفعله)، وكيف سيكون الطقس.",
      "4–6 cümle: gelecek tatilde nereye gideceksin, nasıl gideceksin, ne yapacaksın, hava nasıl olacak?",
    ),
    model: "Gelecek yaz ailemle Antalya'ya gideceğiz. Uçakla gideceğiz. Her gün denizde yüzeceğim ve müzeleri gezeceğim. Öğlen dışarı çıkmayacağız, çünkü hava çok sıcak olacak.",
    checks: [
      { id: "when", label: L("A future time (gelecek, yarın, bu yaz…)", "زمن مستقبلي (gelecek، yarın، bu yaz…)", "Gelecek zaman ifadesi"), any: ["gelecek ", "yarın", "bu yaz", "bu kış", "hafta sonu", "seneye", "haftaya"] },
      { id: "fut", label: L("Verbs in the future (-ecek / -acak)", "أفعال بصيغة المستقبل (‎-ecek / ‎-acak)", "-ecek / -acak fiilleri"), regex: "\\p{L}(y?[ea]c[ea](k|ğ))" },
      { id: "dat", label: L("A destination with -e / -a (Antalya'ya, köye…)", "وجهة بـ ‎-e / ‎-a ‏(Antalya'ya، köye…)", "Yönelme hâli (-e/-a)"), regex: "\\p{L}{2,}'?y?[ea]\\s+(gid|git|gel|dön|uç)" },
      { id: "neg", label: L("Something you won’t do (-meyecek / -mayacak)", "شيء لن تفعله (‎-meyecek / ‎-mayacak)", "Olumsuz gelecek"), regex: "m[ea]y[ea]c[ea](k|ğ)" },
    ],
  },
  {
    id: "w-weekend",
    unit: "a2-u4",
    title: L("What did you do last weekend?", "ماذا فعلت في عطلة نهاية الأسبوع الماضية؟", "Geçen hafta sonu ne yaptın?"),
    prompt: L(
      "Write 4–6 sentences about last weekend: where you went, what you did and didn’t do, and how you felt.",
      "اكتب من 4 إلى 6 جمل عن عطلة نهاية الأسبوع الماضية: أين ذهبت، وماذا فعلت وما لم تفعله، وكيف كان شعورك.",
      "4–6 cümle: geçen hafta sonu nereye gittin, ne yaptın, ne yapmadın, nasıldın?",
    ),
    model: "Geçen hafta sonu arkadaşımla Eskişehir'e gittim. Odunpazarı'nı gezdik ve çiğ börek yedik. Müzeye gitmedik çünkü kapalıydı. Çok yorgundum ama çok mutluydum.",
    checks: [
      { id: "when", label: L("A past time (dün, geçen…, … önce)", "زمن ماضٍ (dün، geçen…، … önce)", "Geçmiş zaman ifadesi"), any: ["dün", "geçen", " önce"] },
      { id: "past", label: L("Verbs in the past (-dim, -tik…)", "أفعال بصيغة الماضي (‎-dim، ‎-tik…)", "-di'li geçmiş fiiller"), regex: "\\p{L}[dt][ıiuü](m|k|n|niz|nız|nuz|nüz)?\\b" },
      { id: "neg", label: L("Something you didn’t do (-medim / -madık…)", "شيء لم تفعله (‎-medim / ‎-madık…)", "Olumsuz geçmiş"), regex: "m[ea]d[ıi](m|k|n|niz|nız|ler|lar)?\\b" },
      { id: "was", label: L("How you were: -ydım / -dım (yorgundum, mutluydum…)", "كيف كنت: ‎-ydım / ‎-dım ‏(yorgundum، mutluydum…)", "Ek fiilin geçmişi"), regex: "(y[dt][ıiuü](m|k)|(gun|lu|lü|lı|li|sta|zgün)[dt][ıiuü](m|k))" },
    ],
  },
];

void dictation;
