import {
  L,
  G,
  P,
  ROLE,
  arrange,
  choice,
  dialogue,
  fill,
  listenText,
  matchVocab,
  pictureChoice,
  speak,
  suffix,
  translate,
  typeWord,
} from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ Lesson 9 · Building sentences ═══════════════════ */

const leylaPassage = {
  tr: "Benim adım Leyla. Ben Ürdünlüyüm. Şimdi İzmir'deyim. Evim küçük ama çok güzel. Evde bir kedi var. Kedinin adı Pamuk. Evde televizyon yok, ama çok kitap var.",
  gloss: G(
    "My name is Leyla. I'm Jordanian. Now I'm in Izmir. My home is small but very beautiful. There is a cat in the house. The cat's name is Pamuk. There is no television at home, but there are a lot of books.",
    "اسمي ليلى. أنا أردنية. أنا الآن في إزمير. بيتي صغير لكنه جميل جدًّا. في البيت قطة. اسم القطة بَموك. لا يوجد تلفاز في البيت، لكن توجد كتب كثيرة.",
  ),
};

export const sentencesLesson: Lesson = {
  id: "a1-sentences",
  unit: "a1-u4",
  order: 1,
  emoji: "🧱",
  title: L("Building Sentences", "بناء الجمل", "Cümle Kurmak"),
  subtitle: L("Word order, “in/at” and adjectives", "ترتيب الكلمات و«في» والصفات", "Söz dizimi, -de/-da ve sıfatlar"),
  objectives: [
    L("Place adjectives before nouns (büyük ev)", "وضع الصفة قبل الموصوف (büyük ev)", "Sıfatı isimden önce kullanmak"),
    L("Say where things are with -de / -da / -te / -ta", "التعبير عن المكان بـ ‎-de / -da / -te / -ta", "-de/-da ekiyle yer belirtmek"),
    L("Describe a place with var / yok and read a short text", "وصف مكان بـ var / yok وقراءة نص قصير", "var/yok ile bir yeri anlatmak ve kısa metin okumak"),
  ],
  vocab: ["ev", "oda", "masa", "kitap", "kedi", "buyuk", "kucuk", "guzel", "yeni", "eski", "sehir", "var", "yok"],
  grammar: ["word-order", "locative", "var-yok"],
  xp: 35,
  steps: [
    {
      kind: "intro",
      scene: "🌅",
      title: L("A flat by the sea in Izmir", "شقة بجانب البحر في إزمير", "İzmir'de deniz kenarında bir ev"),
      text: L(
        "Izmir’s Kordon promenade is lined with cafés and old buildings. Today you’ll describe a home — what is in it, where things are, and what they’re like.",
        "يمتدّ كورنيش «كوردون» في إزمير بالمقاهي والمباني القديمة. اليوم ستصف بيتًا: ما فيه، وأين الأشياء، وكيف هي.",
        "İzmir Kordon'da bir evi anlatıyoruz: içinde ne var, eşyalar nerede?",
      ),
    },
    { kind: "vocab", title: L("Describing words", "كلمات الوصف", "Sıfatlar"), items: ["buyuk", "kucuk", "guzel", "yeni", "eski", "oda", "masa"] },
    {
      kind: "explain",
      title: L("Adjectives come first", "الصفة تأتي أولًا", "Sıfat önce gelir"),
      body: L(
        "An adjective goes **before** the noun: **büyük ev** = a big house, **eski şehir** = an old city.\nAs a description after the noun it works like “is”: **Ev büyük.** = The house is big.\n**bir** can mean “a/an”: **güzel bir ev** = a beautiful house (note the order: adjective + bir + noun).",
        "الصفة تأتي **قبل** الموصوف: **büyük ev** = بيت كبير، **eski şehir** = مدينة قديمة.\nوإذا جاءت بعد الاسم صارت خبرًا: **Ev büyük.** = البيت كبير.\n**bir** قد تعني التنكير: **güzel bir ev** = بيتٌ جميل (لاحظ الترتيب: صفة + bir + اسم).",
        "Sıfat isimden önce gelir: büyük ev. “Ev büyük.” bir cümledir.",
      ),
      examples: [
        { tr: "büyük ev", gloss: G("a big house", "بيت كبير"), parts: [{ t: "büyük ", role: "suffix" }, { t: "ev", role: "root" }] },
        { tr: "Ev büyük.", gloss: G("The house is big.", "البيت كبير."), parts: [{ t: "Ev ", role: "root" }, { t: "büyük.", role: "suffix" }] },
      ],
      compare: {
        ar: L(
          "This is the reverse of Arabic: بيت كبير → büyük ev (big house). And Turkish has no “ال”: ev can mean “a house” or “the house” depending on context.",
          "هذا عكس العربية: بيت كبير ← büyük ev (كبير بيت). ولا توجد «ال» التعريف في التركية: ev قد تعني «بيت» أو «البيت» حسب السياق.",
          "Arapçanın tersine sıfat önce gelir. Türkçede belirlilik takısı “ال” yoktur.",
        ),
        en: L("Same order as English (big house), but there is no “the”: context decides.", "نفس ترتيب الإنجليزية، لكن بلا «the».", "“the” yoktur."),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l9-adj",
        skill: "grammar",
        tag: "word-order",
        prompt: L("Which one means “a small room”?", "أيّها يعني «غرفة صغيرة»؟", "Hangisi “küçük bir oda” anlamında bir isim grubudur?"),
        options: [{ tr: "küçük oda" }, { tr: "oda küçük" }, { tr: "odalar küçük" }],
        answer: 0,
        vocab: ["kucuk", "oda"],
        explain: L("Adjective + noun = a phrase (küçük oda). “Oda küçük” is a sentence: “The room is small.”", "صفة + اسم = عبارة (küçük oda)، أما «Oda küçük» فجملة: «الغرفة صغيرة».", "küçük oda = isim grubu; Oda küçük = cümle"),
      }),
    },
    {
      kind: "explain",
      title: L("In / at: -de, -da, -te, -ta", "في / عند: ‎-de و‎-da و‎-te و‎-ta", "Bulunma hâli: -de/-da/-te/-ta"),
      body: L(
        "“In / at / on” is a suffix:\n• vowel harmony: front → **-de**, back → **-da**\n• after **ç, f, h, k, p, s, ş, t** the d becomes **t** → **-te / -ta**  (memory trick: “fıstıkçı şahap”)\n**ev → evde** (at home) · **okul → okulda** · **kitap → kitapta** · **sokak → sokakta**\nWith names, use an apostrophe: **İzmir'de**, **Ankara'da**.",
        "«في / عند / على» لاحقة:\n• حسب التوافق: الحركات الأمامية ← **-de**، والخلفية ← **-da**\n• بعد **ç وf وh وk وp وs وş وt** تتحول d إلى **t** ← **-te / -ta** (للتذكّر: «fıstıkçı şahap»)\n**ev ← evde** (في البيت) · **okul ← okulda** · **kitap ← kitapta**\nومع أسماء الأعلام تُستخدم الفاصلة العليا: **İzmir'de** و**Ankara'da**.",
        "-de/-da; sert ünsüzden (fıstıkçı şahap) sonra -te/-ta. Özel isimlerde kesme işareti: İzmir'de.",
      ),
      examples: [
        { tr: "evde", gloss: G("at home / in the house", "في البيت"), parts: [{ t: "ev", role: "root" }, { t: "de", role: "suffix" }] },
        { tr: "okulda", gloss: G("at school", "في المدرسة"), parts: [{ t: "okul", role: "root" }, { t: "da", role: "suffix" }] },
        { tr: "kitapta", gloss: G("in the book", "في الكتاب"), parts: [{ t: "kitap", role: "root" }, { t: "ta", role: "suffix" }] },
        { tr: "İzmir'de", gloss: G("in Izmir", "في إزمير"), parts: [{ t: "İzmir'", role: "root" }, { t: "de", role: "suffix" }] },
      ],
      compare: {
        ar: L(
          "Arabic uses a separate preposition before the noun (في البيت). Turkish glues the meaning to the END of the noun: evde = “house-in”.",
          "العربية تستخدم حرف جر منفصلًا قبل الاسم (في البيت)، أما التركية فتلصق المعنى في **آخر** الاسم: evde = «بيت-في».",
          "Arapçadaki “في” edatı Türkçede ektir.",
        ),
        en: L("English prepositions (in, at, on) become one suffix after the noun. -de covers all three.", "حروف الجر الإنجليزية تصبح لاحقة واحدة.", "in/at/on = -de"),
      },
    },
    {
      kind: "suffixDemo",
      title: L("Where is the cat?", "أين القطة؟", "Kedi nerede?"),
      root: "masa",
      rootGloss: G("table", "طاولة"),
      steps: [{ suffix: "da", gloss: G("on the table", "على الطاولة"), note: L("masa → last vowel a → -da", "masa ← آخر حركة a ← ‎-da", "masa → masada") }],
    },
    { kind: "exercise", ex: suffix({ id: "l9-s1", skill: "grammar", tag: "locative", root: "okul", rootGloss: G("school", "مدرسة"), target: G("at school", "في المدرسة"), slots: [{ options: ["da", "de", "ta", "te"], answer: "da", role: ROLE.locative }], explain: L("okul: last vowel u (back) → a; l is not a hard consonant → -da: okulda.", "okul: آخر حركة u ← a، وl ليس حرفًا قاسيًا ← ‎-da: okulda.", "okulda") }) },
    { kind: "exercise", ex: suffix({ id: "l9-s2", skill: "grammar", tag: "locative", root: "kitap", rootGloss: G("book", "كتاب"), target: G("in the book", "في الكتاب"), slots: [{ options: ["ta", "da", "te", "de"], answer: "ta", role: ROLE.locative }], explain: L("kitap ends in p (hard consonant) → t; last vowel a → -ta: kitapta.", "kitap تنتهي بـ p (حرف قاسٍ) ← t، وآخر حركة a ← ‎-ta: kitapta.", "kitapta") }) },
    { kind: "exercise", ex: fill({ id: "l9-f1", skill: "grammar", tag: "locative", sentence: "Öğretmen ev___ .", gloss: G("The teacher is at home.", "المعلّم في البيت."), options: ["de", "da", "te"], answer: 0, vocab: ["ev", "ogretmen"], explain: L("ev: front vowel e, ends in v (soft) → -de: evde.", "ev: حركة أمامية e وتنتهي بـ v ← ‎-de: evde.", "evde") }) },
    { kind: "exercise", ex: arrange({ id: "l9-a1", skill: "writing", tag: "var-yok", gloss: G("There is a book on the table.", "على الطاولة كتاب."), words: ["Masada", "bir", "kitap", "var"], distractors: ["yok"], explain: L("Place + bir + thing + var: Masada bir kitap var. The verb-like word (var) comes last.", "المكان + bir + الشيء + var. والكلمة الشبيهة بالفعل (var) تأتي في الآخر.", "Masada bir kitap var.") }) },
    {
      kind: "explain",
      title: L("The verb goes last (SOV)", "الفعل في آخر الجملة", "Yüklem sonda"),
      body: L(
        "The basic Turkish order is **Subject – Object – Verb**. The verb (or var / yok / değil) comes at the end:\n**Ali çay içiyor.** = Ali (is) drinking tea — literally “Ali tea drinking”.\nTime and place usually come early: **Ben şimdi evdeyim.** = I'm at home now.",
        "الترتيب الأساسي في التركية: **الفاعل – المفعول – الفعل**. الفعل (أو var / yok / değil) يأتي في الآخر:\n**Ali çay içiyor.** = علي يشرب الشاي — حرفيًّا «علي شاي يشرب».\nوالزمان والمكان يأتيان عادةً في البداية: **Ben şimdi evdeyim.** = أنا الآن في البيت.",
        "Türkçe cümle düzeni: Özne – Nesne – Yüklem.",
      ),
      examples: [
        {
          tr: "Ali çay içiyor.",
          gloss: G("Ali is drinking tea.", "علي يشرب الشاي."),
          parts: [{ t: "Ali ", role: "subject" }, { t: "çay ", role: "object" }, { t: "içiyor.", role: "verb" }],
        },
      ],
      compare: {
        ar: L("Arabic usually starts with the verb (يشرب علي الشاي) or the subject (علي يشرب الشاي). Turkish always saves the verb for last.", "العربية تبدأ غالبًا بالفعل (يشرب علي الشاي) أو بالفاعل (علي يشرب الشاي)، أما التركية فتؤخر الفعل دائمًا إلى النهاية.", "Arapçada fiil başta olabilir; Türkçede sondadır."),
        en: L("English is Subject–Verb–Object (Ali drinks tea). Turkish moves the verb to the end: Ali tea drinks.", "الإنجليزية: فاعل-فعل-مفعول. التركية تؤخر الفعل.", "İngilizce SVO, Türkçe SOV."),
      },
    },
    { kind: "exercise", ex: arrange({ id: "l9-a2", skill: "grammar", tag: "word-order", gloss: G("Ali is drinking tea.", "علي يشرب الشاي."), words: ["Ali", "çay", "içiyor"], explain: L("Subject (Ali) – Object (çay) – Verb (içiyor).", "الفاعل (Ali) – المفعول (çay) – الفعل (içiyor).", "Ali çay içiyor.") }) },
    { kind: "exercise", ex: translate({ id: "l9-t1", skill: "writing", tag: "var-yok", source: G("There is no bread.", "لا يوجد خبز."), accept: ["Ekmek yok"], vocab: ["ekmek", "yok"], explain: L("Thing + yok: Ekmek yok.", "الشيء + yok: Ekmek yok.", "Ekmek yok.") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "l9-r1",
        skill: "reading",
        tag: "locative",
        prompt: P.read,
        passage: leylaPassage,
        stimulus: { tr: "Leyla şimdi nerede?" },
        options: [{ tr: "İzmir'de" }, { tr: "Ürdün'de" }, { tr: "Ankara'da" }],
        answer: 0,
        explain: L("“Şimdi İzmir'deyim.” = Now I'm in Izmir. She is Jordanian, but she is in Izmir now.", "«Şimdi İzmir'deyim» = أنا الآن في إزمير. هي أردنية لكنها الآن في إزمير.", "Şimdi İzmir'deyim."),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l9-r2",
        skill: "reading",
        tag: "var-yok",
        prompt: P.read,
        passage: leylaPassage,
        stimulus: { tr: "Evde ne yok?" },
        options: [{ gloss: G("a television", "تلفاز") }, { gloss: G("a cat", "قطة") }, { gloss: G("books", "كتب") }],
        answer: 0,
        explain: L("“Evde televizyon yok” = There is no television at home. There is a cat and many books.", "«Evde televizyon yok» = لا يوجد تلفاز في البيت. توجد قطة وكتب كثيرة.", "Evde televizyon yok."),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l9-r3",
        skill: "reading",
        tag: "word-order",
        prompt: P.read,
        passage: leylaPassage,
        stimulus: { tr: "Leyla'nın evi nasıl?" },
        options: [{ gloss: G("small but beautiful", "صغير لكنه جميل") }, { gloss: G("big and new", "كبير وجديد") }, { gloss: G("old and ugly", "قديم وقبيح") }],
        answer: 0,
        explain: L("“Evim küçük ama çok güzel.” — ama = but.", "«Evim küçük ama çok güzel» — ama = لكن.", "küçük ama çok güzel"),
      }),
    },
    { kind: "exercise", ex: speak("l9-speak", "Odada büyük bir masa var.", G("There is a big table in the room.", "في الغرفة طاولة كبيرة."), ["oda", "buyuk", "masa", "var"]) },
  ],
};

