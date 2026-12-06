/**
 * B2 · Unit 2 · Hatay — Arguing a point.
 * Concession (-mAsInA rağmen, -DIğI hâlde, bile, yine de), cause & effect
 * (-DIğI için, -DIğIndAn, sayesinde, yüzünden, dolayısıyla) and discourse
 * connectors (üstelik, oysa, ancak, ayrıca, özetle).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  nom: L("verbal noun -mA", "المصدر ‎-mA", "-mA"),
  poss: L("possessive", "الملكية", "iyelik"),
  dat: L("dative", "حالة الاتجاه", "yönelme"),
  abl: L("ablative", "حالة الابتداء", "ayrılma"),
  dik: L("participle -DIk", "اسم المفعول ‎-DIk", "-DIk"),
};

/* ═══════════════════ B2 · Lesson 4 · Despite everything: concession ═══════════════════ */

const antakya = {
  tr: "Antakya 2023 depreminde büyük zarar gördü. Şehrin yarısından fazlası yıkılmasına rağmen insanlar şehirlerini terk etmedi. Birçok aile çadırlarda yaşadığı hâlde her akşam komşularıyla künefe ve çay paylaştı. Tarihî Uzun Çarşı'daki esnafın bir kısmı dükkânları olmadığı hâlde sokakta satış yaptı. Yeniden yapım yıllar sürecek; yine de Antakyalılar umutlu: “Bu şehir bin kere yıkıldı, bin kere yeniden kuruldu.”",
  gloss: G(
    "Antakya was badly damaged in the 2023 earthquake. Even though more than half of the city collapsed, people did not abandon their city. Although many families were living in tents, every evening they shared künefe and tea with their neighbours. Some of the shopkeepers of the historic Long Bazaar sold in the street even though they had no shops. Rebuilding will take years; even so, the people of Antakya are hopeful: “This city has been destroyed a thousand times and rebuilt a thousand times.”",
    "تضرّرت أنطاكية كثيرًا في زلزال 2023. ورغم انهيار أكثر من نصف المدينة لم يترك الناس مدينتهم. ومع أن عائلات كثيرة كانت تعيش في الخيام، كانت تتقاسم كل مساء الكنافة والشاي مع جيرانها. وباع بعض تجّار السوق الطويل التاريخي في الشارع مع أنه لم تكن لديهم دكاكين. ستستغرق إعادة البناء سنوات، ومع ذلك فأهل أنطاكية متفائلون: «هذه المدينة دُمّرت ألف مرة وبُنيت من جديد ألف مرة.»",
  ),
};

