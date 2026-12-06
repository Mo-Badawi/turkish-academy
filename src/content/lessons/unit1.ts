import {
  L,
  G,
  P,
  ROLE,
  arrange,
  choice,
  dialogue,
  dictation,
  fill,
  listenText,
  listenWord,
  match,
  matchVocab,
  meaningChoice,
  pictureChoice,
  speak,
  suffix,
  translate,
  turkishChoice,
  typeWord,
} from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ Lesson 1 · The Turkish alphabet ═══════════════════ */

export const alphabetLesson: Lesson = {
  id: "a1-alphabet",
  unit: "a1-u1",
  order: 1,
  emoji: "🔤",
  title: L("The Turkish Alphabet", "الأبجدية التركية", "Türk Alfabesi"),
  subtitle: L("29 letters, one sound each", "29 حرفًا، لكل حرف صوت واحد", "29 harf, her harfe bir ses"),
  objectives: [
    L("Recognise all 29 letters of the Turkish alphabet", "التعرّف على حروف الأبجدية التركية الـ29", "Türk alfabesinin 29 harfini tanımak"),
    L("Pronounce the special letters ç, ş, ğ, ı, ö, ü and c", "نطق الحروف الخاصة ç وş وğ وı وö وü وc", "Özel harfleri (ç, ş, ğ, ı, ö, ü, c) doğru söylemek"),
    L("Read simple Turkish words aloud", "قراءة كلمات تركية بسيطة بصوت عالٍ", "Basit Türkçe kelimeleri sesli okumak"),
  ],
  vocab: ["araba", "cay", "seker", "cami", "isik", "agac", "uzum", "goz", "ogretmen", "kedi"],
  grammar: ["alphabet-sounds"],
  xp: 20,
  steps: [
    {
      kind: "intro",
      scene: "🔤",
      title: L("Welcome to Turkish!", "أهلًا بك في التركية!", "Türkçeye hoş geldin!"),
      text: L(
        "Since 1928 Turkish has been written in the Latin alphabet. The great news: Turkish is phonetic. Every letter has exactly one sound, and every letter is pronounced. Once you know the 29 letters, you can read any Turkish word aloud.",
        "منذ عام 1928 تُكتب التركية بالحروف اللاتينية. والخبر السار: التركية لغة صوتية، فلكل حرف صوت واحد فقط، وكل حرف يُنطق. بمجرد أن تتعلم الحروف الـ29 ستتمكن من قراءة أي كلمة تركية.",
        "Türkçe 1928'den beri Latin alfabesiyle yazılıyor. Güzel haber: Türkçe okunduğu gibi yazılır. Her harfin tek bir sesi vardır ve her harf okunur.",
      ),
    },
    {
      kind: "alphabet",
      title: L("Tap each letter to hear it", "اضغط على كل حرف لتسمعه", "Dinlemek için harflere dokun"),
      letters: [],
    },
    {
      kind: "explain",
      title: L("Letters that surprise beginners", "حروف تفاجئ المبتدئين", "Yeni başlayanları şaşırtan harfler"),
      body: L(
        "**C** is never “k” or “s” — it sounds like the j in “jam”: **cami** (mosque).\n**Ç** = “ch”: **çay** (tea). **Ş** = “sh”: **şeker** (sugar).\n**I ı** (no dot) and **İ i** (with dot) are two different letters and two different sounds. The dot stays even on capitals: **İstanbul**.\n**Ğ** is silent: it lengthens the vowel before it — **dağ** sounds like “daa”.",
        "**C** لا تُنطق أبدًا «ك» أو «س»، بل مثل «ج»: **cami** (جامع).\n**Ç** = «تش»: **çay** (شاي). **Ş** = «ش»: **şeker** (سكّر).\n**I ı** (بلا نقطة) و**İ i** (بنقطة) حرفان مختلفان بصوتين مختلفين، والنقطة تبقى حتى في الحرف الكبير: **İstanbul**.\n**Ğ** لا تُنطق، بل تُطيل الحرف المتحرك الذي قبلها: **dağ** تُنطق «داا».",
        "**C** “ce” diye okunur: **cami**.\n**Ç**: **çay**. **Ş**: **şeker**.\n**I ı** ve **İ i** iki ayrı harftir; büyük harfte de nokta korunur: **İstanbul**.\n**Ğ** önceki ünlüyü uzatır: **dağ** “daa” gibi okunur.",
      ),
      examples: [
        { tr: "cami", gloss: G("mosque", "مسجد / جامع") },
        { tr: "çay", gloss: G("tea", "شاي") },
        { tr: "şeker", gloss: G("sugar", "سكّر") },
        { tr: "ışık", gloss: G("light", "ضوء") },
        { tr: "dağ", gloss: G("mountain", "جبل") },
      ],
      compare: {
        ar: L(
          "Two big differences from Arabic: (1) Turkish writes every vowel — there are no unwritten short vowels as in Arabic script. (2) Many Arabic sounds (ح، خ، ع، ق، ص، ض، ط، ظ، ث، ذ) have no separate letter. Words borrowed from Arabic use Turkish sounds: kitap (كتاب)، saat (ساعة)، hesap (حساب).",
          "فرقان كبيران عن العربية: (1) التركية تكتب كل الحركات، فلا توجد حركات قصيرة غير مكتوبة كما في الخط العربي. (2) كثير من الأصوات العربية (ح، خ، ع، ق، ص، ض، ط، ظ، ث، ذ) ليس لها حرف خاص. الكلمات المأخوذة من العربية تُنطق بأصوات تركية: kitap (كتاب)، saat (ساعة)، hesap (حساب).",
          "Arapçadan farkı: Türkçede bütün ünlüler yazılır; Arapçadaki ح، خ، ع، ق gibi seslerin ayrı harfi yoktur.",
        ),
        en: L(
          "Unlike English, Turkish spelling is consistent: no silent letters, no “c = k or s” guessing. The letters q, w and x are not part of the native alphabet.",
          "على عكس الإنجليزية، الإملاء التركي ثابت: لا حروف صامتة ولا تخمين. والحروف q وw وx ليست من الأبجدية التركية.",
          "İngilizcenin aksine Türkçede sessiz harf yoktur; q, w ve x Türk alfabesinde yer almaz.",
        ),
      },
    },
    { kind: "vocab", title: L("Your first words", "كلماتك الأولى", "İlk kelimelerin"), items: ["araba", "cay", "seker", "cami", "isik", "uzum"] },
    { kind: "exercise", ex: pictureChoice("cay", ["seker", "araba", "uzum"]) },
    {
      kind: "exercise",
      ex: choice({
        id: "l1-ch",
        skill: "grammar",
        tag: "alphabet",
        prompt: L("Which letter makes the “ch” sound (as in “chair”)?", "أيّ حرف يُنطق «تش»؟", "Hangi harf “ç” sesini verir?"),
        options: [{ tr: "Ç" }, { tr: "C" }, { tr: "Ş" }, { tr: "J" }],
        answer: 0,
        explain: L(
          "Ç (with a tail, called a cedilla) = “ch”. Plain C sounds like “j” in “jam”, Ş = “sh”, J = “s” in “measure”.",
          "Ç (بذيل صغير) = «تش». أما C فتُنطق «ج»، وŞ = «ش»، وJ = «ج» الشامية.",
          "Ç = “çe”; C = “ce”; Ş = “şe”; J = “je”.",
        ),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l1-c",
        skill: "grammar",
        tag: "alphabet",
        prompt: L("How is the C in “cami” (mosque) pronounced?", "كيف يُنطق حرف C في كلمة «cami»؟", "“cami” kelimesindeki C nasıl okunur?"),
        stimulus: { tr: "cami", audio: true, emoji: "🕌" },
        options: [
          { text: L("like “j” in “jam”", "مثل «ج»", "“ce” gibi") },
          { text: L("like “k” in “cat”", "مثل «ك»", "“ke” gibi") },
          { text: L("like “s” in “city”", "مثل «س»", "“se” gibi") },
        ],
        answer: 0,
        explain: L("In Turkish, C is always the “j” sound. “Cami” ≈ “jah-mee”.", "حرف C في التركية يُنطق دائمًا «ج». «cami» تُنطق «جامي».", "C her zaman “ce” sesidir."),
      }),
    },
    { kind: "exercise", ex: listenWord("seker", ["cay", "isik"]) },
    {
      kind: "exercise",
      ex: choice({
        id: "l1-dotless",
        skill: "reading",
        tag: "alphabet",
        prompt: L("Which word contains the dotless ı?", "أيّ كلمة تحتوي على ı بلا نقطة؟", "Hangi kelimede noktasız ı var?"),
        options: [{ tr: "ışık" }, { tr: "iki" }, { tr: "elma" }, { tr: "kedi" }],
        answer: 0,
        explain: L(
          "“Işık” (light) has two dotless ı’s. “İki” and “kedi” use the dotted i — a different sound.",
          "«ışık» (ضوء) فيها حرفا ı بلا نقطة. أما «iki» و«kedi» ففيهما i بنقطة، وهو صوت مختلف.",
          "“Işık” kelimesinde iki tane noktasız ı vardır.",
        ),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l1-capital",
        skill: "writing",
        tag: "alphabet",
        prompt: L("What is the capital letter of “i” (with a dot)?", "ما الحرف الكبير لـ «i» (بنقطة)؟", "Noktalı “i” harfinin büyüğü hangisi?"),
        options: [{ tr: "İ" }, { tr: "I" }, { tr: "Í" }],
        answer: 0,
        explain: L(
          "Turkish keeps the dot on capitals: i → İ (İstanbul). Without a dot, I is the capital of ı.",
          "التركية تحتفظ بالنقطة في الحرف الكبير: i ← İ (İstanbul). أما I بلا نقطة فهو الحرف الكبير لـ ı.",
          "i → İ, ı → I.",
        ),
      }),
    },
    {
      kind: "exercise",
      ex: match({
        id: "l1-sounds",
        skill: "grammar",
        tag: "alphabet",
        prompt: L("Match each letter with its sound", "طابِق كل حرف مع صوته", "Harfleri sesleriyle eşleştir"),
        pairs: [
          { left: { tr: "Ç" }, right: { text: L("ch (çay)", "تش (çay)", "çe (çay)") } },
          { left: { tr: "Ş" }, right: { text: L("sh (şeker)", "ش (şeker)", "şe (şeker)") } },
          { left: { tr: "C" }, right: { text: L("j (cami)", "ج (cami)", "ce (cami)") } },
          { left: { tr: "Ğ" }, right: { text: L("lengthens vowel (dağ)", "تُطيل الحركة (dağ)", "uzatma (dağ)") } },
        ],
        explain: L("Ç = ch · Ş = sh · C = j · Ğ = silent, lengthens the vowel before it.", "Ç = تش · Ş = ش · C = ج · Ğ = لا تُنطق وتُطيل ما قبلها.", "Ç, Ş, C, Ğ"),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l1-gh",
        skill: "grammar",
        tag: "alphabet",
        prompt: L("Which statement about Ğ is true?", "أيّ عبارة صحيحة عن حرف Ğ؟", "Ğ hakkında hangisi doğru?"),
        options: [
          { text: L("It never begins a word", "لا يأتي أبدًا في أول الكلمة", "Kelime başında gelmez") },
          { text: L("It sounds like Arabic غ in every word", "يُنطق مثل الغين العربية في كل كلمة", "Her zaman Arapça غ gibidir") },
          { text: L("It sounds like English “g” in “go”", "يُنطق مثل g في «go»", "“g” gibi okunur") },
        ],
        answer: 0,
        explain: L(
          "No Turkish word starts with ğ. In standard Istanbul Turkish it is not pronounced as a consonant; it lengthens the previous vowel (dağ → “daa”, ağaç → “aaaç”).",
          "لا توجد كلمة تركية تبدأ بـ ğ. في التركية الفصيحة (لهجة إسطنبول) لا يُنطق كحرف ساكن، بل يُطيل الحركة السابقة (dağ ← «داا»).",
          "Hiçbir Türkçe kelime ğ ile başlamaz; ğ önceki ünlüyü uzatır.",
        ),
      }),
    },
    { kind: "exercise", ex: dictation("seker", "l1-dict-seker", "alphabet") },
    { kind: "exercise", ex: listenWord("agac", ["araba", "cay"], undefined, "l1-lw-agac") },
    { kind: "exercise", ex: speak("l1-speak", "Türkçe", G("Turkish (language)", "اللغة التركية"), ["turkce"]) },
  ],
};

