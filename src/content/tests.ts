import { L, G, P, ROLE, arrange, choice, dialogue, dictation, fill, listenText, listenWord, suffix, translate, turkishChoice } from "./builders";
import { cpA2u1, cpA2u2, cpA2u3, cpA2u4, readingA2 } from "./tests-a2";
import { cpB1u1, cpB1u2, cpB1u3, cpB1u4, readingB1 } from "./tests-b1";
import { cpB2u1, cpB2u2, cpB2u3, cpB2u4, readingB2 } from "./tests-b2";
import { cpC1u1, cpC1u2, cpC1u3, cpC1u4, readingC1 } from "./tests-c1";
import { cpC2u1, cpC2u2, cpC2u3, cpC2u4, readingC2 } from "./tests-c2";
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
pl("b1-u1", { ...cpB1u1[1], id: "pl-28" });
pl("b1-u1", { ...cpB1u1[4], id: "pl-29" });
pl("b1-u2", { ...cpB1u2[1], id: "pl-30" });
pl("b1-u2", { ...cpB1u2[5], id: "pl-31" });
pl("b1-u3", { ...cpB1u3[2], id: "pl-32" });
pl("b1-u3", { ...cpB1u3[5], id: "pl-33" });
pl("b1-u4", { ...cpB1u4[1], id: "pl-34" });
pl("b1-u4", { ...cpB1u4[3], id: "pl-35" });
pl("b2-u1", { ...cpB2u1[1], id: "pl-36" });
pl("b2-u1", { ...cpB2u1[5], id: "pl-37" });
pl("b2-u2", { ...cpB2u2[1], id: "pl-38" });
pl("b2-u2", { ...cpB2u2[5], id: "pl-39" });
pl("b2-u3", { ...cpB2u3[1], id: "pl-40" });
pl("b2-u3", { ...cpB2u3[3], id: "pl-41" });
pl("b2-u4", { ...cpB2u4[4], id: "pl-42" });
pl("b2-u4", { ...cpB2u4[5], id: "pl-43" });
pl("c1-u1", { ...cpC1u1[0], id: "pl-44" });
pl("c1-u1", { ...cpC1u1[6], id: "pl-45" });
pl("c1-u2", { ...cpC1u2[1], id: "pl-46" });
pl("c1-u2", { ...cpC1u2[5], id: "pl-47" });
pl("c1-u3", { ...cpC1u3[3], id: "pl-48" });
pl("c1-u3", { ...cpC1u3[5], id: "pl-49" });
pl("c1-u4", { ...cpC1u4[0], id: "pl-50" });
pl("c1-u4", { ...cpC1u4[4], id: "pl-51" });
pl("c2-u1", { ...cpC2u1[1], id: "pl-52" });
pl("c2-u1", { ...cpC2u1[6], id: "pl-53" });
pl("c2-u2", { ...cpC2u2[4], id: "pl-54" });
pl("c2-u2", { ...cpC2u2[5], id: "pl-55" });
pl("c2-u3", { ...cpC2u3[3], id: "pl-56" });
pl("c2-u3", { ...cpC2u3[5], id: "pl-57" });
pl("c2-u4", { ...cpC2u4[3], id: "pl-58" });
pl("c2-u4", { ...cpC2u4[6], id: "pl-59" });

