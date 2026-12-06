/**
 * B2 · Unit 4 · Mersin — Building words and timelines.
 * Word derivation (-lIk, -lI, -sIz, -CI, -lAş), reflexive / reciprocal
 * voice (-In, -Iş, kendi, birbiri) and time clauses (-DIğIndA,
 * -DIğIndAn beri, -(y)AnA kadar, -DIğI sürece).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  lik: L("noun-maker -lIk", "صانع الاسم ‎-lIk", "-lIk"),
  sIz: L("without -sIz", "بدون ‎-sIz", "-sIz"),
  ci: L("profession -CI", "المهنة ‎-CI", "-CI"),
  las: L("become -lAş", "يصير ‎-lAş", "-lAş"),
  refl: L("reflexive -In", "الانعكاسي ‎-In", "dönüşlü"),
  recip: L("reciprocal -Iş", "المشاركة ‎-Iş", "işteş"),
  past: L("past", "الماضي", "geçmiş"),
  person: L("person", "الضمير", "kişi eki"),
  dik: L("participle -DIk", "اسم المفعول ‎-DIk", "-DIk"),
  poss: L("possessive", "الملكية", "iyelik"),
  loc: L("locative", "حالة الظرفية", "bulunma"),
};

/* ═══════════════════ B2 · Lesson 10 · Word factory: derivation ═══════════════════ */

const mersinText = {
  tr: "Mersin, Akdeniz'in en büyük liman şehirlerinden biridir. Şehrin ekonomisi limancılık, narenciye ve balıkçılık üzerine kuruludur. Yılda üç yüz günden fazla güneşli olan bu şehirde portakal ve limon bahçeleri kilometrelerce uzanır. Son yıllarda şehir hızla büyüdü ve güzelleşti, ancak bazı mahallelerde işsizlik hâlâ önemli bir sorundur. Mersinliler misafirperverlikleriyle ve tantunileriyle tanınır.",
  gloss: G(
    "Mersin is one of the largest port cities on the Mediterranean. The city’s economy is built on port work, citrus fruit and fishing. In this city, which is sunny more than three hundred days a year, orange and lemon groves stretch for kilometres. In recent years the city has grown quickly and become more beautiful, but in some neighbourhoods unemployment is still an important problem. The people of Mersin are known for their hospitality and their tantuni.",
    "مرسين من أكبر المدن المرفئية على البحر المتوسط. ويقوم اقتصادها على أعمال الموانئ والحمضيات وصيد الأسماك. وفي هذه المدينة التي تشرق فيها الشمس أكثر من ثلاثمئة يوم في السنة تمتدّ بساتين البرتقال والليمون كيلومترات. وفي السنوات الأخيرة نمت المدينة بسرعة وازدادت جمالًا، لكن البطالة لا تزال مشكلة مهمّة في بعض الأحياء. ويُعرف أهل مرسين بكرم ضيافتهم وبالطنطوني.",
  ),
};