/* ═══════════════════ Lesson 2 · Vowels & vowel harmony ═══════════════════ */

export const pronunciationLesson: Lesson = {
  id: "a1-pronunciation",
  unit: "a1-u1",
  order: 2,
  emoji: "🎵",
  title: L("Vowels & Vowel Harmony", "الحركات والتوافق الصوتي", "Ünlüler ve Ünlü Uyumu"),
  subtitle: L("The music of Turkish", "موسيقى اللغة التركية", "Türkçenin müziği"),
  objectives: [
    L("Pronounce the 8 Turkish vowels, including ö, ü and ı", "نطق الحركات التركية الثماني بما فيها ö وü وı", "Sekiz ünlüyü doğru söylemek"),
    L("Sort vowels into front (e i ö ü) and back (a ı o u)", "تصنيف الحركات إلى أمامية وخلفية", "Ünlüleri kalın ve ince olarak ayırmak"),
    L("Use 2-way vowel harmony to make plurals with -ler / -lar", "استخدام التوافق الصوتي لصنع الجمع بـ -ler / -lar", "Çoğul ekini (-ler/-lar) ünlü uyumuyla kullanmak"),
  ],
  vocab: ["ev", "kitap", "goz", "okul", "kedi", "araba", "gul", "cicek", "uc"],
  grammar: ["vowel-harmony", "plural"],
  xp: 20,
  steps: [
    {
      kind: "intro",
      scene: "🎵",
      title: L("Turkish sings in harmony", "التركية تغنّي بانسجام", "Türkçe uyumla şarkı söyler"),
      text: L(
        "Turkish builds words by adding suffixes. Those suffixes change their vowels to match the word they join — this is called vowel harmony. Master it today and every future grammar point becomes easier.",
        "تبني التركية الكلمات بإضافة لواحق. وهذه اللواحق تغيّر حركاتها لتنسجم مع الكلمة التي تلتصق بها، وهذا يسمى «التوافق الصوتي». أتقنه اليوم وسيصبح كل درس قواعد لاحق أسهل.",
        "Türkçe kelimelere ek getirerek kelime kurar. Ekler, eklendikleri kelimeye uyum sağlar: buna ünlü uyumu denir.",
      ),
    },
    {
      kind: "explain",
      title: L("The 8 vowels", "الحركات الثماني", "Sekiz ünlü"),
      body: L(
        "Turkish has 8 vowels. Two questions describe each one: is it made at the **front** or the **back** of the mouth, and are the lips **rounded**?\n**ö** = say “e” and round your lips. **ü** = say “ee” and round your lips. **ı** = relax your lips completely and say a short “uh”.",
        "في التركية ثماني حركات، ويصف كلًّا منها سؤالان: هل تُنطق في **مقدّمة** الفم أم في **مؤخّرته**؟ وهل الشفتان **مضمومتان**؟\n**ö** = انطق «e» مع ضمّ الشفتين. **ü** = انطق «إي» مع ضمّ الشفتين. **ı** = أرخِ شفتيك تمامًا وانطق صوتًا قصيرًا مكتومًا.",
        "Türkçede 8 ünlü vardır: kalın-ince ve düz-yuvarlak olarak sınıflanır.",
      ),
      table: {
        head: [L("", "", ""), L("Unrounded", "غير مضمومة", "Düz"), L("Rounded", "مضمومة", "Yuvarlak")],
        rows: [
          ["Front · ince", "e · i", "ö · ü"],
          ["Back · kalın", "a · ı", "o · u"],
        ],
      },
      examples: [
        { tr: "göz", gloss: G("eye", "عين") },
        { tr: "üzüm", gloss: G("grapes", "عنب") },
        { tr: "ışık", gloss: G("light", "ضوء") },
      ],
      compare: {
        ar: L(
          "Arabic has 3 vowel qualities (a, i, u — short and long). Turkish has 8. The sounds ö, ü, ı and e do not exist in standard Arabic, so practise them slowly with the audio.",
          "في العربية ثلاث حركات أساسية (الفتحة والكسرة والضمة بقصيرها وطويلها)، أما التركية ففيها ثماني حركات. الأصوات ö وü وı وe غير موجودة في العربية الفصحى، فتدرّب عليها ببطء مع الصوت.",
          "Arapçada 3 temel ünlü vardır, Türkçede 8.",
        ),
        en: L(
          "English has no ö or ü; they are close to German ö/ü or French “eu”/“u”. Turkish vowels are short and pure — don’t glide them like English “o” in “go”.",
          "لا يوجد في الإنجليزية ö أو ü. الحركات التركية قصيرة وصافية.",
          "İngilizcede ö ve ü yoktur.",
        ),
      },
    },
    { kind: "exercise", ex: listenText("l2-uc", "üç", ["üç", "uç"], L("“üç” = three (rounded front ü). “uç” = tip/end (back u). One vowel changes the meaning!", "«üç» = ثلاثة (ü)، و«uç» = طرف (u). حركة واحدة تغيّر المعنى!", "“üç” = 3, “uç” = bir şeyin ucu."), "pronunciation") },
    { kind: "exercise", ex: listenText("l2-kir", "kır", ["kır", "kir"], L("“kır” (dotless ı) = countryside. “kir” (dotted i) = dirt. Listen for the relaxed, unsmiling ı.", "«kır» (ı بلا نقطة) = الريف، و«kir» (i بنقطة) = الوسخ.", "“kır” = doğa, “kir” = pislik."), "pronunciation") },
    {
      kind: "exercise",
      ex: choice({
        id: "l2-front",
        skill: "grammar",
        tag: "vowel-harmony",
        prompt: L("Which group contains only FRONT vowels?", "أيّ مجموعة تحتوي على حركات أمامية فقط؟", "Hangi grupta sadece ince ünlüler var?"),
        options: [{ tr: "e · i · ö · ü" }, { tr: "a · ı · o · u" }, { tr: "a · e · i · o" }],
        answer: 0,
        explain: L("Front vowels: e, i, ö, ü. Back vowels: a, ı, o, u.", "الحركات الأمامية: e وi وö وü. والخلفية: a وı وo وu.", "İnce ünlüler: e, i, ö, ü. Kalın ünlüler: a, ı, o, u."),
      }),
    },
    {
      kind: "explain",
      title: L("Vowel harmony: -ler or -lar?", "التوافق الصوتي: ‎-ler أم ‎-lar؟", "Ünlü uyumu: -ler mi -lar mı?"),
      body: L(
        "The plural suffix has two forms. Look at the **last vowel** of the word:\n• last vowel **e, i, ö, ü** (front) → **-ler**\n• last vowel **a, ı, o, u** (back) → **-lar**\nThe root word never changes — only the suffix adapts.",
        "لاحقة الجمع لها شكلان، انظر إلى **آخر حركة** في الكلمة:\n• إذا كانت **e أو i أو ö أو ü** (أمامية) ← **-ler**\n• إذا كانت **a أو ı أو o أو u** (خلفية) ← **-lar**\nالكلمة الأصلية لا تتغيّر أبدًا، فقط اللاحقة تتكيّف.",
        "Çoğul ekinin iki biçimi vardır. Kelimenin **son ünlüsüne** bak:\n• e, i, ö, ü → **-ler**\n• a, ı, o, u → **-lar**",
      ),
      examples: [
        { tr: "evler", gloss: G("houses", "بيوت"), parts: [{ t: "ev", role: "root" }, { t: "ler", role: "suffix" }] },
        { tr: "kitaplar", gloss: G("books", "كتب"), parts: [{ t: "kitap", role: "root" }, { t: "lar", role: "suffix" }] },
        { tr: "gözler", gloss: G("eyes", "عيون"), parts: [{ t: "göz", role: "root" }, { t: "ler", role: "suffix" }] },
        { tr: "okullar", gloss: G("schools", "مدارس"), parts: [{ t: "okul", role: "root" }, { t: "lar", role: "suffix" }] },
      ],
      compare: {
        ar: L(
          "Arabic often changes the inside of a word to make a plural (كتاب ← كُتُب) or adds ـون/ـات. Turkish never touches the root: it only adds -ler/-lar, chosen by vowel harmony. There is no dual in Turkish.",
          "العربية كثيرًا ما تغيّر بنية الكلمة الداخلية لتكوين الجمع (كتاب ← كُتُب) أو تضيف ـون/ـات. أما التركية فلا تمسّ جذر الكلمة: تضيف فقط ‎-ler/-lar حسب التوافق الصوتي. ولا يوجد مثنّى في التركية.",
          "Arapçadaki kırık çoğulun aksine Türkçede kök değişmez.",
        ),
        en: L(
          "Like English -s/-es there is one plural idea, but the choice depends on the last vowel, not on spelling. There are no irregular plurals like “child → children”.",
          "مثل ‎-s/-es في الإنجليزية، لكن الاختيار يعتمد على آخر حركة.",
          "İngilizcedeki gibi düzensiz çoğul yoktur.",
        ),
      },
    },
    {
      kind: "suffixDemo",
      title: L("Watch a word grow", "شاهد الكلمة وهي تكبر", "Kelimenin büyüyüşünü izle"),
      root: "ev",
      rootGloss: G("house", "بيت"),
      steps: [
        { suffix: "ler", gloss: G("houses", "بيوت"), note: L("plural — e is a front vowel → -ler", "الجمع — e حركة أمامية ← ‎-ler", "çoğul — e ince ünlü → -ler") },
        { suffix: "im", gloss: G("my houses", "بيوتي"), note: L("“my” — 4-way harmony gives -im (you’ll meet this soon)", "«ـي» الملكية — تصبح ‎-im (ستتعلمها قريبًا)", "iyelik eki -im") },
        { suffix: "de", gloss: G("in my houses", "في بيوتي"), note: L("“in / at” — e → -de", "«في» — ‎-de", "bulunma eki -de") },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "l2-s-kitap", skill: "grammar", tag: "plural", root: "kitap", rootGloss: G("book", "كتاب"), target: G("books", "كتب"), slots: [{ options: ["ler", "lar"], answer: "lar", role: ROLE.plural }], explain: L("Last vowel of kitap is a (back) → -lar: kitaplar.", "آخر حركة في kitap هي a (خلفية) ← ‎-lar: kitaplar.", "kitap → son ünlü a → kitaplar") }) },
    { kind: "exercise", ex: suffix({ id: "l2-s-goz", skill: "grammar", tag: "plural", root: "göz", rootGloss: G("eye", "عين"), target: G("eyes", "عيون"), slots: [{ options: ["ler", "lar"], answer: "ler", role: ROLE.plural }], explain: L("Last vowel ö is a front vowel → -ler: gözler.", "آخر حركة ö أمامية ← ‎-ler: gözler.", "göz → gözler") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "l2-plural-araba",
        skill: "grammar",
        tag: "plural",
        prompt: L("What is the plural of “araba” (car)?", "ما جمع «araba» (سيارة)؟", "“araba” kelimesinin çoğulu nedir?"),
        stimulus: { tr: "araba", emoji: "🚗", audio: true },
        options: [{ tr: "arabalar" }, { tr: "arabaler" }, { tr: "arablar" }],
        answer: 0,
        explain: L("The last vowel is a → -lar. The root stays whole: araba + lar = arabalar.", "آخر حركة a ← ‎-lar، والجذر يبقى كاملًا: araba + lar = arabalar.", "araba + lar = arabalar"),
      }),
    },
    {
      kind: "exercise",
      ex: match({
        id: "l2-match-plurals",
        skill: "grammar",
        tag: "plural",
        prompt: L("Match each word with its plural", "طابِق كل كلمة مع جمعها", "Kelimeleri çoğullarıyla eşleştir"),
        pairs: [
          { left: { tr: "kedi" }, right: { tr: "kediler" } },
          { left: { tr: "okul" }, right: { tr: "okullar" } },
          { left: { tr: "gül" }, right: { tr: "güller" } },
          { left: { tr: "kız" }, right: { tr: "kızlar" } },
        ],
        explain: L("kedi (i) → -ler · okul (u) → -lar · gül (ü) → -ler · kız (ı) → -lar", "kedi (i) ← ‎-ler · okul (u) ← ‎-lar · gül (ü) ← ‎-ler · kız (ı) ← ‎-lar", "kediler, okullar, güller, kızlar"),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l2-stress",
        skill: "speaking",
        tag: "pronunciation",
        prompt: L("Where does stress usually fall in Turkish words?", "أين يقع النبر عادةً في الكلمات التركية؟", "Türkçede vurgu genellikle nerededir?"),
        options: [
          { text: L("On the last syllable (kitáp, öğrencí)", "على المقطع الأخير (kitáp)", "Son hecede (kitáp)") },
          { text: L("Always on the first syllable", "دائمًا على المقطع الأول", "Her zaman ilk hecede") },
          { text: L("Turkish has no stress", "لا يوجد نبر في التركية", "Türkçede vurgu yoktur") },
        ],
        answer: 0,
        explain: L(
          "Most words are stressed on the last syllable: kitáp, arkadáş. Many place names are exceptions: ÁNkara, İsTANbul.",
          "معظم الكلمات منبورة على المقطع الأخير: kitáp وarkadáş. وكثير من أسماء الأماكن استثناء: ÁNkara وİsTANbul.",
          "Çoğu kelimede vurgu son hecededir; yer adları genellikle istisnadır.",
        ),
      }),
    },
    { kind: "exercise", ex: dictation("goz", "l2-dict-goz", "pronunciation") },
    { kind: "exercise", ex: speak("l2-speak", "Gözler, güller, üzümler", G("eyes, roses, grapes", "عيون، ورود، عنب"), ["goz", "gul", "uzum"]) },
  ],
};