export const TESTS: Test[] = [
  {
    id: "placement",
    kind: "placement",
    title: L("Placement Test", "اختبار تحديد المستوى", "Seviye Belirleme Sınavı"),
    description: L(
      "Up to 59 questions from A1 to C2 that get harder. The test stops as soon as you miss a unit (below 75%), so beginners finish in a minute or two. Every unit you pass before that is unlocked — skip nothing you need, repeat nothing you know.",
      "حتى 59 سؤالًا من A1 إلى C2 تزداد صعوبة. يتوقّف الاختبار بمجرّد أن تتعثّر في وحدة (أقل من 75%)، فينهيه المبتدئ في دقيقة أو دقيقتين. وكل وحدة تنجح فيها قبل ذلك تُفتح لك — لا تتجاوز ما تحتاجه ولا تكرّر ما تعرفه.",
      "A1'den C2'ye giderek zorlaşan en fazla 59 soru. Bir ünitede %75'in altına düştüğün anda sınav biter; geçtiğin bütün üniteler açılır.",
    ),
    passMark: 0.75,
    minutes: 35,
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
      "Covers all four A1 units: vocabulary, grammar, listening, reading and writing. Pass with 80% to earn the “A1 Completed” badge and open the next level.",
      "يغطي وحدات A1 الأربع: المفردات والقواعد والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على وسام «إتمام A1» وتفتح المستوى التالي.",
      "Dört ünitenin tamamı. “A1 Tamamlandı” rozeti için %80.",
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
      "Covers all four A2 units: grammar, vocabulary, listening, reading and writing. Pass with 80% to earn the “A2 Completed” badge and open the next level.",
      "يغطي وحدات A2 الأربع: القواعد والمفردات والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على وسام «إتمام A2» وتفتح المستوى التالي.",
      "Dört A2 ünitesinin tamamı. “A2 Tamamlandı” rozeti için %80.",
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
  { id: "cp-b1-u1", kind: "checkpoint", unit: "b1-u1", level: "B1", title: L("Checkpoint: Trabzon", "نقطة تفتيش: طرابزون", "Kontrol Noktası: Trabzon"), description: L("-mIş, telling stories and hearsay. Pass with 70% to unlock Rize.", "‎-mIş ورواية القصص والأخبار المنقولة. انجح بنسبة 70% لفتح ريزه.", "Rize'yi açmak için %70."), passMark: 0.7, minutes: 8, exercises: cpB1u1 },
  { id: "cp-b1-u2", kind: "checkpoint", unit: "b1-u2", level: "B1", title: L("Checkpoint: Rize", "نقطة تفتيش: ريزه", "Kontrol Noktası: Rize"), description: L("Must, if, wishes and suggestions. Pass with 70% to unlock Amasra.", "الوجوب والشرط والأمنيات والاقتراحات. انجح بنسبة 70% لفتح أماسرا.", "Amasra'yı açmak için %70."), passMark: 0.7, minutes: 8, exercises: cpB1u2 },
  { id: "cp-b1-u3", kind: "checkpoint", unit: "b1-u3", level: "B1", title: L("Checkpoint: Amasra", "نقطة تفتيش: أماسرا", "Kontrol Noktası: Amasra"), description: L("Health, reasons, purposes and relative clauses. Pass with 70% to unlock Sinop.", "الصحة والأسباب والأغراض وجمل الصلة. انجح بنسبة 70% لفتح سينوب.", "Sinop'u açmak için %70."), passMark: 0.7, minutes: 8, exercises: cpB1u3 },
  { id: "cp-b1-u4", kind: "checkpoint", unit: "b1-u4", level: "B1", title: L("Checkpoint: Sinop", "نقطة تفتيش: سينوب", "Kontrol Noktası: Sinop"), description: L("Opinions, reported speech and converbs. Pass with 70% to unlock the B1 final exam.", "الآراء والكلام المنقول والأحوال الفعلية. انجح بنسبة 70% لفتح الاختبار النهائي لـ B1.", "B1 final sınavı için %70."), passMark: 0.7, minutes: 8, exercises: cpB1u4 },
  {
    id: "final-b1",
    kind: "final",
    level: "B1",
    title: L("B1 Final Examination", "الاختبار النهائي لمستوى B1", "B1 Final Sınavı"),
    description: L(
      "Covers all four B1 units: grammar, vocabulary, listening, reading and writing. Pass with 80% to earn the “B1 Completed” badge and open the next level.",
      "يغطي وحدات B1 الأربع: القواعد والمفردات والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على وسام «إتمام B1» وتفتح المستوى التالي.",
      "Dört B1 ünitesinin tamamı. “B1 Tamamlandı” rozeti için %80.",
    ),
    passMark: 0.8,
    minutes: 28,
    exercises: [cpB1u1[0], cpB1u1[2], cpB1u1[3], cpB1u1[7], cpB1u1[8], cpB1u2[0], cpB1u2[2], cpB1u2[3], cpB1u2[6], cpB1u2[8], cpB1u3[0], cpB1u3[1], cpB1u3[3], cpB1u3[4], cpB1u3[8], cpB1u4[0], cpB1u4[2], cpB1u4[4], cpB1u4[5], cpB1u4[8], readingB1[0], readingB1[3]],
  },
  {
    id: "reading-b1",
    kind: "reading",
    level: "B1",
    title: L("Reading Comprehension · B1", "الفهم القرائي · B1", "Okuduğunu Anlama · B1"),
    description: L("A Black Sea legend and a job advertisement, six questions.", "أسطورة من البحر الأسود وإعلان وظيفة، وستة أسئلة.", "Bir efsane ve bir iş ilanı, altı soru."),
    passMark: 0.7,
    minutes: 12,
    exercises: readingB1,
  },
  { id: "cp-b2-u1", kind: "checkpoint", unit: "b2-u1", level: "B2", title: L("Checkpoint: Gaziantep", "نقطة تفتيش: غازي عنتاب", "Kontrol Noktası: Gaziantep"), description: L("Passive, news language and causative. Pass with 70% to unlock Hatay.", "المبني للمجهول ولغة الأخبار والتعدية. انجح بنسبة 70% لفتح هاتاي.", "Hatay'ı açmak için %70."), passMark: 0.7, minutes: 9, exercises: cpB2u1 },
  { id: "cp-b2-u2", kind: "checkpoint", unit: "b2-u2", level: "B2", title: L("Checkpoint: Hatay", "نقطة تفتيش: هاتاي", "Kontrol Noktası: Hatay"), description: L("Concession, cause & effect and connectors. Pass with 70% to unlock Şanlıurfa.", "التنازل والسبب والنتيجة وأدوات الربط. انجح بنسبة 70% لفتح شانلي أورفا.", "Şanlıurfa'yı açmak için %70."), passMark: 0.7, minutes: 9, exercises: cpB2u2 },
  { id: "cp-b2-u3", kind: "checkpoint", unit: "b2-u3", level: "B2", title: L("Checkpoint: Şanlıurfa", "نقطة تفتيش: شانلي أورفا", "Kontrol Noktası: Şanlıurfa"), description: L("Unreal conditionals, the pluperfect and inference. Pass with 70% to unlock Mersin.", "الشرط غير الواقعي والماضي الأسبق والاستنتاج. انجح بنسبة 70% لفتح مرسين.", "Mersin'i açmak için %70."), passMark: 0.7, minutes: 9, exercises: cpB2u3 },
  { id: "cp-b2-u4", kind: "checkpoint", unit: "b2-u4", level: "B2", title: L("Checkpoint: Mersin", "نقطة تفتيش: مرسين", "Kontrol Noktası: Mersin"), description: L("Derivation, reflexive & reciprocal verbs and time clauses. Pass with 70% to unlock the B2 final exam.", "الاشتقاق والأفعال الانعكاسية وأفعال المشاركة وجمل الزمن. انجح بنسبة 70% لفتح الاختبار النهائي لـ B2.", "B2 final sınavı için %70."), passMark: 0.7, minutes: 9, exercises: cpB2u4 },
  {
    id: "final-b2",
    kind: "final",
    level: "B2",
    title: L("B2 Final Examination", "الاختبار النهائي لمستوى B2", "B2 Final Sınavı"),
    description: L(
      "Covers all four B2 units: grammar, vocabulary, listening, reading and writing. Pass with 80% to earn the “B2 Completed” badge and open the next level.",
      "يغطي وحدات B2 الأربع: القواعد والمفردات والاستماع والقراءة والكتابة. انجح بنسبة 80% لتحصل على وسام «إتمام B2» وتفتح المستوى التالي.",
      "Dört B2 ünitesinin tamamı. “B2 Tamamlandı” rozeti için %80.",
    ),
    passMark: 0.8,
    minutes: 30,
    exercises: [cpB2u1[0], cpB2u1[2], cpB2u1[4], cpB2u1[7], cpB2u1[8], cpB2u2[0], cpB2u2[2], cpB2u2[3], cpB2u2[6], cpB2u2[8], cpB2u3[0], cpB2u3[2], cpB2u3[4], cpB2u3[6], cpB2u3[8], cpB2u4[0], cpB2u4[1], cpB2u4[3], cpB2u4[6], cpB2u4[8], readingB2[1], readingB2[3]],
  },
  {
    id: "reading-b2",
    kind: "reading",
    level: "B2",
    title: L("Reading Comprehension · B2", "الفهم القرائي · B2", "Okuduğunu Anlama · B2"),
    description: L("A museum text and a newspaper column, six questions.", "نصّ عن متحف ومقال صحفي، وستة أسئلة.", "Bir müze metni ve bir köşe yazısı, altı soru."),
    passMark: 0.7,
    minutes: 14,
    exercises: readingB2,
  },
  { id: "cp-c1-u1", kind: "checkpoint", unit: "c1-u1", level: "C1", title: L("Checkpoint: Konya", "نقطة تفتيش: قونية", "Kontrol Noktası: Konya"), description: L("Idioms, proverbs and ki. Pass with 70% to unlock Mardin.", "التعابير الاصطلاحية والأمثال وki. انجح بنسبة 70% لفتح ماردين.", "Mardin'i açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC1u1 },
  { id: "cp-c1-u2", kind: "checkpoint", unit: "c1-u2", level: "C1", title: L("Checkpoint: Mardin", "نقطة تفتيش: ماردين", "Kontrol Noktası: Mardin"), description: L("Academic Turkish, describing data and nominalization. Pass with 70% to unlock Edirne.", "التركية الأكاديمية ووصف البيانات والتسمية. انجح بنسبة 70% لفتح أدرنة.", "Edirne'yi açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC1u2 },
  { id: "cp-c1-u3", kind: "checkpoint", unit: "c1-u3", level: "C1", title: L("Checkpoint: Edirne", "نقطة تفتيش: أدرنة", "Kontrol Noktası: Edirne"), description: L("Business Turkish, emphasis and modality. Pass with 70% to unlock Çanakkale.", "تركية الأعمال والتوكيد والصيغ الاحتمالية. انجح بنسبة 70% لفتح جناق قلعة.", "Çanakkale'yi açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC1u3 },
  { id: "cp-c1-u4", kind: "checkpoint", unit: "c1-u4", level: "C1", title: L("Checkpoint: Çanakkale", "نقطة تفتيش: جناق قلعة", "Kontrol Noktası: Çanakkale"), description: L("Literary narrative, register and essay writing. Pass with 70% to unlock the C1 final exam.", "السرد الأدبي والمستويات اللغوية وكتابة المقالة. انجح بنسبة 70% لفتح الاختبار النهائي لـ C1.", "C1 final sınavı için %70."), passMark: 0.7, minutes: 10, exercises: cpC1u4 },
  {
    id: "final-c1",
    kind: "final",
    level: "C1",
    title: L("C1 Final Examination", "الاختبار النهائي لمستوى C1", "C1 Final Sınavı"),
    description: L(
      "Covers all four C1 units: idioms, academic and business Turkish, style and literature. Pass with 80% to earn the “C1 Completed” badge and open the next level.",
      "يغطي وحدات C1 الأربع: التعابير الاصطلاحية والتركية الأكاديمية والتجارية والأسلوب والأدب. انجح بنسبة 80% لتحصل على وسام «إتمام C1» وتفتح المستوى التالي.",
      "Dört C1 ünitesinin tamamı. “C1 Tamamlandı” rozeti için %80.",
    ),
    passMark: 0.8,
    minutes: 32,
    exercises: [cpC1u1[1], cpC1u1[3], cpC1u1[4], cpC1u1[5], cpC1u1[8], cpC1u2[0], cpC1u2[2], cpC1u2[3], cpC1u2[6], cpC1u2[8], cpC1u3[0], cpC1u3[2], cpC1u3[4], cpC1u3[6], cpC1u3[8], cpC1u4[1], cpC1u4[2], cpC1u4[3], cpC1u4[6], cpC1u4[8], readingC1[1], readingC1[4]],
  },
  {
    id: "reading-c1",
    kind: "reading",
    level: "C1",
    title: L("Reading Comprehension · C1", "الفهم القرائي · C1", "Okuduğunu Anlama · C1"),
    description: L("A text on Rumi and a research report, six questions.", "نصّ عن مولانا الرومي وتقرير بحثي، وستة أسئلة.", "Mevlânâ üzerine bir metin ve bir araştırma raporu, altı soru."),
    passMark: 0.7,
    minutes: 15,
    exercises: readingC1,
  },
  { id: "cp-c2-u1", kind: "checkpoint", unit: "c2-u1", level: "C2", title: L("Checkpoint: Topkapı", "نقطة تفتيش: طوب قابي", "Kontrol Noktası: Topkapı"), description: L("The Ottoman layer, false friends and legal language. Pass with 70% to unlock Akşehir.", "الطبقة العثمانية والأصدقاء المخادعون ولغة القانون. انجح بنسبة 70% لفتح آق شهر.", "Akşehir'i açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC2u1 },
  { id: "cp-c2-u2", kind: "checkpoint", unit: "c2-u2", level: "C2", title: L("Checkpoint: Akşehir", "نقطة تفتيش: آق شهر", "Kontrol Noktası: Akşehir"), description: L("Humour, colloquial speech and pragmatics. Pass with 70% to unlock Kars.", "الفكاهة والكلام العامّي والتداولية. انجح بنسبة 70% لفتح قارص.", "Kars'ı açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC2u2 },
  { id: "cp-c2-u3", kind: "checkpoint", unit: "c2-u3", level: "C2", title: L("Checkpoint: Kars", "نقطة تفتيش: قارص", "Kontrol Noktası: Kars"), description: L("Dialects, advanced morphology and media rhetoric. Pass with 70% to unlock Galata.", "اللهجات والصرف المتقدّم وخطاب الإعلام. انجح بنسبة 70% لفتح غلطة.", "Galata'yı açmak için %70."), passMark: 0.7, minutes: 10, exercises: cpC2u3 },
  { id: "cp-c2-u4", kind: "checkpoint", unit: "c2-u4", level: "C2", title: L("Checkpoint: Galata", "نقطة تفتيش: غلطة", "Kontrol Noktası: Galata"), description: L("Poetry, stylistics and integrated skills. Pass with 70% to unlock the C2 final exam.", "الشعر والأسلوبية والمهارات المتكاملة. انجح بنسبة 70% لفتح الاختبار النهائي لـ C2.", "C2 final sınavı için %70."), passMark: 0.7, minutes: 10, exercises: cpC2u4 },
  {
    id: "final-c2",
    kind: "final",
    level: "C2",
    title: L("C2 Final Examination", "الاختبار النهائي لمستوى C2", "C2 Final Sınavı"),
    description: L(
      "The last exam of the course: all four C2 units — heritage, humour, variation and style. Pass with 80% to complete the course from A0 to C2.",
      "الاختبار الأخير في الدورة: وحدات C2 الأربع — الإرث والفكاهة والتنوّع والأسلوب. انجح بنسبة 80% لتُتمّ الدورة من A0 إلى C2.",
      "Kursun son sınavı: dört C2 ünitesi. A0'dan C2'ye kursu tamamlamak için %80.",
    ),
    passMark: 0.8,
    minutes: 35,
    exercises: [cpC2u1[0], cpC2u1[3], cpC2u1[5], cpC2u1[7], cpC2u1[8], cpC2u2[0], cpC2u2[1], cpC2u2[2], cpC2u2[6], cpC2u2[8], cpC2u3[0], cpC2u3[2], cpC2u3[4], cpC2u3[6], cpC2u3[8], cpC2u4[0], cpC2u4[2], cpC2u4[4], cpC2u4[5], cpC2u4[8], readingC2[2], readingC2[5]],
  },
  {
    id: "reading-c2",
    kind: "reading",
    level: "C2",
    title: L("Reading Comprehension · C2", "الفهم القرائي · C2", "Okuduğunu Anlama · C2"),
    description: L("An archive text and an opinion column, six questions.", "نصّ عن الأرشيف وعمود رأي، وستة أسئلة.", "Bir arşiv metni ve bir köşe yazısı, altı soru."),
    passMark: 0.7,
    minutes: 15,
    exercises: readingC2,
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
    minWords: 10,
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
      { id: "nat", label: L("Nationality with -li/-lı/-lu/-lü or Türk/Arap…", "جنسية بـ ‎-li أو Türk/Arap…", "Milliyet"), regex: "(l[iıuü]y[iıuü]m|türküm|arabım|ingilizim|almanım|l[iıuü](?!\\p{L}))" },
      { id: "be", label: L("A “to be” ending (…yim, …um, …im)", "لاحقة كينونة (…yim، …um، …im)", "Ek fiil (-im)"), regex: "\\w(y?[iıuü]m)(?!\\p{L})" },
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
      { id: "loc", label: L("A place with -de/-da/-te/-ta", "مكان بـ ‎-de/-da/-te/-ta", "-de/-da eki"), regex: "\\w{2,}(d|t)(e|a)(y[iıuü]m)?(?!\\p{L})" },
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
      { id: "past", label: L("Verbs in the past (-dim, -tik…)", "أفعال بصيغة الماضي (‎-dim، ‎-tik…)", "-di'li geçmiş fiiller"), regex: "\\p{L}[dt][ıiuü](m|k|n|niz|nız|nuz|nüz)?(?!\\p{L})" },
      { id: "neg", label: L("Something you didn’t do (-medim / -madık…)", "شيء لم تفعله (‎-medim / ‎-madık…)", "Olumsuz geçmiş"), regex: "m[ea]d[ıi](m|k|n|niz|nız|ler|lar)?(?!\\p{L})" },
      { id: "was", label: L("How you were: -ydım / -dım (yorgundum, mutluydum…)", "كيف كنت: ‎-ydım / ‎-dım ‏(yorgundum، mutluydum…)", "Ek fiilin geçmişi"), regex: "(y[dt][ıiuü](m|k)|(gun|lu|lü|lı|li|sta|zgün)[dt][ıiuü](m|k))" },
    ],
  },
  {
    id: "w-legend",
    unit: "b1-u1",
    title: L("Tell a story you heard", "احكِ قصة سمعتها", "Duyduğun bir hikâyeyi anlat"),
    prompt: L(
      "Write 5–7 sentences: tell a legend, a family story or something that happened to someone you know. Use -mIş for what you heard, set the scene with -iyordu, and link events (birden, sonra, -ken…).",
      "اكتب من 5 إلى 7 جمل: احكِ أسطورة أو قصة عائلية أو شيئًا حدث لشخص تعرفه. استخدم ‎-mIş لما سمعتَه، وارسم الخلفية بـ ‎-iyordu، واربط الأحداث (birden وsonra و‎-ken…).",
      "5–7 cümle: bir efsane ya da duyduğun bir olay. -mIş, -iyordu, birden, sonra, -ken kullan.",
    ),
    model: "Dedem gençken Halep'te bir fırında çalışıyormuş. Bir gün ekmek yaparken birden dükkâna bir kadın girmiş. Kadın çok yorgunmuş ve parası yokmuş. Dedem ona ekmek vermiş. Meğer o kadın babaannemin annesiymiş! Birkaç ay sonra dedemle babaannem evlenmişler.",
    checks: [
      { id: "mis", label: L("Verbs with -mIş (gelmiş, varmış…)", "أفعال بـ ‎-mIş ‏(gelmiş، varmış…)", "-mIş'lı fiiller"), regex: "\\p{L}m[ıiuü]ş" },
      { id: "yordu", label: L("A background verb in -iyordu", "فعل خلفية بـ ‎-iyordu", "-iyordu"), regex: "yor(d|m)[uı]" },
      { id: "link", label: L("A linking word (birden, sonra, önce, sonunda, meğer)", "كلمة ربط (birden، sonra، önce، sonunda، meğer)", "Bağlayıcı kelime"), any: ["birden", "sonra", "önce", "sonunda", "meğer", "o gün"] },
      { id: "ken", label: L("A “while” clause with -ken", "جملة «بينما» بـ ‎-ken", "-ken"), regex: "\\p{L}ken(?!\\p{L})" },
    ],
  },
  {
    id: "w-opinion",
    unit: "b1-u4",
    title: L("Your opinion: tourism in small towns", "رأيك: السياحة في البلدات الصغيرة", "Görüşün: küçük şehirlerde turizm"),
    prompt: L(
      "Write 5–7 sentences: is tourism good for small towns like Sinop? Give your opinion, one argument for and one against, use “I think that…” and finish with a suggestion.",
      "اكتب من 5 إلى 7 جمل: هل السياحة مفيدة للبلدات الصغيرة مثل سينوب؟ أبدِ رأيك واذكر حجة مؤيدة وأخرى معارضة، واستخدم «أظنّ أنّ…»، واختم باقتراح.",
      "5–7 cümle: turizm küçük şehirler için iyi mi? Görüş, artı, eksi ve bir öneri.",
    ),
    model: "Bence turizm küçük şehirler için hem iyi hem kötü. Turizmin insanlara iş verdiğini düşünüyorum. Ama çok fazla turist gelirse doğa zarar görür. Ayrıca fiyatlar artıyor. Belediye küçük oteller yapmalı ve plajları temiz tutmalı.",
    checks: [
      { id: "op", label: L("An opinion phrase (bence, bana göre, düşünüyorum)", "عبارة رأي (bence، bana göre، düşünüyorum)", "Görüş ifadesi"), any: ["bence", "bana göre", "düşünüyorum", "sanıyorum", "inanıyorum"] },
      { id: "clause", label: L("A “that…” clause (-DIğInI / -(y)AcAğInI)", "جملة «أنّ…» ‏(‎-DIğInI / ‎-(y)AcAğInI)", "-DIğInI / -(y)AcAğInI"), regex: "([dt][ıiuü]ğ|[ea]c[ea]ğ)[ıiuü]n[ıiuü]" },
      { id: "contrast", label: L("A contrast or addition (ama, ancak, ayrıca, çünkü)", "تضاد أو إضافة (ama، ancak، ayrıca، çünkü)", "ama, ayrıca, çünkü"), any: ["ama ", "ancak", "ayrıca", "çünkü", "fakat"] },
      { id: "if", label: L("A condition (-(I)rsA: gelirse, olursa…)", "شرط (‎-(I)rsA: gelirse، olursa…)", "Şart (-sA)"), regex: "\\p{L}[rz]s[ea](m|n|k|n[ıi]z)?(?!\\p{L})" },
      { id: "must", label: L("A suggestion with -mAlI or -mAsI gerek", "اقتراح بـ ‎-mAlI أو ‎-mAsI gerek", "-mAlI / gerek"), regex: "(m[ea]l[ıi]|m[ea]s[ıi] (gerek|lazım))" },
    ],
  },
  {
    id: "w-process",
    unit: "b2-u1",
    title: L("Describe how something is made", "صف كيف يُصنع شيء ما", "Bir şeyin nasıl yapıldığını anlat"),
    prompt: L(
      "Write 5–7 sentences: explain how a dish or product from your country is made. Use the passive (yapılır, pişirilir…), order the steps (önce, sonra, en sonunda) and add one formal fact with -mIştIr or -DIr.",
      "اكتب من 5 إلى 7 جمل: اشرح كيف يُصنع طبق أو منتَج من بلدك. استخدم المبني للمجهول (yapılır وpişirilir…)، ورتّب الخطوات (önce وsonra وen sonunda)، وأضف معلومة رسمية بـ ‎-mIştIr أو ‎-DIr.",
      "5–7 cümle: bir yemeğin ya da ürünün yapılışı. Edilgen, sıralama ve -mIştIr / -DIr.",
    ),
    model: "Halep'te kibbe nasıl yapılır? Önce bulgur suda bekletilir. Sonra et ve soğan ince ince kıyılır. Bulgur ve et karıştırılır, içine ceviz konur. En sonunda kibbeler yağda kızartılır. Bu yemek yüzyıllardır Halep'te yapılmaktadır ve bayram sofralarının vazgeçilmezidir.",
    checks: [
      { id: "pass", label: L("At least one passive verb (-Il / -In / -n + tense)", "فعل مبني للمجهول واحد على الأقل", "Edilgen fiil"), regex: "\\p{L}([ıiuü]l|[ıiuü]n)(ır|ir|ur|ür|ı|i|u|ü|d|m[ae]kt)" },
      { id: "seq", label: L("Sequence words (önce, sonra, en sonunda)", "كلمات الترتيب (önce، sonra، en sonunda)", "Sıralama"), any: ["önce", "sonra", "en sonunda", "ardından"] },
      { id: "formal", label: L("A formal ending: -mAktAdIr, -mIştIr or -DIr", "خاتمة رسمية: ‎-mAktAdIr أو ‎-mIştIr أو ‎-DIr", "-mAktAdIr / -mIştIr / -DIr"), regex: "(m[ae]kt[ae]d[ıi]r|m[ıiuü]şt[ıiuü]r|[dt][ıiuü]r(?!\\p{L}))" },
    ],
  },
  {
    id: "w-argument",
    unit: "b2-u2",
    title: L("For and against: a short essay", "مع وضد: مقال قصير", "Artı ve eksi: kısa deneme"),
    prompt: L(
      "Write 6–8 sentences on: “Should cars be banned from city centres?” Present both sides with connectors (bir yandan … öte yandan, üstelik, oysa), give a reason with -DIğI için or sayesinde/yüzünden, include a concession (rağmen / -DIğI hâlde) and finish with özetle or sonuç olarak.",
      "اكتب من 6 إلى 8 جمل في موضوع: «هل يجب منع السيارات من مراكز المدن؟» اعرض الجانبين بأدوات الربط (bir yandan … öte yandan وüstelik وoysa)، واذكر سببًا بـ ‎-DIğI için أو sayesinde/yüzünden، وأدرج تنازلًا (rağmen / ‎-DIğI hâlde)، واختم بـ özetle أو sonuç olarak.",
      "6–8 cümle: Şehir merkezlerinde araba yasaklanmalı mı? Bağlaçlar, sebep, karşıtlık ve sonuç.",
    ),
    model: "Şehir merkezlerinde araba yasaklanmalı mı? Bir yandan arabalar hayatı kolaylaştırıyor; öte yandan hava kirliliğine neden oluyor. Üstelik trafik yüzünden insanlar çok vakit kaybediyor. Bazı esnaf müşterilerin azalacağından korkuyor; oysa yaya bölgeleri sayesinde dükkânlara daha çok insan geliyor. Toplu taşıma pahalı olmasına rağmen bence daha akıllıca. Özetle, şehir merkezleri insanlar içindir, arabalar için değil.",
    checks: [
      { id: "conn", label: L("Two connectors (üstelik, oysa, ayrıca, öte yandan, ancak)", "رابطان (üstelik، oysa، ayrıca، öte yandan، ancak)", "Bağlaçlar"), any: ["üstelik", "oysa", "ayrıca", "öte yandan", "ancak", "bunun yanı sıra"] },
      { id: "cause", label: L("A cause (-DIğI için, sayesinde, yüzünden, nedeniyle)", "سبب (‎-DIğI için، sayesinde، yüzünden، nedeniyle)", "Sebep"), any: ["için", "sayesinde", "yüzünden", "nedeniyle", "dolayı"] },
      { id: "conc", label: L("A concession (rağmen, hâlde, yine de)", "تنازل (rağmen، hâlde، yine de)", "Karşıtlık"), any: ["rağmen", "hâlde", "halde", "yine de", "bile"] },
      { id: "end", label: L("A conclusion (özetle, sonuç olarak, kısacası)", "خاتمة (özetle، sonuç olarak، kısacası)", "Sonuç"), any: ["özetle", "sonuç olarak", "kısacası"] },
    ],
  },
  {
    id: "w-whatif",
    unit: "b2-u3",
    title: L("If I could live another life…", "لو عشت حياة أخرى…", "Başka bir hayat yaşasaydım…"),
    prompt: L(
      "Write 5–7 sentences: imagine a different life. What would you do if you were rich, or had been born somewhere else? Use -sA / -sAydI with -(I)rdI, one keşke and one -mIştI.",
      "اكتب من 5 إلى 7 جمل: تخيّل حياة مختلفة. ماذا كنت ستفعل لو كنت غنيًّا أو وُلدت في مكان آخر؟ استخدم ‎-sA / ‎-sAydI مع ‎-(I)rdI، وkeşke مرة، و‎-mIştI مرة.",
      "5–7 cümle: farklı bir hayat hayal et. -sA / -sAydI … -rdI, keşke ve -mIştI kullan.",
    ),
    model: "Zengin olsam dünyanın bütün müzelerini gezerdim. Gençken müzik okusaydım belki bir orkestrada çalardım. Ama babam o yıl hastalanmıştı ve ben çalışmak zorunda kaldım. Keşke o zaman bir enstrüman öğrenseydim. Yine de pişman değilim, çünkü hayatımı seviyorum.",
    checks: [
      { id: "cond", label: L("An unreal if-clause (-sA / -sAydI)", "شرط غير واقعي (‎-sA / ‎-sAydI)", "-sA / -sAydI"), regex: "\\p{L}s[ae](yd[ıi])?(m|n|k|n[ıi]z)?(?!\\p{L})" },
      { id: "would", label: L("A “would” verb (-(I)rdI / -mAzdI)", "فعل «لـ…» (‎-(I)rdI / ‎-mAzdI)", "-(I)rdI"), regex: "[rz]d[ıiuü](m|n|k|n[ıiuü]z)?(?!\\p{L})" },
      { id: "keske", label: L("keşke (I wish)", "keşke (ليت)", "keşke"), any: ["keşke"] },
      { id: "plup", label: L("A pluperfect -mIştI", "ماضٍ أسبق ‎-mIştI", "-mIştI"), regex: "m[ıiuü]şt[ıiuü]" },
    ],
  },
  {
    id: "w-data",
    unit: "c1-u2",
    title: L("Describe a trend", "صف اتجاهًا", "Bir eğilimi yorumla"),
    prompt: L(
      "Write 5–7 sentences in academic style describing a change (e.g. tourism, internet use or population in your city over ten years). Use a verb of change (arttı, azaldı, iki katına çıktı), a formal ending (-mAktAdIr / -mIştIr / -DIr), a nominalized clause (-mAsI / -DIğI) and a cautious interpretation (olabilir, muhtemelen, söylenebilir).",
      "اكتب من 5 إلى 7 جمل بأسلوب أكاديمي تصف تغيّرًا (مثل السياحة أو استخدام الإنترنت أو السكّان في مدينتك خلال عشر سنوات). استخدم فعل تغيّر (arttı وazaldı وiki katına çıktı)، وخاتمة رسمية (‎-mAktAdIr / ‎-mIştIr / ‎-DIr)، وجملة محوّلة إلى اسم (‎-mAsI / ‎-DIğI)، وتفسيرًا حذرًا (olabilir وmuhtemelen وsöylenebilir).",
      "5–7 cümle, akademik üslup: bir değişimi anlat. Değişim fiili, resmî ek, adlaştırma ve temkinli yorum.",
    ),
    model: "Son on yılda Amman'daki internet kullanıcılarının sayısı iki katına çıkmıştır. Özellikle 2020'den sonra belirgin bir artış görülmektedir. Bu artışın temel nedeni salgın döneminde uzaktan çalışmanın yaygınlaşması olabilir. Öte yandan gazete okuma oranı aynı dönemde yarı yarıya azalmıştır. Verilere bakıldığında dijitalleşmenin gelecekte de süreceği söylenebilir.",
    checks: [
      { id: "change", label: L("A verb of change (art-, azal-, düş-, yüksel-, iki katına)", "فعل تغيّر (art- وazal- وdüş- وyüksel- وiki katına)", "Değişim fiili"), any: ["arttı", "artış", "artm", "azal", "düş", "yüksel", "iki katına", "geril"] },
      { id: "formal", label: L("A formal ending: -mAktAdIr, -mIştIr or -DIr", "خاتمة رسمية: ‎-mAktAdIr أو ‎-mIştIr أو ‎-DIr", "-mAktAdIr / -mIştIr / -DIr"), regex: "(m[ae]kt[ae]d[ıi]r|m[ıiuü]şt[ıiuü]r|[dt][ıiuü]r(?!\\p{L}))" },
      { id: "nom", label: L("A nominalized clause (-mAsI / -DIğI / -(y)AcAğI)", "جملة محوّلة إلى اسم (‎-mAsI / ‎-DIğI / ‎-(y)AcAğI)", "Adlaştırma"), regex: "(m[ae]s[ıi]|[dt][ıiuü]ğ[ıiuü]|[ae]c[ae]ğ[ıi])" },
      { id: "hedge", label: L("A cautious claim (olabilir, muhtemelen, söylenebilir)", "ادّعاء حذر (olabilir وmuhtemelen وsöylenebilir)", "Temkinli yorum"), any: ["olabilir", "muhtemelen", "söylenebilir", "görünmektedir", "düşünülmektedir"] },
    ],
  },
  {
    id: "w-email",
    unit: "c1-u3",
    title: L("A formal business e-mail", "رسالة عمل رسمية", "Resmî iş e-postası"),
    prompt: L(
      "Write a formal e-mail (5–8 sentences) to a supplier: your order arrived late and incomplete. Open with Sayın …, refer to the attachment (ekte), make a polite but firm request (-mAnIzI rica ederim), state a condition (-DIğI takdirde / -sA) and close with Saygılarımla.",
      "اكتب رسالة رسمية (5–8 جمل) إلى مورّد: وصل طلبك متأخّرًا وناقصًا. افتتح بـ Sayın …، وأشر إلى المرفق (ekte)، وقدّم طلبًا مهذّبًا لكن حازمًا (‎-mAnIzI rica ederim)، واذكر شرطًا (‎-DIğI takdirde / ‎-sA)، واختم بـ Saygılarımla.",
      "Tedarikçiye resmî e-posta: Sayın, ekte, rica ederim, şart ve Saygılarımla.",
    ),
    model: "Sayın Demir,\n12 Mart tarihli siparişimiz ancak dün elimize ulaşmıştır ve on koliden üçü eksiktir. Teslim belgesinin fotoğrafı ekte bilgilerinize sunulmuştur. Eksik ürünlerin en geç cuma gününe kadar gönderilmesini rica ederim. Bu tarihe kadar gönderilmediği takdirde sözleşmemizi gözden geçirmek zorunda kalacağız. Anlayışınız için teşekkür ederiz.\nSaygılarımla,\nLeyla Haddad",
    checks: [
      { id: "open", label: L("A formal opening (Sayın …)", "افتتاحية رسمية (Sayın …)", "Sayın"), any: ["sayın"] },
      { id: "ek", label: L("A reference to the attachment (ekte / ek olarak)", "إشارة إلى المرفق (ekte / ek olarak)", "ekte"), any: ["ekte", "ek olarak", "ekli"] },
      { id: "rica", label: L("A polite request (rica ederim / rica ederiz)", "طلب مهذّب (rica ederim / rica ederiz)", "rica"), any: ["rica eder"] },
      { id: "cond", label: L("A condition (takdirde, -sA, aksi hâlde)", "شرط (takdirde و‎-sA وaksi hâlde)", "Şart"), regex: "(takdirde|aksi h[aâ]lde|\\p{L}s[ae](k|n[ıi]z|m)?(?!\\p{L}))" },
      { id: "close", label: L("A formal closing (Saygılarımla)", "خاتمة رسمية (Saygılarımla)", "Saygılarımla"), any: ["saygılarımla", "saygılarımızla"] },
    ],
  },
  {
    id: "w-essay",
    unit: "c1-u4",
    title: L("An argumentative essay", "مقالة حِجاجية", "Tartışmacı deneme"),
    prompt: L(
      "Write an essay of at least 8 sentences: “Should tourists be allowed to visit historic battlefields and holy places freely?” Include a thesis (Bu yazıda … savunacağım), an example (örneğin), a counter-argument (bazıları … öne sürer / iddia eder) with your answer (ancak), and a conclusion (sonuç olarak / tüm bu nedenlerle).",
      "اكتب مقالة من 8 جمل على الأقل: «هل يجب السماح للسيّاح بزيارة ساحات المعارك التاريخية والأماكن المقدّسة بحرّية؟» ضمّنها أطروحة (Bu yazıda … savunacağım)، ومثالًا (örneğin)، ورأيًا مخالفًا (bazıları … öne sürer / iddia eder) مع ردّك (ancak)، وخاتمة (sonuç olarak / tüm bu nedenlerle).",
      "En az 8 cümlelik deneme: tez, örnek, karşı görüş ve cevabı, sonuç.",
    ),
    model: "Tarihî savaş alanları ve kutsal mekânlar her yıl milyonlarca turisti ağırlıyor. Bu yazıda, bu yerlerin ziyarete açık olması gerektiğini, ancak kurallara uyulmasının şart olduğunu savunacağım. Her şeyden önce, bu mekânlar geçmişi anlamamıza yardım eder. Örneğin, Gelibolu'yu gezen bir öğrenci savaşın bedelini kitaplardan daha iyi kavrar. Bazıları, kalabalık turist gruplarının bu yerlerin ruhunu bozduğunu öne sürer. Bu görüş tamamen haksız değildir; ancak çözüm yasaklamak değil, ziyaretleri düzenlemektir. Ziyaretçi sayısı sınırlanabilir ve rehberler eğitilebilir. Sonuç olarak, saygılı bir turizm hem geçmişi korur hem de gelecek nesillere ders verir.",
    checks: [
      { id: "thesis", label: L("A thesis statement (savunacağım / tartışacağım / düşünüyorum)", "جملة أطروحة (savunacağım / tartışacağım / düşünüyorum)", "Tez cümlesi"), any: ["savunacağım", "tartışacağım", "ele alacağım", "düşünüyorum", "inanıyorum"] },
      { id: "ex", label: L("An example (örneğin, söz gelimi, mesela)", "مثال (örneğin وsöz gelimi وmesela)", "Örnek"), any: ["örneğin", "söz gelimi", "sözgelimi", "mesela", "örnek olarak"] },
      { id: "counter", label: L("A counter-argument (öne sürer, iddia eder, bazıları)", "رأي مخالف (öne sürer وiddia eder وbazıları)", "Karşı görüş"), any: ["öne sür", "iddia ed", "bazıları", "bazı insanlar", "eleştirmenler"] },
      { id: "answer", label: L("An answer to it (ancak, oysa, yine de, buna rağmen)", "ردّ عليه (ancak وoysa وyine de وbuna rağmen)", "Karşı görüşe cevap"), any: ["ancak", "oysa", "yine de", "buna rağmen", "fakat"] },
      { id: "end", label: L("A conclusion (sonuç olarak, tüm bu nedenlerle, kısacası)", "خاتمة (sonuç olarak وtüm bu nedenlerle وkısacası)", "Sonuç"), any: ["sonuç olarak", "tüm bu nedenlerle", "kısacası", "özetle"] },
      { id: "len", label: L("At least 8 sentences", "8 جمل على الأقل", "En az 8 cümle"), regex: "(?:[^.!?]*\\p{L}[^.!?]*[.!?]+){8}" },
    ],
  },
  {
    id: "w-paraphrase",
    unit: "c2-u1",
    title: L("From legal to plain Turkish", "من التركية القانونية إلى البسيطة", "Hukuk dilinden sade Türkçeye"),
    prompt: L(
      "Rewrite this lease clause in plain Turkish (4–6 sentences), as if explaining it to a friend: “İşbu sözleşme kapsamında kiracı, kira bedelini her ayın ilk beş günü içinde banka hesabına yatırmak suretiyle ödemekle yükümlüdür. Kira bedelinin iki ay üst üste ödenmediği takdirde kiraya veren sözleşmeyi feshetme hakkına sahiptir.” Use -sA (instead of -DIğI takdirde), -mAk zorunda / -mAlI, and explain at least one legal word.",
      "أعد كتابة بند عقد الإيجار هذا بتركية بسيطة (4–6 جمل) كأنك تشرحه لصديق: «İşbu sözleşme kapsamında kiracı, kira bedelini her ayın ilk beş günü içinde banka hesabına yatırmak suretiyle ödemekle yükümlüdür. Kira bedelinin iki ay üst üste ödenmediği takdirde kiraya veren sözleşmeyi feshetme hakkına sahiptir.» استعمل ‎-sA (بدل ‎-DIğI takdirde) و‎-mAk zorunda / ‎-mAlI، واشرح مصطلحًا قانونيًّا واحدًا على الأقل.",
      "Kira maddesini sade Türkçeyle 4–6 cümlede anlat: -sA, -mAk zorunda / -mAlI, bir terimi açıkla.",
    ),
    model: "Kısacası bu madde şunu söylüyor: Kiracı kirayı her ayın ilk beş gününde ödemek zorunda. Parayı elden değil, banka hesabına yatırmalı. Eğer iki ay üst üste kirayı ödemezse ev sahibi sözleşmeyi bitirebilir. Buradaki “feshetmek” kelimesi, sözleşmeyi iptal etmek yani sona erdirmek demek.",
    checks: [
      { id: "if", label: L("A plain condition with -sA (ödemezse, olursa…)", "شرط بسيط بـ ‎-sA (ödemezse وolursa…)", "-sA ile şart"), regex: "\\p{L}(m[ae])?(r|z)?s[ae](\\s|(?!\\p{L})|,|$)" },
      { id: "must", label: L("Obligation with -mAk zorunda or -mAlI", "الإلزام بـ ‎-mAk zorunda أو ‎-mAlI", "-mAk zorunda / -mAlI"), regex: "(zorunda|m[ea]l[ıi])" },
      { id: "explain", label: L("An explanation (yani, demek, anlamına gelir)", "شرح (yani وdemek وanlamına gelir)", "Açıklama"), any: ["yani", "demek", "anlamına gel", "kısacası"] },
      { id: "plain", label: L("No legal formulas (no işbu, suretiyle, takdirde)", "بلا صيغ قانونية (لا işbu ولا suretiyle ولا takdirde)", "Hukuk kalıbı yok"), regex: "^(?![\\s\\S]*(işbu|suretiyle|takdirde))[\\s\\S]+$" },
    ],
  },
  {
    id: "w-anecdote",
    unit: "c2-u2",
    title: L("Tell a fıkra", "احكِ نادرة", "Bir fıkra anlat"),
    prompt: L(
      "Retell a Nasreddin Hoca anecdote (or a funny story you know) in 6–8 sentences. Use the narrative -mIş (almış, demiş), direct speech with “…” demiş, at least one converb (-(y)ArAk / -Ip / -(y)IncA) and finish with the punchline.",
      "أعد رواية نادرة لنصر الدين خوجة (أو قصّة طريفة تعرفها) في 6–8 جمل. استعمل ‎-mIş السردية (almış وdemiş)، والكلام المباشر مع «…» demiş، وحالًا واحدًا على الأقل (‎-(y)ArAk / ‎-Ip / ‎-(y)IncA)، واختم بالقفلة.",
      "Bir Nasreddin Hoca fıkrasını 6–8 cümlede anlat: -mIş, “…” demiş, zarf-fiil ve nükte.",
    ),
    model: "Bir gün Nasreddin Hoca bir düğüne eski elbiseleriyle gitmiş. Kimse ona yer göstermemiş, yemek de vermemiş. Hoca hemen evine dönüp en güzel kürkünü giymiş. Düğüne tekrar gelince herkes ayağa kalkmış ve onu baş köşeye oturtmuş. Yemek gelince Hoca kürkünün yenini çorbaya batırarak “Ye kürküm ye!” demiş. Şaşıran misafirler sebebini sorunca Hoca gülümseyerek cevap vermiş: “Bu ikram bana değil, kürke yapıldı; yemeği de o yesin!”",
    checks: [
      { id: "mis", label: L("Narrative -mIş (at least once)", "‎-mIş السردية (مرّة على الأقل)", "-mIş"), regex: "\\p{L}m[ıiuü]ş(?!\\p{L})" },
      { id: "speech", label: L("Direct speech with demiş / diye", "كلام مباشر مع demiş / diye", "demiş / diye"), any: ["demiş", "diye", "sormuş", "cevap vermiş"] },
      { id: "conv", label: L("A converb (-(y)ArAk, -Ip, -(y)IncA)", "حال (‎-(y)ArAk و‎-Ip و‎-(y)IncA)", "Zarf-fiil"), regex: "(\\p{L}[ae]r[ae]k(?!\\p{L})|\\p{L}[ıiuü]p(?!\\p{L})|\\p{L}[ıiuü]nc[ae](?!\\p{L}))" },
      { id: "quote", label: L("Quotation marks for the dialogue", "علامات الاقتباس للحوار", "Tırnak işareti"), regex: "[“\"«]" },
    ],
  },
  {
    id: "w-media",
    unit: "c2-u3",
    title: L("Rewrite a biased headline", "أعد كتابة عنوان منحاز", "Taraflı bir haberi yeniden yaz"),
    prompt: L(
      "Here is a biased news item: “Skandal! Belediye yine halkı hiçe saydı: tarihî çarşı yıkılıyor!” Write 5–7 sentences: first a neutral headline, then a short neutral report (who, what, when, sources with -A göre or açıklamasında), mention at least one missing perspective, and comment on one emotional word in the original.",
      "إليك خبرًا منحازًا: «Skandal! Belediye yine halkı hiçe saydı: tarihî çarşı yıkılıyor!» اكتب 5–7 جمل: أولًا عنوانًا محايدًا، ثم تقريرًا محايدًا قصيرًا (مَن وماذا ومتى، والمصادر بـ ‎-A göre أو açıklamasında)، واذكر وجهة نظر غائبة واحدة على الأقل، وعلّق على كلمة عاطفية واحدة في الأصل.",
      "Taraflı haberi tarafsız yaz: manşet, kaynak, eksik görüş ve duygusal kelime yorumu.",
    ),
    model: "Tarafsız manşet: “Belediye, tarihî çarşının bir bölümünü yeniden inşa edecek.” Belediye başkanı açıklamasında, binaların depreme dayanıklı olmadığını söyledi. Esnaf derneğine göre ise çarşıdaki yüz dükkân bu süreçte kapanacak. Haberde mimarların ve tarihçilerin görüşüne yer verilmemiş. Orijinal manşetteki “skandal” kelimesi okurda öfke uyandırmak için seçilmiş bir abartıdır.",
    checks: [
      { id: "source", label: L("A source (-A göre, açıklamasında, belirtti)", "مصدر (‎-A göre وaçıklamasında وbelirtti)", "Kaynak"), any: ["göre", "açıklamasında", "belirtti", "bildirdi", "söyledi"] },
      { id: "missing", label: L("A missing perspective (yer verilmemiş, görüşü yok, eksik)", "وجهة نظر غائبة (yer verilmemiş وgörüşü yok وeksik)", "Eksik görüş"), any: ["yer verilmemiş", "yer verilmedi", "eksik", "görüşü yok", "görüşüne yer", "sorulmamış"] },
      { id: "emotion", label: L("Comment on an emotional word (abartı, duygusal, skandal)", "تعليق على كلمة عاطفية (abartı وduygusal وskandal)", "Duygusal kelime"), any: ["abartı", "duygusal", "skandal", "öfke", "taraflı"] },
      { id: "neutral", label: L("A neutral headline (tarafsız / manşet)", "عنوان محايد (tarafsız / manşet)", "Tarafsız manşet"), any: ["tarafsız", "manşet", "başlık"] },
    ],
  },
  {
    id: "w-capstone",
    unit: "c2-u4",
    title: L("Capstone essay: language as bridge and border", "المقالة الختامية: اللغة جسرًا وحدًّا", "Bitirme denemesi: köprü ve sınır olarak dil"),
    prompt: L(
      "Write a C2 essay of at least 10 sentences: “Is language a bridge or a border between people?” Draw on your own journey learning Turkish. Include a thesis, synthesise two opposing views (X … -ken, Y …), cite at least one source or saying (… göre / “…”), use one Öztürkçe–Arabic synonym pair consciously, and end with a conclusion.",
      "اكتب مقالة بمستوى C2 من 10 جمل على الأقل: «هل اللغة جسر أم حدّ بين الناس؟» استفد من رحلتك في تعلّم التركية. ضمّنها أطروحة، وولّف بين رأيين متعارضين (X … ‎-ken، Y …)، ووثّق مصدرًا أو قولًا واحدًا على الأقل (… göre / «…»)، واستعمل زوجًا من المترادفات التركية الخالصة والعربية عن وعي، واختم بخاتمة.",
      "En az 10 cümlelik C2 denemesi: tez, sentez (-ken), kaynak, eş anlamlı çift ve sonuç.",
    ),
    model: "Dil, insanlar arasında bir köprü müdür, yoksa bir sınır mı? Bu yazıda, dilin her ikisi de olabileceğini ancak öğrenme çabasının onu köprüye dönüştürdüğünü savunacağım. Türkçe öğrenmeye başladığımda bu dil benim için aşılmaz bir duvar gibiydi. Bazı dilbilimciler dilin kimliği koruyan bir sınır olduğunu ileri sürerken, diğerleri onun kültürleri birleştiren bir araç olduğunu vurgular. Yunus Emre'ye göre insanın işi “gönüller yapmak”tır; bence dil öğrenmek de tam olarak budur. Arapça bilmem bana hem bir imkân hem de bir tuzak sundu; Öztürkçede bu kelimenin karşılığı “olanak”tır ve ben ikisini de kullanmayı öğrendim. Örneğin “sohbet” kelimesinin anlamını yanlış bildiğim için ilk aylarda komik hatalar yaptım. Ne var ki her hata, beni yeni bir insanla tanıştırdı. Bugün Türk arkadaşlarımla fıkralara gülebiliyor, bir şiirin mecazını tartışabiliyorum. Sonuç olarak, dil bir sınır olarak doğar; ama onu öğrenen herkes bu sınırın üzerine bir köprü kurabilir.",
    checks: [
      { id: "thesis", label: L("A thesis (savunacağım / düşünüyorum)", "أطروحة (savunacağım / düşünüyorum)", "Tez"), any: ["savunacağım", "düşünüyorum", "tartışacağım", "inanıyorum"] },
      { id: "synth", label: L("A synthesis with -ken (… ileri sürerken / görürken)", "توليف بـ ‎-ken (… ileri sürerken / görürken)", "-ken ile sentez"), regex: "\\p{L}(ır|ir|ur|ür|ar|er|yor)ken(?!\\p{L})" },
      { id: "cite", label: L("A source or quotation (… göre, “…”)", "مصدر أو اقتباس (… göre، «…»)", "Kaynak / alıntı"), regex: "(göre|[“\"«])" },
      { id: "syn", label: L("A synonym pair (imkân/olanak, mesele/sorun, cevap/yanıt, hürriyet/özgürlük)", "زوج مترادفات (imkân/olanak وmesele/sorun وcevap/yanıt وhürriyet/özgürlük)", "Eş anlamlı çift"), regex: "((imk[aâ]n[\\s\\S]*olanak|olanak[\\s\\S]*imk[aâ]n)|(mesele[\\s\\S]*sorun|sorun[\\s\\S]*mesele)|(cevap[\\s\\S]*yan[ıi]t|yan[ıi]t[\\s\\S]*cevap)|(h[üu]rriyet[\\s\\S]*[öo]zg[üu]rl[üu]k|[öo]zg[üu]rl[üu]k[\\s\\S]*h[üu]rriyet))" },
      { id: "end", label: L("A conclusion (sonuç olarak, kısacası, tüm bu nedenlerle)", "خاتمة (sonuç olarak وkısacası وtüm bu nedenlerle)", "Sonuç"), any: ["sonuç olarak", "kısacası", "tüm bu nedenlerle", "özetle"] },
      { id: "len", label: L("At least 10 sentences", "10 جمل على الأقل", "En az 10 cümle"), regex: "(?:[^.!?]*\\p{L}[^.!?]*[.!?]+){10}" },
    ],
  },
];

void dictation;