export const derivationLesson: Lesson = {
  id: "b2-derivation",
  unit: "b2-u4",
  order: 1,
  emoji: "🍊",
  title: L("Word Factory: Derivation", "مصنع الكلمات: الاشتقاق", "Yapım ekleri"),
  subtitle: L("-lIk · -lI · -sIz · -CI · -lAş", "‎-lIk · ‎-lI · ‎-sIz · ‎-CI · ‎-lAş", "Kelime türetme"),
  objectives: [
    L("Make abstract nouns with -lIk (sağlık, özgürlük)", "صياغة الأسماء المجرّدة بـ ‎-lIk ‏(sağlık وözgürlük)", "-lIk"),
    L("Make adjectives with -lI / -sIz and jobs with -CI", "صياغة الصفات بـ ‎-lI / ‎-sIz والمهن بـ ‎-CI", "-lI, -sIz, -CI"),
    L("Make “become” verbs with -lAş", "صياغة أفعال «يصير» بـ ‎-lAş", "-lAş"),
  ],
  vocab: ["narenciye", "liman-sehri", "gunes", "saglik", "ozgurluk", "yalnizlik", "arkadaslik", "guzellesmek", "issiz", "balikcilik"],
  grammar: ["derivation"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "⚓",
      title: L("Mersin: port of the sun", "مرسين: ميناء الشمس", "Güneşin limanı"),
      text: L(
        "Mersin is a busy Mediterranean port, a citrus capital and home of tantuni wraps. Its name for itself is full of derived words: limancılık, balıkçılık, misafirperverlik. Turkish builds huge words from small roots — learn a dozen suffixes and your vocabulary multiplies.",
        "مرسين ميناء متوسطيّ مزدحم وعاصمة للحمضيات وموطن لفائف الطنطوني. وما يصف به أهلها مدينتهم مليء بالكلمات المشتقّة: limancılık وbalıkçılık وmisafirperverlik. فالتركية تبني كلمات ضخمة من جذور صغيرة؛ تعلّم اثنتي عشرة لاحقة فتتضاعف مفرداتك.",
        "Mersin: liman, narenciye, tantuni.",
      ),
    },
    { kind: "vocab", title: L("Derived words", "كلمات مشتقّة", "Türemiş kelimeler"), items: ["narenciye", "liman-sehri", "gunes", "saglik", "ozgurluk", "yalnizlik", "arkadaslik", "guzellesmek", "issiz", "balikcilik"] },
    {
      kind: "explain",
      title: L("Noun and adjective makers", "صانعو الأسماء والصفات", "İsim ve sıfat yapan ekler"),
      body: L(
        "**-lIk** (lık/lik/luk/lük) — abstract nouns, places, objects “for”:\n**sağ → sağlık** (health) · **özgür → özgürlük** (freedom) · **arkadaş → arkadaşlık** (friendship) · **göz → gözlük** (glasses) · **tuz → tuzluk** (salt shaker)\n**-lI** (with, from) ↔ **-sIz** (without):\n**tuzlu / tuzsuz** · **iş → işsiz** (unemployed) · **Mersinli** (from Mersin) · **güneşli** (sunny)\n**-CI** (çı/ci/çu/cü…) — person / profession:\n**balık → balıkçı** (fisherman) · **kitap → kitapçı** (bookseller) · **yalan → yalancı** (liar)\nStack them: **balık + çı + lık = balıkçılık** (fishing as a trade) · **iş + siz + lik = işsizlik** (unemployment).",
        "**-lIk** (lık/lik/luk/lük) — أسماء مجرّدة وأماكن وأدوات «لأجل»:\n**sağ ← sağlık** (الصحة) · **özgür ← özgürlük** (الحرية) · **arkadaş ← arkadaşlık** (الصداقة) · **göz ← gözlük** (النظارة) · **tuz ← tuzluk** (المملحة)\n**-lI** (ذو، من) ↔ **-sIz** (بلا):\n**tuzlu / tuzsuz** (مالح / بلا ملح) · **iş ← işsiz** (عاطل) · **Mersinli** (من مرسين) · **güneşli** (مشمس)\n**-CI** (çı/ci/çu/cü…) — الشخص / المهنة:\n**balık ← balıkçı** (صيّاد) · **kitap ← kitapçı** (بائع كتب) · **yalan ← yalancı** (كذّاب)\nويمكن تكديسها: **balık + çı + lık = balıkçılık** (مهنة الصيد) · **iş + siz + lik = işsizlik** (البطالة).",
        "-lIk, -lI/-sIz, -CI; ekler üst üste: işsizlik.",
      ),
      table: {
        head: [L("Root", "الجذر", "Kök"), L("+ suffix", "+ لاحقة", "+ ek"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["iş (work)", "işçi · işsiz · işsizlik", "worker · unemployed · unemployment"],
          ["güzel (beautiful)", "güzellik · güzelleşmek", "beauty · become beautiful"],
          ["yalnız (alone)", "yalnızlık", "loneliness"],
          ["balık (fish)", "balıkçı · balıkçılık", "fisherman · fishing industry"],
          ["süt (milk)", "sütçü · sütlü · sütsüz", "milkman · with milk · without milk"],
        ],
      },
      compare: {
        ar: L("Arabic derives with patterns: صحّ → صحّة، حرّ → حرّيّة (‑يّة). Turkish adds a suffix: sağ → sağlık, özgür → özgürlük. -lIk often matches Arabic ‑يّة / ‑ة.", "تشتقّ العربية بالأوزان: صحّ ← صحّة، حرّ ← حرّيّة (‑يّة)، أما التركية فتضيف لاحقة: sağ ← sağlık، وözgür ← özgürlük. وكثيرًا ما تقابل ‎-lIk اللاحقة العربية ‑يّة / ‑ة.", "-lIk ≈ Arapça ‑يّة."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l10-s1", skill: "grammar", tag: "derivation", root: "iş", rootGloss: G("work, job", "عمل"), target: G("unemployment", "البطالة"), slots: [{ options: ["siz", "li", "çi"], answer: "siz", role: R.sIz }, { options: ["lik", "lık", "lük"], answer: "lik", role: R.lik }], explain: L("iş + siz (jobless) + lik (-ness) = işsizlik.", "iş + siz (بلا عمل) + lik (اسم مجرّد) = işsizlik.", "işsizlik") }) },
    { kind: "exercise", ex: suffix({ id: "b2l10-s2", skill: "grammar", tag: "derivation", root: "balık", rootGloss: G("fish", "سمك"), target: G("the fishing trade", "مهنة صيد السمك"), slots: [{ options: ["çı", "cı", "lı"], answer: "çı", role: R.ci }, { options: ["lık", "lik", "luk"], answer: "lık", role: R.lik }], explain: L("After k → -çı; then -lık: balıkçılık.", "بعد k تأتي ‎-çı ثم ‎-lık: balıkçılık.", "balıkçılık") }) },
    { kind: "exercise", ex: fill({ id: "b2l10-f1", skill: "grammar", tag: "derivation", sentence: "Herkesin ___ en önemli şeydir.", gloss: G("Everyone’s health is the most important thing.", "صحة كل إنسان أهمّ شيء."), options: ["sağlığı", "sağlıklı", "sağlıksız"], answer: 0, vocab: ["saglik"], explain: L("Noun needed: sağlık + possessive → sağlığı.", "نحتاج اسمًا: sağlık + الملكية ← sağlığı.", "sağlığı") }) },
    { kind: "exercise", ex: choice({ id: "b2l10-c1", skill: "grammar", tag: "derivation", prompt: L("“A person from Mersin” is…", "«شخص من مرسين» هو…", "Mersin'den biri:"), options: [{ tr: "Mersinli" }, { tr: "Mersinci" }, { tr: "Mersinlik" }], answer: 0, explain: L("-lI = from (a place): Mersinli, İstanbullu, Şamlı.", "‎-lI = من (مكان): Mersinli وİstanbullu وŞamlı.", "Mersinli") }) },
    {
      kind: "explain",
      title: L("Verb makers: -lA, -lAş, -lAn", "صانعو الأفعال: ‎-lA و‎-lAş و‎-lAn", "Fiil yapan ekler"),
      body: L(
        "**-lAş** = become (more) X: **güzel → güzelleşmek** (become beautiful) · **kolay → kolaylaşmak** · **zor → zorlaşmak** · **modern → modernleşmek**\n**-lA** = do / apply X: **temiz → temizlemek** (clean) · **su → sulamak** (water) · **ütü → ütülemek** (iron)\n**-lAn** = get / become X (intransitive): **evlenmek** (get married) · **sinirlenmek** (get angry) · **hastalanmak** (fall ill)\nA single root family: **güzel · güzellik · güzelleşmek · güzelleştirmek** (beautify).",
        "**-lAş** = يصير (أكثر) X: **güzel ← güzelleşmek** (يزداد جمالًا) · **kolay ← kolaylaşmak** (يسهل) · **zor ← zorlaşmak** (يصعب) · **modern ← modernleşmek** (يتحدّث)\n**-lA** = يفعل / يطبّق X: **temiz ← temizlemek** (ينظّف) · **su ← sulamak** (يسقي) · **ütü ← ütülemek** (يكوي)\n**-lAn** = يصبح X (لازم): **evlenmek** (يتزوّج) · **sinirlenmek** (يغضب) · **hastalanmak** (يمرض)\nعائلة جذر واحد: **güzel · güzellik · güzelleşmek · güzelleştirmek** (يجمّل).",
        "-lAş (olmak), -lA (yapmak), -lAn (olmak, geçişsiz).",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "b2l10-s3", skill: "grammar", tag: "derivation", root: "zor", rootGloss: G("difficult", "صعب"), target: G("it got harder", "صار أصعب"), slots: [{ options: ["laş", "la", "lan"], answer: "laş", role: R.las }, { options: ["tı", "dı", "di"], answer: "tı", role: R.past }], explain: L("zor + laş (become) + tı (past, after ş) = zorlaştı.", "zor + laş (صار) + tı (الماضي بعد ş) = zorlaştı.", "zorlaştı") }) },
    { kind: "exercise", ex: fill({ id: "b2l10-f2", skill: "grammar", tag: "derivation", sentence: "Yeni parklarla şehir çok ___ .", gloss: G("With the new parks the city has become very beautiful.", "بالحدائق الجديدة ازدادت المدينة جمالًا."), options: ["güzelleşti", "güzelledi", "güzellik"], answer: 0, vocab: ["guzellesmek"], explain: L("become beautiful → güzel + leş + ti.", "يزداد جمالًا ← güzel + leş + ti.", "güzelleşti") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l10-d1",
        skill: "speaking",
        tag: "derivation",
        lines: [
          { speaker: "Ali", tr: "Mersin'de hayat nasıl?", gloss: G("How is life in Mersin?", "كيف الحياة في مرسين؟") },
          { speaker: "Selin", tr: "Çok güzel; hava hep güneşli, insanlar misafirperver. Ama işsizlik biraz sorun.", gloss: G("Very nice; the weather is always sunny, the people hospitable. But unemployment is a bit of a problem.", "جميلة جدًّا؛ الجو مشمس دائمًا والناس مضيافون، لكن البطالة مشكلة نوعًا ما.") },
          { speaker: "Ali", tr: "Anlıyorum. Her şehrin bir derdi var.", gloss: G("I see. Every city has its troubles.", "أفهم. لكل مدينة همومها.") },
        ],
        gap: 1,
        options: ["Çok güzel; hava hep güneşli, insanlar misafirperver. Ama işsizlik biraz sorun.", "Çok güzellik; hava güneşsiz işsizli.", "Güneşçi ve işlik çok."],
        answer: 0,
        vocab: ["gunes", "issiz"],
        explain: L("güneş + li = sunny; iş + siz + lik = unemployment.", "güneş + li = مشمس؛ iş + siz + lik = البطالة.", "güneşli, işsizlik"),
      }),
    },
    {
      kind: "culture",
      emoji: "🌯",
      title: L("Tantuni and the citrus coast", "الطنطوني وساحل الحمضيات", "Tantuni ve narenciye"),
      body: L(
        "Mersin’s street food is tantuni: finely chopped beef stir-fried with cotton-seed oil on a wide pan, wrapped in thin lavaş with tomato, onion and parsley. Around the city, Kızkalesi — the Maiden’s Castle — floats on a tiny island, and in spring the air smells of orange blossom (portakal çiçeği).",
        "أكلة الشارع في مرسين هي الطنطوني: لحم بقري مفروم ناعمًا يُقلّب بزيت بذر القطن في صاج عريض ويُلفّ في خبز لافاش رقيق مع الطماطم والبصل والبقدونس. وحول المدينة تطفو قلعة البنت (Kızkalesi) على جزيرة صغيرة، وفي الربيع يفوح الهواء بزهر البرتقال (portakal çiçeği).",
        "Tantuni, Kızkalesi, portakal çiçeği.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l10-r1", skill: "reading", tag: "derivation", prompt: P.read, passage: mersinText, stimulus: { tr: "Mersin'in ekonomisi neye dayanır?" }, options: [{ gloss: G("Ports, citrus fruit and fishing", "الموانئ والحمضيات وصيد السمك") }, { gloss: G("Mining and tourism only", "التعدين والسياحة فقط") }, { gloss: G("Cotton and carpets", "القطن والسجّاد") }], answer: 0, vocab: ["narenciye", "balikcilik"], explain: L("“…limancılık, narenciye ve balıkçılık üzerine kuruludur.”", "«…limancılık, narenciye ve balıkçılık üzerine kuruludur.»", "limancılık, narenciye, balıkçılık") }) },
    { kind: "exercise", ex: choice({ id: "b2l10-r2", skill: "reading", tag: "derivation", prompt: P.read, passage: mersinText, stimulus: { tr: "Metne göre hangi sorun hâlâ var?" }, options: [{ gloss: G("Unemployment", "البطالة") }, { gloss: G("Lack of sun", "قلّة الشمس") }, { gloss: G("No port", "لا يوجد ميناء") }], answer: 0, explain: L("“…bazı mahallelerde işsizlik hâlâ önemli bir sorundur.”", "«…bazı mahallelerde işsizlik hâlâ önemli bir sorundur.»", "işsizlik") }) },
    { kind: "exercise", ex: listenText("b2l10-l1", "Arkadaşlık her şeyden önemlidir.", ["Arkadaşlık her şeyden önemlidir.", "Arkadaşlar her şeyden önemli değildir.", "Arkadaşsız her şey önemlidir."], L("arkadaş + lık = friendship.", "arkadaş + lık = الصداقة.", "arkadaşlık"), "derivation") },
    { kind: "exercise", ex: translate({ id: "b2l10-t1", skill: "writing", tag: "derivation", source: G("I drink my tea without sugar.", "أشرب شايي بلا سكّر."), accept: ["Çayımı şekersiz içerim", "Çayı şekersiz içerim", "Ben çayımı şekersiz içerim", "Çayımı şekersiz içiyorum"], explain: L("şeker + siz = without sugar.", "şeker + siz = بلا سكّر.", "şekersiz") }) },
    { kind: "exercise", ex: arrange({ id: "b2l10-a1", skill: "writing", tag: "derivation", gloss: G("Freedom and health are priceless.", "الحرية والصحة لا تُقدَّران بثمن."), words: ["Özgürlük", "ve", "sağlık", "paha", "biçilmezdir"], distractors: ["özgürlü"], vocab: ["ozgurluk", "saglik"], explain: L("özgür + lük, sağ + lık — abstract nouns.", "özgür + lük وsağ + lık — أسماء مجرّدة.", "özgürlük, sağlık") }) },
    { kind: "exercise", ex: matchVocab("b2l10-m1", ["yalnizlik", "arkadaslik", "ozgurluk", "saglik"]) },
    { kind: "exercise", ex: pictureChoice("narenciye", ["gunes", "balikcilik", "liman-sehri"], "b2l10-pc") },
    { kind: "exercise", ex: speak("b2l10-speak", "Mersinliler çok misafirperverdir.", G("The people of Mersin are very hospitable.", "أهل مرسين مضيافون جدًّا."), []) },
  ],
};

/* ═══════════════════ B2 · Lesson 11 · Ourselves and each other ═══════════════════ */

const quarrel = {
  tr: "Ahmet'le Kemal çocukluktan beri arkadaştı. Bir gün futbol maçı yüzünden kavga ettiler ve iki yıl boyunca birbirleriyle hiç konuşmadılar. Geçen bayram ikisi de aynı düğüne davet edildi. Önce birbirlerine bakmadılar; sonra Kemal kalktı, Ahmet'in yanına gitti. Uzun uzun konuştular, eski günleri hatırladılar ve sonunda kucaklaştılar. Kemal, “Kendime kızıyorum; bu kadar beklememeliydik,” dedi. Şimdi her hafta sahilde buluşup balık tutuyorlar.",
  gloss: G(
    "Ahmet and Kemal had been friends since childhood. One day they fought over a football match and didn’t speak to each other at all for two years. Last Bayram both were invited to the same wedding. At first they didn’t look at each other; then Kemal stood up and went over to Ahmet. They talked for a long time, remembered the old days and finally hugged each other. Kemal said, “I’m angry with myself; we shouldn’t have waited so long.” Now they meet on the beach every week and go fishing.",
    "كان أحمد وكمال صديقين منذ الطفولة. وذات يوم تشاجرا بسبب مباراة كرة قدم ولم يكلّم أحدهما الآخر طوال سنتين. وفي العيد الماضي دُعي كلاهما إلى العرس نفسه. في البداية لم ينظر أحدهما إلى الآخر، ثم نهض كمال وذهب إلى أحمد. تحدّثا طويلًا وتذكّرا الأيام الخوالي وتعانقا في النهاية. قال كمال: «أنا غاضب من نفسي؛ ما كان ينبغي أن ننتظر كل هذا الوقت.» والآن يلتقيان كل أسبوع على الشاطئ ويصطادان السمك.",
  ),
};

export const reflexiveLesson: Lesson = {
  id: "b2-reflexive",
  unit: "b2-u4",
  order: 2,
  emoji: "🤝",
  title: L("Ourselves and Each Other", "أنفسنا وبعضنا بعضًا", "Dönüşlü ve işteş"),
  subtitle: L("giyinmek · yıkanmak · buluşmak · anlaşmak · kendi · birbiri", "giyinmek · yıkanmak · buluşmak · anlaşmak · kendi · birbiri", "-In, -Iş, kendi, birbiri"),
  objectives: [
    L("Use reflexive verbs with -In (giyinmek, yıkanmak)", "استخدام الأفعال الانعكاسية بـ ‎-In ‏(giyinmek وyıkanmak)", "Dönüşlü -In"),
    L("Use reciprocal verbs with -Iş (buluşmak, anlaşmak)", "استخدام أفعال المشاركة بـ ‎-Iş ‏(buluşmak وanlaşmak)", "İşteş -Iş"),
    L("Use kendi (self) and birbiri (each other)", "استخدام kendi (نفس) وbirbiri (بعضهم بعضًا)", "kendi, birbiri"),
  ],
  vocab: ["bulusmak", "anlasmak", "tartismak", "sevinmek", "giyinmek", "yikanmak", "kendi", "birbiri", "kavga", "baris"],
  grammar: ["reflexive-reciprocal"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🎣",
      title: L("Two old friends on the beach", "صديقان قديمان على الشاطئ", "Sahilde iki eski dost"),
      text: L(
        "On Mersin’s long seafront, two retired friends fish every week. They once quarrelled for two years — then made peace. Their story needs verbs of “each other” (meet, agree, argue, hug) and of “oneself” (get dressed, wash, be pleased). Turkish builds both with tiny suffixes.",
        "على كورنيش مرسين الطويل يصطاد صديقان متقاعدان كل أسبوع. تخاصما مرةً سنتين ثم تصالحا. وقصّتهما تحتاج إلى أفعال «بعضهما بعضًا» (يلتقيان، يتّفقان، يتجادلان، يتعانقان) وأفعال «النفس» (يرتدي ملابسه، يغتسل، يفرح). والتركية تبني كليهما بلواحق صغيرة.",
        "Kavga ve barış: işteş ve dönüşlü fiiller.",
      ),
    },
    { kind: "vocab", title: L("Self & each other", "النفس والآخر", "Kendi ve birbiri"), items: ["bulusmak", "anlasmak", "tartismak", "sevinmek", "giyinmek", "yikanmak", "kendi", "birbiri", "kavga", "baris"] },
    {
      kind: "explain",
      title: L("Reflexive -In & kendi", "الانعكاسي ‎-In وkendi", "Dönüşlü: -In, kendi"),
      body: L(
        "**-In / -n** turns some verbs back on the subject (doing it to oneself):\n**giy → giyin** (get dressed) · **yıka → yıkan** (wash oneself) · **sev → sevin** (be glad) · **hazırla → hazırlan** (get ready) · **ört → örtün** (cover oneself)\nIt only works with certain verbs — learn them as words. For all other verbs use **kendi**:\n**kendimi** (myself, acc.) · **kendime** (to myself) · **kendi kendine** (by oneself, alone)\n**Kendime bir hediye aldım.** (I bought myself a present.) · **Çocuk kendi kendine okumayı öğrendi.**\n**kendi** + possessive noun = own: **kendi evim** (my own house).",
        "تُرجع **-In / -n** بعض الأفعال إلى الفاعل (يفعلها بنفسه):\n**giy ← giyin** (يرتدي ملابسه) · **yıka ← yıkan** (يغتسل) · **sev ← sevin** (يفرح) · **hazırla ← hazırlan** (يستعدّ) · **ört ← örtün** (يتغطّى)\nوهي تعمل مع أفعال معيّنة فقط، فتعلّمها ككلمات. أما بقية الأفعال فاستخدم معها **kendi**:\n**kendimi** (نفسي، مفعول به) · **kendime** (لنفسي) · **kendi kendine** (بنفسه، وحده)\n**Kendime bir hediye aldım.** (اشتريت لنفسي هدية.) · **Çocuk kendi kendine okumayı öğrendi.** (تعلّم الطفل القراءة وحده.)\n**kendi** + اسم بالملكية = الخاص: **kendi evim** (بيتي الخاص).",
        "-In: giyinmek, yıkanmak; kendi: kendimi, kendime, kendi kendine.",
      ),
      compare: {
        ar: L("Arabic uses patterns: غسل → اغتسل (افتعل)، لبس → تلبّس. Turkish: yıka → yıkan, giy → giyin. And «نفس» = kendi: «اشتريت لنفسي» = kendime aldım.", "العربية تستخدم الأوزان: غسل ← اغتسل (افتعل)، والتركية: yıka ← yıkan وgiy ← giyin. و«نفس» = kendi: «اشتريت لنفسي» = kendime aldım.", "Arapça افتعل ≈ -In."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l11-s1", skill: "grammar", tag: "reflexive-reciprocal", root: "giy", rootGloss: G("wear, put on", "يلبس"), target: G("I got dressed", "ارتديت ملابسي"), slots: [{ options: ["in", "iş", "il"], answer: "in", role: R.refl }, { options: ["di", "dı", "ti"], answer: "di", role: R.past }, { options: ["m", "n", "k"], answer: "m", role: R.person }], explain: L("giy + in (oneself) + di + m = giyindim.", "giy + in (النفس) + di + m = giyindim.", "giyindim") }) },
    { kind: "exercise", ex: fill({ id: "b2l11-f1", skill: "grammar", tag: "reflexive-reciprocal", sentence: "Bu hediyeyi ___ aldım.", gloss: G("I bought this present for myself.", "اشتريت هذه الهدية لنفسي."), options: ["kendime", "kendimi", "birbirime"], answer: 0, vocab: ["kendi"], explain: L("for/to myself → dative kendime.", "لنفسي ← حالة الاتجاه kendime.", "kendime") }) },
    { kind: "exercise", ex: fill({ id: "b2l11-f2", skill: "grammar", tag: "reflexive-reciprocal", sentence: "Haberi duyunca çok ___ .", gloss: G("When she heard the news, she was very glad.", "حين سمعت الخبر فرحت كثيرًا."), options: ["sevindi", "sevdi", "sevişti"], answer: 0, vocab: ["sevinmek"], explain: L("sev + in = be glad (sevmek = love).", "sev + in = يفرح (sevmek = يحبّ).", "sevindi") }) },
    {
      kind: "explain",
      title: L("Reciprocal -Iş & birbiri", "المشاركة ‎-Iş وbirbiri", "İşteş: -Iş, birbiri"),
      body: L(
        "**-Iş / -ş** = doing something together / to each other:\n**gör → görüş** (meet, see each other) · **bul → buluş** (meet up) · **anla → anlaş** (agree, get along) · **tartış** (argue) · **kucakla → kucaklaş** (hug each other) · **yaz → yazış** (write to each other)\n**birbiri** (each other) + possessive -lArI + case:\n**birbirimizi** (us – each other) · **birbirinizle** (you – with each other) · **birbirleriyle** (they – with each other)\n**Birbirimizi seviyoruz.** · **Birbirleriyle konuşmuyorlar.**\nWatch out: some -Iş verbs mean “all together”: **gülüşmek** (laugh together), **koşuşmak** (run around).",
        "**-Iş / -ş** = فعل الشيء معًا / بعضهم لبعض:\n**gör ← görüş** (يتقابلان) · **bul ← buluş** (يلتقيان) · **anla ← anlaş** (يتّفقان، يتفاهمان) · **tartış** (يتجادلان) · **kucakla ← kucaklaş** (يتعانقان) · **yaz ← yazış** (يتراسلان)\n**birbiri** (بعضهم بعضًا) + الملكية ‎-lArI + الحالة:\n**birbirimizi** (بعضنا بعضًا) · **birbirinizle** (مع بعضكم) · **birbirleriyle** (مع بعضهم)\n**Birbirimizi seviyoruz.** (نحبّ بعضنا.) · **Birbirleriyle konuşmuyorlar.** (لا يكلّمون بعضهم.)\nانتبه: بعض أفعال ‎-Iş تعني «الجميع معًا»: **gülüşmek** (يتضاحكون) و**koşuşmak** (يتراكضون).",
        "-Iş: buluşmak, anlaşmak; birbirimizi, birbirleriyle.",
      ),
      table: {
        head: [L("Root", "الجذر", "Kök"), L("Reciprocal", "المشاركة", "İşteş"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["bulmak", "buluşmak", "to meet up"],
          ["görmek", "görüşmek", "to see each other, talk"],
          ["anlamak", "anlaşmak", "to agree, get along"],
          ["kucaklamak", "kucaklaşmak", "to hug each other"],
          ["yazmak", "yazışmak", "to write to each other"],
        ],
      },
      compare: {
        ar: L("Like Arabic تفاعَل: كتب → تكاتب، عانق → تعانق. Turkish: yaz → yazış, kucakla → kucaklaş. «بعضهم بعضًا» = birbirlerini.", "مثل وزن «تفاعَل» في العربية: كتب ← تكاتب، وعانق ← تعانق. والتركية: yaz ← yazış، وkucakla ← kucaklaş. و«بعضهم بعضًا» = birbirlerini.", "Arapça تفاعل ≈ -Iş."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l11-s2", skill: "grammar", tag: "reflexive-reciprocal", root: "bul", rootGloss: G("find", "يجد"), target: G("we met up", "التقينا"), slots: [{ options: ["uş", "un", "ul"], answer: "uş", role: R.recip }, { options: ["tu", "du", "tı"], answer: "tu", role: R.past }, { options: ["k", "m", "z"], answer: "k", role: R.person }], explain: L("bul + uş (each other) + tu + k = buluştuk.", "bul + uş (المشاركة) + tu + k = buluştuk.", "buluştuk") }) },
    { kind: "exercise", ex: choice({ id: "b2l11-c1", skill: "grammar", tag: "reflexive-reciprocal", prompt: L("“They don’t talk to each other.”", "«لا يكلّمون بعضهم.»", "Çevir:"), options: [{ tr: "Birbirleriyle konuşmuyorlar." }, { tr: "Kendileriyle konuşmuyorlar." }, { tr: "Birbirimizle konuşmuyorlar." }], answer: 0, vocab: ["birbiri"], explain: L("they + each other + with → birbirleriyle.", "هم + بعضهم + مع ← birbirleriyle.", "birbirleriyle") }) },
    { kind: "exercise", ex: fill({ id: "b2l11-f3", skill: "grammar", tag: "reflexive-reciprocal", sentence: "Fiyat konusunda sonunda ___ .", gloss: G("We finally agreed on the price.", "اتّفقنا أخيرًا على السعر."), options: ["anlaştık", "anladık", "anlattık"], answer: 0, vocab: ["anlasmak"], explain: L("anla + ş = agree with each other.", "anla + ş = يتّفقان.", "anlaştık") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l11-d1",
        skill: "speaking",
        tag: "reflexive-reciprocal",
        lines: [
          { speaker: "Kemal", tr: "Ahmet, uzun zaman oldu. Hâlâ bana kızgın mısın?", gloss: G("Ahmet, it's been a long time. Are you still angry with me?", "أحمد، مرّ وقت طويل. هل ما زلت غاضبًا مني؟") },
          { speaker: "Ahmet", tr: "Hayır. Aslında ikimiz de hata yaptık. Hadi barışalım.", gloss: G("No. Actually we both made mistakes. Come on, let's make peace.", "لا. في الحقيقة أخطأ كلانا. هيّا نتصالح.") },
          { speaker: "Kemal", tr: "Çok sevindim! Yarın sahilde buluşalım mı?", gloss: G("I'm so glad! Shall we meet on the beach tomorrow?", "فرحت كثيرًا! هل نلتقي غدًا على الشاطئ؟") },
        ],
        gap: 1,
        options: ["Hayır. Aslında ikimiz de hata yaptık. Hadi barışalım.", "Evet, kendimi barıştım.", "Birbirime kızgınım hâlâ."],
        answer: 0,
        vocab: ["baris"],
        explain: L("barış + alım = let’s make peace (reciprocal).", "barış + alım = لنتصالح (مشاركة).", "barışalım"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b2l11-r1", skill: "reading", tag: "reflexive-reciprocal", prompt: P.read, passage: quarrel, stimulus: { tr: "Ahmet'le Kemal neden kavga etti?" }, options: [{ gloss: G("Because of a football match", "بسبب مباراة كرة قدم") }, { gloss: G("Because of money", "بسبب المال") }, { gloss: G("Because of a wedding", "بسبب عرس") }], answer: 0, vocab: ["kavga"], explain: L("“…futbol maçı yüzünden kavga ettiler…”", "«…futbol maçı yüzünden kavga ettiler…»", "futbol maçı") }) },
    { kind: "exercise", ex: choice({ id: "b2l11-r2", skill: "reading", tag: "reflexive-reciprocal", prompt: P.read, passage: quarrel, stimulus: { tr: "Şimdi ne yapıyorlar?" }, options: [{ gloss: G("They meet on the beach every week and fish.", "يلتقيان كل أسبوع على الشاطئ ويصطادان.") }, { gloss: G("They still don’t talk.", "ما زالا لا يتكلّمان.") }, { gloss: G("They work together.", "يعملان معًا.") }], answer: 0, vocab: ["bulusmak"], explain: L("“Şimdi her hafta sahilde buluşup balık tutuyorlar.”", "«Şimdi her hafta sahilde buluşup balık tutuyorlar.»", "buluşup") }) },
    { kind: "exercise", ex: listenText("b2l11-l1", "Çocuklar kendi kendilerine giyindiler.", ["Çocuklar kendi kendilerine giyindiler.", "Çocuklar birbirlerini giydiler.", "Çocukları annesi giydirdi."], L("kendi kendilerine = by themselves; giyindiler = they got dressed.", "kendi kendilerine = بأنفسهم؛ giyindiler = ارتدوا ملابسهم.", "kendi kendilerine"), "reflexive-reciprocal") },
    { kind: "exercise", ex: translate({ id: "b2l11-t1", skill: "writing", tag: "reflexive-reciprocal", source: G("We love each other.", "نحن نحبّ بعضنا."), accept: ["Birbirimizi seviyoruz", "Biz birbirimizi seviyoruz", "Birbirimizi severiz"], vocab: ["birbiri"], explain: L("we + each other (acc.) → birbirimizi.", "نحن + بعضنا (مفعول به) ← birbirimizi.", "birbirimizi") }) },
    { kind: "exercise", ex: arrange({ id: "b2l11-a1", skill: "writing", tag: "reflexive-reciprocal", gloss: G("They argued for a long time but in the end they made peace.", "تجادلا طويلًا لكنهما تصالحا في النهاية."), words: ["Uzun", "süre", "tartıştılar", "ama", "sonunda", "barıştılar"], distractors: ["kendilerini"], vocab: ["tartismak", "baris"], explain: L("tartış-, barış- — reciprocal verbs.", "tartış- وbarış- — أفعال مشاركة.", "barıştılar") }) },
    { kind: "exercise", ex: matchVocab("b2l11-m1", ["giyinmek", "yikanmak", "bulusmak", "tartismak"]) },
    { kind: "exercise", ex: pictureChoice("kavga", ["baris", "giyinmek", "yikanmak"], "b2l11-pc") },
    { kind: "exercise", ex: speak("b2l11-speak", "Yarın kafede buluşalım mı?", G("Shall we meet at the café tomorrow?", "هل نلتقي غدًا في المقهى؟"), ["bulusmak"]) },
  ],
};

/* ═══════════════════ B2 · Lesson 12 · Since, until, as long as: time clauses ═══════════════════ */

const memoir = {
  tr: "Emekli öğretmen Nermin Hanım Mersin'e 1975'te geldi. “Buraya geldiğimden beri denizden uzak yaşayamıyorum,” diyor. “Çocukken Kayseri'de yaşıyorduk; denizi ilk gördüğümde on iki yaşındaydım. O an hiç unutmam. Emekli olana kadar otuz beş yıl bu şehirde çalıştım. Sağlığım yerinde olduğu sürece her sabah sahilde yürüyeceğim. Geçmişi özlüyor muyum? Bazen. Ama şimdiye kadar hiç pişman olmadım. Gençlere tek tavsiyem: sabırlı olun.”",
  gloss: G(
    "Retired teacher Nermin Hanım came to Mersin in 1975. “Since I came here I can’t live away from the sea,” she says. “When I was a child we lived in Kayseri; when I first saw the sea I was twelve. I never forget that moment. I worked in this city for thirty-five years until I retired. As long as my health is good, I’ll walk on the beach every morning. Do I miss the past? Sometimes. But I have never regretted anything so far. My only advice to young people: be patient.”",
    "جاءت المعلّمة المتقاعدة نرمين هانم إلى مرسين عام 1975. تقول: «منذ أن جئت إلى هنا لا أستطيع العيش بعيدًا عن البحر. كنّا نعيش في قيصري حين كنت طفلة، وحين رأيت البحر أول مرة كنت في الثانية عشرة. لا أنسى تلك اللحظة أبدًا. عملت في هذه المدينة خمسة وثلاثين عامًا إلى أن تقاعدت. وما دامت صحّتي جيدة سأمشي على الشاطئ كل صباح. هل أشتاق إلى الماضي؟ أحيانًا. لكنني لم أندم على شيء حتى الآن. ونصيحتي الوحيدة للشباب: كونوا صبورين.»",
  ),
};

export const timeClausesLesson: Lesson = {
  id: "b2-time-clauses",
  unit: "b2-u4",
  order: 3,
  emoji: "⏳",
  title: L("Since, Until, As Long As", "منذ، حتى، ما دام", "Zaman bildiren yan cümleler"),
  subtitle: L("-DIğIndA · -DIğIndAn beri · -(y)AnA kadar · -DIğI sürece", "‎-DIğIndA · ‎-DIğIndAn beri · ‎-(y)AnA kadar · ‎-DIğI sürece", "Zaman yan cümleleri"),
  objectives: [
    L("Say when with -DIğIndA and -(y)AcAğI zaman", "التعبير عن «عندما» بـ ‎-DIğIndA و‎-(y)AcAğI zaman", "-DIğIndA"),
    L("Say since / until with -DIğIndAn beri and -(y)AnA kadar", "التعبير عن «منذ» و«حتى» بـ ‎-DIğIndAn beri و‎-(y)AnA kadar", "-DIğIndAn beri, -(y)AnA kadar"),
    L("Say as long as with -DIğI sürece", "التعبير عن «ما دام» بـ ‎-DIğI sürece", "-DIğI sürece"),
  ],
  vocab: ["beri", "kadar", "surece", "an", "emekli", "cocukluk", "gecmis", "simdiye", "sabir", "gelecek"],
  grammar: ["time-clauses"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🌅",
      title: L("A life by the sea", "حياة بجانب البحر", "Deniz kenarında bir ömür"),
      text: L(
        "Nermin Hanım, a retired teacher, walks the Mersin seafront every morning. She tells her life with exact time links: since I came, until I retired, as long as I’m healthy, when I first saw the sea. These clauses finish your B2 toolbox.",
        "نرمين هانم معلّمة متقاعدة تمشي على كورنيش مرسين كل صباح. وتروي حياتها بروابط زمنية دقيقة: منذ أن جئت، إلى أن تقاعدت، ما دمت بصحة جيدة، حين رأيت البحر أول مرة. وبهذه الجمل يكتمل صندوق أدواتك في B2.",
        "Nermin Hanım'ın hayatı: zaman yan cümleleri.",
      ),
    },
    { kind: "vocab", title: L("Time words", "كلمات الزمن", "Zaman kelimeleri"), items: ["beri", "kadar", "surece", "an", "emekli", "cocukluk", "gecmis", "simdiye", "sabir", "gelecek"] },
    {
      kind: "explain",
      title: L("When & since: -DIğIndA, -DIğIndAn beri", "عندما ومنذ: ‎-DIğIndA و‎-DIğIndAn beri", "-DIğIndA, -DIğIndAn beri"),
      body: L(
        "**-DIğIndA** = when (a specific past or present event):\n**Denizi ilk gördüğümde on iki yaşındaydım.** (When I first saw the sea, I was twelve.)\nFuture: **-(y)AcAğI zaman / -(y)IncA**: **Geleceğin zaman haber ver.** (Let me know when you come.)\n**-DIğIndAn beri** = since (and still continuing — main verb often present):\n**Buraya geldiğimden beri mutluyum.** (Since I came here, I’ve been happy.)\nWith nouns: **2010'dan beri** · **çocukluğumdan beri** · **o zamandan beri**\n**-(y)AlI (beri)** is a shorter, more colloquial “since”: **Geleli iki yıl oldu.** (It’s been two years since I came.)",
        "**-DIğIndA** = عندما (لحدث محدّد في الماضي أو الحاضر):\n**Denizi ilk gördüğümde on iki yaşındaydım.** (حين رأيت البحر أول مرة كنت في الثانية عشرة.)\nللمستقبل: **-(y)AcAğI zaman / -(y)IncA**: **Geleceğin zaman haber ver.** (أخبرني حين تأتي.)\n**-DIğIndAn beri** = منذ أن (وما زال مستمرًّا — الفعل الرئيسي غالبًا في الحاضر):\n**Buraya geldiğimden beri mutluyum.** (منذ أن جئت إلى هنا وأنا سعيد.)\nمع الأسماء: **2010'dan beri** · **çocukluğumdan beri** · **o zamandan beri**\nو**-(y)AlI (beri)** صيغة أقصر وعامّية لـ«منذ»: **Geleli iki yıl oldu.** (مرّ عامان على مجيئي.)",
        "-DIğIndA (… -diğim zaman), -DIğIndAn beri; isim + -DAn beri.",
      ),
      compare: {
        ar: L("«منذ أن جئتُ» = geldiğimden beri — and like Arabic «منذ … وأنا …», the main verb stays in the present: «منذ أن جئت وأنا سعيد» = geldiğimden beri mutluyum.", "«منذ أن جئتُ» = geldiğimden beri، وكما في العربية «منذ … وأنا …» يبقى الفعل الرئيسي في الحاضر: «منذ أن جئت وأنا سعيد» = geldiğimden beri mutluyum.", "Arapça منذ أن = -DIğIndAn beri."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l12-s1", skill: "grammar", tag: "time-clauses", root: "gör", rootGloss: G("see", "يرى"), target: G("when I saw", "حين رأيت"), slots: [{ options: ["düğü", "tüğü", "diği"], answer: "düğü", role: R.dik }, { options: ["m", "n", "muz"], answer: "m", role: R.poss }, { options: ["de", "te", "da"], answer: "de", role: R.loc }], explain: L("gör + düğü + m + de = gördüğümde.", "gör + düğü + m + de = gördüğümde.", "gördüğümde") }) },
    { kind: "exercise", ex: fill({ id: "b2l12-f1", skill: "grammar", tag: "time-clauses", sentence: "Mersin'e ___ beri denizden uzak yaşayamıyorum.", gloss: G("Since I came to Mersin, I can’t live away from the sea.", "منذ أن جئت إلى مرسين لا أستطيع العيش بعيدًا عن البحر."), options: ["geldiğimden", "geldiğimde", "gelene"], answer: 0, vocab: ["beri"], explain: L("since → -DIğIndAn beri.", "منذ أن ← ‎-DIğIndAn beri.", "geldiğimden beri") }) },
    { kind: "exercise", ex: fill({ id: "b2l12-f2", skill: "grammar", tag: "time-clauses", sentence: "Çocukluğumdan ___ yüzmeyi seviyorum.", gloss: G("I’ve loved swimming since my childhood.", "أحبّ السباحة منذ طفولتي."), options: ["beri", "kadar", "sürece"], answer: 0, vocab: ["cocukluk"], explain: L("noun + -DAn beri = since …", "اسم + ‎-DAn beri = منذ …", "çocukluğumdan beri") }) },
    {
      kind: "explain",
      title: L("Until & as long as", "حتى وما دام", "-(y)AnA kadar, -DIğI sürece"),
      body: L(
        "**-(y)AnA kadar** = until: **Emekli olana kadar burada çalıştım.** (I worked here until I retired.)\nAlso **-(y)IncAyA kadar** (same meaning, a bit more formal): **Sen gelinceye kadar beklerim.**\nWith nouns: **akşama kadar** (until evening) · **şimdiye kadar** (until now, so far).\n**-DIğI sürece** = as long as: **Sağlığım yerinde olduğu sürece yürüyeceğim.** (As long as I’m healthy, I’ll walk.)\nNegative: **-mAdIğI sürece** = unless: **Çalışmadığın sürece başaramazsın.** (Unless you work, you can’t succeed.)\n**-(y)AlI** / **-DIktAn sonra** / **-mAdAn önce** you met at B1.",
        "**-(y)AnA kadar** = إلى أن / حتى: **Emekli olana kadar burada çalıştım.** (عملت هنا إلى أن تقاعدت.)\nوأيضًا **-(y)IncAyA kadar** (المعنى نفسه، أكثر رسمية قليلًا): **Sen gelinceye kadar beklerim.** (سأنتظر حتى تأتي.)\nمع الأسماء: **akşama kadar** (حتى المساء) · **şimdiye kadar** (حتى الآن).\n**-DIğI sürece** = ما دام: **Sağlığım yerinde olduğu sürece yürüyeceğim.** (ما دامت صحّتي جيدة سأمشي.)\nالنفي: **-mAdIğI sürece** = ما لم: **Çalışmadığın sürece başaramazsın.** (ما لم تجتهد لن تنجح.)\nأما **-DIktAn sonra** و**-mAdAn önce** فقد تعرّفت عليهما في B1.",
        "-(y)AnA kadar (…-e kadar), -DIğI sürece, -mAdIğI sürece.",
      ),
      table: {
        head: [L("Meaning", "المعنى", "Anlam"), L("Pattern", "النمط", "Yapı"), L("Example", "مثال", "Örnek")],
        rows: [
          ["when", "-DIğIndA", "geldiğimde"],
          ["since", "-DIğIndAn beri", "geldiğimden beri"],
          ["until", "-(y)AnA kadar", "gelene kadar"],
          ["as long as", "-DIğI sürece", "geldiğin sürece"],
          ["unless", "-mAdIğI sürece", "gelmediğin sürece"],
        ],
      },
      compare: {
        ar: L("«ما دام» = -DIğI sürece; «ما لم» = -mAdIğI sürece; «إلى أن / حتى» = -(y)AnA kadar.", "«ما دام» = ‎-DIğI sürece؛ و«ما لم» = ‎-mAdIğI sürece؛ و«إلى أن / حتى» = ‎-(y)AnA kadar.", "ما دام = -DIğI sürece."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b2l12-f3", skill: "grammar", tag: "time-clauses", sentence: "Sen ___ kadar burada bekleyeceğim.", gloss: G("I’ll wait here until you come.", "سأنتظر هنا حتى تأتي."), options: ["gelene", "geldiğinde", "geldiğinden"], answer: 0, vocab: ["kadar"], explain: L("until → -(y)AnA kadar: gelene kadar.", "حتى ← ‎-(y)AnA kadar: gelene kadar.", "gelene kadar") }) },
    { kind: "exercise", ex: choice({ id: "b2l12-c1", skill: "grammar", tag: "time-clauses", prompt: L("“As long as you study, you’ll succeed.”", "«ما دمت تدرس ستنجح.»", "Çevir:"), options: [{ tr: "Çalıştığın sürece başarılı olacaksın." }, { tr: "Çalışana kadar başarılı olacaksın." }, { tr: "Çalıştığından beri başarılı olacaksın." }], answer: 0, vocab: ["surece"], explain: L("as long as → -DIğI sürece.", "ما دام ← ‎-DIğI sürece.", "çalıştığın sürece") }) },
    { kind: "exercise", ex: fill({ id: "b2l12-f4", skill: "grammar", tag: "time-clauses", sentence: "Şimdiye ___ hiç pişman olmadım.", gloss: G("So far I have never regretted anything.", "لم أندم على شيء حتى الآن."), options: ["kadar", "beri", "sürece"], answer: 0, vocab: ["simdiye"], explain: L("şimdiye kadar = until now, so far.", "şimdiye kadar = حتى الآن.", "şimdiye kadar") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l12-d1",
        skill: "speaking",
        tag: "time-clauses",
        lines: [
          { speaker: "Öğrenci", tr: "Hocam, ne zamandan beri Mersin'de yaşıyorsunuz?", gloss: G("Teacher, how long have you been living in Mersin?", "أستاذتي، منذ متى تعيشين في مرسين؟") },
          { speaker: "Nermin Hanım", tr: "1975'ten beri. Emekli olana kadar burada öğretmenlik yaptım.", gloss: G("Since 1975. I taught here until I retired.", "منذ 1975. عملت معلّمة هنا إلى أن تقاعدت.") },
          { speaker: "Öğrenci", tr: "Ne kadar güzel! Hiç ayrılmayı düşündünüz mü?", gloss: G("How lovely! Did you ever think of leaving?", "ما أجمل ذلك! هل فكّرتِ يومًا في المغادرة؟") },
        ],
        gap: 1,
        options: ["1975'ten beri. Emekli olana kadar burada öğretmenlik yaptım.", "1975'e kadar beri yaşıyorum sürece.", "Emekli olduğumda beri öğretmenim."],
        answer: 0,
        vocab: ["emekli"],
        explain: L("since 1975 → 1975'ten beri; until I retired → emekli olana kadar.", "منذ 1975 ← 1975'ten beri؛ إلى أن تقاعدت ← emekli olana kadar.", "beri / kadar"),
      }),
    },
    {
      kind: "culture",
      emoji: "🧕",
      title: L("Retirement, Turkish style", "التقاعد على الطريقة التركية", "Türk usulü emeklilik"),
      body: L(
        "Many Turks retire in their fifties and move to the coast — Mersin, Antalya, Ayvalık. Retirees (emekliler) fill the seaside tea gardens, walk the promenades and help raise grandchildren. Calling an older woman “Hanım” after her first name (Nermin Hanım) or a man “Bey” (Ahmet Bey) is polite and very common.",
        "يتقاعد كثير من الأتراك في الخمسينيات وينتقلون إلى الساحل: مرسين وأنطاليا وأيفاليك. ويملأ المتقاعدون (emekliler) حدائق الشاي على البحر ويمشون على الكورنيش ويساعدون في تربية الأحفاد. ومناداة المرأة الأكبر سنًّا بـ«Hanım» بعد اسمها الأول (Nermin Hanım) والرجل بـ«Bey» (Ahmet Bey) أمر مهذّب وشائع جدًّا.",
        "Emeklilik, sahil şehirleri, Hanım / Bey.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l12-r1", skill: "reading", tag: "time-clauses", prompt: P.read, passage: memoir, stimulus: { tr: "Nermin Hanım denizi ilk gördüğünde kaç yaşındaydı?" }, options: [{ gloss: G("Twelve", "اثنتا عشرة سنة") }, { gloss: G("Thirty-five", "خمس وثلاثون") }, { gloss: G("Seventy-five", "خمس وسبعون") }], answer: 0, vocab: ["an"], explain: L("“…denizi ilk gördüğümde on iki yaşındaydım.”", "«…denizi ilk gördüğümde on iki yaşındaydım.»", "on iki") }) },
    { kind: "exercise", ex: choice({ id: "b2l12-r2", skill: "reading", tag: "time-clauses", prompt: P.read, passage: memoir, stimulus: { tr: "Nermin Hanım ne zamana kadar sahilde yürüyecek?" }, options: [{ gloss: G("As long as her health is good", "ما دامت صحّتها جيدة") }, { gloss: G("Until she retires", "حتى تتقاعد") }, { gloss: G("Until 1975", "حتى 1975") }], answer: 0, vocab: ["surece", "saglik"], explain: L("“Sağlığım yerinde olduğu sürece her sabah sahilde yürüyeceğim.”", "«Sağlığım yerinde olduğu sürece her sabah sahilde yürüyeceğim.»", "olduğu sürece") }) },
    { kind: "exercise", ex: listenText("b2l12-l1", "Yağmur durana kadar evde kalalım.", ["Yağmur durana kadar evde kalalım.", "Yağmur durduğundan beri evdeyiz.", "Yağmur durduğu sürece evde kalalım."], L("durana kadar = until it stops.", "durana kadar = حتى يتوقّف.", "durana kadar"), "time-clauses") },
    { kind: "exercise", ex: translate({ id: "b2l12-t1", skill: "writing", tag: "time-clauses", source: G("I have been learning Turkish since 2024.", "أتعلّم التركية منذ 2024."), accept: ["2024'ten beri Türkçe öğreniyorum", "Ben 2024'ten beri Türkçe öğreniyorum", "2024 yılından beri Türkçe öğreniyorum", "2024'ten beri Türkçe çalışıyorum"], explain: L("since + noun → -DAn beri; present continuous for an ongoing action.", "منذ + اسم ← ‎-DAn beri؛ والمضارع المستمر لفعل مستمر.", "2024'ten beri") }) },
    { kind: "exercise", ex: arrange({ id: "b2l12-a1", skill: "writing", tag: "time-clauses", gloss: G("Patience is the key to the future.", "الصبر مفتاح المستقبل."), words: ["Sabır", "geleceğin", "anahtarıdır"], distractors: ["beri"], vocab: ["sabir", "gelecek"], explain: L("Definition with -DIr: anahtarıdır.", "تعريف بـ ‎-DIr: anahtarıdır.", "anahtarıdır") }) },
    { kind: "exercise", ex: matchVocab("b2l12-m1", ["emekli", "cocukluk", "gecmis", "sabir"]) },
    { kind: "exercise", ex: typeWord("emekli", "b2l12-tw") },
    { kind: "exercise", ex: speak("b2l12-speak", "Türkiye'ye geldiğimden beri çok şey öğrendim.", G("Since I came to Turkey, I’ve learned a lot.", "منذ أن جئت إلى تركيا تعلّمت أشياء كثيرة."), ["beri"]) },
  ],
};
