import { L } from "./builders";
import { LESSON_BY_ID } from "./curriculum";
import { TESTS } from "./tests";
import { grammarB1 } from "./grammar-b1";
import { grammarB2 } from "./grammar-b2";
import { grammarC1 } from "./grammar-c1";
import { grammarC2 } from "./grammar-c2";
import type { CEFR, Exercise, GrammarTag, GrammarTopic, L10n, TeachStep } from "./types";

/** Pull teaching sections out of a lesson by (English) title prefix — single source of truth. */
function sections(lessonId: string, ...titles: string[]): TeachStep[] {
  const lesson = LESSON_BY_ID[lessonId];
  return titles.map((t) => {
    const step = lesson.steps.find((s) => s.kind !== "exercise" && "title" in s && s.title.en.startsWith(t));
    if (!step || step.kind === "exercise") throw new Error(`Section “${t}” not found in ${lessonId}`);
    return step as TeachStep;
  });
}

const ALL_EXERCISES: Exercise[] = [
  ...Object.values(LESSON_BY_ID).flatMap((l) => l.steps.flatMap((s) => (s.kind === "exercise" ? [s.ex] : []))),
  ...TESTS.flatMap((t) => t.exercises ?? []),
];

function exercisesFor(tags: GrammarTag[], max = 8): Exercise[] {
  const seen = new Set<string>();
  const out: Exercise[] = [];
  for (const e of ALL_EXERCISES) {
    if (e.tag && tags.includes(e.tag) && e.kind !== "speak" && !seen.has(e.id) && !e.id.startsWith("pl-")) {
      seen.add(e.id);
      out.push(e);
    }
  }
  return out.slice(0, max);
}

function topic(t: Omit<GrammarTopic, "exercises" | "level"> & { level?: CEFR; extraTags?: GrammarTag[] }): GrammarTopic {
  const { extraTags, ...rest } = t;
  return { level: "A1", ...rest, exercises: exercisesFor([t.tag, ...(extraTags ?? [])]) };
}

const harmony4Section: TeachStep = {
  kind: "explain",
  title: L("4-way harmony: i, ı, u, ü", "التوافق الرباعي: i وı وu وü", "Dört yönlü uyum: i, ı, u, ü"),
  body: L(
    "Many suffixes (to be, question mi, -li, -iyor) use **4-way harmony**. Look at the last vowel of the word:\n• **e, i** → **i**\n• **a, ı** → **ı**\n• **o, u** → **u**\n• **ö, ü** → **ü**",
    "كثير من اللواحق (الكينونة، أداة السؤال mi، ‎-li، ‎-iyor) تتبع **التوافق الرباعي**. انظر إلى آخر حركة في الكلمة:\n• **e، i** ← **i**\n• **a، ı** ← **ı**\n• **o، u** ← **u**\n• **ö، ü** ← **ü**",
    "Son ünlü e/i → i; a/ı → ı; o/u → u; ö/ü → ü.",
  ),
  table: {
    head: [L("Last vowel", "آخر حركة", "Son ünlü"), L("2-way (-ler/-lar)", "ثنائي (‎-ler/-lar)", "İki yönlü"), L("4-way (mi, -li…)", "رباعي (mi، ‎-li…)", "Dört yönlü")],
    rows: [
      ["e · i", "-ler", "i  (ev mi, kedi mi)"],
      ["ö · ü", "-ler", "ü  (göz mü, Türk mü)"],
      ["a · ı", "-lar", "ı  (çay mı, kız mı)"],
      ["o · u", "-lar", "u  (okul mu, doktor mu)"],
    ],
  },
};

