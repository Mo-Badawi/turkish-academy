/**
 * A2 · Unit 1 · Bursa — Family & everyday life.
 * Possessive suffixes and the genitive, telling the time and daily routine,
 * and the aorist (geniş zaman) for habits, offers and polite requests.
 */
import { L, G, P, ROLE, arrange, choice, dialogue, fill, listenText, match, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ A2 · Lesson 1 · My family ═══════════════════ */

const zeynepFamily = {
  tr: "Benim adım Zeynep. Bursa'da yaşıyorum. Ailem büyük: annem, babam, ağabeyim ve iki kız kardeşim var. Ağabeyimin adı Emre. O evli ve bir oğlu var. Babamın annesi, yani babaannem, bizimle oturuyor. Evimiz çok güzel ve büyük bir bahçesi var.",
  gloss: G(
    "My name is Zeynep. I live in Bursa. My family is big: I have a mother, a father, an older brother and two sisters. My older brother's name is Emre. He is married and has a son. My father's mother — that is, my grandmother — lives with us. Our house is very beautiful and it has a big garden.",
    "اسمي زينب. أعيش في بورصة. عائلتي كبيرة: لديّ أم وأب وأخ أكبر وأختان. اسم أخي الأكبر أمره. هو متزوج وله ابن. أم أبي، أي جدّتي، تسكن معنا. بيتنا جميل جدًّا وله حديقة كبيرة.",
  ),
};

export const familyLesson: Lesson = {
  id: "a2-family",
  unit: "a2-u1",
  order: 1,
  emoji: "👨‍👩‍👧",
  title: L("My Family: Possessives", "عائلتي: لواحق الملكية", "Ailem: İyelik Ekleri"),
  subtitle: L("annem, babam, kardeşim — and “I have”", "annem وbabam وkardeşim — والتعبير عن «لديّ»", "annem, babam, kardeşim — ve “var”"),
  objectives: [
    L("Use possessive suffixes: evim, evin, evi, evimiz, eviniz, evleri", "استخدام لواحق الملكية: evim وevin وevi وevimiz وeviniz وevleri", "İyelik eklerini kullanmak"),
    L("Link two nouns: Ali'nin annesi (Ali’s mother)", "ربط اسمين بالإضافة: Ali'nin annesi (أمّ علي)", "İsim tamlaması: Ali'nin annesi"),
    L("Say what you have: Bir kardeşim var · Arabam yok", "التعبير عن الملكية: Bir kardeşim var · Arabam yok", "Sahiplik: kardeşim var, arabam yok"),
  ],
  vocab: ["anne", "baba", "kardes", "abla", "agabey", "kiz", "ogul", "es", "dede", "anneanne", "amca", "teyze", "kuzen", "evli", "bekar"],
  grammar: ["possessive", "genitive"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🏔️",
      title: L("Sunday dinner in Bursa", "عشاء يوم الأحد في بورصة", "Bursa'da pazar akşam yemeği"),
      text: L(
        "Welcome to A2! Below snowy Uludağ, the whole family has gathered at Zeynep’s grandmother’s house. Grandparents, uncles, aunts, cousins… In Turkish, “my”, “your” and “his/her” are not separate words — they are suffixes. Let’s meet the family.",
        "أهلًا بك في المستوى A2! عند سفح جبل أولوداغ المكسوّ بالثلج اجتمعت العائلة كلّها في بيت جدّة زينب: الأجداد والأعمام والخالات وأبناء العم… في التركية لا توجد كلمات منفصلة لـ«ـي» و«ـك» و«ـه»، بل هي لواحق. هيا نتعرّف على العائلة.",
        "A2'ye hoş geldin! Uludağ'ın eteğinde bütün aile Zeynep'in babaannesinin evinde. Hadi aileyle tanışalım.",
      ),
    },
    { kind: "vocab", title: L("The family", "العائلة", "Aile"), items: ["kardes", "abla", "agabey", "kiz", "ogul", "es", "dede", "anneanne"] },
    {
      kind: "explain",
      title: L("My, your, his: possessive suffixes", "ـي، ـك، ـه: لواحق الملكية", "İyelik ekleri"),
      body: L(
        "“My house” is one word: **evim**. The suffix follows 4-way harmony (i/ı/u/ü):\n• my → **-(I)m** · your → **-(I)n** · his/her/its → **-(s)I**\n• our → **-(I)mIz** · your (pl./polite) → **-(I)nIz** · their → **-lArI**\nAfter a **vowel**, drop the first vowel of the suffix: **anne → annem, annen**; and “his/her” takes a buffer **s**: **annesi**.",
        "«بيتي» كلمة واحدة: **evim**. واللاحقة تتبع التوافق الرباعي (i/ı/u/ü):\n• ـي ← **-(I)m** · ـكَ ← **-(I)n** · ـه/ـها ← **-(s)I**\n• ـنا ← **-(I)mIz** · ـكم ← **-(I)nIz** · ـهم ← **-lArI**\nوبعد **الحركة** تُحذف الحركة الأولى من اللاحقة: **anne ← annem وannen**، وتأخذ «ـه» حرف الوصل **s**: **annesi**.",
        "İyelik ekleri: -(I)m, -(I)n, -(s)I, -(I)mIz, -(I)nIz, -lArI. Ünlüden sonra: annem, annesi.",
      ),
      table: {
        head: [L("", "", ""), L("ev (house)", "ev (بيت)", "ev"), L("anne (mother)", "anne (أم)", "anne"), L("okul (school)", "okul (مدرسة)", "okul"), L("göz (eye)", "göz (عين)", "göz")],
        rows: [
          ["benim", "evim", "annem", "okulum", "gözüm"],
          ["senin", "evin", "annen", "okulun", "gözün"],
          ["onun", "evi", "annesi", "okulu", "gözü"],
          ["bizim", "evimiz", "annemiz", "okulumuz", "gözümüz"],
          ["sizin", "eviniz", "anneniz", "okulunuz", "gözünüz"],
          ["onların", "evleri", "anneleri", "okulları", "gözleri"],
        ],
      },
      compare: {
        ar: L(
          "This works exactly like Arabic attached pronouns: كتابي ← kitabım، كتابك ← kitabın، كتابه ← kitabı. The difference: Turkish has no gender — kitabı means both كتابه and كتابها.",
          "هذا يشبه تمامًا الضمائر المتصلة في العربية: كتابي ← kitabım، كتابك ← kitabın، كتابه ← kitabı. والفرق أن التركية لا تميّز بين المذكر والمؤنث: kitabı تعني «كتابه» و«كتابها» معًا.",
          "Arapçadaki bitişik zamirlere benzer: كتابي = kitabım.",
        ),
        en: L("English uses separate words (my, your…). Turkish glues them to the end of the noun — and there is no he/she difference: evi = his house or her house.", "الإنجليزية تستخدم كلمات منفصلة.", "İngilizcede ayrı kelimeler kullanılır."),
      },
    },
    {
      kind: "suffixDemo",
      title: L("kardeş → kardeşlerim", "kardeş ← kardeşlerim", "kardeş → kardeşlerim"),
      root: "kardeş",
      rootGloss: G("sibling", "أخ / أخت"),
      steps: [
        { suffix: "ler", gloss: G("siblings", "إخوة"), note: L("plural first: kardeş-ler", "الجمع أولًا: kardeş-ler", "önce çoğul eki") },
        { suffix: "im", gloss: G("my siblings", "إخوتي"), note: L("then the possessive: kardeş-ler-im (never kardeş-im-ler)", "ثم الملكية: kardeş-ler-im (وليس kardeş-im-ler)", "sonra iyelik eki: kardeşlerim") },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "a2l1-s1", skill: "grammar", tag: "possessive", root: "baba", rootGloss: G("father", "أب"), target: G("my father", "أبي"), slots: [{ options: ["m", "ım", "sı"], answer: "m", role: ROLE.poss }], vocab: ["baba"], explain: L("baba ends in a vowel → just -m: babam.", "baba تنتهي بحركة ← ‎-m فقط: babam.", "babam") }) },
    { kind: "exercise", ex: suffix({ id: "a2l1-s2", skill: "grammar", tag: "possessive", root: "araba", rootGloss: G("car", "سيارة"), target: G("his / her car", "سيارته / سيارتها"), slots: [{ options: ["s", "—"], answer: "s", role: ROLE.buffer }, { options: ["ı", "i", "u"], answer: "ı", role: ROLE.poss }], explain: L("After a vowel, 3rd person takes buffer s; last vowel a → ı: arabası.", "بعد الحركة يأخذ الغائب حرف الوصل s، وآخر حركة a ← ı: arabası.", "arabası") }) },
    { kind: "exercise", ex: suffix({ id: "a2l1-s3", skill: "grammar", tag: "possessive", root: "okul", rootGloss: G("school", "مدرسة"), target: G("our school", "مدرستنا"), slots: [{ options: ["umuz", "ımız", "imiz", "muz"], answer: "umuz", role: ROLE.poss }], explain: L("okul: consonant ending, last vowel u → -umuz: okulumuz.", "okul: تنتهي بساكن وآخر حركة u ← ‎-umuz: okulumuz.", "okulumuz") }) },
    {
      kind: "explain",
      title: L("Consonants that soften", "الحروف التي تلين", "Ünsüz yumuşaması"),
      body: L(
        "Before a vowel, many words ending in **p, ç, t, k** soften:\n**p → b**: kitap → **kitabım** · **ç → c**: ağaç → **ağacı** · **k → ğ**: çocuk → **çocuğum** · **nk → ng**: renk → **rengi**\nMost one-syllable words don’t change: **top → topu**, **süt → sütü**.",
        "قبل الحركة تلين كلمات كثيرة تنتهي بـ **p وç وt وk**:\n**p ← b**: kitap ← **kitabım** · **ç ← c**: ağaç ← **ağacı** · **k ← ğ**: çocuk ← **çocuğum** · **nk ← ng**: renk ← **rengi**\nومعظم الكلمات أحادية المقطع لا تتغير: **top ← topu** و**süt ← sütü**.",
        "Ünlüden önce p→b, ç→c, k→ğ: kitabım, ağacı, çocuğum. Tek heceliler genelde değişmez.",
      ),
      examples: [
        { tr: "kitabım", gloss: G("my book", "كتابي"), parts: [{ t: "kitab", role: "root" }, { t: "ım", role: "suffix" }] },
        { tr: "çocuğu", gloss: G("his/her child", "طفله / طفلها"), parts: [{ t: "çocuğ", role: "root" }, { t: "u", role: "suffix" }] },
      ],
    },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l1-soft",
        skill: "grammar",
        tag: "possessive",
        prompt: L("“çocuk” (child) → “my child” is…", "«çocuk» (طفل) ← «طفلي» هي…", "“çocuk” → benim …?"),
        options: [{ tr: "çocuğum" }, { tr: "çocukum" }, { tr: "çocuğim" }],
        answer: 0,
        explain: L("k softens to ğ before a vowel; last vowel u → -um: çocuğum.", "تلين k فتصبح ğ قبل الحركة، وآخر حركة u ← ‎-um: çocuğum.", "çocuğum"),
      }),
    },
    {
      kind: "explain",
      title: L("Ali's mother: linking two nouns", "أمّ علي: الإضافة", "Ali'nin annesi: isim tamlaması"),
      body: L(
        "To say “X’s Y”, Turkish marks **both** words:\n• the owner takes **-(n)In**: Ali**'nin**, Zeynep**'in**, kız**ın**, araba**nın**\n• the thing owned takes **-(s)I**: anne**si**, ev**i**\n**Ali'nin annesi** = Ali’s mother · **babamın arabası** = my father’s car\nThe pronouns work the same way: **benim** evim, **senin** evin, **onun** evi… They are optional — use them for emphasis.",
        "للتعبير عن «Y الخاص بـ X» تضع التركية علامة على **الكلمتين معًا**:\n• المالك يأخذ **-(n)In**: Ali**'nin** وZeynep**'in** وkız**ın** وaraba**nın**\n• المملوك يأخذ **-(s)I**: anne**si** وev**i**\n**Ali'nin annesi** = أمّ علي · **babamın arabası** = سيارة أبي\nوالضمائر بالطريقة نفسها: **benim** evim و**senin** evin و**onun** evi… وهي اختيارية تُستخدم للتوكيد.",
        "Tamlayan -(n)In, tamlanan -(s)I alır: Ali'nin annesi.",
      ),
      examples: [
        { tr: "Ali'nin annesi", gloss: G("Ali's mother", "أمّ علي"), parts: [{ t: "Ali'", role: "root" }, { t: "nin ", role: "suffix" }, { t: "anne", role: "root" }, { t: "si", role: "suffix" }] },
        { tr: "babamın arabası", gloss: G("my father's car", "سيارة أبي"), parts: [{ t: "baba", role: "root" }, { t: "m", role: "suffix" }, { t: "ın ", role: "suffix" }, { t: "araba", role: "root" }, { t: "sı", role: "suffix" }] },
      ],
      compare: {
        ar: L(
          "This is the Arabic إضافة, but the order is reversed: أمّ علي ← Ali'nin annesi (literally “Ali-of mother-his”). The owner always comes FIRST in Turkish.",
          "هذه هي الإضافة العربية ولكن بترتيب معكوس: أمّ علي ← Ali'nin annesi (حرفيًّا «علي-الـ أمّه»). في التركية يأتي المالك (المضاف إليه) **أولًا** دائمًا.",
          "Arapçadaki izafetin tersi: önce sahip gelir.",
        ),
        en: L("Like English “Ali’s mother” — owner first — but the mother also gets a suffix: Ali'nin anne-si.", "مثل الإنجليزية لكن مع لاحقة على المملوك أيضًا.", "İngilizcedeki ’s gibi."),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l1-gen",
        skill: "grammar",
        tag: "genitive",
        prompt: L("How do you say “Zeynep’s brother”?", "كيف تقول «أخو زينب»؟", "“Zeynep’s brother” nasıl söylenir?"),
        options: [{ tr: "Zeynep'in kardeşi" }, { tr: "Zeynep kardeşin" }, { tr: "Zeynep'in kardeş" }],
        answer: 0,
        explain: L("Owner + -(n)In, owned + -(s)I: Zeynep'in kardeşi.", "المالك + ‎-(n)In، والمملوك + ‎-(s)I: Zeynep'in kardeşi.", "Zeynep'in kardeşi"),
      }),
    },
    { kind: "exercise", ex: fill({ id: "a2l1-f1", skill: "grammar", tag: "genitive", sentence: "Bu senin kitab___ mı?", gloss: G("Is this your book?", "هل هذا كتابك؟"), options: ["ın", "ım", "ı"], answer: 0, explain: L("senin → -(I)n: kitabın (p softens to b).", "senin ← ‎-(I)n: kitabın (تلين p فتصبح b).", "senin kitabın") }) },
    {
      kind: "explain",
      title: L("“I have”: possessive + var", "«لديّ»: الملكية + var", "Sahiplik: -im var"),
      body: L(
        "Turkish has no verb “to have”. Say “my X exists”:\n**Bir kardeşim var.** = I have a sibling. · **Arabam yok.** = I don’t have a car.\n**Çocuğunuz var mı?** = Do you have children? · **Evet, iki çocuğum var.**\nRemember: no plural after a number — **iki kardeşim**, not “iki kardeşlerim”.",
        "لا يوجد في التركية فعل «يملك». قل «X الخاص بي موجود»:\n**Bir kardeşim var.** = لديّ أخ. · **Arabam yok.** = ليس لديّ سيارة.\n**Çocuğunuz var mı?** = هل لديك أطفال؟ · **Evet, iki çocuğum var.**\nتذكّر: لا جمع بعد العدد ← **iki kardeşim** وليس «iki kardeşlerim».",
        "“Sahip olmak” yerine: kardeşim var, arabam yok.",
      ),
      examples: [
        { tr: "İki kardeşim var.", gloss: G("I have two siblings.", "لديّ أخوان."), parts: [{ t: "İki ", role: "object" }, { t: "kardeş", role: "root" }, { t: "im ", role: "suffix" }, { t: "var.", role: "verb" }] },
        { tr: "Arabam yok.", gloss: G("I don't have a car.", "ليس لديّ سيارة."), parts: [{ t: "Araba", role: "root" }, { t: "m ", role: "suffix" }, { t: "yok.", role: "verb" }] },
      ],
      compare: {
        ar: L("Very close to Arabic «لديّ / عندي»: there is no verb — Arabic says “at me there is”, Turkish says “my X exists”.", "قريب جدًّا من «لديّ / عندي» في العربية: لا يوجد فعل؛ العربية تقول «عندي يوجد» والتركية تقول «X الخاص بي موجود».", "Arapçadaki «عندي» gibi fiil yoktur."),
      },
    },
    { kind: "exercise", ex: translate({ id: "a2l1-t1", skill: "writing", tag: "possessive", source: G("I don't have a car.", "ليس لديّ سيارة."), accept: ["Arabam yok", "Benim arabam yok"], vocab: ["araba", "yok"], explain: L("araba + m (my) + yok: Arabam yok.", "araba + m (ـي) + yok: Arabam yok.", "Arabam yok.") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l1-d1",
        skill: "speaking",
        tag: "possessive",
        lines: [
          { speaker: "Elif", tr: "Kardeşin var mı?", gloss: G("Do you have siblings?", "هل لديك إخوة؟") },
          { speaker: "Sen", tr: "Evet, bir ablam var.", gloss: G("Yes, I have an older sister.", "نعم، لديّ أخت كبرى.") },
        ],
        gap: 1,
        options: ["Evet, bir ablam var.", "Evet, bir ablası var.", "Evet, bir abla var mı."],
        answer: 0,
        vocab: ["kardes", "abla"],
        explain: L("Talk about yourself → -m: ablam (my older sister) + var.", "تكلّم عن نفسك ← ‎-m: ablam (أختي الكبرى) + var.", "Evet, bir ablam var."),
      }),
    },
    {
      kind: "culture",
      emoji: "🫶",
      title: L("Abla, abi, teyze, amca — family words for everyone", "abla وabi وteyze وamca — كلمات عائلية للجميع", "Herkes için aile kelimeleri"),
      body: L(
        "Turks use family words for strangers too: a young shop assistant is “abla” or “abi”, an older woman is “teyze”, an older man “amca”. It is warm and respectful. At Bayram (Eid), younger relatives kiss the hand of their elders and touch it to their forehead — and receive sweets or a little pocket money.",
        "يستخدم الأتراك كلمات القرابة مع الغرباء أيضًا: البائعة الشابة «abla» والبائع «abi»، والمرأة الكبيرة «teyze» والرجل الكبير «amca». وهذا أسلوب دافئ ومحترم. وفي العيد (Bayram) يقبّل الصغار يد الكبار ويضعونها على جباههم، فيحصلون على الحلوى أو قليل من العيدية.",
        "Yabancılara da abla, abi, teyze, amca denir. Bayramda büyüklerin eli öpülür.",
      ),
    },
    { kind: "exercise", ex: matchVocab("a2l1-m1", ["dede", "anneanne", "amca", "teyze"], "emoji") },
    { kind: "exercise", ex: choice({ id: "a2l1-r1", skill: "reading", tag: "possessive", prompt: P.read, passage: zeynepFamily, stimulus: { tr: "Zeynep'in kaç kız kardeşi var?" }, options: [{ tr: "iki" }, { tr: "bir" }, { tr: "üç" }], answer: 0, explain: L("“…ağabeyim ve iki kız kardeşim var.” — two sisters.", "«…ağabeyim ve iki kız kardeşim var» — أختان.", "iki kız kardeş") }) },
    { kind: "exercise", ex: choice({ id: "a2l1-r2", skill: "reading", tag: "genitive", prompt: P.read, passage: zeynepFamily, stimulus: { tr: "Emre kim?" }, options: [{ gloss: G("Zeynep's older brother", "أخو زينب الأكبر") }, { gloss: G("Zeynep's son", "ابن زينب") }, { gloss: G("Zeynep's father", "والد زينب") }], answer: 0, explain: L("“Ağabeyimin adı Emre.” = My older brother's name is Emre.", "«Ağabeyimin adı Emre» = اسم أخي الأكبر أمره.", "ağabeyi") }) },
    { kind: "exercise", ex: choice({ id: "a2l1-r3", skill: "reading", tag: "genitive", prompt: P.read, passage: zeynepFamily, stimulus: { tr: "Babaanne kimin annesi?" }, options: [{ gloss: G("the father's mother", "أمّ الأب") }, { gloss: G("the mother's mother", "أمّ الأم") }, { gloss: G("Emre's wife", "زوجة أمره") }], answer: 0, explain: L("“Babamın annesi, yani babaannem” — baba + anne = father's mother. (anneanne = mother's mother)", "«Babamın annesi, yani babaannem» — baba + anne = أمّ الأب. (anneanne = أمّ الأم)", "babaanne = babanın annesi") }) },
    { kind: "exercise", ex: listenText("a2l1-l1", "Annemin adı Fatma.", ["Annemin adı Fatma.", "Annenin adı Fatma.", "Annesinin adı Fatma."], L("“Annemin” = of my mother: Annemin adı = my mother's name.", "«Annemin» = لأمي: Annemin adı = اسم أمي.", "Annemin adı Fatma."), "genitive") },
    { kind: "exercise", ex: arrange({ id: "a2l1-a1", skill: "writing", tag: "genitive", gloss: G("My uncle's house is in Bursa.", "بيت عمّي في بورصة."), words: ["Amcamın", "evi", "Bursa'da"], distractors: ["ev"], explain: L("Owner (amcamın) + owned (evi) + place: Amcamın evi Bursa'da.", "المالك (amcamın) + المملوك (evi) + المكان.", "Amcamın evi Bursa'da.") }) },
    { kind: "exercise", ex: typeWord("kardes", "a2l1-tw") },
    { kind: "exercise", ex: speak("a2l1-speak", "Benim iki kardeşim var.", G("I have two siblings.", "لديّ أخوان."), ["kardes", "var"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 2 · Time & routine ═══════════════════ */

const routine = {
  tr: "Murat Bursa'da bir bankada çalışıyor. Her gün saat yedide kalkıyor. Yedi buçukta kahvaltı yapıyor, sonra sekizi çeyrek geçe evden çıkıyor. İş saat dokuzda başlıyor. Öğle yemeği saat on ikide. Murat akşam altıda eve dönüyor. Cumartesi ve pazar çalışmıyor.",
  gloss: G(
    "Murat works at a bank in Bursa. Every day he gets up at seven. At half past seven he has breakfast, then he leaves home at a quarter past eight. Work starts at nine. Lunch is at twelve. Murat comes back home at six in the evening. He doesn't work on Saturday and Sunday.",
    "يعمل مراد في بنك في بورصة. يستيقظ كل يوم في السابعة. في السابعة والنصف يتناول الفطور، ثم يخرج من البيت في الثامنة والربع. يبدأ العمل في التاسعة. الغداء في الثانية عشرة. يعود مراد إلى البيت في السادسة مساءً. لا يعمل يومي السبت والأحد.",
  ),
};

export const timeLesson: Lesson = {
  id: "a2-time",
  unit: "a2-u1",
  order: 2,
  emoji: "⏰",
  title: L("Time & Daily Routine", "الوقت والروتين اليومي", "Saat ve Günlük Rutin"),
  subtitle: L("Saat kaç? Saat kaçta? Days of the week", "كم الساعة؟ في أيّ ساعة؟ أيام الأسبوع", "Saat kaç? Saat kaçta? Günler"),
  objectives: [
    L("Tell the time: Saat üç buçuk · Saat dördü çeyrek geçiyor", "قول الوقت: Saat üç buçuk · Saat dördü çeyrek geçiyor", "Saati söylemek"),
    L("Say when something happens: saat yedide, sekizi çeyrek geçe", "التعبير عن موعد حدث: saat yedide وsekizi çeyrek geçe", "Ne zaman olduğunu söylemek"),
    L("Name the days and describe a daily routine", "ذكر أيام الأسبوع ووصف الروتين اليومي", "Günleri ve günlük rutini anlatmak"),
  ],
  vocab: ["saat", "dakika", "bucuk", "ceyrek", "gun", "hafta", "pazartesi", "cuma", "pazar", "kalkmak", "yatmak", "kahvalti", "erken", "gec", "sonra", "once", "is", "ogle", "gece"],
  grammar: ["time"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🕰️",
      title: L("Morning in the silk bazaar", "صباح في سوق الحرير", "Koza Han'da sabah"),
      text: L(
        "Bursa was the end of the Silk Road. In the courtyard of Koza Han, merchants open their shops while the first tea is poured. When does the bazaar open? When do people eat, work, sleep? Today you learn to talk about time.",
        "كانت بورصة نهاية طريق الحرير. في فناء «قوزا خان» يفتح التجار محلاتهم بينما يُصبّ الشاي الأول. متى يفتح السوق؟ متى يأكل الناس ويعملون وينامون؟ اليوم تتعلّم الحديث عن الوقت.",
        "Bursa İpek Yolu'nun sonuydu. Bugün saat ve zaman anlatmayı öğreniyoruz.",
      ),
    },
    { kind: "vocab", title: L("Time words", "كلمات الوقت", "Zaman kelimeleri"), items: ["saat", "dakika", "bucuk", "ceyrek", "gun", "hafta", "erken", "gec"] },
    {
      kind: "explain",
      title: L("What time is it? Saat kaç?", "كم الساعة؟ Saat kaç?", "Saat kaç?"),
      body: L(
        "**Saat üç.** = It’s three o’clock. · **Saat üç buçuk.** = It’s half past three.\nFor **past** the hour, the hour takes **-(y)I** + **geçiyor** (“is passing”):\n**Saat üçü on geçiyor.** = 3:10 · **Saat dördü çeyrek geçiyor.** = 4:15\nFor **to** the hour, the next hour takes **-(y)A** + **var** (“there are … left”):\n**Saat üçe on var.** = 2:50 · **Saat beşe çeyrek var.** = 4:45",
        "**Saat üç.** = الساعة الثالثة. · **Saat üç buçuk.** = الثالثة والنصف.\nلما **بعد** الساعة تأخذ الساعة **-(y)I** + **geçiyor** («تمضي»):\n**Saat üçü on geçiyor.** = 3:10 · **Saat dördü çeyrek geçiyor.** = 4:15\nولما **قبل** الساعة تأخذ الساعةُ التالية **-(y)A** + **var** («بقي»):\n**Saat üçe on var.** = 2:50 · **Saat beşe çeyrek var.** = 4:45",
        "Geçe: saat + -(y)I + geçiyor. Kala: saat + -(y)A + var.",
      ),
      table: {
        head: [L("Hour", "الساعة", "Saat"), L("… past (-I geçiyor)", "… وكذا (-I geçiyor)", "geçiyor"), L("… to (-A var)", "… إلا كذا (-A var)", "var")],
        rows: [
          ["bir", "biri", "bire"],
          ["iki", "ikiyi", "ikiye"],
          ["üç", "üçü", "üçe"],
          ["dört", "dördü", "dörde"],
          ["beş", "beşi", "beşe"],
          ["altı", "altıyı", "altıya"],
          ["yedi", "yediyi", "yediye"],
          ["sekiz", "sekizi", "sekize"],
          ["dokuz", "dokuzu", "dokuza"],
          ["on", "onu", "ona"],
        ],
      },
      compare: {
        ar: L(
          "Arabic says الثالثة والربع / الخامسة إلا ربعًا. Turkish builds the same idea with suffixes: “three-[object] quarter is passing” and “to-five a quarter exists”.",
          "تقول العربية «الثالثة والربع» و«الخامسة إلا ربعًا». والتركية تبني الفكرة نفسها باللواحق: «الثالثةَ ربعٌ يمضي» و«إلى الخامسة ربعٌ باقٍ».",
          "Arapçada «والربع / إلا ربعًا» denir.",
        ),
      },
    },
    { kind: "exercise", ex: choice({ id: "a2l2-c1", skill: "vocabulary", tag: "time", prompt: L("What time is it?", "كم الساعة؟", "Saat kaç?"), stimulus: { emoji: "🕞" }, options: [{ tr: "Saat üç buçuk." }, { tr: "Saat üç." }, { tr: "Saat dört buçuk." }], answer: 0, explain: L("The clock shows 3:30 → Saat üç buçuk.", "الساعة تشير إلى 3:30 ← Saat üç buçuk.", "üç buçuk") }) },
    { kind: "exercise", ex: fill({ id: "a2l2-f1", skill: "grammar", tag: "time", sentence: "Saat dörd___ çeyrek geçiyor.", gloss: G("It's a quarter past four.", "الساعة الرابعة والربع."), options: ["ü", "e", "de"], answer: 0, explain: L("Past the hour → -(y)I: dört → dördü (t softens to d).", "بعد الساعة ← ‎-(y)I: dört ← dördü (تلين t فتصبح d).", "dördü çeyrek geçiyor") }) },
    { kind: "exercise", ex: listenText("a2l2-l1", "Saat ona on var.", ["Saat ona on var.", "Saat onu on geçiyor.", "Saat on buçuk."], L("“ona on var” = ten (minutes) to ten → 9:50.", "«ona on var» = العاشرة إلا عشر دقائق ← 9:50.", "9:50"), "time") },
    {
      kind: "explain",
      title: L("At what time? Saat kaçta?", "في أيّ ساعة؟ Saat kaçta؟", "Saat kaçta?"),
      body: L(
        "To say **when** something happens, add the location suffix **-DA**:\n**Saat yedide** kalkıyorum. = I get up **at seven**. · **Dokuz buçukta** = at half past nine\nWith minutes, use **geçe** (past) and **kala** (to):\n**Sekizi çeyrek geçe** = at 8:15 · **Dokuza çeyrek kala** = at 8:45",
        "للتعبير عن **موعد** حدوث شيء أضف لاحقة المكان **-DA**:\n**Saat yedide** kalkıyorum. = أستيقظ **في السابعة**. · **Dokuz buçukta** = في التاسعة والنصف\nومع الدقائق استخدم **geçe** (بعد) و**kala** (قبل):\n**Sekizi çeyrek geçe** = في 8:15 · **Dokuza çeyrek kala** = في 8:45",
        "Saat kaçta? → yedide, dokuz buçukta, sekizi çeyrek geçe, dokuza çeyrek kala.",
      ),
      examples: [
        { tr: "Saat yedide kalkıyorum.", gloss: G("I get up at seven.", "أستيقظ في السابعة."), parts: [{ t: "Saat ", role: "object" }, { t: "yedi", role: "root" }, { t: "de ", role: "suffix" }, { t: "kalkıyorum.", role: "verb" }] },
        { tr: "Ders dokuz buçukta başlıyor.", gloss: G("The lesson starts at half past nine.", "يبدأ الدرس في التاسعة والنصف."), parts: [{ t: "Ders ", role: "subject" }, { t: "dokuz buçuk", role: "root" }, { t: "ta ", role: "suffix" }, { t: "başlıyor.", role: "verb" }] },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "a2l2-s1", skill: "grammar", tag: "time", root: "üç", rootGloss: G("three", "ثلاثة"), target: G("at three o'clock", "في الثالثة"), slots: [{ options: ["te", "de", "ta"], answer: "te", role: ROLE.locative }], explain: L("üç ends in ç (hard) → t; last vowel ü → e: üçte.", "üç تنتهي بـ ç (حرف قاسٍ) ← t، وآخر حركة ü ← e: üçte.", "üçte") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l2-d1",
        skill: "speaking",
        tag: "time",
        lines: [
          { speaker: "Ayşe", tr: "Film saat kaçta başlıyor?", gloss: G("What time does the film start?", "في أيّ ساعة يبدأ الفيلم؟") },
          { speaker: "Sen", tr: "Sekiz buçukta.", gloss: G("At half past eight.", "في الثامنة والنصف.") },
        ],
        gap: 1,
        options: ["Sekiz buçukta.", "Saat sekiz buçuk.", "Sekiz buçuğu geçiyor."],
        answer: 0,
        explain: L("“Saat kaçta?” asks AT what time → answer with -DA: sekiz buçukta.", "«Saat kaçta?» تسأل في أيّ ساعة ← أجب بـ ‎-DA: sekiz buçukta.", "kaçta → -DA"),
      }),
    },
    {
      kind: "explain",
      title: L("Days and routine words", "الأيام وكلمات الروتين", "Günler ve rutin"),
      body: L(
        "**pazartesi, salı, çarşamba, perşembe, cuma, cumartesi, pazar** (Monday → Sunday). “On Friday” = **cuma günü**.\nOrder your day with **önce** (before/first) and **sonra** (after/then). With a noun they take **-DAn**: **kahvaltıdan sonra** = after breakfast, **yemekten önce** = before the meal.",
        "**pazartesi وsalı وçarşamba وperşembe وcuma وcumartesi وpazar** (من الإثنين إلى الأحد). «يوم الجمعة» = **cuma günü**.\nرتّب يومك بـ **önce** (قبل/أولًا) و**sonra** (بعد/ثم). ومع الاسم تأخذان **-DAn**: **kahvaltıdan sonra** = بعد الفطور، **yemekten önce** = قبل الطعام.",
        "Günler: pazartesi… pazar. -DAn sonra / -DAn önce.",
      ),
      examples: [
        { tr: "Kahvaltıdan sonra işe gidiyorum.", gloss: G("After breakfast I go to work.", "بعد الفطور أذهب إلى العمل."), parts: [{ t: "Kahvaltı", role: "root" }, { t: "dan ", role: "suffix" }, { t: "sonra ", role: "q" }, { t: "işe gidiyorum.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic day names count from Sunday (الأحد = the first). Turkish weekdays are mostly Persian/Arabic loans: cuma = الجمعة, cumartesi = “after Friday” (Saturday), pazar = market day.", "أسماء الأيام العربية تبدأ العدّ من الأحد. أما التركية فمعظمها دخيلة: cuma = الجمعة، وcumartesi = «ما بعد الجمعة» (السبت)، وpazar = يوم السوق.", "cuma = الجمعة"),
      },
    },
    {
      kind: "exercise",
      ex: match({
        id: "a2l2-m1",
        skill: "vocabulary",
        tag: "time",
        prompt: P.match,
        vocab: ["pazartesi", "carsamba", "cuma", "pazar"],
        pairs: [
          { left: { tr: "pazartesi" }, right: { gloss: G("Monday", "الإثنين") } },
          { left: { tr: "çarşamba" }, right: { gloss: G("Wednesday", "الأربعاء") } },
          { left: { tr: "cuma" }, right: { gloss: G("Friday", "الجمعة") } },
          { left: { tr: "pazar" }, right: { gloss: G("Sunday", "الأحد") } },
        ],
        explain: L("pazartesi = Monday · çarşamba = Wednesday · cuma = Friday · pazar = Sunday", "pazartesi = الإثنين · çarşamba = الأربعاء · cuma = الجمعة · pazar = الأحد", "Günler"),
      }),
    },
    { kind: "exercise", ex: fill({ id: "a2l2-f2", skill: "grammar", tag: "time", sentence: "Yemek___ sonra çay içiyoruz.", gloss: G("After the meal we drink tea.", "بعد الطعام نشرب الشاي."), options: ["ten", "den", "te"], answer: 0, vocab: ["sonra"], explain: L("sonra takes -DAn; yemek ends in k (hard) → -ten: yemekten sonra.", "sonra تأخذ ‎-DAn، وyemek تنتهي بـ k (قاسٍ) ← ‎-ten: yemekten sonra.", "yemekten sonra") }) },
    { kind: "exercise", ex: choice({ id: "a2l2-r1", skill: "reading", tag: "time", prompt: P.read, passage: routine, stimulus: { tr: "Murat saat kaçta evden çıkıyor?" }, options: [{ tr: "8:15" }, { tr: "7:30" }, { tr: "9:00" }], answer: 0, explain: L("“sekizi çeyrek geçe evden çıkıyor” = he leaves home at 8:15.", "«sekizi çeyrek geçe evden çıkıyor» = يخرج من البيت في 8:15.", "8:15") }) },
    { kind: "exercise", ex: choice({ id: "a2l2-r2", skill: "reading", tag: "time", prompt: P.read, passage: routine, stimulus: { tr: "Murat hangi günler çalışmıyor?" }, options: [{ gloss: G("Saturday and Sunday", "السبت والأحد") }, { gloss: G("Friday and Saturday", "الجمعة والسبت") }, { gloss: G("Monday", "الإثنين") }], answer: 0, explain: L("“Cumartesi ve pazar çalışmıyor.”", "«Cumartesi ve pazar çalışmıyor».", "cumartesi ve pazar") }) },
    { kind: "exercise", ex: arrange({ id: "a2l2-a1", skill: "writing", tag: "time", gloss: G("I go to bed at eleven.", "أذهب إلى النوم في الحادية عشرة."), words: ["Saat", "on", "birde", "yatıyorum"], distractors: ["biri"], explain: L("Time (saat on birde) + verb: Saat on birde yatıyorum.", "الوقت (saat on birde) + الفعل.", "Saat on birde yatıyorum.") }) },
    { kind: "exercise", ex: translate({ id: "a2l2-t1", skill: "writing", tag: "time", source: G("What time is it?", "كم الساعة؟"), accept: ["Saat kaç"], vocab: ["saat", "kac"], explain: L("Saat kaç? (literally: hour how-many?)", "Saat kaç? (حرفيًّا: الساعة كم؟)", "Saat kaç?") }) },
    { kind: "exercise", ex: pictureChoice("kalkmak", ["yatmak", "kahvalti", "dakika"], "a2l2-pc") },
    { kind: "exercise", ex: speak("a2l2-speak", "Her gün saat yedide kalkıyorum.", G("I get up at seven every day.", "أستيقظ كل يوم في السابعة."), ["gun", "kalkmak"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 3 · Habits: the aorist ═══════════════════ */

const weekend = {
  tr: "Hafta sonu genellikle geç kalkarım. Cumartesi sabahı ailemle Cumalıkızık köyüne gideriz ve orada kahvaltı yaparız. Babam her zaman menemen yer. Ben hiç kahve içmem, çay içerim. Pazar günü bazen futbol oynarım, bazen de sinemaya giderim.",
  gloss: G(
    "At the weekend I usually get up late. On Saturday morning we go with my family to the village of Cumalıkızık and have breakfast there. My father always eats menemen. I never drink coffee, I drink tea. On Sunday I sometimes play football and sometimes go to the cinema.",
    "في عطلة نهاية الأسبوع أستيقظ عادةً متأخرًا. صباح السبت نذهب مع عائلتي إلى قرية جوماليكيزيك ونتناول الفطور هناك. أبي يأكل المنمن دائمًا. أنا لا أشرب القهوة أبدًا، أشرب الشاي. يوم الأحد ألعب كرة القدم أحيانًا، وأذهب إلى السينما أحيانًا.",
  ),
};

export const habitsLesson: Lesson = {
  id: "a2-habits",
  unit: "a2-u1",
  order: 3,
  emoji: "🔁",
  title: L("Habits: The Aorist", "العادات: المضارع العام", "Alışkanlıklar: Geniş Zaman"),
  subtitle: L("Her sabah çay içerim · Çay içer misin?", "Her sabah çay içerim · Çay içer misin?", "Her sabah çay içerim"),
  objectives: [
    L("Form the aorist: içerim, gelirim, okurum, çalışırım", "تصريف المضارع العام: içerim وgelirim وokurum وçalışırım", "Geniş zaman çekimi"),
    L("Say how often with her zaman, genellikle, bazen, hiç", "التعبير عن التكرار بـ her zaman وgenellikle وbazen وhiç", "Sıklık zarfları"),
    L("Use the negative (içmem) and make offers (Çay içer misin?)", "النفي (içmem) والعرض المهذّب (Çay içer misin?)", "Olumsuz ve teklif"),
  ],
  vocab: ["her-zaman", "genellikle", "bazen", "sik-sik", "hic", "hafta-sonu", "spor", "yuzmek", "kosmak", "oynamak", "futbol", "muzik", "sinema", "gezmek", "film"],
  grammar: ["aorist"],
  xp: 45,
  steps: [
    {
      kind: "intro",
      scene: "🏡",
      title: L("Weekend breakfast in Cumalıkızık", "فطور نهاية الأسبوع في جوماليكيزيك", "Cumalıkızık'ta hafta sonu kahvaltısı"),
      text: L(
        "Cumalıkızık is a 700-year-old Ottoman village on the slopes of Uludağ. Families from Bursa come here every weekend for a long village breakfast. Today you’ll talk about what people do regularly — their habits — with a new tense: the aorist.",
        "جوماليكيزيك قرية عثمانية عمرها 700 عام على سفوح أولوداغ. تأتي العائلات من بورصة كل نهاية أسبوع لتناول فطور قرويّ طويل. اليوم ستتحدث عمّا يفعله الناس بانتظام — عاداتهم — بزمن جديد: المضارع العام.",
        "Cumalıkızık 700 yıllık bir Osmanlı köyü. Bugün alışkanlıkları geniş zamanla anlatıyoruz.",
      ),
    },
    { kind: "vocab", title: L("How often?", "كم مرة؟", "Ne sıklıkla?"), items: ["her-zaman", "genellikle", "sik-sik", "bazen", "hic", "hafta-sonu"] },
    {
      kind: "explain",
      title: L("Now vs. usually", "الآن مقابل عادةً", "Şimdi mi, her zaman mı?"),
      body: L(
        "**-iyor** = what is happening now (or these days): **Şimdi çay içiyorum.** = I’m drinking tea now.\nThe **aorist (geniş zaman)** = habits, general facts, offers and promises: **Her sabah çay içerim.** = I drink tea every morning.\nIts marker is **-r**, and the personal endings are the ones you know: **-Im, -sIn, —, -Iz, -sInIz, -lAr**.",
        "**-iyor** = ما يحدث الآن (أو هذه الأيام): **Şimdi çay içiyorum.** = أشرب الشاي الآن.\n**المضارع العام (geniş zaman)** = العادات والحقائق العامة والعروض والوعود: **Her sabah çay içerim.** = أشرب الشاي كل صباح.\nعلامته **-r**، ولواحق الأشخاص هي التي تعرفها: **-Im و-sIn و— و-Iz و-sInIz و-lAr**.",
        "-iyor: şu an. Geniş zaman (-r): alışkanlık, genel doğru, teklif.",
      ),
      compare: {
        ar: L(
          "Arabic uses one المضارع for both: «أشرب الشاي الآن» and «أشرب الشاي كل صباح». Turkish separates them: içiyorum (now) vs içerim (habitually).",
          "العربية تستخدم المضارع للحالتين: «أشرب الشاي الآن» و«أشرب الشاي كل صباح». أما التركية فتفرّق بينهما: içiyorum (الآن) وiçerim (عادةً).",
          "Arapçada tek bir muzari var.",
        ),
        en: L("This matches English nicely: present continuous “I’m drinking” = içiyorum; simple present “I drink (every day)” = içerim.", "يطابق الإنجليزية: I’m drinking = içiyorum وI drink = içerim.", "I drink = içerim"),
      },
    },
    {
      kind: "explain",
      title: L("Building the aorist: -r, -Ar or -Ir", "بناء المضارع العام: ‎-r أو ‎-Ar أو ‎-Ir", "-r, -Ar, -Ir"),
      body: L(
        "Look at the verb stem:\n• ends in a **vowel** → **-r**: oku → **okur**, bekle → **bekler**\n• **one syllable** → **-Ar** (e/a): iç → **içer**, yap → **yapar**, git → **gider**\n• **two or more syllables** → **-Ir** (i/ı/u/ü): çalış → **çalışır**, öğren → **öğrenir**\n⚠ 13 one-syllable verbs take **-Ir**: **al, bil, bul, dur, gel, gör, kal, ol, öl, san, ver, var, vur** → gelir, alır, görür, olur…",
        "انظر إلى جذر الفعل:\n• ينتهي **بحركة** ← **-r**: oku ← **okur** وbekle ← **bekler**\n• من **مقطع واحد** ← **-Ar** ‏(e/a): iç ← **içer** وyap ← **yapar** وgit ← **gider**\n• من **مقطعين أو أكثر** ← **-Ir** ‏(i/ı/u/ü): çalış ← **çalışır** وöğren ← **öğrenir**\n⚠ ثلاثة عشر فعلًا أحاديّ المقطع تأخذ **-Ir**: **al وbil وbul وdur وgel وgör وkal وol وöl وsan وver وvar وvur** ← gelir وalır وgörür وolur…",
        "Ünlüyle biten kök: -r. Tek heceli: -Ar (13 istisna -Ir). Çok heceli: -Ir.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("içmek (drink)", "içmek (يشرب)", "içmek"), L("gelmek (come)", "gelmek (يأتي)", "gelmek"), L("okumak (read)", "okumak (يقرأ)", "okumak"), L("çalışmak (work)", "çalışmak (يعمل)", "çalışmak")],
        rows: [
          ["ben", "içerim", "gelirim", "okurum", "çalışırım"],
          ["sen", "içersin", "gelirsin", "okursun", "çalışırsın"],
          ["o", "içer", "gelir", "okur", "çalışır"],
          ["biz", "içeriz", "geliriz", "okuruz", "çalışırız"],
          ["siz", "içersiniz", "gelirsiniz", "okursunuz", "çalışırsınız"],
          ["onlar", "içerler", "gelirler", "okurlar", "çalışırlar"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l3-s1", skill: "grammar", tag: "aorist", root: "oku", rootGloss: G("read", "يقرأ"), target: G("I read (usually)", "أقرأ (عادةً)"), slots: [{ options: ["r", "ar", "ur"], answer: "r", role: ROLE.aorist }, { options: ["um", "ım", "sun"], answer: "um", role: ROLE.person }], explain: L("Vowel stem → -r; then ben → -um: okurum.", "جذر ينتهي بحركة ← ‎-r، ثم ben ← ‎-um: okurum.", "okurum") }) },
    { kind: "exercise", ex: suffix({ id: "a2l3-s2", skill: "grammar", tag: "aorist", root: "yap", rootGloss: G("do", "يفعل"), target: G("we do (usually)", "نفعل (عادةً)"), slots: [{ options: ["ar", "ır", "er"], answer: "ar", role: ROLE.aorist }, { options: ["ız", "ım", "lar"], answer: "ız", role: ROLE.person }], explain: L("yap: one syllable → -Ar; a → -ar; biz → -ız: yaparız.", "yap: مقطع واحد ← ‎-Ar، وa ← ‎-ar، وbiz ← ‎-ız: yaparız.", "yaparız") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l3-al",
        skill: "grammar",
        tag: "aorist",
        prompt: L("almak (to buy/take) — “she buys (usually)”", "almak (يشتري/يأخذ) — «هي تشتري (عادةً)»", "almak → o?"),
        options: [{ tr: "alır" }, { tr: "alar" }, { tr: "alıyor" }],
        answer: 0,
        vocab: ["almak"],
        explain: L("al is one of the 13 exceptions → -Ir: alır. (alıyor = is buying now)", "al من الأفعال الثلاثة عشر المستثناة ← ‎-Ir: alır. (alıyor = تشتري الآن)", "alır"),
      }),
    },
    { kind: "exercise", ex: fill({ id: "a2l3-f1", skill: "grammar", tag: "aorist", sentence: "Ben her sabah kahvaltı ___ .", gloss: G("I have breakfast every morning.", "أتناول الفطور كل صباح."), options: ["yaparım", "yapıyorum şimdi", "yapar"], answer: 0, vocab: ["kahvalti"], explain: L("“Every morning” = a habit → aorist; ben → yaparım.", "«كل صباح» = عادة ← المضارع العام، ben ← yaparım.", "yaparım") }) },
    {
      kind: "explain",
      title: L("Never: the negative aorist", "أبدًا: نفي المضارع العام", "Olumsuz geniş zaman"),
      body: L(
        "The negative replaces **-r** with **-mAz**: **içmez** = he doesn’t drink.\nWith **ben** and **biz** the z disappears: **içmem** (I don’t drink), **içmeyiz** (we don’t drink).\nWith **hiç** it means “never”: **Hiç et yemem.** = I never eat meat.",
        "يستبدل النفي **-r** بـ **-mAz**: **içmez** = هو لا يشرب.\nومع **ben** و**biz** تختفي z: **içmem** (لا أشرب) و**içmeyiz** (لا نشرب).\nومع **hiç** يصبح المعنى «أبدًا»: **Hiç et yemem.** = لا آكل اللحم أبدًا.",
        "Olumsuz: -mAz; ben/biz: -mAm, -mAyIz.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("içmek", "içmek", "içmek"), L("yapmak", "yapmak", "yapmak")],
        rows: [
          ["ben", "içmem", "yapmam"],
          ["sen", "içmezsin", "yapmazsın"],
          ["o", "içmez", "yapmaz"],
          ["biz", "içmeyiz", "yapmayız"],
          ["siz", "içmezsiniz", "yapmazsınız"],
          ["onlar", "içmezler", "yapmazlar"],
        ],
      },
    },
    { kind: "exercise", ex: translate({ id: "a2l3-t1", skill: "writing", tag: "aorist", source: G("I never drink coffee.", "لا أشرب القهوة أبدًا."), accept: ["Hiç kahve içmem", "Ben hiç kahve içmem", "Kahve hiç içmem"], vocab: ["hic", "kahve"], explain: L("hiç + object + negative aorist (ben → içmem).", "hiç + المفعول + النفي (ben ← içmem).", "Hiç kahve içmem.") }) },
    {
      kind: "explain",
      title: L("Offers and polite requests", "العروض والطلبات المهذّبة", "Teklif ve rica"),
      body: L(
        "The aorist question is how Turks **offer** and **ask politely**:\n**Çay içer misin?** = Would you like some tea? · **Kahve içer misiniz?** (polite)\n**Yardım eder misiniz?** = Could you help? · **Pencereyi açar mısın?** = Could you open the window?\nReply: **Olur, içerim.** (Sure) · **Sağ ol, içmem.** (No thanks)",
        "سؤال المضارع العام هو طريقة الأتراك في **العرض** و**الطلب بأدب**:\n**Çay içer misin?** = هل تشرب شايًا؟ · **Kahve içer misiniz?** (بأدب)\n**Yardım eder misiniz?** = هل تساعدني من فضلك؟ · **Pencereyi açar mısın?** = هل تفتح النافذة؟\nالرد: **Olur, içerim.** (حسنًا) · **Sağ ol, içmem.** (لا شكرًا)",
        "Teklif: Çay içer misin? Rica: Yardım eder misiniz?",
      ),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l3-d1",
        skill: "speaking",
        tag: "aorist",
        lines: [
          { speaker: "Babaanne", tr: "Kahve içer misin, kızım?", gloss: G("Would you like a coffee, dear?", "هل تشربين قهوة يا ابنتي؟") },
          { speaker: "Sen", tr: "Sağ ol, kahve içmem. Çay içerim.", gloss: G("Thanks, I don't drink coffee. I'll have tea.", "شكرًا، لا أشرب القهوة. أشرب الشاي.") },
        ],
        gap: 1,
        options: ["Sağ ol, kahve içmem. Çay içerim.", "Sağ ol, kahve içmiyor. Çay içer.", "Kahve içer misin?"],
        answer: 0,
        explain: L("Answer about yourself: içmem (I don't drink) … içerim (I drink).", "أجب عن نفسك: içmem (لا أشرب) … içerim (أشرب).", "içmem / içerim"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l3-r1", skill: "reading", tag: "aorist", prompt: P.read, passage: weekend, stimulus: { tr: "Hafta sonu nerede kahvaltı yapıyorlar?" }, options: [{ tr: "Cumalıkızık'ta" }, { tr: "evde" }, { tr: "Uludağ'da" }], answer: 0, explain: L("“…Cumalıkızık köyüne gideriz ve orada kahvaltı yaparız.”", "«…Cumalıkızık köyüne gideriz ve orada kahvaltı yaparız».", "Cumalıkızık") }) },
    { kind: "exercise", ex: choice({ id: "a2l3-r2", skill: "reading", tag: "aorist", prompt: P.read, passage: weekend, stimulus: { tr: "Yazar ne içmez?" }, options: [{ tr: "kahve" }, { tr: "çay" }, { tr: "ayran" }], answer: 0, explain: L("“Ben hiç kahve içmem.” = I never drink coffee.", "«Ben hiç kahve içmem» = لا أشرب القهوة أبدًا.", "kahve") }) },
    { kind: "exercise", ex: listenText("a2l3-l1", "Bazen sinemaya gideriz.", ["Bazen sinemaya gideriz.", "Bazen sinemaya gidiyoruz.", "Hiç sinemaya gitmeyiz."], L("bazen = sometimes; gideriz = we go (aorist of gitmek: git → gid + er).", "bazen = أحيانًا؛ gideriz = نذهب (git ← gid + er).", "gideriz"), "aorist") },
    { kind: "exercise", ex: arrange({ id: "a2l3-a1", skill: "writing", tag: "aorist", gloss: G("We often play football at the weekend.", "نلعب كرة القدم كثيرًا في عطلة نهاية الأسبوع."), words: ["Hafta", "sonu", "sık", "sık", "futbol", "oynarız"], distractors: ["oynuyor"], explain: L("Time + frequency + object + verb.", "الزمان + التكرار + المفعول + الفعل.", "Hafta sonu sık sık futbol oynarız.") }) },
    { kind: "exercise", ex: pictureChoice("yuzmek", ["kosmak", "futbol", "muzik"], "a2l3-pc") },
    { kind: "exercise", ex: speak("a2l3-speak", "Çay içer misiniz?", G("Would you like some tea?", "هل تشرب شايًا؟"), ["icmek", "cay"]) },
  ],
};