export const concessionLesson: Lesson = {
  id: "b2-concession",
  unit: "b2-u2",
  order: 1,
  emoji: "🏛️",
  title: L("Despite Everything: Concession", "رغم كل شيء: التنازل", "Rağmen: karşıtlık"),
  subtitle: L("-mAsInA rağmen · -DIğI hâlde · bile · yine de", "‎-mAsInA rağmen · ‎-DIğI hâlde · bile · yine de", "Karşıtlık bildiren yapılar"),
  objectives: [
    L("Say “despite / although” with -mAsInA rağmen and -DIğI hâlde", "التعبير عن «رغم / مع أنّ» بـ ‎-mAsInA rağmen و‎-DIğI hâlde", "-mAsInA rağmen, -DIğI hâlde"),
    L("Use bile (even) and yine de (still, even so)", "استخدام bile (حتى) وyine de (ومع ذلك)", "bile, yine de"),
    L("Tell a story of resilience", "رواية قصة صمود", "Dayanışma anlatmak"),
  ],
  vocab: ["ragmen", "halde", "yine-de", "bile", "kunefe", "deprem", "yeniden", "dayanisma", "umut", "zor"],
  grammar: ["concession"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🕍",
      title: L("Antakya: the city of many faiths", "أنطاكية: مدينة الأديان", "Antakya: inançlar şehri"),
      text: L(
        "Hatay’s capital Antakya — ancient Antioch — has a mosque, a church and a synagogue on the same street. After the 2023 earthquake its people kept saying “despite everything, we’re staying”. Today you learn to say despite, although, even and even so.",
        "في أنطاكية عاصمة هاتاي يقف مسجد وكنيسة وكنيس في الشارع نفسه. وبعد زلزال 2023 ظلّ أهلها يقولون: «رغم كل شيء سنبقى». تتعلّم اليوم التعبير عن «رغم» و«مع أنّ» و«حتى» و«ومع ذلك».",
        "Antakya: cami, kilise ve sinagog aynı sokakta.",
      ),
    },
    { kind: "vocab", title: L("Words of resilience", "كلمات الصمود", "Dayanışma kelimeleri"), items: ["ragmen", "halde", "yine-de", "bile", "kunefe", "deprem", "yeniden", "dayanisma", "umut", "zor"] },
    {
      kind: "explain",
      title: L("Despite: -mAsInA rağmen", "رغم: ‎-mAsInA rağmen", "-mAsInA rağmen"),
      body: L(
        "**rağmen** (despite) takes the dative:\n• with a noun: **yağmura rağmen** (despite the rain) · **her şeye rağmen** (despite everything)\n• with a verb: verb + **-mA** + possessive + **-(n)A rağmen**:\n**Yorgun olmama rağmen geldim.** (Although I was tired, I came.)\n**Hava soğuk olmasına rağmen denize girdiler.** (Although the weather was cold, they swam.)\nThe -mA form has no tense: time comes from the main verb.",
        "تأخذ **rağmen** (رغم) حالة الاتجاه:\n• مع الاسم: **yağmura rağmen** (رغم المطر) · **her şeye rağmen** (رغم كل شيء)\n• مع الفعل: الفعل + **-mA** + الملكية + **-(n)A rağmen**:\n**Yorgun olmama rağmen geldim.** (رغم أنني كنت متعبًا جئت.)\n**Hava soğuk olmasına rağmen denize girdiler.** (رغم برودة الطقس سبحوا في البحر.)\nصيغة ‎-mA بلا زمن، والزمن يأتي من الفعل الرئيسي.",
        "isim + -A rağmen; fiil + -mA + iyelik + -A rağmen.",
      ),
      table: {
        head: [L("Person", "الشخص", "Kişi"), L("Form", "الصيغة", "Biçim"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["ben", "gelmeme rağmen", "although I came"],
          ["sen", "gelmene rağmen", "although you came"],
          ["o", "gelmesine rağmen", "although (s)he came"],
          ["biz", "gelmemize rağmen", "although we came"],
          ["onlar", "gelmelerine rağmen", "although they came"],
        ],
      },
      compare: {
        ar: L("rağmen is Arabic رغم — and works the same way: «رغم المطر» = yağmura rağmen; «رغم أنه جاء» = gelmesine rağmen.", "‏rağmen هي «رغم» العربية وتعمل بالطريقة نفسها: «رغم المطر» = yağmura rağmen، و«رغم مجيئه» = gelmesine rağmen.", "Arapça رغم."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l4-s1", skill: "grammar", tag: "concession", root: "yağ", rootGloss: G("rain (verb)", "يمطر"), target: G("although it rained", "رغم أنها أمطرت"), slots: [{ options: ["ma", "me", "dık"], answer: "ma", role: R.nom }, { options: ["sı", "si", "ı"], answer: "sı", role: R.poss }, { options: ["na", "ne", "a"], answer: "na", role: R.dat }], explain: L("yağ + ma + sı + na → yağmasına (rağmen).", "yağ + ma + sı + na ← yağmasına (rağmen).", "yağmasına rağmen") }) },
    { kind: "exercise", ex: fill({ id: "b2l4-f1", skill: "grammar", tag: "concession", sentence: "Her şeye ___ şehrimizi terk etmeyeceğiz.", gloss: G("Despite everything, we won’t abandon our city.", "رغم كل شيء لن نترك مدينتنا."), options: ["rağmen", "için", "kadar"], answer: 0, vocab: ["ragmen"], explain: L("Noun + -A rağmen = despite.", "اسم + ‎-A rağmen = رغم.", "her şeye rağmen") }) },
    { kind: "exercise", ex: fill({ id: "b2l4-f2", skill: "grammar", tag: "concession", sentence: "Hasta ___ işe gitti.", gloss: G("Although she was ill, she went to work.", "رغم أنها كانت مريضة ذهبت إلى العمل."), options: ["olmasına rağmen", "olduğu için", "olunca"], answer: 0, explain: L("Contrast (ill ↔ went to work) → olmasına rağmen.", "تناقض (مريضة ↔ ذهبت للعمل) ← olmasına rağmen.", "olmasına rağmen") }) },
    {
      kind: "explain",
      title: L("Although: -DIğI hâlde, bile, yine de", "مع أنّ: ‎-DIğI hâlde وbile وyine de", "-DIğI hâlde, bile, yine de"),
      body: L(
        "**-DIğI hâlde** (although, even though) — often with surprise or criticism:\n**Biliyorum dediğin hâlde yanlış yaptın.** (Although you said you knew, you did it wrong.)\nFuture: **-(y)AcAğI hâlde**.\n**bile** (even) comes after the word it stresses:\n**Çocuklar bile yardım etti.** (Even the children helped.)\n**-sA bile** = even if: **Yağmur yağsa bile gideriz.**\n**yine de / gene de** (still, even so) opens the second sentence:\n**Çok zor. Yine de deneyeceğiz.**",
        "**-DIğI hâlde** (مع أنّ) — غالبًا مع دهشة أو لوم:\n**Biliyorum dediğin hâlde yanlış yaptın.** (مع أنك قلت إنك تعرف أخطأت.)\nللمستقبل: **-(y)AcAğI hâlde**.\n**bile** (حتى) تأتي بعد الكلمة التي تؤكّدها:\n**Çocuklar bile yardım etti.** (حتى الأطفال ساعدوا.)\n**-sA bile** = حتى لو: **Yağmur yağsa bile gideriz.**\n**yine de / gene de** (ومع ذلك) تفتتح الجملة الثانية:\n**Çok zor. Yine de deneyeceğiz.** (صعب جدًّا، ومع ذلك سنحاول.)",
        "-DIğI hâlde; X bile; -sA bile; yine de.",
      ),
      compare: {
        ar: L("bile ≈ «حتى»: but Turkish puts it AFTER the word: çocuklar bile = «حتى الأطفال». yine de ≈ «ومع ذلك».", "‏bile ≈ «حتى» لكنها تأتي بعد الكلمة: çocuklar bile = «حتى الأطفال». وyine de ≈ «ومع ذلك».", "bile kelimeden sonra gelir."),
      },
    },
    { kind: "exercise", ex: choice({ id: "b2l4-c1", skill: "grammar", tag: "concession", prompt: L("“Even my grandmother uses the internet.”", "«حتى جدّتي تستخدم الإنترنت.»", "Çevir:"), options: [{ tr: "Babaannem bile interneti kullanıyor." }, { tr: "Bile babaannem interneti kullanıyor." }, { tr: "Babaannem interneti kullanıyor bile rağmen." }], answer: 0, vocab: ["bile"], explain: L("bile follows the stressed word: babaannem bile.", "‏bile تأتي بعد الكلمة المؤكَّدة: babaannem bile.", "babaannem bile") }) },
    { kind: "exercise", ex: fill({ id: "b2l4-f3", skill: "grammar", tag: "concession", sentence: "Sınav çok zordu. ___ geçtim!", gloss: G("The exam was very hard. Even so, I passed!", "كان الامتحان صعبًا جدًّا. ومع ذلك نجحت!"), options: ["Yine de", "Bile", "Rağmen"], answer: 0, vocab: ["yine-de", "zor"], explain: L("New sentence + contrast → Yine de.", "جملة جديدة + تناقض ← Yine de.", "Yine de") }) },
    { kind: "exercise", ex: fill({ id: "b2l4-f4", skill: "grammar", tag: "concession", sentence: "Paramız ___ hâlde lüks bir otel seçti.", gloss: G("Even though we had no money, he chose a luxury hotel.", "مع أنه لم يكن لدينا مال اختار فندقًا فاخرًا."), options: ["olmadığı", "olmaması", "olmadan"], answer: 0, vocab: ["halde"], explain: L("-DIğI hâlde: olmadığı hâlde (although there wasn’t).", "‎-DIğI hâlde: olmadığı hâlde (مع أنه لم يكن).", "olmadığı hâlde") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l4-d1",
        skill: "speaking",
        tag: "concession",
        lines: [
          { speaker: "Muhabir", tr: "Eviniz yıkılmış. Neden hâlâ buradasınız?", gloss: G("Your house has collapsed. Why are you still here?", "منزلكم انهار، فلماذا ما زلتم هنا؟") },
          { speaker: "Ayşe Teyze", tr: "Evimiz yıkılmasına rağmen burası bizim şehrimiz. Yine de umutluyuz.", gloss: G("Even though our house collapsed, this is our city. Even so, we're hopeful.", "رغم انهيار بيتنا فهذه مدينتنا، ومع ذلك نحن متفائلون.") },
          { speaker: "Muhabir", tr: "Size kolay gelsin.", gloss: G("May it be easy for you.", "يعطيكم العافية.") },
        ],
        gap: 1,
        options: ["Evimiz yıkılmasına rağmen burası bizim şehrimiz. Yine de umutluyuz.", "Evimiz yıkıldığı için burası şehrimiz değil.", "Evimiz bile rağmen yıkıldı."],
        answer: 0,
        vocab: ["umut"],
        explain: L("A concession answer: -mAsInA rağmen + yine de.", "جواب يعبّر عن التنازل: ‎-mAsInA rağmen + yine de.", "yıkılmasına rağmen"),
      }),
    },
    {
      kind: "culture",
      emoji: "🧀",
      title: L("Künefe and the Hatay table", "الكنافة ومائدة هاتاي", "Künefe ve Hatay sofrası"),
      body: L(
        "Hatay was part of the Aleppo region until 1939, and its kitchen and its Arabic-speaking families remember it. Its künefe — shredded dough with unsalted cheese, baked in a copper pan and soaked in syrup — is protected as a regional product. Many families in Antakya speak Arabic at home and Turkish outside.",
        "كانت هاتاي جزءًا من منطقة حلب حتى عام 1939، ولا يزال مطبخها وعائلاتها الناطقة بالعربية يتذكّرون ذلك. وكنافتها — الشعيرية بالجبن غير المملّح، تُخبز في صينية نحاسية وتُسقى بالقطر — منتَج إقليمي محمي. وكثير من عائلات أنطاكية تتكلّم العربية في البيت والتركية في الخارج.",
        "Hatay künefesi; Antakya'da Arapça konuşan aileler.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l4-r1", skill: "reading", tag: "concession", prompt: P.read, passage: antakya, stimulus: { tr: "Esnaf dükkânları olmadığı hâlde ne yaptı?" }, options: [{ gloss: G("They sold in the street.", "باعوا في الشارع.") }, { gloss: G("They left the city.", "تركوا المدينة.") }, { gloss: G("They closed for a year.", "أغلقوا لمدة عام.") }], answer: 0, explain: L("“…dükkânları olmadığı hâlde sokakta satış yaptı.”", "«…dükkânları olmadığı hâlde sokakta satış yaptı.»", "sokakta satış") }) },
    { kind: "exercise", ex: choice({ id: "b2l4-r2", skill: "reading", tag: "concession", prompt: P.read, passage: antakya, stimulus: { tr: "Antakyalılar nasıl hissediyor?" }, options: [{ gloss: G("Hopeful", "متفائلون") }, { gloss: G("Angry", "غاضبون") }, { gloss: G("Indifferent", "غير مبالين") }], answer: 0, vocab: ["umut"], explain: L("“…yine de Antakyalılar umutlu.”", "«…yine de Antakyalılar umutlu.»", "umutlu") }) },
    { kind: "exercise", ex: listenText("b2l4-l1", "Yorgun olmama rağmen sana yardım ederim.", ["Yorgun olmama rağmen sana yardım ederim.", "Yorgun olduğum için sana yardım etmem.", "Yorgun olsam bile sana yardım etmem."], L("olmama rağmen = although I am.", "olmama rağmen = رغم أنني.", "olmama rağmen"), "concession") },
    { kind: "exercise", ex: translate({ id: "b2l4-t1", skill: "writing", tag: "concession", source: G("Despite the rain, we went out.", "رغم المطر خرجنا."), accept: ["Yağmura rağmen dışarı çıktık", "Yağmura rağmen çıktık", "Yağmura rağmen dışarıya çıktık"], vocab: ["ragmen"], explain: L("yağmur + a + rağmen.", "yağmur + a + rağmen.", "yağmura rağmen") }) },
    { kind: "exercise", ex: arrange({ id: "b2l4-a1", skill: "writing", tag: "concession", gloss: G("After the earthquake the city will be rebuilt.", "بعد الزلزال ستُبنى المدينة من جديد."), words: ["Depremden", "sonra", "şehir", "yeniden", "kurulacak"], distractors: ["rağmen"], vocab: ["deprem", "yeniden"], explain: L("yeniden = again, anew; kurulacak = will be founded/built.", "yeniden = من جديد؛ kurulacak = ستُبنى.", "yeniden kurulacak") }) },
    { kind: "exercise", ex: matchVocab("b2l4-m1", ["dayanisma", "umut", "deprem", "yeniden"]) },
    { kind: "exercise", ex: pictureChoice("kunefe", ["deprem", "umut", "dayanisma"], "b2l4-pc") },
    { kind: "exercise", ex: speak("b2l4-speak", "Her şeye rağmen umudumu kaybetmedim.", G("Despite everything, I didn’t lose hope.", "رغم كل شيء لم أفقد الأمل."), ["umut", "ragmen"]) },
  ],
};

/* ═══════════════════ B2 · Lesson 5 · Why it happened: cause & effect ═══════════════════ */

const climate = {
  tr: "Son yıllarda Amik Ovası'nda kuraklık ciddi bir sorun hâline geldi. Yağışlar azaldığı için çiftçiler tarlalarını eskisi gibi sulayamıyor. Kuraklıktan dolayı zeytin ve pamuk üretimi düştü. Bunun sonucunda bazı köylerde işsizlik arttı ve gençler büyük şehirlere göç etmeye başladı. Uzmanlara göre iklim değişikliği bu durumun başlıca nedenidir. Öte yandan damla sulama sayesinde bazı çiftçiler suyu yarı yarıya tasarruf ediyor.",
  gloss: G(
    "In recent years drought has become a serious problem on the Amik Plain. Because rainfall has decreased, farmers can’t water their fields as before. Due to the drought, olive and cotton production fell. As a result, unemployment rose in some villages and young people began migrating to the big cities. According to experts, climate change is the main cause of this situation. On the other hand, thanks to drip irrigation some farmers save half of their water.",
    "في السنوات الأخيرة أصبح الجفاف مشكلة خطيرة في سهل العمق. ولأن الأمطار قلّت لم يعد المزارعون قادرين على ريّ حقولهم كما كانوا. وبسبب الجفاف انخفض إنتاج الزيتون والقطن، ونتيجةً لذلك ارتفعت البطالة في بعض القرى وبدأ الشباب يهاجرون إلى المدن الكبرى. ووفقًا للخبراء فإن تغيّر المناخ هو السبب الرئيسي لهذا الوضع. ومن جهة أخرى يوفّر بعض المزارعين نصف مياههم بفضل الريّ بالتنقيط.",
  ),
};

export const causeEffectLesson: Lesson = {
  id: "b2-cause-effect",
  unit: "b2-u2",
  order: 2,
  emoji: "🌾",
  title: L("Why It Happened: Cause & Effect", "لماذا حدث: السبب والنتيجة", "Neden ve sonuç"),
  subtitle: L("-DIğI için · -DIğIndAn · sayesinde · yüzünden · dolayısıyla", "‎-DIğI için · ‎-DIğIndAn · sayesinde · yüzünden · dolayısıyla", "Sebep-sonuç bağlaçları"),
  objectives: [
    L("Give reasons with -DIğI için and -DIğIndAn", "ذكر الأسباب بـ ‎-DIğI için و‎-DIğIndAn", "-DIğI için, -DIğIndAn"),
    L("Contrast sayesinde (thanks to) and yüzünden (because of — bad)", "التمييز بين sayesinde (بفضل) وyüzünden (بسبب — سلبي)", "sayesinde / yüzünden"),
    L("Link causes and results: bu yüzden, dolayısıyla, sonucunda", "ربط الأسباب بالنتائج: bu yüzden وdolayısıyla وsonucunda", "Sonuç bağlaçları"),
  ],
  vocab: ["sonuc", "etki", "sayesinde", "dolayisiyla", "iklim", "kuraklik", "goc", "issizlik", "zeytin", "neden"],
  grammar: ["cause-effect"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🫒",
      title: L("The Amik Plain", "سهل العمق", "Amik Ovası"),
      text: L(
        "Around Antakya lies the Amik Plain: olive groves, cotton and wheat fields. Farmers here talk a lot about the weather — and about why harvests are changing. To explain causes and results in Turkish you need a small toolbox: because, since, thanks to, because of, therefore, as a result.",
        "حول أنطاكية يمتدّ سهل العمق: بساتين زيتون وحقول قطن وقمح. ويتحدّث المزارعون هنا كثيرًا عن الطقس وعن سبب تغيّر المحاصيل. ولشرح الأسباب والنتائج بالتركية تحتاج إلى صندوق أدوات صغير: لأنّ، بما أنّ، بفضل، بسبب، لذلك، ونتيجةً لذلك.",
        "Amik Ovası: zeytin, pamuk, buğday.",
      ),
    },
    { kind: "vocab", title: L("Cause & climate words", "كلمات السبب والمناخ", "Sebep ve iklim"), items: ["sonuc", "etki", "sayesinde", "dolayisiyla", "iklim", "kuraklik", "goc", "issizlik", "zeytin", "neden"] },
    {
      kind: "explain",
      title: L("Because: -DIğI için, -DIğIndAn", "لأنّ: ‎-DIğI için و‎-DIğIndAn", "-DIğI için, -DIğIndAn"),
      body: L(
        "You met **çünkü** (because) at A2. More advanced Turkish puts the reason FIRST, as a clause:\n**-DIğI için**: **Yağmur yağmadığı için ürün azaldı.** (Because it didn’t rain, the harvest shrank.)\n**-DIğIndAn (dolayı)** — more formal: **Yol kapalı olduğundan geç kaldık.**\nFuture reasons: **-(y)AcAğI için**: **Yarın sınavım olacağı için erken yatıyorum.**\nWith nouns: **X yüzünden / X'ten dolayı / X nedeniyle**: **kuraklık nedeniyle** (due to the drought).",
        "تعرّفت على **çünkü** (لأنّ) في المستوى A2. أما التركية المتقدّمة فتضع السبب أولًا في جملة:\n**-DIğI için**: **Yağmur yağmadığı için ürün azaldı.** (لأن المطر لم يهطل قلّ المحصول.)\n**-DIğIndAn (dolayı)** — أكثر رسمية: **Yol kapalı olduğundan geç kaldık.** (لأن الطريق كان مغلقًا تأخّرنا.)\nللسبب المستقبلي: **-(y)AcAğI için**: **Yarın sınavım olacağı için erken yatıyorum.**\nمع الأسماء: **X yüzünden / X'ten dolayı / X nedeniyle**: **kuraklık nedeniyle** (بسبب الجفاف).",
        "-DIğI için / -DIğIndAn; isim + nedeniyle / -DAn dolayı.",
      ),
      table: {
        head: [L("Pattern", "النمط", "Yapı"), L("Example", "مثال", "Örnek"), L("Register", "المستوى", "Üslup")],
        rows: [
          ["…, çünkü …", "Gelmedim, çünkü hastaydım.", "everyday"],
          ["-DIğI için", "Hasta olduğum için gelmedim.", "neutral"],
          ["-DIğIndAn", "Hasta olduğumdan gelmedim.", "formal"],
          ["noun + nedeniyle", "Hastalık nedeniyle gelmedim.", "formal / news"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l5-s1", skill: "grammar", tag: "cause-effect", root: "azal", rootGloss: G("decrease", "يقلّ"), target: G("because it decreased", "لأنه قلّ"), slots: [{ options: ["dığı", "diği", "tığı"], answer: "dığı", role: R.dik }, { options: ["n", "m", "ı"], answer: "n", role: R.poss }, { options: ["dan", "den", "tan"], answer: "dan", role: R.abl }], explain: L("azal + dığı + n + dan → azaldığından.", "azal + dığı + n + dan ← azaldığından.", "azaldığından") }) },
    { kind: "exercise", ex: fill({ id: "b2l5-f1", skill: "grammar", tag: "cause-effect", sentence: "Su az ___ çiftçiler damla sulama kullanıyor.", gloss: G("Because water is scarce, farmers use drip irrigation.", "لأن الماء قليل يستخدم المزارعون الريّ بالتنقيط."), options: ["olduğu için", "olmasına rağmen", "olsa bile"], answer: 0, explain: L("Reason → -DIğI için.", "سبب ← ‎-DIğI için.", "olduğu için") }) },
    {
      kind: "explain",
      title: L("Thanks to vs. because of", "بفضل مقابل بسبب", "sayesinde / yüzünden"),
      body: L(
        "Both mean “because of”, but the feeling differs:\n**sayesinde** = thanks to (good result): **Senin sayende sınavı geçtim.** (Thanks to you I passed.)\n**yüzünden** = because of (bad result, blame): **Senin yüzünden geç kaldık!** (We’re late because of you!)\nWith pronouns: **sayemde, sayende, sayesinde…** · **yüzümden, yüzünden…**\nResult connectors (start the second sentence):\n**bu yüzden / bu nedenle** (that’s why) · **dolayısıyla** (therefore, formal) · **bunun sonucunda** (as a result)",
        "كلاهما بمعنى «بسبب» لكن الشعور مختلف:\n**sayesinde** = بفضل (نتيجة جيدة): **Senin sayende sınavı geçtim.** (بفضلك نجحت في الامتحان.)\n**yüzünden** = بسبب (نتيجة سيئة، لوم): **Senin yüzünden geç kaldık!** (تأخّرنا بسببك!)\nمع الضمائر: **sayemde, sayende, sayesinde…** · **yüzümden, yüzünden…**\nروابط النتيجة (تبدأ الجملة الثانية):\n**bu yüzden / bu nedenle** (لذلك) · **dolayısıyla** (وبالتالي، رسمي) · **bunun sonucunda** (ونتيجةً لذلك)",
        "sayesinde (olumlu), yüzünden (olumsuz); bu yüzden, dolayısıyla.",
      ),
      compare: {
        ar: L("Arabic does the same: «بفضل» for good, «بسبب» (often) for bad. sayesinde = بفضل، yüzünden = بسبب / من وراء.", "العربية تفعل الشيء نفسه: «بفضل» للخير و«بسبب» غالبًا للشرّ. sayesinde = بفضل، وyüzünden = بسبب / من وراء.", "Arapça بفضل / بسبب."),
      },
    },
    { kind: "exercise", ex: choice({ id: "b2l5-c1", skill: "grammar", tag: "cause-effect", prompt: L("“Thanks to drip irrigation we save water.”", "«بفضل الريّ بالتنقيط نوفّر الماء.»", "Çevir:"), options: [{ tr: "Damla sulama sayesinde su tasarruf ediyoruz." }, { tr: "Damla sulama yüzünden su tasarruf ediyoruz." }, { tr: "Damla sulamaya rağmen su tasarruf ediyoruz." }], answer: 0, vocab: ["sayesinde"], explain: L("Good result → sayesinde.", "نتيجة جيدة ← sayesinde.", "sayesinde") }) },
    { kind: "exercise", ex: fill({ id: "b2l5-f2", skill: "grammar", tag: "cause-effect", sentence: "Trafik ___ toplantıyı kaçırdım.", gloss: G("I missed the meeting because of the traffic.", "فاتني الاجتماع بسبب الزحام."), options: ["yüzünden", "sayesinde", "rağmen"], answer: 0, explain: L("Bad result → yüzünden.", "نتيجة سيئة ← yüzünden.", "yüzünden") }) },
    { kind: "exercise", ex: fill({ id: "b2l5-f3", skill: "grammar", tag: "cause-effect", sentence: "Kuraklık arttı; ___ birçok genç şehre göç etti.", gloss: G("The drought grew; therefore many young people migrated to the city.", "اشتدّ الجفاف، وبالتالي هاجر كثير من الشباب إلى المدينة."), options: ["dolayısıyla", "rağmen", "sayesinde"], answer: 0, vocab: ["dolayisiyla", "goc"], explain: L("Result connector → dolayısıyla.", "رابط النتيجة ← dolayısıyla.", "dolayısıyla") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l5-d1",
        skill: "speaking",
        tag: "cause-effect",
        lines: [
          { speaker: "Gazeteci", tr: "Bu yıl zeytin hasadı nasıl?", gloss: G("How is the olive harvest this year?", "كيف قطاف الزيتون هذا العام؟") },
          { speaker: "Çiftçi", tr: "Yağmur az yağdığı için ürün düştü. Bu yüzden fiyatlar arttı.", gloss: G("Because it rained little, the crop fell. That's why prices rose.", "لأن المطر كان قليلًا انخفض المحصول، ولذلك ارتفعت الأسعار.") },
          { speaker: "Gazeteci", tr: "Peki, devlet yardım ediyor mu?", gloss: G("So, is the state helping?", "حسنًا، وهل تساعد الدولة؟") },
        ],
        gap: 1,
        options: ["Yağmur az yağdığı için ürün düştü. Bu yüzden fiyatlar arttı.", "Yağmur sayesinde ürün düştü, bile.", "Ürün düştüğü için yağmur az yağdı."],
        answer: 0,
        vocab: ["zeytin"],
        explain: L("Cause → effect: yağdığı için … bu yüzden …", "سبب ← نتيجة: yağdığı için … bu yüzden …", "yağdığı için"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b2l5-r1", skill: "reading", tag: "cause-effect", prompt: P.read, passage: climate, stimulus: { tr: "Zeytin üretimi neden düştü?" }, options: [{ gloss: G("Because of the drought", "بسبب الجفاف") }, { gloss: G("Because of drip irrigation", "بسبب الريّ بالتنقيط") }, { gloss: G("Because of floods", "بسبب الفيضانات") }], answer: 0, vocab: ["kuraklik"], explain: L("“Kuraklıktan dolayı zeytin ve pamuk üretimi düştü.”", "«Kuraklıktan dolayı zeytin ve pamuk üretimi düştü.»", "kuraklıktan dolayı") }) },
    { kind: "exercise", ex: choice({ id: "b2l5-r2", skill: "reading", tag: "cause-effect", prompt: P.read, passage: climate, stimulus: { tr: "Kuraklığın sonuçlarından biri hangisidir?" }, options: [{ gloss: G("Young people migrate to big cities.", "يهاجر الشباب إلى المدن الكبرى.") }, { gloss: G("More cotton is produced.", "يُنتَج قطن أكثر.") }, { gloss: G("Farmers use more water.", "يستخدم المزارعون ماء أكثر.") }], answer: 0, vocab: ["goc", "sonuc"], explain: L("“Bunun sonucunda … gençler büyük şehirlere göç etmeye başladı.”", "«Bunun sonucunda … gençler büyük şehirlere göç etmeye başladı.»", "göç") }) },
    { kind: "exercise", ex: listenText("b2l5-l1", "Senin sayende Türkçem çok gelişti.", ["Senin sayende Türkçem çok gelişti.", "Senin yüzünden Türkçem çok gelişti.", "Senin sayende Türkçem hiç gelişmedi."], L("sayende = thanks to you (positive).", "sayende = بفضلك (إيجابي).", "sayende"), "cause-effect") },
    { kind: "exercise", ex: translate({ id: "b2l5-t1", skill: "writing", tag: "cause-effect", source: G("Because the road was closed, we were late.", "لأن الطريق كان مغلقًا تأخّرنا."), accept: ["Yol kapalı olduğu için geç kaldık", "Yol kapalı olduğundan geç kaldık", "Yol kapalı olduğundan dolayı geç kaldık", "Yol kapandığı için geç kaldık"], explain: L("Reason clause first: Yol kapalı olduğu için…", "جملة السبب أولًا: Yol kapalı olduğu için…", "olduğu için") }) },
    { kind: "exercise", ex: arrange({ id: "b2l5-a1", skill: "writing", tag: "cause-effect", gloss: G("Climate change affects the whole world.", "تغيّر المناخ يؤثّر على العالم كله."), words: ["İklim", "değişikliği", "bütün", "dünyayı", "etkiliyor"], distractors: ["sayesinde"], vocab: ["iklim", "etki"], explain: L("etkilemek = to affect (from etki).", "etkilemek = يؤثّر (من etki).", "etkiliyor") }) },
    { kind: "exercise", ex: matchVocab("b2l5-m1", ["iklim", "kuraklik", "issizlik", "goc"]) },
    { kind: "exercise", ex: pictureChoice("zeytin", ["iklim", "kuraklik", "goc"], "b2l5-pc") },
    { kind: "exercise", ex: speak("b2l5-speak", "Kuraklık nedeniyle ürün azaldı.", G("Due to the drought, the harvest decreased.", "بسبب الجفاف قلّ المحصول."), ["kuraklik"]) },
  ],
};

/* ═══════════════════ B2 · Lesson 6 · Building an argument: connectors ═══════════════════ */

const debate = {
  tr: "Okullarda cep telefonu yasaklanmalı mı? Bazı veliler bu fikri savunuyor; onlara göre telefonlar dikkati dağıtıyor. Üstelik çocuklar sosyal medyada çok vakit kaybediyor. Oysa öğretmenlerin bir kısmı farklı düşünüyor: telefon, doğru kullanıldığında güçlü bir öğrenme aracı olabilir. Ayrıca acil durumlarda aileler çocuklarına ulaşabilmeli. Ancak her iki taraf da bir konuda anlaşıyor: kurallar net olmalı. Özetle, yasak değil, dengeli bir kullanım gerekiyor.",
  gloss: G(
    "Should mobile phones be banned in schools? Some parents defend this idea; according to them, phones distract attention. Moreover, children waste a lot of time on social media. Some teachers, however, think differently: a phone, when used correctly, can be a powerful learning tool. Besides, in emergencies families must be able to reach their children. But both sides agree on one point: the rules must be clear. In short, what is needed is balanced use, not a ban.",
    "هل يجب منع الهواتف المحمولة في المدارس؟ بعض أولياء الأمور يدافعون عن هذه الفكرة؛ فالهواتف برأيهم تشتّت الانتباه. علاوة على ذلك يضيّع الأطفال وقتًا طويلًا على وسائل التواصل. في حين يرى بعض المعلّمين غير ذلك: فالهاتف إذا استُخدم بشكل صحيح قد يكون أداة تعلّم قوية. كما يجب أن تتمكّن العائلات من الوصول إلى أطفالها في الحالات الطارئة. لكن الطرفين يتّفقان على أمر واحد: يجب أن تكون القواعد واضحة. وخلاصة القول: المطلوب استخدام متوازن لا منع.",
  ),
};

export const connectorsLesson: Lesson = {
  id: "b2-connectors",
  unit: "b2-u2",
  order: 3,
  emoji: "⚖️",
  title: L("Building an Argument: Connectors", "بناء الحجّة: أدوات الربط", "Tartışma: bağlaçlar"),
  subtitle: L("üstelik · ayrıca · oysa · ancak · öte yandan · özetle", "üstelik · ayrıca · oysa · ancak · öte yandan · özetle", "Metin bağlaçları"),
  objectives: [
    L("Add points: ayrıca, üstelik, hem … hem de", "إضافة نقاط: ayrıca وüstelik وhem … hem de", "Ekleme: ayrıca, üstelik"),
    L("Contrast: oysa, ancak, öte yandan, buna karşın", "المقارنة: oysa وancak وöte yandan وbuna karşın", "Karşıtlık: oysa, ancak"),
    L("Open and close an opinion: bence, bana göre, özetle, sonuç olarak", "افتتاح الرأي واختتامه: bence وbana göre وözetle وsonuç olarak", "Görüş açma ve bağlama"),
  ],
  vocab: ["ustelik", "oysa", "ayrica", "ancak", "ozetle", "savunmak", "taraf", "hosgoru", "inanc", "karsi"],
  grammar: ["connectors"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🗣️",
      title: L("A debate in a Hatay café", "نقاش في مقهى بهاتاي", "Kahvede bir tartışma"),
      text: L(
        "Hatay is proud of its hoşgörü — tolerance: people of different faiths have lived side by side for centuries, and they argue, too, over tea. A good argument needs glue words: moreover, however, whereas, on the other hand, in short. With them, your Turkish sounds organised and grown-up.",
        "تفخر هاتاي بـ«الهوشغورو» أي التسامح: فقد عاش أتباع أديان مختلفة جنبًا إلى جنب منذ قرون، ويتجادلون أيضًا على الشاي. والحجّة الجيدة تحتاج إلى كلمات لاصقة: علاوة على ذلك، لكن، في حين، من جهة أخرى، وخلاصة القول. بها تبدو تركيتك منظّمة وناضجة.",
        "Hatay'ın hoşgörüsü; bağlaçlarla düzenli konuşmak.",
      ),
    },
    { kind: "vocab", title: L("Debate words", "كلمات النقاش", "Tartışma kelimeleri"), items: ["ustelik", "oysa", "ayrica", "ancak", "ozetle", "savunmak", "taraf", "hosgoru", "inanc", "karsi"] },
    {
      kind: "explain",
      title: L("Adding and contrasting", "الإضافة والمقابلة", "Ekleme ve karşıtlık"),
      body: L(
        "**Adding:** **ayrıca** (also, besides) · **üstelik** (moreover — adds a stronger point) · **hem … hem de** (both … and) · **bunun yanı sıra** (in addition to this)\n**Contrasting:** **ama / fakat** (but — everyday) · **ancak** (however — formal) · **oysa / oysaki** (whereas, yet — reality contradicts) · **öte yandan** (on the other hand) · **buna karşın / buna rağmen** (despite this)\n**Oysa** often shows surprise: **Herkes kolay dedi. Oysa çok zordu.** (Everyone said it was easy. Yet it was very hard.)",
        "**الإضافة:** **ayrıca** (كما، فضلًا عن ذلك) · **üstelik** (علاوة على ذلك — يضيف نقطة أقوى) · **hem … hem de** (كلٌّ من … و…) · **bunun yanı sıra** (إلى جانب ذلك)\n**المقابلة:** **ama / fakat** (لكن — يومي) · **ancak** (غير أنّ — رسمي) · **oysa / oysaki** (في حين، والحال أنّ — الواقع يناقض) · **öte yandan** (من جهة أخرى) · **buna karşın / buna rağmen** (رغم ذلك)\nو**oysa** تُظهر الدهشة غالبًا: **Herkes kolay dedi. Oysa çok zordu.** (قال الجميع إنه سهل، والحال أنه كان صعبًا جدًّا.)",
        "Ekleme: ayrıca, üstelik; karşıtlık: ancak, oysa, öte yandan.",
      ),
      table: {
        head: [L("Function", "الوظيفة", "İşlev"), L("Everyday", "يومي", "Günlük"), L("Formal", "رسمي", "Resmî")],
        rows: [
          ["add", "bir de, hem de", "ayrıca, bunun yanı sıra"],
          ["stronger point", "hatta", "üstelik"],
          ["contrast", "ama, fakat", "ancak, öte yandan"],
          ["reality vs. expectation", "halbuki", "oysa"],
          ["conclude", "kısacası", "özetle, sonuç olarak"],
        ],
      },
      compare: {
        ar: L("Some are Arabic loans with shifted meanings: fakat ← فقط, but Turkish fakat means “but”, not «فقط»; halbuki ← حال + ki. (ancak is Turkic.)", "كثير منها دخيل من العربية: fakat ← «فقط»، وhalbuki ← «حال + ki»، لكن المعنى تغيّر: fakat التركية تعني «لكن» لا «فقط». (أما ancak فتركية الأصل.)", "fakat ← Arapça فقط ama anlam farklı."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b2l6-f1", skill: "grammar", tag: "connectors", sentence: "Bu ev çok pahalı. ___ şehir merkezine uzak.", gloss: G("This house is very expensive. Moreover, it’s far from the city centre.", "هذا البيت غالٍ جدًّا، علاوة على أنه بعيد عن مركز المدينة."), options: ["Üstelik", "Oysa", "Ancak"], answer: 0, vocab: ["ustelik"], explain: L("Adding a second negative point → Üstelik.", "إضافة نقطة سلبية ثانية ← Üstelik.", "Üstelik") }) },
    { kind: "exercise", ex: fill({ id: "b2l6-f2", skill: "grammar", tag: "connectors", sentence: "Herkes sınav kolay olacak dedi. ___ çok zordu.", gloss: G("Everyone said the exam would be easy. Yet it was very hard.", "قال الجميع إن الامتحان سيكون سهلًا، والحال أنه كان صعبًا جدًّا."), options: ["Oysa", "Ayrıca", "Üstelik"], answer: 0, vocab: ["oysa"], explain: L("Reality contradicts expectation → Oysa.", "الواقع يناقض التوقّع ← Oysa.", "Oysa") }) },
    { kind: "exercise", ex: choice({ id: "b2l6-c1", skill: "grammar", tag: "connectors", prompt: L("Which connector is formal “however”?", "أيّ رابط يعني «غير أنّ» بأسلوب رسمي؟", "Resmî “ama” hangisi?"), options: [{ tr: "ancak" }, { tr: "hatta" }, { tr: "bir de" }], answer: 0, vocab: ["ancak"], explain: L("ancak = however (formal); hatta = even; bir de = also.", "ancak = غير أنّ (رسمي)؛ hatta = بل حتى؛ bir de = وأيضًا.", "ancak") }) },
    {
      kind: "explain",
      title: L("Opening and closing an opinion", "افتتاح الرأي واختتامه", "Görüş bildirme"),
      body: L(
        "**Opening:** **Bence / Bana göre** (in my opinion) · **Bana kalırsa** (if you ask me) · **Kanımca** (in my view — formal)\n**Presenting sides:** **Bir yandan … öte yandan …** (on the one hand … on the other) · **X'i savunanlar …** (those who defend X)\n**Agreeing / disagreeing:** **Size katılıyorum / katılmıyorum.** (I agree / don’t agree with you.) · **Haklısınız, ancak …** (You’re right, but …) · **X'e karşıyım.** (I’m against X.)\n**Closing:** **Özetle / Kısacası** (in short) · **Sonuç olarak** (in conclusion)",
        "**الافتتاح:** **Bence / Bana göre** (برأيي) · **Bana kalırsa** (إن سألتني) · **Kanımca** (في اعتقادي — رسمي)\n**عرض الأطراف:** **Bir yandan … öte yandan …** (من جهة … ومن جهة أخرى …) · **X'i savunanlar …** (المدافعون عن X)\n**الموافقة والمخالفة:** **Size katılıyorum / katılmıyorum.** (أوافقك / لا أوافقك.) · **Haklısınız, ancak …** (معك حق، لكن …) · **X'e karşıyım.** (أنا ضد X.)\n**الاختتام:** **Özetle / Kısacası** (باختصار) · **Sonuç olarak** (في الختام)",
        "Bence, bir yandan … öte yandan, katılıyorum, özetle.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l6-c2", skill: "speaking", tag: "connectors", prompt: L("Politely disagree with someone in a debate.", "اعترض بلطف على شخص في نقاش.", "Kibarca karşı çık:"), options: [{ tr: "Haklısınız, ancak ben farklı düşünüyorum." }, { tr: "Saçmalama, yanlışsın." }, { tr: "Üstelik size katılıyorum." }], answer: 0, explain: L("Haklısınız, ancak … = You’re right, but … (polite).", "Haklısınız, ancak … = معك حق، لكن … (مؤدّب).", "Haklısınız, ancak") }) },
    { kind: "exercise", ex: fill({ id: "b2l6-f3", skill: "grammar", tag: "connectors", sentence: "Bir ___ şehir hayatı heyecanlı, öte yandan çok yorucu.", gloss: G("On the one hand city life is exciting, on the other hand very tiring.", "من جهة حياة المدينة مثيرة، ومن جهة أخرى متعبة جدًّا."), options: ["yandan", "taraftan", "karşı"], answer: 0, explain: L("Bir yandan … öte yandan … (fixed pair).", "Bir yandan … öte yandan … (زوج ثابت).", "Bir yandan") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l6-d1",
        skill: "speaking",
        tag: "connectors",
        lines: [
          { speaker: "Kerem", tr: "Bence okullarda telefon tamamen yasaklanmalı.", gloss: G("I think phones should be completely banned in schools.", "برأيي يجب منع الهواتف تمامًا في المدارس.") },
          { speaker: "Leyla", tr: "Size kısmen katılıyorum, ancak acil durumlarda aileler çocuklarına ulaşabilmeli.", gloss: G("I partly agree with you, but in emergencies families must be able to reach their children.", "أوافقك جزئيًّا، لكن يجب أن تتمكّن العائلات من الوصول إلى أطفالها في الطوارئ.") },
          { speaker: "Kerem", tr: "Haklısın, bunu düşünmemiştim.", gloss: G("You're right, I hadn't thought of that.", "معك حق، لم أفكّر في ذلك.") },
        ],
        gap: 1,
        options: ["Size kısmen katılıyorum, ancak acil durumlarda aileler çocuklarına ulaşabilmeli.", "Üstelik size katılmıyorum, oysa telefon.", "Özetle, bence evet hayır."],
        answer: 0,
        explain: L("Partial agreement + ancak + a counter-argument.", "موافقة جزئية + ancak + حجّة مضادّة.", "katılıyorum, ancak"),
      }),
    },
    {
      kind: "culture",
      emoji: "🕊️",
      title: L("Hoşgörü: the Hatay way", "التسامح على طريقة هاتاي", "Hatay hoşgörüsü"),
      body: L(
        "In Antakya the Habib-i Neccar Mosque, the Church of St Peter and an old synagogue stand within walking distance. Locals like to say that on holidays — Ramadan, Easter or Passover — neighbours visit each other with sweets. Turkish debate culture values strong opinions, but also the phrase “Saygı duyuyorum” (I respect your view).",
        "في أنطاكية يقف جامع حبيب النجار وكنيسة القديس بطرس وكنيس قديم على مسافة قريبة سيرًا على الأقدام. ويحبّ أهلها القول إن الجيران يتزاورون حاملين الحلوى في الأعياد — رمضان والفصح وعيد الفصح اليهودي. وثقافة النقاش التركية تقدّر الآراء القوية، لكنها تقدّر أيضًا عبارة «Saygı duyuyorum» (أحترم رأيك).",
        "Habib-i Neccar Camii, St. Pierre Kilisesi, sinagog.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l6-r1", skill: "reading", tag: "connectors", prompt: P.read, passage: debate, stimulus: { tr: "Öğretmenlerin bir kısmı ne düşünüyor?" }, options: [{ gloss: G("Phones can be a learning tool if used correctly.", "يمكن أن يكون الهاتف أداة تعلّم إذا استُخدم بشكل صحيح.") }, { gloss: G("Phones must be banned completely.", "يجب منع الهواتف تمامًا.") }, { gloss: G("Rules are not necessary.", "القواعد غير ضرورية.") }], answer: 0, explain: L("“Oysa öğretmenlerin bir kısmı farklı düşünüyor: telefon … güçlü bir öğrenme aracı olabilir.”", "«Oysa öğretmenlerin bir kısmı farklı düşünüyor: telefon … güçlü bir öğrenme aracı olabilir.»", "öğrenme aracı") }) },
    { kind: "exercise", ex: choice({ id: "b2l6-r2", skill: "reading", tag: "connectors", prompt: P.read, passage: debate, stimulus: { tr: "Metnin sonucu nedir?" }, options: [{ gloss: G("Balanced use, not a ban", "استخدام متوازن لا منع") }, { gloss: G("A total ban", "منع كامل") }, { gloss: G("No rules at all", "لا قواعد إطلاقًا") }], answer: 0, vocab: ["ozetle"], explain: L("“Özetle, yasak değil, dengeli bir kullanım gerekiyor.”", "«Özetle, yasak değil, dengeli bir kullanım gerekiyor.»", "Özetle") }) },
    { kind: "exercise", ex: listenText("b2l6-l1", "Bir yandan haklısın, öte yandan çok pahalı.", ["Bir yandan haklısın, öte yandan çok pahalı.", "Bir yandan haklısın, üstelik çok ucuz.", "Haklı değilsin, çünkü çok pahalı."], L("Bir yandan … öte yandan … = on the one hand … on the other.", "Bir yandan … öte yandan … = من جهة … ومن جهة أخرى …", "öte yandan"), "connectors") },
    { kind: "exercise", ex: translate({ id: "b2l6-t1", skill: "writing", tag: "connectors", source: G("I agree with you.", "أوافقك الرأي."), accept: ["Size katılıyorum", "Sana katılıyorum", "Ben size katılıyorum", "Ben sana katılıyorum"], explain: L("katılmak takes the dative: size / sana katılıyorum.", "‏katılmak تأخذ حالة الاتجاه: size / sana katılıyorum.", "katılıyorum") }) },
    { kind: "exercise", ex: arrange({ id: "b2l6-a1", skill: "writing", tag: "connectors", gloss: G("Both sides defend their own ideas.", "يدافع كلا الطرفين عن أفكاره."), words: ["Her", "iki", "taraf", "da", "kendi", "fikrini", "savunuyor"], distractors: ["oysa"], vocab: ["taraf", "savunmak"], explain: L("her iki taraf da = both sides.", "her iki taraf da = كلا الطرفين.", "her iki taraf da") }) },
    { kind: "exercise", ex: matchVocab("b2l6-m1", ["hosgoru", "inanc", "taraf", "savunmak"]) },
    { kind: "exercise", ex: typeWord("hosgoru", "b2l6-tw") },
    { kind: "exercise", ex: speak("b2l6-speak", "Haklısınız, ancak ben farklı düşünüyorum.", G("You’re right, but I think differently.", "معك حق، لكنني أفكّر بشكل مختلف."), ["ancak"]) },
  ],
};