/* ═══════════════════ Lesson 3 · Greetings ═══════════════════ */

export const greetingsLesson: Lesson = {
  id: "a1-greetings",
  unit: "a1-u1",
  order: 3,
  emoji: "👋",
  title: L("Greetings", "التحيات", "Selamlaşma"),
  subtitle: L("Hello, how are you, goodbye", "مرحبًا، كيف حالك، مع السلامة", "Merhaba, nasılsın, hoşça kal"),
  objectives: [
    L("Greet people at different times of day", "تحية الناس في أوقات اليوم المختلفة", "Günün farklı saatlerinde selamlaşmak"),
    L("Ask “How are you?” formally and informally — and answer", "السؤال عن الحال بأسلوب رسمي وغير رسمي والإجابة", "“Nasılsın? / Nasılsınız?” diye sormak ve cevaplamak"),
    L("Say goodbye correctly as the one leaving or staying", "الوداع بشكل صحيح سواء كنت مغادرًا أو باقيًا", "Giden ve kalan olarak doğru vedalaşmak"),
  ],
  vocab: ["merhaba", "selam", "gunaydin", "iyi-aksamlar", "iyi-geceler", "nasilsin", "nasilsiniz", "iyiyim", "tesekkur-ederim", "sag-ol", "hosca-kal", "gule-gule", "gorusuruz", "hos-geldiniz", "hos-bulduk"],
  grammar: ["formal-informal"],
  xp: 25,
  steps: [
    {
      kind: "intro",
      scene: "☕",
      title: L("A morning in Istanbul", "صباح في إسطنبول", "İstanbul'da bir sabah"),
      text: L(
        "You walk into a small café in Kadıköy. The owner smiles: “Günaydın! Hoş geldiniz!” By the end of this lesson you’ll know exactly what to say back.",
        "تدخل مقهى صغيرًا في قاضي كوي، فيبتسم صاحبه: «Günaydın! Hoş geldiniz!». في نهاية هذا الدرس ستعرف تمامًا كيف تردّ.",
        "Kadıköy'de küçük bir kafeye giriyorsun. Sahibi gülümsüyor: “Günaydın! Hoş geldiniz!”",
      ),
    },
    { kind: "vocab", title: L("Hello & goodbye", "مرحبًا ومع السلامة", "Merhaba ve hoşça kal"), items: ["merhaba", "selam", "gunaydin", "iyi-aksamlar", "iyi-geceler", "gorusuruz"] },
    { kind: "exercise", ex: meaningChoice("gunaydin", ["iyi-geceler", "iyi-aksamlar", "merhaba"]) },
    { kind: "exercise", ex: matchVocab("l3-m1", ["merhaba", "gunaydin", "iyi-aksamlar", "iyi-geceler"]) },
    {
      kind: "dialogue",
      title: L("Two friends meet", "صديقان يلتقيان", "İki arkadaş karşılaşıyor"),
      lines: [
        { speaker: "Elif", tr: "Selam Can! Nasılsın?", gloss: G("Hi Can! How are you?", "أهلًا جان! كيف حالك؟") },
        { speaker: "Can", tr: "İyiyim, sağ ol. Sen nasılsın?", gloss: G("I'm fine, thanks. How are you?", "أنا بخير، شكرًا. وأنتِ كيف حالك؟") },
        { speaker: "Elif", tr: "Ben de iyiyim.", gloss: G("I'm fine too.", "وأنا أيضًا بخير.") },
      ],
    },
    { kind: "vocab", title: L("How are you?", "كيف حالك؟", "Nasılsın?"), items: ["nasilsin", "nasilsiniz", "iyiyim", "tesekkur-ederim", "sag-ol"] },
    {
      kind: "explain",
      title: L("Formal or informal?", "رسمي أم غير رسمي؟", "Resmî mi samimi mi?"),
      body: L(
        "Turkish has two ways to say “you”: **sen** (one person you know well) and **siz** (polite, or more than one person). Greetings follow the same split:\n• **Nasılsın?** — to a friend\n• **Nasılsınız?** — to a teacher, a shopkeeper, an older person, or a group\n**Teşekkür ederim** is the safe, polite “thank you”. **Sağ ol** is warm and casual.",
        "في التركية طريقتان لقول «أنت»: **sen** (لشخص واحد تعرفه جيدًا) و**siz** (للاحترام، أو لأكثر من شخص). والتحيات تتبع التقسيم نفسه:\n• **Nasılsın?** — لصديق\n• **Nasılsınız?** — لمعلّم أو بائع أو شخص أكبر سنًّا أو مجموعة\n**Teşekkür ederim** هي «شكرًا» المهذبة الآمنة، و**Sağ ol** ودّية وغير رسمية.",
        "**Nasılsın?** samimi, **Nasılsınız?** resmî veya çoğuldur.",
      ),
      examples: [
        { tr: "Nasılsınız, hocam?", gloss: G("How are you, teacher?", "كيف حالك يا أستاذ؟") },
        { tr: "İyiyim, teşekkür ederim.", gloss: G("I'm fine, thank you.", "أنا بخير، شكرًا لك.") },
      ],
      compare: {
        ar: L(
          "This is close to Arabic “كيف حالك؟” versus the respectful “كيف حال حضرتك؟”. Many Turks also greet with “Selamün aleyküm” and answer “Aleyküm selam” — you will hear it often.",
          "هذا قريب من الفرق بين «كيف حالك؟» و«كيف حال حضرتك؟» في العربية. كما يحيّي كثير من الأتراك بـ«Selamün aleyküm» ويُرَد بـ«Aleyküm selam»، وستسمعها كثيرًا.",
          "“Selamün aleyküm — Aleyküm selam” de çok yaygındır.",
        ),
        en: L(
          "English lost its polite “you”, but Turkish keeps it: like French tu/vous. When in doubt, use the polite form.",
          "الإنجليزية فقدت «أنت» المهذبة، أما التركية فتحتفظ بها.",
          "Emin değilsen resmî biçimi kullan.",
        ),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l3-formal",
        skill: "grammar",
        tag: "greetings",
        prompt: L("You meet your new teacher. What do you ask?", "تقابل معلّمك الجديد. ماذا تسأله؟", "Yeni öğretmeninle karşılaşıyorsun. Ne sorarsın?"),
        stimulus: { emoji: "🧑‍🏫" },
        options: [{ tr: "Nasılsınız?" }, { tr: "Nasılsın?" }, { tr: "Hoşça kal!" }],
        answer: 0,
        explain: L("Use the polite form with teachers: “Nasılsınız?”. “Nasılsın?” is for friends.", "استخدم الصيغة المهذبة مع المعلّم: «Nasılsınız?»، أما «Nasılsın?» فللأصدقاء.", "Öğretmene “Nasılsınız?” denir."),
      }),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l3-d1",
        skill: "speaking",
        tag: "greetings",
        lines: [
          { speaker: "Ayşe", tr: "Merhaba! Nasılsın?", gloss: G("Hello! How are you?", "مرحبًا! كيف حالك؟") },
          { speaker: "Sen", tr: "İyiyim, teşekkür ederim.", gloss: G("I'm fine, thank you.", "أنا بخير، شكرًا لك.") },
        ],
        gap: 1,
        options: ["İyiyim, teşekkür ederim.", "Güle güle!", "İyi geceler."],
        answer: 0,
        vocab: ["iyiyim", "tesekkur-ederim"],
        explain: L("“İyiyim, teşekkür ederim” answers “How are you?”. The others are goodbyes.", "«İyiyim, teşekkür ederim» هي إجابة «كيف حالك؟»، أما الخياران الآخران فللوداع.", "“Nasılsın?” sorusuna “İyiyim” diye cevap verilir."),
      }),
    },
    {
      kind: "culture",
      emoji: "🤗",
      title: L("Hoş geldiniz — Hoş bulduk", "Hoş geldiniz — Hoş bulduk", "Hoş geldiniz — Hoş bulduk"),
      body: L(
        "When you arrive somewhere, Turks say “Hoş geldin(iz)!” (welcome). The fixed reply is “Hoş bulduk!” (literally “we found it pleasant”). When parting, the person **leaving** says “Hoşça kal” and the person **staying** answers “Güle güle” (literally “go smiling”). To someone working, say “Kolay gelsin!” — may it be easy.",
        "عندما تصل إلى مكان، يقول الأتراك «Hoş geldin(iz)!» (أهلًا وسهلًا)، والرد الثابت هو «Hoş bulduk!» (حرفيًّا: وجدناه طيبًا). وعند الافتراق يقول **المغادر** «Hoşça kal» ويرد **الباقي** «Güle güle» (حرفيًّا: اذهب ضاحكًا). ولمن يعمل تقول «Kolay gelsin!» أي يعطيك العافية.",
        "Gelen “Hoş bulduk” der. Giden “Hoşça kal”, kalan “Güle güle” der. Çalışan birine “Kolay gelsin” denir.",
      ),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l3-d2",
        skill: "speaking",
        tag: "greetings",
        lines: [
          { speaker: "Kafe sahibi", tr: "Hoş geldiniz!", gloss: G("Welcome!", "أهلًا وسهلًا!") },
          { speaker: "Sen", tr: "Hoş bulduk!", gloss: G("Glad to be here!", "أهلًا بك!") },
        ],
        gap: 1,
        options: ["Hoş bulduk!", "Hoş geldiniz!", "Güle güle!"],
        answer: 0,
        vocab: ["hos-bulduk"],
        explain: L("“Hoş geldiniz” is always answered with “Hoş bulduk”.", "يُرَد على «Hoş geldiniz» دائمًا بـ«Hoş bulduk».", "“Hoş geldiniz” → “Hoş bulduk”."),
      }),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l3-d3",
        skill: "speaking",
        tag: "greetings",
        lines: [
          { speaker: "Sen", tr: "Hoşça kal!", gloss: G("Goodbye! (I'm leaving)", "مع السلامة! (أنا مغادر)") },
          { speaker: "Mehmet", tr: "Güle güle!", gloss: G("Goodbye! (I'm staying)", "مع السلامة! (أنا باقٍ)") },
        ],
        gap: 1,
        options: ["Güle güle!", "Hoşça kal!", "Günaydın!"],
        answer: 0,
        vocab: ["gule-gule", "hosca-kal"],
        explain: L("You are leaving, so Mehmet (staying) answers “Güle güle”.", "أنت المغادر، لذا يردّ محمد (الباقي) بـ«Güle güle».", "Kalan kişi “Güle güle” der."),
      }),
    },
    { kind: "exercise", ex: turkishChoice("iyi-geceler", ["iyi-aksamlar", "gunaydin", "gorusuruz"]) },
    { kind: "exercise", ex: arrange({ id: "l3-a1", skill: "writing", tag: "greetings", gloss: G("I'm fine, thank you.", "أنا بخير، شكرًا لك."), words: ["İyiyim", "teşekkür", "ederim"], distractors: ["nasılsın"], explain: L("“İyiyim” (I'm fine) + “teşekkür ederim” (thank you).", "«İyiyim» (أنا بخير) + «teşekkür ederim» (شكرًا لك).", "İyiyim, teşekkür ederim.") }) },
    { kind: "exercise", ex: translate({ id: "l3-t1", skill: "writing", tag: "greetings", source: G("See you!", "نراك لاحقًا!"), accept: ["görüşürüz"], vocab: ["gorusuruz"], explain: L("“Görüşürüz” = see you (literally “we will see each other”).", "«Görüşürüz» = نراك لاحقًا (حرفيًّا: سنرى بعضنا).", "Görüşürüz.") }) },
    { kind: "exercise", ex: listenWord("nasilsiniz", ["nasilsin", "iyiyim"], L("You heard “nasılsınız” — the polite / plural form, with -ınız at the end.", "سمعت «nasılsınız» — الصيغة المهذبة / الجمع، وتنتهي بـ‎-ınız.", "“Nasılsınız” resmî biçimdir.")) },
    { kind: "exercise", ex: typeWord("merhaba", "l3-tw") },
    { kind: "exercise", ex: speak("l3-speak", "Merhaba! Nasılsınız?", G("Hello! How are you?", "مرحبًا! كيف حال حضرتك؟"), ["merhaba", "nasilsiniz"]) },
  ],
};

void P;