/* ═══════════════════ Lesson 10 · Present continuous ═══════════════════ */

export const presentContinuousLesson: Lesson = {
  id: "a1-present-continuous",
  unit: "a1-u4",
  order: 2,
  emoji: "🏃",
  title: L("Present Continuous: -iyor", "المضارع المستمر: ‎-iyor", "Şimdiki Zaman: -iyor"),
  subtitle: L("What are you doing right now?", "ماذا تفعل الآن؟", "Şimdi ne yapıyorsun?"),
  objectives: [
    L("Conjugate verbs in the present continuous for all persons", "تصريف الأفعال في المضارع المستمر مع كل الضمائر", "Fiilleri şimdiki zamanda çekimlemek"),
    L("Make negative forms (gelmiyorum) and questions (geliyor musun?)", "صياغة النفي (gelmiyorum) والسؤال (geliyor musun?)", "Olumsuz ve soru biçimlerini kurmak"),
    L("Talk about what people are doing now and about your current life", "التحدث عما يفعله الناس الآن وعن حياتك الحالية", "Şu anki eylemleri anlatmak"),
  ],
  vocab: ["gelmek", "gitmek", "yapmak", "okumak", "icmek", "yemek", "konusmak", "ogrenmek", "calismak", "izlemek", "anlamak", "oturmak", "simdi"],
  grammar: ["present-continuous"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "⛵",
      title: L("A busy evening on the Kordon", "مساء مزدحم على الكوردون", "Kordon'da hareketli bir akşam"),
      text: L(
        "The sun is setting over the Gulf of Izmir. People are walking, fishermen are fishing, friends are drinking tea. Let’s describe what everyone is doing — right now.",
        "الشمس تغرب فوق خليج إزمير. الناس يتمشّون، والصيادون يصطادون، والأصدقاء يشربون الشاي. لنصف ما يفعله الجميع الآن.",
        "İzmir Körfezi'nde güneş batıyor. Herkes ne yapıyor? Hadi anlatalım.",
      ),
    },
    { kind: "vocab", title: L("Everyday verbs", "أفعال يومية", "Günlük fiiller"), items: ["gelmek", "gitmek", "yapmak", "okumak", "icmek", "konusmak", "ogrenmek", "izlemek"] },
    {
      kind: "explain",
      title: L("Infinitive → stem", "المصدر ← الجذر", "Mastar → fiil kökü"),
      body: L(
        "Turkish dictionary forms end in **-mek / -mak**. Remove it to get the **stem**:\n**gel**mek → gel · **oku**mak → oku · **iç**mek → iç\nThen add **-(ı)yor** + the personal ending.",
        "صيغة القاموس في التركية تنتهي بـ **-mek / -mak**. احذفها لتحصل على **الجذر**:\n**gel**mek ← gel · **oku**mak ← oku · **iç**mek ← iç\nثم أضف **-(ı)yor** + لاحقة الشخص.",
        "Mastar eki -mek/-mak atılır, köke -(I)yor ve kişi eki eklenir.",
      ),
    },
    {
      kind: "suffixDemo",
      title: L("gel + iyor + um", "gel + iyor + um", "gel + iyor + um"),
      root: "gel",
      rootGloss: G("come", "يأتي"),
      steps: [
        { suffix: "iyor", gloss: G("is coming", "يأتي (الآن)"), note: L("tense: last vowel e → -iyor (4-way harmony on the first vowel; “yor” never changes)", "الزمن: آخر حركة e ← ‎-iyor (التوافق في الحركة الأولى فقط، و«yor» لا تتغير)", "-iyor: ilk ünlü uyuma girer, “yor” değişmez") },
        { suffix: "um", gloss: G("I am coming", "أنا قادم"), note: L("person: “I” → -um (after yor, always u-forms)", "الشخص: «أنا» ← ‎-um (بعد yor دائمًا بحركة u)", "ben → -um") },
      ],
    },
    {
      kind: "explain",
      title: L("The full pattern", "النمط الكامل", "Tam çekim"),
      body: L(
        "Only the vowel **before yor** follows 4-way harmony (i / ı / u / ü). After **yor**, the endings are fixed: **-um, -sun, —, -uz, -sunuz, -lar**.\nIf the stem ends in a vowel, that vowel drops: **bekle → bekliyor**, **oku → okuyor**, **anla → anlıyor**.\nIrregular: **gitmek → gidiyor**, **etmek → ediyor**, **yemek → yiyor**, **demek → diyor**.",
        "حركة ما **قبل yor** وحدها تتبع التوافق الرباعي (i / ı / u / ü). وبعد **yor** اللواحق ثابتة: **-um و-sun و— و-uz و-sunuz و-lar**.\nإذا انتهى الجذر بحركة تُحذف: **bekle ← bekliyor** و**oku ← okuyor** و**anla ← anlıyor**.\nشاذ: **gitmek ← gidiyor** و**etmek ← ediyor** و**yemek ← yiyor** و**demek ← diyor**.",
        "yor'dan önceki ünlü uyuma girer; sonraki ekler sabittir. Ünlüyle biten kökte ünlü düşer. gitmek → gidiyor.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("gelmek (come)", "gelmek (يأتي)", "gelmek"), L("yapmak (do)", "yapmak (يفعل)", "yapmak"), L("okumak (read)", "okumak (يقرأ)", "okumak"), L("görmek (see)", "görmek (يرى)", "görmek")],
        rows: [
          ["ben", "geliyorum", "yapıyorum", "okuyorum", "görüyorum"],
          ["sen", "geliyorsun", "yapıyorsun", "okuyorsun", "görüyorsun"],
          ["o", "geliyor", "yapıyor", "okuyor", "görüyor"],
          ["biz", "geliyoruz", "yapıyoruz", "okuyoruz", "görüyoruz"],
          ["siz", "geliyorsunuz", "yapıyorsunuz", "okuyorsunuz", "görüyorsunuz"],
          ["onlar", "geliyorlar", "yapıyorlar", "okuyorlar", "görüyorlar"],
        ],
      },
      compare: {
        ar: L(
          "In everyday speech -iyor covers what the Arabic مضارع often covers: actions happening now (أنا أشرب الآن) and current situations (أسكن في أنقرة → Ankara'da oturuyorum). But where Arabic marks the person with prefixes (أ-شرب، ن-شرب), Turkish puts everything at the end: iç-iyor-um, iç-iyor-uz.",
          "في الكلام اليومي تغطي ‎-iyor كثيرًا مما يغطيه المضارع العربي: الحدث الجاري الآن (أنا أشرب الآن) والوضع الحالي (أسكن في أنقرة ← Ankara'da oturuyorum). لكن بينما تحدد العربية الشخص بسوابق (أ-شرب، ن-شرب) تضع التركية كل شيء في الآخر: iç-iyor-um وiç-iyor-uz.",
          "-iyor hem şu anki eylemi hem de şu anki durumu anlatır.",
        ),
        en: L(
          "-iyor = “am/is/are + -ing”, and in speech it also covers present situations English expresses with the simple present: “Ankara'da oturuyorum” = I live in Ankara. Turkish also has a separate “broad” present tense (the aorist) that you will meet in A2.",
          "‎-iyor = am/is/are + ing، وتُستخدم أيضًا للوضع الحالي.",
          "-iyor İngilizcedeki “-ing” gibidir; geniş zaman A2'de gelecek.",
        ),
      },
    },
    { kind: "exercise", ex: suffix({ id: "l10-s1", skill: "grammar", tag: "present-continuous", root: "konuş", rootGloss: G("speak", "يتكلّم"), target: G("we are speaking", "نحن نتكلّم"), slots: [{ options: ["uyor", "iyor", "ıyor", "üyor"], answer: "uyor", role: ROLE.tense }, { options: ["uz", "um", "sunuz"], answer: "uz", role: ROLE.person }], explain: L("konuş: last vowel u → -uyor; “we” → -uz: konuşuyoruz.", "konuş: آخر حركة u ← ‎-uyor؛ «نحن» ← ‎-uz: konuşuyoruz.", "konuşuyoruz") }) },
    { kind: "exercise", ex: suffix({ id: "l10-s2", skill: "grammar", tag: "present-continuous", root: "yap", rootGloss: G("do", "يفعل"), target: G("you are doing", "أنت تفعل"), slots: [{ options: ["ıyor", "iyor", "uyor"], answer: "ıyor", role: ROLE.tense }, { options: ["sun", "um", "lar"], answer: "sun", role: ROLE.person }], explain: L("yap: last vowel a → -ıyor; “you” → -sun: yapıyorsun.", "yap: آخر حركة a ← ‎-ıyor؛ «أنت» ← ‎-sun: yapıyorsun.", "yapıyorsun") }) },
    { kind: "exercise", ex: fill({ id: "l10-f1", skill: "grammar", tag: "present-continuous", sentence: "Ben çay ___ .", gloss: G("I am drinking tea.", "أنا أشرب الشاي."), options: ["içiyorum", "içiyorsun", "içiyor"], answer: 0, vocab: ["icmek", "cay"], explain: L("ben → -um: içiyorum.", "ben ← ‎-um: içiyorum.", "Ben içiyorum.") }) },
    { kind: "exercise", ex: fill({ id: "l10-f2", skill: "grammar", tag: "present-continuous", sentence: "Onlar kitap ___ .", gloss: G("They are reading books.", "هم يقرؤون الكتب."), options: ["okuyorlar", "okuyoruz", "okuyorum"], answer: 0, vocab: ["okumak", "kitap"], explain: L("onlar → -lar: okuyorlar. (oku ends in a vowel: oku + yor.)", "onlar ← ‎-lar: okuyorlar.", "Onlar okuyorlar.") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "l10-git",
        skill: "grammar",
        tag: "present-continuous",
        prompt: L("“gitmek” (to go) — “I am going” is…", "«gitmek» (يذهب) — «أنا ذاهب» هي…", "“gitmek” — ben?"),
        options: [{ tr: "gidiyorum" }, { tr: "gitiyorum" }, { tr: "gityorum" }],
        answer: 0,
        vocab: ["gitmek"],
        explain: L("gitmek is irregular: t softens to d before a vowel → gidiyorum.", "gitmek شاذ: تتحول t إلى d قبل الحركة ← gidiyorum.", "git → gid-iyor-um"),
      }),
    },
    {
      kind: "explain",
      title: L("Negative & questions", "النفي والسؤال", "Olumsuz ve soru"),
      body: L(
        "**Negative:** stem + **mi/mı/mu/mü** + yor: **gel-mi-yor-um** = I'm not coming. **Anlamıyorum.** = I don't understand.\n**Question:** verb + **mu** + person: **Geliyor musun?** = Are you coming? **Anlıyor musunuz?** = Do you understand? (polite)",
        "**النفي:** الجذر + **mi/mı/mu/mü** + yor: **gel-mi-yor-um** = لست قادمًا. **Anlamıyorum.** = لا أفهم.\n**السؤال:** الفعل + **mu** + الشخص: **Geliyor musun?** = هل أنت قادم؟ **Anlıyor musunuz?** = هل تفهم حضرتك؟",
        "Olumsuz: gel-mi-yor-um. Soru: Geliyor musun?",
      ),
      examples: [
        { tr: "Anlamıyorum.", gloss: G("I don't understand.", "لا أفهم."), parts: [{ t: "anla", role: "root" }, { t: "mı", role: "suffix" }, { t: "yor", role: "suffix" }, { t: "um", role: "suffix" }] },
        { tr: "Türkçe konuşuyor musun?", gloss: G("Do you speak Turkish?", "هل تتكلم التركية؟"), parts: [{ t: "Türkçe ", role: "object" }, { t: "konuşuyor ", role: "verb" }, { t: "musun?", role: "q" }] },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "l10-s3", skill: "grammar", tag: "negation", root: "gel", rootGloss: G("come", "يأتي"), target: G("I am not coming", "لست قادمًا"), slots: [{ options: ["mi", "mı", "me"], answer: "mi", role: ROLE.negative }, { options: ["yor"], answer: "yor", role: ROLE.tense }, { options: ["um", "sun", "uz"], answer: "um", role: ROLE.person }], explain: L("gel + mi (negative) + yor + um = gelmiyorum.", "gel + mi (نفي) + yor + um = gelmiyorum.", "gelmiyorum") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l10-d1",
        skill: "speaking",
        tag: "present-continuous",
        lines: [
          { speaker: "Can", tr: "Alo, ne yapıyorsun?", gloss: G("Hello, what are you doing?", "ألو، ماذا تفعل؟") },
          { speaker: "Sen", tr: "Film izliyorum.", gloss: G("I'm watching a film.", "أشاهد فيلمًا.") },
        ],
        gap: 1,
        options: ["Film izliyorum.", "Film izliyor musun?", "Film izliyorsun."],
        answer: 0,
        vocab: ["izlemek", "yapmak"],
        explain: L("Answer with “I”: izle → izliyorum (the final e of the stem drops).", "أجب بصيغة «أنا»: izle ← izliyorum (تسقط e في آخر الجذر).", "Film izliyorum."),
      }),
    },
    { kind: "exercise", ex: arrange({ id: "l10-a1", skill: "writing", tag: "word-order", gloss: G("We are learning Turkish.", "نحن نتعلم التركية."), words: ["Biz", "Türkçe", "öğreniyoruz"], distractors: ["öğreniyorum"], alternatives: [["Türkçe", "öğreniyoruz", "Biz"]], explain: L("Subject – Object – Verb: Biz Türkçe öğreniyoruz.", "فاعل – مفعول – فعل: Biz Türkçe öğreniyoruz.", "Biz Türkçe öğreniyoruz.") }) },
    { kind: "exercise", ex: translate({ id: "l10-t1", skill: "writing", tag: "present-continuous", source: G("What are you doing?", "ماذا تفعل؟"), accept: ["Ne yapıyorsun", "Ne yapıyorsunuz"], vocab: ["yapmak", "ne"], explain: L("ne (what) + yapıyorsun (you are doing).", "ne (ماذا) + yapıyorsun (تفعل).", "Ne yapıyorsun?") }) },
    { kind: "exercise", ex: translate({ id: "l10-t2", skill: "writing", tag: "negation", source: G("I don't understand.", "لا أفهم."), accept: ["Anlamıyorum", "Ben anlamıyorum"], vocab: ["anlamak"], explain: L("anla + mı + yor + um = anlamıyorum. A very useful sentence!", "anla + mı + yor + um = anlamıyorum. جملة مفيدة جدًّا!", "Anlamıyorum.") }) },
    { kind: "exercise", ex: listenText("l10-l1", "Nereye gidiyorsun?", ["Nereye gidiyorsun?", "Nerede oturuyorsun?", "Ne yapıyorsun?"], L("“Nereye gidiyorsun?” = Where are you going?", "«Nereye gidiyorsun?» = إلى أين أنت ذاهب؟", "Nereye gidiyorsun?"), "present-continuous") },
    { kind: "exercise", ex: pictureChoice("uyumak", ["okumak", "icmek", "konusmak"], "l10-pc") },
    { kind: "exercise", ex: speak("l10-speak", "Ben Türkçe öğreniyorum.", G("I am learning Turkish.", "أنا أتعلم التركية."), ["ogrenmek", "turkce"]) },
  ],
};

void matchVocab;
void typeWord;