export const GRAMMAR: GrammarTopic[] = [
  topic({
    id: "alphabet-sounds",
    tag: "alphabet",
    emoji: "🔤",
    title: L("Alphabet & special letters", "الأبجدية والحروف الخاصة", "Alfabe ve özel harfler"),
    summary: L("29 letters, one sound each. Meet ç, ş, ğ, ı, ö, ü and c.", "29 حرفًا لكلٍّ منها صوت واحد. تعرّف على ç وş وğ وı وö وü وc.", "29 harf, her harfe bir ses."),
    sections: sections("a1-alphabet", "Letters that surprise"),
    rules: [
      L("Every letter is pronounced; there are no silent letters.", "كل حرف يُنطق، ولا حروف صامتة.", "Her harf okunur."),
      L("i/İ and ı/I are different letters. Keep the dot on capital İ.", "i/İ وı/I حرفان مختلفان، والنقطة تبقى في İ الكبيرة.", "i/İ ve ı/I farklı harflerdir."),
      L("ğ never starts a word; it lengthens the vowel before it.", "ğ لا تبدأ بها كلمة، وتُطيل الحركة قبلها.", "ğ kelime başında olmaz."),
    ],
    mistakes: [
      { wrong: "Istanbul", right: "İstanbul", why: L("The capital of i keeps its dot.", "الحرف الكبير لـ i يحتفظ بنقطته.", "Büyük İ noktalıdır.") },
      { wrong: "cay", right: "çay", why: L("c = “j”, ç = “ch”. Without the cedilla it’s a different sound.", "c = «ج» وç = «تش»، وبدون الذيل يتغير الصوت.", "c ≠ ç") },
      { wrong: "kopek", right: "köpek", why: L("o and ö are different vowels.", "o وö حركتان مختلفتان.", "o ≠ ö") },
    ],
    lessons: ["a1-alphabet"],
    vocab: ["cay", "seker", "cami", "isik", "agac"],
  }),
  topic({
    id: "vowel-harmony",
    tag: "vowel-harmony",
    extraTags: ["pronunciation"],
    emoji: "🎵",
    title: L("Vowel harmony", "التوافق الصوتي", "Ünlü uyumu"),
    summary: L("Why suffixes change: 2-way (e/a) and 4-way (i/ı/u/ü) harmony.", "لماذا تتغير اللواحق: التوافق الثنائي (e/a) والرباعي (i/ı/u/ü).", "Ekler neden değişir?"),
    sections: [...sections("a1-pronunciation", "The 8 vowels", "Vowel harmony"), harmony4Section, ...sections("a1-pronunciation", "Watch a word grow")],
    rules: [
      L("Look at the LAST vowel of the word you are adding to.", "انظر إلى **آخر** حركة في الكلمة التي تضيف إليها.", "Son ünlüye bak."),
      L("2-way suffixes: front → e, back → a.", "اللواحق الثنائية: أمامية ← e، خلفية ← a.", "İki yönlü: e/a."),
      L("4-way suffixes: e,i → i · a,ı → ı · o,u → u · ö,ü → ü.", "اللواحق الرباعية: e,i ← i · a,ı ← ı · o,u ← u · ö,ü ← ü.", "Dört yönlü: i/ı/u/ü."),
      L("Some loanwords break the rule: saat → saatler, kalp → kalpler.", "بعض الكلمات الدخيلة تخالف القاعدة: saat ← saatler وkalp ← kalpler.", "İstisnalar: saatler, kalpler."),
    ],
    mistakes: [
      { wrong: "kitapler", right: "kitaplar", why: L("Last vowel a is a back vowel → -lar.", "آخر حركة a خلفية ← ‎-lar.", "a → -lar") },
      { wrong: "okul mi?", right: "okul mu?", why: L("Last vowel u → mu.", "آخر حركة u ← mu.", "u → mu") },
    ],
    lessons: ["a1-pronunciation"],
    vocab: ["ev", "kitap", "goz", "okul"],
  }),
  topic({
    id: "plural",
    tag: "plural",
    emoji: "➕",
    title: L("Plural -ler / -lar", "الجمع ‎-ler / -lar", "Çoğul eki -ler/-lar"),
    summary: L("One suffix, two forms — and why “iki kitap” stays singular.", "لاحقة واحدة بشكلين — ولماذا يبقى «iki kitap» مفردًا.", "Çoğul eki ve sayılarla tekil kullanım."),
    sections: [...sections("a1-pronunciation", "Vowel harmony"), ...sections("a1-numbers", "After a number")],
    rules: [
      L("Front last vowel → -ler; back last vowel → -lar.", "آخر حركة أمامية ← ‎-ler، خلفية ← ‎-lar.", "-ler / -lar"),
      L("No plural after numbers or “çok” (many): iki kitap, çok kedi.", "لا جمع بعد الأعداد أو «çok»: iki kitap وçok kedi.", "Sayılardan sonra tekil."),
    ],
    mistakes: [
      { wrong: "iki çaylar", right: "iki çay", why: L("The number already shows plurality.", "العدد نفسه يدل على الكثرة.", "Sayı çokluğu gösterir.") },
      { wrong: "evlar", right: "evler", why: L("e is a front vowel → -ler.", "e حركة أمامية ← ‎-ler.", "e → -ler") },
    ],
    lessons: ["a1-pronunciation", "a1-numbers"],
    vocab: ["ev", "kitap", "araba"],
  }),
  topic({
    id: "formal-informal",
    tag: "greetings",
    emoji: "🎩",
    title: L("Formal vs. informal (sen / siz)", "الرسمي وغير الرسمي (sen / siz)", "Resmî ve samimi (sen / siz)"),
    summary: L("When to say nasılsın, nasılsınız, sağ ol or teşekkür ederim.", "متى تقول nasılsın أو nasılsınız أو sağ ol أو teşekkür ederim.", "Ne zaman sen, ne zaman siz?"),
    sections: sections("a1-greetings", "Formal or informal?", "Hoş geldiniz"),
    rules: [
      L("Use siz with strangers, elders, teachers, officials and customers.", "استخدم siz مع الغرباء وكبار السن والمعلّمين والموظفين والزبائن.", "Yabancılara ve büyüklere siz."),
      L("Use sen with friends, family, children and people your age who invite it.", "استخدم sen مع الأصدقاء والعائلة والأطفال.", "Arkadaşlara sen."),
      L("When in doubt, use siz — it is never rude.", "إذا شككت فاستخدم siz، فهي لا تكون وقحة أبدًا.", "Emin değilsen siz."),
    ],
    mistakes: [
      { wrong: "Nasılsın, hocam?", right: "Nasılsınız, hocam?", why: L("A teacher (hoca) deserves the polite form.", "المعلّم (hoca) يستحق الصيغة المهذبة.", "Öğretmene siz.") },
      { wrong: "Hoş geldiniz! — Hoş geldiniz!", right: "Hoş geldiniz! — Hoş bulduk!", why: L("The guest answers with “Hoş bulduk”.", "الضيف يرد بـ«Hoş bulduk».", "Misafir “Hoş bulduk” der.") },
    ],
    lessons: ["a1-greetings"],
    vocab: ["nasilsin", "nasilsiniz", "tesekkur-ederim", "sag-ol"],
  }),
  topic({
    id: "personal-pronouns",
    tag: "pronouns",
    emoji: "👥",
    title: L("Personal pronouns", "الضمائر الشخصية", "Kişi zamirleri"),
    summary: L("ben, sen, o, biz, siz, onlar — no gender, often dropped.", "ben وsen وo وbiz وsiz وonlar — بلا تذكير وتأنيث، وكثيرًا ما تُحذف.", "Cinsiyetsiz ve çoğu zaman düşen zamirler."),
    sections: sections("a1-pronouns", "Pronouns"),
    rules: [
      L("o = he, she or it.", "o = هو أو هي أو الشيء.", "o = he/she/it"),
      L("Pronouns are optional when the ending shows the person.", "الضمائر اختيارية عندما تدل اللاحقة على الشخص.", "Zamir düşebilir."),
    ],
    mistakes: [{ wrong: "O kadın doktor, o erkek… (to mark gender)", right: "O doktor.", why: L("You don’t need gender words; “o” covers both.", "لا تحتاج كلمات للجنس، «o» تشمل الاثنين.", "o yeterli.") }],
    lessons: ["a1-pronouns"],
    vocab: ["ben", "sen", "o", "biz", "siz", "onlar"],
  }),
  topic({
    id: "to-be",
    tag: "to-be",
    extraTags: ["negation"],
    emoji: "🪞",
    title: L("“To be” endings & değil", "لواحق الكينونة وdeğil", "Ek fiil ve değil"),
    summary: L("öğrenciyim, doktorsun, Türküz… and the negative değilim.", "öğrenciyim وdoktorsun وTürküz… والنفي değilim.", "Ek fiil ve olumsuzu."),
    sections: [...sections("a1-introductions", "“My name is…”"), ...sections("a1-pronouns", "“To be” endings", "Building “we are students”", "Negative: değil")],
    rules: [
      L("Endings: -(y)Im, -sIn, —, -(y)Iz, -sInIz, -lAr (I = 4-way vowel, A = 2-way).", "اللواحق: ‎-(y)Im و‎-sIn و— و‎-(y)Iz و‎-sInIz و‎-lAr.", "-(y)Im, -sIn, —, -(y)Iz, -sInIz, -lAr"),
      L("Buffer y after a vowel in the “I” and “we” forms: öğrenci-y-im.", "حرف الوصل y بعد الحركة في «أنا» و«نحن».", "Ünlüden sonra y."),
      L("Negative: noun + değil + ending: doktor değilim.", "النفي: الاسم + değil + اللاحقة.", "doktor değilim"),
    ],
    mistakes: [
      { wrong: "Ben öğrenciim", right: "Ben öğrenciyim", why: L("Two vowels can’t meet: insert the buffer y.", "لا تلتقي حركتان: أضف حرف الوصل y.", "Kaynaştırma y.") },
      { wrong: "Ben doktorum değil", right: "Ben doktor değilim", why: L("The person ending moves onto değil.", "لاحقة الشخص تنتقل إلى değil.", "Ek değil'e gelir.") },
    ],
    lessons: ["a1-introductions", "a1-pronouns"],
    vocab: ["ogrenci", "doktor", "ogretmen", "degil"],
  }),
  topic({
    id: "numbers",
    tag: "numbers",
    emoji: "🔢",
    title: L("Numbers & counting", "الأعداد والعدّ", "Sayılar"),
    summary: L("Tens before units, and singular nouns after numbers.", "العشرات قبل الآحاد، والاسم مفرد بعد العدد.", "Önce onlar, sonra birler."),
    sections: sections("a1-numbers", "Big numbers", "After a number", "How old are you?"),
    rules: [
      L("Compound numbers: tens + units, no “and”: yirmi beş.", "الأعداد المركبة: العشرات + الآحاد بلا «و»: yirmi beş.", "yirmi beş"),
      L("100 = yüz, 1000 = bin (not “bir yüz”, “bir bin”).", "100 = yüz و1000 = bin.", "yüz, bin"),
    ],
    mistakes: [{ wrong: "beş yirmi (25)", right: "yirmi beş", why: L("Tens come first.", "العشرات أولًا.", "Önce onlar.") }],
    lessons: ["a1-numbers"],
    vocab: ["bir", "on", "yirmi", "yuz", "bin"],
  }),
  topic({
    id: "nationality-suffix",
    tag: "nationality",
    emoji: "🌍",
    title: L("Nationalities: -li / -lı / -lu / -lü", "الجنسيات: ‎-li / -lı / -lu / -lü", "Milliyet eki -li"),
    summary: L("Suriyeli, Mısırlı, Ürdünlü — and languages in -ce/-ca.", "Suriyeli وMısırlı وÜrdünlü — واللغات بـ ‎-ce/-ca.", "-li ve -ce ekleri."),
    sections: sections("a1-countries", "Nationality", "Languages"),
    rules: [
      L("Place + -li (4-way) = person from that place.", "المكان + ‎-li (رباعي) = الشخص المنتمي إليه.", "Yer + -li"),
      L("Irregular: Türk, Arap, İngiliz, Alman, Fransız.", "شاذ: Türk وArap وİngiliz وAlman وFransız.", "Türk, Arap, Alman…"),
    ],
    mistakes: [{ wrong: "Türkiyeli (for an ethnic Turk)", right: "Türk", why: L("Use “Türk” for the nationality; “Türkiyeli” means “from Türkiye” and is used in specific contexts.", "استخدم «Türk» للجنسية؛ أما «Türkiyeli» فتعني «من تركيا» وتُستخدم في سياقات خاصة.", "Türk") }],
    lessons: ["a1-countries"],
    vocab: ["suriyeli", "misirli", "urdunlu", "turkce", "arapca"],
  }),
  topic({
    id: "question-words",
    tag: "questions",
    emoji: "❓",
    title: L("Question words", "أدوات الاستفهام", "Soru kelimeleri"),
    summary: L("ne, kim, nerede, ne zaman, nasıl, kaç, hangi, neden.", "ne وkim وnerede وne zaman وnasıl وkaç وhangi وneden.", "Soru kelimeleri."),
    sections: sections("a1-questions", "Question words stay"),
    rules: [L("Put the question word where the answer goes — usually near the end.", "ضع أداة الاستفهام في موضع الجواب — غالبًا قرب النهاية.", "Soru kelimesi cevabın yerinde.")],
    mistakes: [{ wrong: "Nerede metro?", right: "Metro nerede?", why: L("Neutral order: topic first, question word after.", "الترتيب المحايد: الموضوع أولًا ثم أداة الاستفهام.", "Metro nerede?") }],
    lessons: ["a1-questions"],
    vocab: ["ne", "kim", "nerede", "ne-zaman", "nasil"],
  }),
  topic({
    id: "question-particle",
    tag: "question-particle",
    emoji: "🔁",
    title: L("Yes/no questions with mi", "أسئلة نعم/لا بـ mi", "mi soru eki"),
    summary: L("A separate, harmonising particle that carries the person ending.", "أداة منفصلة تتوافق صوتيًّا وتحمل لاحقة الشخص.", "Ayrı yazılır, uyuma girer."),
    sections: [harmony4Section, ...sections("a1-questions", "Yes/no questions")],
    rules: [
      L("mi is written separately but follows 4-way harmony.", "mi تُكتب منفصلة لكنها تتبع التوافق الرباعي.", "Ayrı yazılır."),
      L("Personal endings attach to mi: öğrenci misin?", "لواحق الشخص تلتصق بـ mi: öğrenci misin?", "öğrenci misin?"),
      L("Never combine mi with a question word.", "لا تجمع mi مع أداة استفهام أبدًا.", "Soru kelimesiyle kullanılmaz."),
    ],
    mistakes: [
      { wrong: "Sen öğrencimisin?", right: "Sen öğrenci misin?", why: L("mi is written as a separate word.", "mi تُكتب كلمة منفصلة.", "Ayrı yazılır.") },
      { wrong: "Sen öğrencisin mi?", right: "Sen öğrenci misin?", why: L("The person ending moves to mi.", "لاحقة الشخص تنتقل إلى mi.", "Kişi eki mi'ye gelir.") },
    ],
    lessons: ["a1-questions"],
    vocab: ["evet", "hayir"],
  }),
  topic({
    id: "var-yok",
    tag: "var-yok",
    emoji: "✔️",
    title: L("var / yok — there is / there isn’t", "var / yok — يوجد / لا يوجد", "var / yok"),
    summary: L("Existence, availability and “var mı?”.", "الوجود والتوفّر و«var mı?».", "Varlık ve yokluk."),
    sections: sections("a1-questions", "var / yok"),
    rules: [L("Place + thing + var/yok: Evde kedi var.", "المكان + الشيء + var/yok: Evde kedi var.", "Evde kedi var."), L("Question: var mı? / yok mu?", "السؤال: var mı? / yok mu?", "var mı?")],
    mistakes: [{ wrong: "Ekmek değil.", right: "Ekmek yok.", why: L("değil negates identity (“it’s not bread”); yok negates existence (“there’s no bread”).", "değil تنفي الهوية («ليس خبزًا»)، وyok تنفي الوجود («لا يوجد خبز»).", "değil ≠ yok") }],
    lessons: ["a1-questions", "a1-sentences"],
    vocab: ["var", "yok"],
  }),
  topic({
    id: "word-order",
    tag: "word-order",
    emoji: "🧱",
    title: L("Word order (SOV) & adjectives", "ترتيب الجملة والصفات", "Söz dizimi ve sıfatlar"),
    summary: L("The verb goes last; adjectives go first.", "الفعل في الآخر والصفة في الأول.", "Yüklem sonda, sıfat önde."),
    sections: sections("a1-sentences", "Adjectives come first", "The verb goes last"),
    rules: [L("Subject – Object – Verb.", "فاعل – مفعول – فعل.", "Özne – nesne – yüklem."), L("Adjective + noun: güzel ev.", "صفة + اسم: güzel ev.", "güzel ev")],
    mistakes: [
      { wrong: "Ali içiyor çay.", right: "Ali çay içiyor.", why: L("The verb belongs at the end.", "الفعل مكانه في الآخر.", "Yüklem sonda.") },
      { wrong: "ev güzel (meaning “a beautiful house”)", right: "güzel ev", why: L("Noun + adjective is a sentence (“the house is beautiful”).", "اسم + صفة جملة («البيت جميل»).", "Ev güzel = cümle") },
    ],
    lessons: ["a1-sentences"],
    vocab: ["buyuk", "kucuk", "guzel"],
  }),
  topic({
    id: "locative",
    tag: "locative",
    emoji: "📍",
    title: L("Location: -de / -da / -te / -ta", "المكان: ‎-de / -da / -te / -ta", "Bulunma hâli"),
    summary: L("“In / at / on” as a suffix, with the fıstıkçı şahap rule.", "«في / عند / على» كلاحقة، مع قاعدة fıstıkçı şahap.", "-de/-da ve sert ünsüzler."),
    sections: sections("a1-sentences", "In / at", "Where is the cat?"),
    rules: [
      L("2-way harmony: -de / -da.", "توافق ثنائي: ‎-de / -da.", "-de/-da"),
      L("After ç f h k p s ş t: -te / -ta.", "بعد ç f h k p s ş t: ‎-te / -ta.", "Sert ünsüzden sonra -te/-ta."),
      L("Apostrophe with proper names: Ankara'da.", "فاصلة عليا مع أسماء الأعلام: Ankara'da.", "Ankara'da"),
    ],
    mistakes: [
      { wrong: "kitapda", right: "kitapta", why: L("p is a hard consonant → t.", "p حرف قاسٍ ← t.", "p → t") },
      { wrong: "İzmirde", right: "İzmir'de", why: L("Proper names take an apostrophe before the suffix.", "أسماء الأعلام تأخذ فاصلة عليا قبل اللاحقة.", "Kesme işareti") },
    ],
    lessons: ["a1-sentences"],
    vocab: ["ev", "okul", "masa"],
  }),
  topic({
    id: "present-continuous",
    tag: "present-continuous",
    extraTags: ["negation"],
    emoji: "🏃",
    title: L("Present continuous -iyor", "المضارع المستمر ‎-iyor", "Şimdiki zaman -iyor"),
    summary: L("geliyorum, gelmiyorum, geliyor musun?", "geliyorum وgelmiyorum وgeliyor musun?", "Olumlu, olumsuz, soru."),
    sections: sections("a1-present-continuous", "Infinitive", "gel + iyor", "The full pattern", "Negative & questions"),
    rules: [
      L("stem + (I)yor + -um/-sun/—/-uz/-sunuz/-lar", "الجذر + (I)yor + ‎-um/-sun/—/-uz/-sunuz/-lar", "kök + (I)yor + kişi eki"),
      L("A stem-final vowel drops: bekle → bekliyor.", "الحركة في آخر الجذر تسقط: bekle ← bekliyor.", "bekle → bekliyor"),
      L("Irregular: gidiyor, ediyor, yiyor, diyor.", "شاذ: gidiyor وediyor وyiyor وdiyor.", "gidiyor, yiyor"),
      L("Negative: stem + mI + yor: gelmiyor.", "النفي: الجذر + mI + yor: gelmiyor.", "gelmiyor"),
    ],
    mistakes: [
      { wrong: "gitiyorum", right: "gidiyorum", why: L("git → gid before a vowel.", "git ← gid قبل الحركة.", "git → gid") },
      { wrong: "okuiyorum", right: "okuyorum", why: L("After a vowel-final stem, just add -yor.", "بعد جذر منتهٍ بحركة أضف ‎-yor فقط.", "oku + yor") },
      { wrong: "geliyorım", right: "geliyorum", why: L("After yor, endings are always -um, -uz…", "بعد yor تكون اللواحق دائمًا ‎-um و‎-uz…", "yor'dan sonra -um") },
    ],
    lessons: ["a1-present-continuous"],
    vocab: ["gelmek", "gitmek", "yapmak", "okumak"],
  }),
  /* ═══════════════ A2 ═══════════════ */
  topic({
    id: "possessive",
    level: "A2",
    tag: "possessive",
    extraTags: ["genitive"],
    emoji: "👨‍👩‍👧",
    title: L("Possessives & the genitive", "الملكية والإضافة", "İyelik ekleri ve tamlama"),
    summary: L("evim, evin, evi… · Ali'nin annesi · kardeşim var", "evim وevin وevi… · Ali'nin annesi · kardeşim var", "evim · Ali'nin annesi · kardeşim var"),
    sections: sections("a2-family", "My, your, his", "Consonants that soften", "Ali's mother", "“I have”"),
    rules: [
      L("my -(I)m · your -(I)n · his/her -(s)I · our -(I)mIz · your -(I)nIz · their -lArI", "ـي ‎-(I)m · ـك ‎-(I)n · ـه ‎-(s)I · ـنا ‎-(I)mIz · ـكم ‎-(I)nIz · ـهم ‎-lArI", "-(I)m, -(I)n, -(s)I, -(I)mIz, -(I)nIz, -lArI"),
      L("X’s Y = X-(n)In Y-(s)I: Ali'nin annesi.", "Y الخاص بـ X = ‏X-(n)In Y-(s)I: Ali'nin annesi.", "Tamlayan -(n)In, tamlanan -(s)I"),
      L("“I have” = possessive + var: arabam var / yok.", "«لديّ» = الملكية + var: arabam var / yok.", "arabam var / yok"),
      L("p, ç, t, k often soften before a vowel: kitabım, çocuğu.", "p وç وt وk تلين غالبًا قبل الحركة: kitabım وçocuğu.", "kitabım, çocuğu"),
    ],
    mistakes: [
      { wrong: "Ali annesi", right: "Ali'nin annesi", why: L("The owner needs -(n)In.", "المالك يحتاج ‎-(n)In.", "Tamlayan eki gerekir.") },
      { wrong: "kitapım", right: "kitabım", why: L("p softens to b before a vowel.", "تلين p فتصبح b قبل الحركة.", "p → b") },
      { wrong: "kardeşimler", right: "kardeşlerim", why: L("Plural comes before the possessive.", "الجمع قبل الملكية.", "Önce çoğul eki.") },
    ],
    lessons: ["a2-family"],
    vocab: ["anne", "baba", "kardes", "abla"],
  }),
  topic({
    id: "telling-time",
    level: "A2",
    tag: "time",
    emoji: "⏰",
    title: L("Telling the time", "قول الوقت", "Saat"),
    summary: L("Saat kaç? Saat kaçta? geçiyor / var · geçe / kala", "Saat kaç؟ Saat kaçta؟ geçiyor / var · geçe / kala", "geçiyor/var, geçe/kala"),
    sections: sections("a2-time", "What time is it", "At what time", "Days and routine"),
    rules: [
      L("Past the hour: hour-(y)I + … geçiyor (dördü çeyrek geçiyor).", "بعد الساعة: الساعة-(y)I + … geçiyor.", "-(y)I geçiyor"),
      L("To the hour: hour-(y)A + … var (beşe çeyrek var).", "قبل الساعة: الساعة-(y)A + … var.", "-(y)A var"),
      L("At a time: -DA, or geçe / kala with minutes.", "في وقتٍ ما: ‎-DA، أو geçe / kala مع الدقائق.", "-DA, geçe, kala"),
    ],
    mistakes: [
      { wrong: "Saat üç on geçiyor", right: "Saat üçü on geçiyor", why: L("The hour takes -(y)I with geçiyor.", "الساعة تأخذ ‎-(y)I مع geçiyor.", "üçü") },
      { wrong: "Saat yedi kalkıyorum", right: "Saat yedide kalkıyorum", why: L("“At” seven needs -DA.", "«في» السابعة تحتاج ‎-DA.", "yedide") },
    ],
    lessons: ["a2-time"],
    vocab: ["saat", "bucuk", "ceyrek", "dakika"],
  }),
  topic({
    id: "aorist",
    level: "A2",
    tag: "aorist",
    emoji: "🔁",
    title: L("The aorist (geniş zaman)", "المضارع العام (geniş zaman)", "Geniş zaman"),
    summary: L("içerim, gelirim, okurum · içmem · Çay içer misin?", "içerim وgelirim وokurum · içmem · Çay içer misin?", "Alışkanlık, teklif, rica"),
    sections: sections("a2-habits", "Now vs. usually", "Building the aorist", "Never: the negative aorist", "Offers and polite requests"),
    rules: [
      L("Vowel stem → -r; one syllable → -Ar; longer stems → -Ir.", "جذر بحركة ← ‎-r؛ مقطع واحد ← ‎-Ar؛ أطول ← ‎-Ir.", "-r / -Ar / -Ir"),
      L("13 one-syllable exceptions take -Ir: al, bil, bul, dur, gel, gör, kal, ol, öl, san, ver, var, vur.", "13 فعلًا أحاديّ المقطع تأخذ ‎-Ir: al وbil وbul وdur وgel وgör وkal وol وöl وsan وver وvar وvur.", "13 istisna"),
      L("Negative -mAz; but ben -mAm, biz -mAyIz.", "النفي ‎-mAz، لكن ben ‎-mAm وbiz ‎-mAyIz.", "-mAz, -mAm, -mAyIz"),
      L("Questions in the aorist are offers and polite requests.", "الاستفهام بالمضارع العام عرض أو طلب مهذّب.", "Teklif / rica"),
    ],
    mistakes: [
      { wrong: "gelerim", right: "gelirim", why: L("gel is one of the 13 -Ir verbs.", "gel من الأفعال الثلاثة عشر.", "gelir") },
      { wrong: "içmezim", right: "içmem", why: L("ben drops the z: içmem.", "مع ben تسقط z: içmem.", "içmem") },
    ],
    lessons: ["a2-habits"],
    vocab: ["her-zaman", "genellikle", "bazen", "hic"],
  }),
  topic({
    id: "accusative",
    level: "A2",
    tag: "accusative",
    emoji: "🎯",
    title: L("The definite object -(y)I", "المفعول المعرّف ‎-(y)I", "Belirtme hâli -(y)I"),
    summary: L("bir kazak vs. bu kazağı · beni, seni, onu", "bir kazak مقابل bu kazağı · beni وseni وonu", "kazak / kazağı"),
    sections: sections("a2-shopping", "A sweater vs. THE sweater"),
    rules: [
      L("A specific direct object takes -(y)I (4-way).", "المفعول به المعيّن يأخذ ‎-(y)I (رباعي).", "Belirli nesne -(y)I"),
      L("Names and pronouns are always specific: Ali'yi, beni, onları.", "الأسماء والضمائر معرّفة دائمًا: Ali'yi وbeni وonları.", "Ali'yi, beni"),
      L("An indefinite object (bir kazak, kitap) stays bare.", "المفعول غير المعيّن يبقى بلا لاحقة.", "Belirsiz nesne yalın"),
    ],
    mistakes: [
      { wrong: "Bu gömlek alıyorum", right: "Bu gömleği alıyorum", why: L("“this” makes the object specific.", "«هذا» تجعل المفعول معيّنًا.", "gömleği") },
      { wrong: "Ali'i", right: "Ali'yi", why: L("After a vowel, add y.", "بعد الحركة أضف y.", "Ali'yi") },
    ],
    lessons: ["a2-shopping"],
    vocab: ["kazak", "gomlek", "almak"],
  }),
  topic({
    id: "want",
    level: "A2",
    tag: "want",
    emoji: "🍽️",
    title: L("Wanting & polite requests", "الرغبة والطلبات المهذّبة", "İstemek ve rica"),
    summary: L("Çay istiyorum · gitmek istiyorum · …alabilir miyim?", "Çay istiyorum · gitmek istiyorum · ‎…alabilir miyim?", "istemek, -mAk istemek"),
    sections: sections("a2-restaurant", "I want", "Polite requests"),
    rules: [
      L("thing + istemek; action-mAk + istemek.", "شيء + istemek؛ فعل-mAk + istemek.", "isim / -mAk + istemek"),
      L("…alabilir miyim? = Can I have…? · …getirir misiniz? = Could you bring…?", "‎…alabilir miyim? = هل يمكنني أخذ…؟ · ‎…getirir misiniz? = هل تحضر…؟", "alabilir miyim / getirir misiniz"),
    ],
    mistakes: [
      { wrong: "Gitmek istiyorum gitmek", right: "Gitmek istiyorum", why: L("The infinitive comes once, before istemek.", "المصدر مرة واحدة قبل istemek.", "Mastar önce") },
      { wrong: "Ben istiyorum gitmek", right: "Gitmek istiyorum", why: L("The verb istemek goes last.", "istemek في آخر الجملة.", "Fiil sonda") },
    ],
    lessons: ["a2-restaurant"],
    vocab: ["istemek", "hesap", "menu"],
  }),
  topic({
    id: "comparison",
    level: "A2",
    tag: "comparison",
    emoji: "⚖️",
    title: L("Comparing: daha, en, gibi, kadar", "المقارنة: daha وen وgibi وkadar", "Karşılaştırma"),
    summary: L("Bursa'dan daha büyük · en güzel · senin gibi · benim kadar", "Bursa'dan daha büyük · en güzel · senin gibi · benim kadar", "daha, en, gibi, kadar"),
    sections: sections("a2-comparison", "Comparative", "The most", "Like, as"),
    rules: [
      L("X Y-DAn daha + adjective = X is more … than Y.", "X Y-DAn daha + الصفة = X أكثر … من Y.", "Y-DAn daha"),
      L("en + adjective = the most.", "en + الصفة = الأكثر.", "en"),
      L("Pronouns before gibi / kadar take the genitive: benim gibi.", "الضمائر قبل gibi / kadar بصيغة الإضافة: benim gibi.", "benim gibi"),
    ],
    mistakes: [
      { wrong: "Ali benden büyükler", right: "Ali benden daha büyük", why: L("The adjective doesn’t change; add daha.", "الصفة لا تتغير؛ أضف daha.", "daha büyük") },
      { wrong: "ben gibi", right: "benim gibi", why: L("Pronoun + gibi → genitive form.", "الضمير + gibi ← صيغة الإضافة.", "benim gibi") },
    ],
    lessons: ["a2-comparison"],
    vocab: ["daha", "en", "gibi"],
  }),
  topic({
    id: "cases-to-from",
    level: "A2",
    tag: "dative",
    extraTags: ["ablative"],
    emoji: "🧭",
    title: L("To and from: -(y)A and -DAn", "إلى ومن: ‎-(y)A و‎-DAn", "Yönelme ve ayrılma hâli"),
    summary: L("eve, plaja, bana · evden, otobüsten, benden", "eve وplaja وbana · evden وotobüsten وbenden", "-(y)A / -DAn"),
    sections: sections("a2-directions", "To: the dative", "From: the ablative"),
    rules: [
      L("-(y)A = to (2-way, y after a vowel): okula, Antalya'ya.", "‎-(y)A = إلى (ثنائي، y بعد الحركة): okula وAntalya'ya.", "-(y)A"),
      L("-DAn = from (d → t after a hard consonant): otobüsten.", "‎-DAn = من (d ← t بعد الحرف القاسي): otobüsten.", "-DAn"),
      L("binmek takes -(y)A; inmek and çıkmak take -DAn.", "binmek يأخذ ‎-(y)A؛ وinmek وçıkmak يأخذان ‎-DAn.", "binmek -e, inmek -den"),
    ],
    mistakes: [
      { wrong: "otobüsü biniyorum", right: "otobüse biniyorum", why: L("binmek needs the dative.", "binmek يحتاج حالة الاتجاه.", "otobüse") },
      { wrong: "otobüsden", right: "otobüsten", why: L("After s, d becomes t.", "بعد s تصبح d ‏t.", "otobüsten") },
    ],
    lessons: ["a2-directions"],
    vocab: ["otobus", "binmek", "inmek"],
  }),
  topic({
    id: "imperative",
    level: "A2",
    tag: "imperative",
    emoji: "👉",
    title: L("Commands & directions", "الأمر ووصف الطريق", "Emir kipi"),
    summary: L("gel! · gelin · Düz gidin, sağa dönün", "gel! · gelin · Düz gidin, sağa dönün", "gel / gelin"),
    sections: sections("a2-directions", "Giving directions"),
    rules: [
      L("Bare stem = friendly command: gel, bak, otur.", "الجذر وحده = أمر ودّي: gel وbak وotur.", "gel"),
      L("Polite: stem + -(y)In (4-way): gelin, bakın, dönün, okuyun.", "مهذّب: الجذر + ‎-(y)In ‏(رباعي): gelin وbakın وdönün وokuyun.", "-(y)In"),
    ],
    mistakes: [
      { wrong: "gitin", right: "gidin", why: L("git → gid before a vowel.", "git ← gid قبل الحركة.", "gidin") },
    ],
    lessons: ["a2-directions"],
    vocab: ["sag", "sol", "duz", "donmek"],
  }),
  topic({
    id: "position",
    level: "A2",
    tag: "position",
    emoji: "📦",
    title: L("Where is it? Position words", "أين هو؟ كلمات المكان", "Yer bildiren kelimeler"),
    summary: L("masanın üstünde · kapının yanında · evin arkasında", "masanın üstünde · kapının yanında · evin arkasında", "X'in üstünde/altında…"),
    sections: sections("a2-home", "On, under"),
    rules: [
      L("X-(n)In + üst/alt/yan/iç/ön/arka + (s)I + n + DA.", "X-(n)In + ‏üst/alt/yan/iç/ön/arka + (s)I + n + DA.", "X'in üstünde"),
      L("For movement use -A: masanın altına koy.", "للحركة استخدم ‎-A: masanın altına koy.", "altına"),
    ],
    mistakes: [
      { wrong: "masa üstünde", right: "masanın üstünde", why: L("The reference noun takes the genitive.", "الاسم المرجع يأخذ الإضافة.", "masanın") },
      { wrong: "üstüde", right: "üstünde", why: L("Buffer n before the case suffix.", "حرف الوصل n قبل لاحقة الحالة.", "üstünde") },
    ],
    lessons: ["a2-home"],
    vocab: ["ust", "alt", "yan", "arka"],
  }),
  topic({
    id: "future",
    level: "A2",
    tag: "future",
    emoji: "🗓️",
    title: L("The future -(y)AcAk", "المستقبل ‎-(y)AcAk", "Gelecek zaman"),
    summary: L("geleceğim · gidecek · gelmeyeceğiz · Gelecek misin?", "geleceğim · gidecek · gelmeyeceğiz · Gelecek misin?", "-(y)AcAk"),
    sections: sections("a2-future", "Will", "Won"),
    rules: [
      L("stem + (y)AcAk + person; k → ğ before a vowel (geleceğim).", "الجذر + (y)AcAk + الضمير؛ k ← ğ قبل الحركة.", "k → ğ"),
      L("git → gid, et → ed, ye → yi, de → di.", "git ← gid وet ← ed وye ← yi وde ← di.", "gideceğim, yiyeceğim"),
      L("Negative -mAyAcAk; question: gelecek misin?", "النفي ‎-mAyAcAk؛ السؤال: gelecek misin?", "-mAyAcAk"),
    ],
    mistakes: [
      { wrong: "gelecekim", right: "geleceğim", why: L("k softens to ğ before a vowel.", "تلين k فتصبح ğ قبل الحركة.", "geleceğim") },
      { wrong: "gitceğim", right: "gideceğim", why: L("git → gid + ecek.", "git ← gid + ecek.", "gideceğim") },
    ],
    lessons: ["a2-future"],
    vocab: ["gelecek", "yaz", "tatil"],
  }),
  topic({
    id: "past",
    level: "A2",
    tag: "past",
    emoji: "📸",
    title: L("The past tense -DI", "الماضي ‎-DI", "Geçmiş zaman -DI"),
    summary: L("geldim · gittik · gelmedi · Geldin mi?", "geldim · gittik · gelmedi · Geldin mi?", "-DI"),
    sections: sections("a2-past", "Did:", "Didn"),
    rules: [
      L("stem + DI (4-way; t after a hard consonant) + m/n/—/k/nIz/lAr.", "الجذر + DI (رباعي؛ t بعد الحرف القاسي) + m/n/—/k/nIz/lAr.", "-DI + kişi"),
      L("Negative -mAdI; question: geldin mi?", "النفي ‎-mAdI؛ السؤال: geldin mi?", "-mAdI"),
    ],
    mistakes: [
      { wrong: "gitdim", right: "gittim", why: L("After t, d becomes t.", "بعد t تصبح d ‏t.", "gittim") },
      { wrong: "geldiz", right: "geldik", why: L("biz in the past → -k.", "biz في الماضي ← ‎-k.", "geldik") },
    ],
    lessons: ["a2-past"],
    vocab: ["dun", "gecen", "gormek"],
  }),
  topic({
    id: "ability",
    level: "A2",
    tag: "ability",
    emoji: "🎸",
    title: L("Can & can't: -(y)Abil / -(y)AmA", "يستطيع ولا يستطيع: ‎-(y)Abil / ‎-(y)AmA", "Yeterlilik"),
    summary: L("yüzebilirim · gelemem · Girebilir miyim?", "yüzebilirim · gelemem · Girebilir miyim?", "-(y)Abil, -(y)AmA"),
    sections: sections("a2-ability", "Can:", "Can’t", "May I"),
    rules: [
      L("can = -(y)Abil + tense: konuşabilirim, yapabildim.", "يستطيع = ‎-(y)Abil + الزمن.", "-(y)Abil"),
      L("can’t = -(y)AmA + tense: gelemem, anlayamadım.", "لا يستطيع = ‎-(y)AmA + الزمن.", "-(y)AmA"),
      L("…-(y)Abilir miyim / misiniz? = permission and requests.", "‎…-(y)Abilir miyim / misiniz? = الاستئذان والطلب.", "İzin, rica"),
    ],
    mistakes: [
      { wrong: "gelmebilirim", right: "gelemem", why: L("“can’t” is its own suffix -(y)AmA.", "«لا يستطيع» لاحقة مستقلة ‎-(y)AmA.", "gelemem") },
      { wrong: "okuabilirim", right: "okuyabilirim", why: L("Buffer y after a vowel.", "حرف الوصل y بعد الحركة.", "okuyabilirim") },
    ],
    lessons: ["a2-ability"],
    vocab: ["yardim", "tekrar", "bilmek"],
  }),
  topic({
    id: "past-to-be",
    level: "A2",
    tag: "past-to-be",
    emoji: "🕰️",
    title: L("Was, were & used to", "كان، وكان يفعل", "-(y)DI, vardı, -iyordu"),
    summary: L("hastaydım · evdeydik · vardı / yoktu · çocukken · -iyordu", "hastaydım · evdeydik · vardı / yoktu · çocukken · ‎-iyordu", "Ek fiilin geçmişi"),
    sections: sections("a2-memories", "Was / were", "There was", "When I was a child"),
    rules: [
      L("noun/adjective + (y)DI + person: mutluydum, evdeydik.", "اسم/صفة + (y)DI + الضمير: mutluydum وevdeydik.", "-(y)DI"),
      L("var → vardı, yok → yoktu, değil → değildi.", "var ← vardı وyok ← yoktu وdeğil ← değildi.", "vardı, yoktu"),
      L("-(y)ken = when/while (no harmony); -iyordu = used to / was doing.", "‎-(y)ken = عندما (بلا توافق)؛ ‎-iyordu = كان يفعل.", "-ken, -iyordu"),
    ],
    mistakes: [
      { wrong: "hastadım", right: "hastaydım", why: L("Buffer y after a vowel.", "حرف الوصل y بعد الحركة.", "hastaydım") },
      { wrong: "çocukkan", right: "çocukken", why: L("-ken never changes.", "‎-ken لا تتغير أبدًا.", "-ken") },
    ],
    lessons: ["a2-memories"],
    vocab: ["eskiden", "mutlu", "yorgun"],
  }),
  ...grammarB1({ topic, sections }),
  ...grammarB2({ topic, sections }),
  ...grammarC1({ topic, sections }),
  ...grammarC2({ topic, sections }),
];

export const GRAMMAR_BY_ID: Record<string, GrammarTopic> = Object.fromEntries(GRAMMAR.map((g) => [g.id, g]));
export const GRAMMAR_BY_TAG: Partial<Record<GrammarTag, GrammarTopic>> = {};
for (const g of GRAMMAR) GRAMMAR_BY_TAG[g.tag] ??= g;
GRAMMAR_BY_TAG["negation"] ??= GRAMMAR_BY_ID["to-be"];
GRAMMAR_BY_TAG["pronunciation"] ??= GRAMMAR_BY_ID["vowel-harmony"];
GRAMMAR_BY_TAG["genitive"] ??= GRAMMAR_BY_ID["possessive"];
GRAMMAR_BY_TAG["ablative"] ??= GRAMMAR_BY_ID["cases-to-from"];

export const TAG_LABEL: Record<GrammarTag, L10n> = Object.fromEntries(
  (Object.keys({
    alphabet: 1, pronunciation: 1, "vowel-harmony": 1, greetings: 1, pronouns: 1, "to-be": 1, numbers: 1, nationality: 1, questions: 1,
    "question-particle": 1, "word-order": 1, "var-yok": 1, plural: 1, locative: 1, "present-continuous": 1, negation: 1,
    possessive: 1, genitive: 1, time: 1, aorist: 1, accusative: 1, want: 1, comparison: 1, dative: 1, ablative: 1, imperative: 1,
    position: 1, future: 1, past: 1, ability: 1, "past-to-be": 1,
    "reported-past": 1, "past-continuous": 1, evidential: 1, necessity: 1, conditional: 1, wish: 1, "reason-purpose": 1,
    "relative-an": 1, "relative-dik": 1, "noun-clause": 1, "reported-speech": 1, converbs: 1,
    passive: 1, causative: 1, "formal-register": 1, concession: 1, "cause-effect": 1, connectors: 1, "unreal-conditional": 1,
    pluperfect: 1, inference: 1, derivation: 1, "reflexive-reciprocal": 1, "time-clauses": 1,
    idioms: 1, proverbs: 1, ki: 1, academic: 1, "describing-data": 1, nominalization: 1, business: 1, emphasis: 1, modality: 1,
    "literary-narrative": 1, register: 1, essay: 1,
    "ottoman-loans": 1, "false-friends": 1, "legal-language": 1, humour: 1, colloquial: 1, pragmatics: 1, dialects: 1,
    "advanced-morphology": 1, "media-rhetoric": 1, poetry: 1, stylistics: 1, capstone: 1,
  } satisfies Record<GrammarTag, 1>) as GrammarTag[]).map((tag) => [tag, (GRAMMAR_BY_TAG[tag] ?? GRAMMAR[0]).title]),
) as Record<GrammarTag, L10n>;
TAG_LABEL.negation = L("Negation (değil, -mI-)", "النفي (değil، ‎-mI-)", "Olumsuzluk");
TAG_LABEL.pronunciation = L("Pronunciation", "النطق", "Telaffuz");
TAG_LABEL.genitive = L("Genitive -(n)In", "الإضافة ‎-(n)In", "Tamlayan eki");
TAG_LABEL.ablative = L("From: -DAn", "من: ‎-DAn", "Ayrılma hâli");
