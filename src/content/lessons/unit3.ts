import {
  L,
  G,
  ROLE,
  arrange,
  choice,
  dialogue,
  fill,
  listenText,
  listenWord,
  match,
  matchVocab,
  meaningChoice,
  speak,
  suffix,
  translate,
  turkishChoice,
} from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ Lesson 7 · Countries & nationalities ═══════════════════ */

export const countriesLesson: Lesson = {
  id: "a1-countries",
  unit: "a1-u3",
  order: 1,
  emoji: "🌍",
  title: L("Countries & Nationalities", "البلدان والجنسيات", "Ülkeler ve Milliyetler"),
  subtitle: L("Where are you from?", "من أين أنت؟", "Nerelisin?"),
  objectives: [
    L("Name countries and the languages spoken there", "تسمية البلدان واللغات المحكية فيها", "Ülke ve dil adlarını söylemek"),
    L("Form nationalities with -li / -lı / -lu / -lü", "تكوين الجنسيات باللاحقة ‎-li / -lı / -lu / -lü", "-li ekiyle milliyet kurmak"),
    L("Ask and answer “Nerelisin?”", "السؤال والإجابة عن «Nerelisin?»", "“Nerelisin?” sorusunu sorup cevaplamak"),
  ],
  vocab: ["turkiye", "turk", "turkce", "arapca", "ingilizce", "suriye", "suriyeli", "misir", "misirli", "urdun", "urdunlu", "irak", "irakli", "fas", "fasli", "lubnan", "lubnanli", "ingiliz", "alman", "nereli", "ulke"],
  grammar: ["nationality-suffix"],
  xp: 30,
  steps: [
    {
      kind: "intro",
      scene: "🏛️",
      title: L("An international day at Ankara University", "يوم دولي في جامعة أنقرة", "Ankara Üniversitesi'nde uluslararası gün"),
      text: L(
        "Students from dozens of countries study in Ankara. At the welcome fair everyone asks the same question: “Nerelisin?” — Where are you from?",
        "يدرس في أنقرة طلاب من عشرات البلدان، وفي معرض الترحيب يسأل الجميع السؤال نفسه: «Nerelisin?» — من أين أنت؟",
        "Ankara'da onlarca ülkeden öğrenci okuyor. Herkes aynı soruyu soruyor: “Nerelisin?”",
      ),
    },
    { kind: "vocab", title: L("Countries", "البلدان", "Ülkeler"), items: ["turkiye", "suriye", "misir", "irak", "urdun", "fas", "lubnan", "suudi-arabistan", "ingiltere", "almanya"] },
    { kind: "exercise", ex: matchVocab("l7-m1", ["suriye", "misir", "fas", "almanya"], "emoji") },
    {
      kind: "explain",
      title: L("Nationality = country + -li", "الجنسية = البلد + ‎-li", "Milliyet = ülke + -li"),
      body: L(
        "Add **-li / -lı / -lu / -lü** (4-way harmony) to a country or city to say “from there”:\n**Suriye → Suriyeli** · **Mısır → Mısırlı** · **Irak → Iraklı** · **Ürdün → Ürdünlü** · **İstanbul → İstanbullu**\nSome nationalities are their own words: **Türk, Arap, İngiliz, Alman, Fransız**.",
        "أضف **-li / -lı / -lu / -lü** (توافق رباعي) إلى اسم البلد أو المدينة لتعني «منها»:\n**Suriye ← Suriyeli** · **Mısır ← Mısırlı** · **Irak ← Iraklı** · **Ürdün ← Ürdünlü** · **İstanbul ← İstanbullu**\nوبعض الجنسيات كلمات مستقلة: **Türk وArap وİngiliz وAlman وFransız**.",
        "Ülke adına -li/-lı/-lu/-lü eklenir. Bazı milliyetler özeldir: Türk, Arap, İngiliz, Alman.",
      ),
      examples: [
        { tr: "Suriyeli", gloss: G("Syrian", "سوري"), parts: [{ t: "Suriye", role: "root" }, { t: "li", role: "suffix" }] },
        { tr: "Mısırlı", gloss: G("Egyptian", "مصري"), parts: [{ t: "Mısır", role: "root" }, { t: "lı", role: "suffix" }] },
        { tr: "Ürdünlü", gloss: G("Jordanian", "أردني"), parts: [{ t: "Ürdün", role: "root" }, { t: "lü", role: "suffix" }] },
      ],
      compare: {
        ar: L(
          "-li plays a role similar to the Arabic nisba ending ـيّ (سوريّ، مصريّ): it turns a place into an adjective of origin. Like the nisba, it can also attach to cities: İstanbullu ≈ إسطنبولي.",
          "تؤدي ‎-li دورًا مشابهًا لياء النسبة في العربية (سوريّ، مصريّ): تحوّل اسم المكان إلى صفة انتماء. ومثل ياء النسبة تلتصق بأسماء المدن أيضًا: İstanbullu ≈ إسطنبولي.",
          "-li eki Arapçadaki nisbe ekine benzer.",
        ),
        en: L("Like English “-ian/-ese” (Syrian, Lebanese) — but with one regular rule.", "مثل ‎-ian في الإنجليزية لكن بقاعدة واحدة منتظمة.", "İngilizcedeki -ian gibi."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "l7-s1", skill: "grammar", tag: "nationality", root: "Ürdün", rootGloss: G("Jordan", "الأردن"), target: G("Jordanian", "أردني"), slots: [{ options: ["lü", "lu", "li", "lı"], answer: "lü", role: ROLE.origin }], explain: L("Last vowel ü → -lü: Ürdünlü.", "آخر حركة ü ← ‎-lü: Ürdünlü.", "Ürdün + lü") }) },
    { kind: "exercise", ex: suffix({ id: "l7-s2", skill: "grammar", tag: "nationality", root: "Fas", rootGloss: G("Morocco", "المغرب"), target: G("Moroccan", "مغربي"), slots: [{ options: ["lı", "li", "lu", "lü"], answer: "lı", role: ROLE.origin }], explain: L("Last vowel a → -lı: Faslı.", "آخر حركة a ← ‎-lı: Faslı.", "Fas + lı") }) },
    {
      kind: "exercise",
      ex: match({
        id: "l7-m2",
        skill: "grammar",
        tag: "nationality",
        prompt: L("Match the country with the nationality", "طابِق البلد مع الجنسية", "Ülkeyi milliyetle eşleştir"),
        pairs: [
          { left: { tr: "Mısır" }, right: { tr: "Mısırlı" } },
          { left: { tr: "Lübnan" }, right: { tr: "Lübnanlı" } },
          { left: { tr: "Türkiye" }, right: { tr: "Türk" } },
          { left: { tr: "Almanya" }, right: { tr: "Alman" } },
        ],
        vocab: ["misirli", "lubnanli", "turk", "alman"],
        explain: L("Mısırlı and Lübnanlı use -lı/-lı; Türk and Alman are irregular.", "Mısırlı وLübnanlı باللاحقة، أما Türk وAlman فشاذّتان.", "Türk ve Alman özel kelimelerdir."),
      }),
    },
    {
      kind: "dialogue",
      title: L("At the welcome fair", "في معرض الترحيب", "Tanışma gününde"),
      lines: [
        { speaker: "Deniz", tr: "Merhaba! Nerelisin?", gloss: G("Hi! Where are you from?", "مرحبًا! من أين أنت؟") },
        { speaker: "Yusuf", tr: "Ben Iraklıyım. Sen nerelisin?", gloss: G("I'm Iraqi. Where are you from?", "أنا عراقي. وأنت من أين؟") },
        { speaker: "Deniz", tr: "Ben Türküm, İzmirliyim.", gloss: G("I'm Turkish, from Izmir.", "أنا تركية، من إزمير.") },
        { speaker: "Yusuf", tr: "Türkçe çok güzel bir dil!", gloss: G("Turkish is a very beautiful language!", "التركية لغة جميلة جدًّا!") },
      ],
    },
    {
      kind: "exercise",
      ex: fill({
        id: "l7-f1",
        skill: "grammar",
        tag: "nationality",
        sentence: "Ahmet Suriye___ .",
        gloss: G("Ahmet is Syrian.", "أحمد سوري."),
        options: ["li", "lı", "lu"],
        answer: 0,
        vocab: ["suriyeli"],
        explain: L("Suriye: last vowel e → -li: Suriyeli.", "Suriye: آخر حركة e ← ‎-li: Suriyeli.", "Suriyeli"),
      }),
    },
    {
      kind: "explain",
      title: L("Languages: -ce / -ca", "اللغات: ‎-ce / -ca", "Diller: -ce / -ca"),
      body: L(
        "Language names usually end in **-ce / -ca / -çe / -ça**: **Türkçe, Arapça, İngilizce, Almanca, Fransızca**.\n**Türkçe biliyorum.** = I know Turkish. **Arapça konuşuyor musun?** = Do you speak Arabic?",
        "أسماء اللغات تنتهي عادةً بـ **-ce / -ca / -çe / -ça**: **Türkçe وArapça وİngilizce وAlmanca وFransızca**.\n**Türkçe biliyorum.** = أعرف التركية. **Arapça konuşuyor musun?** = هل تتكلم العربية؟",
        "Dil adları: Türkçe, Arapça, İngilizce, Almanca.",
      ),
    },
    { kind: "exercise", ex: turkishChoice("arapca", ["arap", "turkce", "ingilizce"]) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l7-d1",
        skill: "speaking",
        tag: "nationality",
        lines: [
          { speaker: "Deniz", tr: "Nerelisin?", gloss: G("Where are you from?", "من أين أنت؟") },
          { speaker: "Sen", tr: "Mısırlıyım.", gloss: G("I'm Egyptian.", "أنا مصري.") },
        ],
        gap: 1,
        options: ["Mısırlıyım.", "Mısır nerede?", "Nerelisiniz?"],
        answer: 0,
        vocab: ["misirli", "nereli"],
        explain: L("Mısır + lı + yım: “I am Egyptian”. The buffer y appears because -lı ends in a vowel.", "Mısır + lı + yım = أنا مصري. ويظهر حرف الوصل y لأن ‎-lı تنتهي بحركة.", "Mısırlıyım"),
      }),
    },
    { kind: "exercise", ex: translate({ id: "l7-t1", skill: "writing", tag: "nationality", source: G("I am Syrian.", "أنا سوري."), accept: ["Suriyeliyim", "Ben Suriyeliyim"], vocab: ["suriyeli"], explain: L("Suriye + li + yim = Suriyeliyim.", "Suriye + li + yim = Suriyeliyim.", "Ben Suriyeliyim.") }) },
    { kind: "exercise", ex: meaningChoice("ingilizce", ["ingiliz", "ingiltere", "alman"]) },
    { kind: "exercise", ex: listenWord("lubnanli", ["lubnan", "irakli"], L("“Lübnanlı” = Lebanese (person). “Lübnan” = Lebanon (the country).", "«Lübnanlı» = لبناني، و«Lübnan» = لبنان.", "Lübnanlı")) },
    { kind: "exercise", ex: speak("l7-speak", "Ben Arabım. Türkçe öğreniyorum.", G("I'm Arab. I'm learning Turkish.", "أنا عربي. أنا أتعلم التركية."), ["arap", "turkce"]) },
  ],
};

/* ═══════════════════ Lesson 8 · Asking questions ═══════════════════ */

export const questionsLesson: Lesson = {
  id: "a1-questions",
  unit: "a1-u3",
  order: 2,
  emoji: "❓",
  title: L("Asking Questions", "طرح الأسئلة", "Soru Sormak"),
  subtitle: L("What, who, where — and the particle mi", "ماذا، من، أين — وأداة mi", "Ne, kim, nerede ve mi"),
  objectives: [
    L("Use the question words ne, kim, nerede, ne zaman, nasıl, kaç, hangi, neden", "استخدام أدوات الاستفهام ne وkim وnerede وne zaman وnasıl وkaç وhangi وneden", "Soru kelimelerini kullanmak"),
    L("Make yes/no questions with mi / mı / mu / mü", "صياغة أسئلة نعم/لا بـ mi / mı / mu / mü", "mi soru ekiyle evet/hayır sorusu kurmak"),
    L("Ask whether something exists: … var mı?", "السؤال عن وجود شيء: … var mı?", "“var mı?” diye sormak"),
  ],
  vocab: ["ne", "kim", "nerede", "ne-zaman", "nasil", "neden", "hangi", "kac", "var", "yok", "bu", "evet", "hayir"],
  grammar: ["question-words", "question-particle", "var-yok"],
  xp: 30,
  steps: [
    {
      kind: "intro",
      scene: "🗺️",
      title: L("Lost near Kızılay", "تائه قرب كزلاي", "Kızılay'da kayboldun"),
      text: L(
        "Kızılay is the busy heart of Ankara. You need the metro, a pharmacy and a good café. Questions are your best friends today.",
        "كزلاي هو قلب أنقرة المزدحم. تحتاج إلى المترو وصيدلية ومقهى جيد، والأسئلة صديقتك اليوم.",
        "Kızılay Ankara'nın kalbidir. Bugün soru sormayı öğreniyoruz.",
      ),
    },
    { kind: "vocab", title: L("Question words", "أدوات الاستفهام", "Soru kelimeleri"), items: ["ne", "kim", "nerede", "ne-zaman", "nasil", "neden", "hangi", "kac"] },
    {
      kind: "explain",
      title: L("Question words stay in place", "أداة الاستفهام تبقى في مكانها", "Soru kelimesi yerinde kalır"),
      body: L(
        "In Turkish the question word usually sits **where the answer would be**, often just before the verb or at the end:\n**Bu ne?** = What is this? → **Bu kitap.**\n**Metro nerede?** = Where is the metro? → **Metro orada.**\n**O kim?** = Who is he/she? → **O Ali.**",
        "في التركية تقف أداة الاستفهام عادةً **في موضع الجواب**، غالبًا قبل الفعل أو في آخر الجملة:\n**Bu ne?** = ما هذا؟ ← **Bu kitap.**\n**Metro nerede?** = أين المترو؟ ← **Metro orada.**\n**O kim?** = من هو؟ ← **O Ali.**",
        "Soru kelimesi cevabın yerinde durur: Bu ne? — Bu kitap.",
      ),
      examples: [
        { tr: "Metro nerede?", gloss: G("Where is the metro?", "أين المترو؟"), parts: [{ t: "Metro ", role: "subject" }, { t: "nerede?", role: "q" }] },
        { tr: "Ders ne zaman?", gloss: G("When is the lesson?", "متى الدرس؟"), parts: [{ t: "Ders ", role: "subject" }, { t: "ne zaman?", role: "q" }] },
      ],
      compare: {
        ar: L(
          "Arabic puts question words first (أين المترو؟). Turkish usually puts them later: “Metro nerede?” — literally “The metro where?”",
          "العربية تضع أداة الاستفهام في البداية (أين المترو؟)، أما التركية فتؤخرها عادةً: «Metro nerede?» — حرفيًّا «المترو أين؟».",
          "Arapçada soru kelimesi başta, Türkçede genellikle sonda.",
        ),
        en: L("No “do/does” and no word-order swap: just put the question word where the answer goes.", "لا حاجة لـ do/does ولا لتغيير الترتيب.", "do/does yoktur."),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l8-where",
        skill: "vocabulary",
        tag: "questions",
        prompt: L("You want to know WHERE the toilet is. Which word do you need?", "تريد أن تعرف أين الحمّام. أيّ كلمة تحتاج؟", "Tuvaletin nerede olduğunu soruyorsun. Hangi kelime?"),
        stimulus: { emoji: "🚻" },
        options: [{ tr: "nerede" }, { tr: "ne zaman" }, { tr: "kim" }, { tr: "kaç" }],
        answer: 0,
        vocab: ["nerede"],
        explain: L("“nerede” = where. “Tuvalet nerede?” = Where is the toilet?", "«nerede» = أين. «Tuvalet nerede?» = أين الحمّام؟", "Tuvalet nerede?"),
      }),
    },
    { kind: "exercise", ex: matchVocab("l8-m1", ["ne", "kim", "ne-zaman", "nasil"]) },
    {
      kind: "explain",
      title: L("Yes/no questions: mi", "أسئلة نعم/لا: mi", "Evet/hayır soruları: mi"),
      body: L(
        "To turn a statement into a yes/no question, add **mi / mı / mu / mü** (4-way harmony) **after the word you’re asking about**. It is written **separately**, but harmonises with the word before it.\n**Bu çay.** → **Bu çay mı?** (Is this tea?)\n**Sen öğrencisin.** → **Sen öğrenci misin?** — the person ending moves onto mi.",
        "لتحويل جملة خبرية إلى سؤال نعم/لا أضف **mi / mı / mu / mü** (توافق رباعي) **بعد الكلمة المسؤول عنها**. وتُكتب **منفصلة** لكنها تتوافق مع الكلمة التي قبلها.\n**Bu çay.** ← **Bu çay mı?** (هل هذا شاي؟)\n**Sen öğrencisin.** ← **Sen öğrenci misin?** — لاحقة الشخص تنتقل إلى mi.",
        "Soru eki mi ayrı yazılır ve önceki kelimeye uyar: çay mı?, öğrenci misin?",
      ),
      examples: [
        { tr: "Bu çay mı?", gloss: G("Is this tea?", "هل هذا شاي؟"), parts: [{ t: "Bu ", role: "subject" }, { t: "çay ", role: "root" }, { t: "mı?", role: "q" }] },
        { tr: "Sen Türk müsün?", gloss: G("Are you Turkish?", "هل أنت تركي؟"), parts: [{ t: "Sen ", role: "subject" }, { t: "Türk ", role: "root" }, { t: "müsün?", role: "q" }] },
        { tr: "Siz doktor musunuz?", gloss: G("Are you a doctor? (polite)", "هل حضرتك طبيب؟"), parts: [{ t: "Siz ", role: "subject" }, { t: "doktor ", role: "root" }, { t: "musunuz?", role: "q" }] },
      ],
      compare: {
        ar: L(
          "“mi” does the job of Arabic “هل” / “أ” — but it comes AFTER the word in question, not at the start. And just as you would not say “هل أين…”, you never use mi together with a question word like nerede.",
          "تؤدي «mi» وظيفة «هل» أو همزة الاستفهام، لكنها تأتي **بعد** الكلمة المسؤول عنها لا في أول الجملة. وكما لا تقول «هل أين…؟» لا تستخدم mi أبدًا مع أداة استفهام مثل nerede.",
          "“mi” Arapçadaki “هل” gibidir ama kelimeden sonra gelir.",
        ),
        en: L(
          "No inversion (“Are you…?”) — the sentence keeps its order and mi is added. Never combine mi with a question word: ✗ “Nerede mi?”",
          "لا تبديل في الترتيب، ولا تجمع mi مع أداة استفهام.",
          "Soru kelimesiyle mi birlikte kullanılmaz.",
        ),
      },
    },
    { kind: "exercise", ex: fill({ id: "l8-f1", skill: "grammar", tag: "question-particle", sentence: "Bu kahve ___ ?", gloss: G("Is this coffee?", "هل هذه قهوة؟"), options: ["mi", "mı", "mu", "mü"], answer: 0, vocab: ["kahve"], explain: L("kahve: last vowel e → mi.", "kahve: آخر حركة e ← mi.", "kahve mi?") }) },
    { kind: "exercise", ex: fill({ id: "l8-f2", skill: "grammar", tag: "question-particle", sentence: "Sen Türk ___ ?", gloss: G("Are you Turkish?", "هل أنت تركي؟"), options: ["müsün", "musun", "misin", "mısın"], answer: 0, vocab: ["turk"], explain: L("Türk: last vowel ü → mü + sün = müsün.", "Türk: آخر حركة ü ← mü + sün = müsün.", "Türk müsün?") }) },
    { kind: "exercise", ex: fill({ id: "l8-f3", skill: "grammar", tag: "question-particle", sentence: "Okul ___ ?", gloss: G("Is it a school?", "هل هي مدرسة؟"), options: ["mu", "mü", "mı", "mi"], answer: 0, vocab: ["okul"], explain: L("okul: last vowel u → mu.", "okul: آخر حركة u ← mu.", "okul mu?") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "l8-wrong",
        skill: "grammar",
        tag: "question-particle",
        prompt: L("Which question is WRONG?", "أيّ سؤال خاطئ؟", "Hangi soru YANLIŞ?"),
        options: [{ tr: "Metro nerede mi?" }, { tr: "Metro nerede?" }, { tr: "Bu metro mu?" }],
        answer: 0,
        explain: L("Never combine a question word (nerede) with mi. Use one or the other.", "لا تجمع أبدًا بين أداة استفهام (nerede) وmi، استخدم إحداهما فقط.", "Soru kelimesi ile mi birlikte kullanılmaz."),
      }),
    },
    {
      kind: "explain",
      title: L("var / yok — there is / there isn’t", "var / yok — يوجد / لا يوجد", "var / yok"),
      body: L(
        "**var** = there is / exists · **yok** = there isn’t.\nAsk with **var mı?**: **Çay var mı?** — Is there tea? → **Evet, var.** / **Hayır, yok.**",
        "**var** = يوجد · **yok** = لا يوجد.\nللسؤال استخدم **var mı?**: **Çay var mı?** — هل يوجد شاي؟ ← **Evet, var.** / **Hayır, yok.**",
        "Çay var mı? — Evet, var. / Hayır, yok.",
      ),
      compare: {
        ar: L("“var” ≈ «يوجد / فيه», “yok” ≈ «لا يوجد / ما فيه». Very frequent in shops and restaurants.", "«var» ≈ «يوجد / فيه»، و«yok» ≈ «لا يوجد / ما فيه». كثيرة الاستعمال في المحلات والمطاعم.", "var ≈ يوجد"),
      },
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l8-d1",
        skill: "speaking",
        tag: "var-yok",
        lines: [
          { speaker: "Sen", tr: "Affedersiniz, simit var mı?", gloss: G("Excuse me, is there any simit?", "عفوًا، هل يوجد سميت؟") },
          { speaker: "Satıcı", tr: "Hayır, maalesef yok.", gloss: G("No, unfortunately not.", "لا، للأسف لا يوجد.") },
        ],
        gap: 1,
        options: ["Hayır, maalesef yok.", "Hayır, var.", "Evet, yok."],
        answer: 0,
        vocab: ["yok", "hayir"],
        explain: L("“Hayır … yok” = No, there isn't. “Hayır, var” and “Evet, yok” contradict themselves.", "«Hayır … yok» = لا، لا يوجد. أما «Hayır, var» و«Evet, yok» فمتناقضتان.", "Hayır, yok."),
      }),
    },
    { kind: "exercise", ex: arrange({ id: "l8-a1", skill: "writing", tag: "questions", gloss: G("Where is the toilet?", "أين الحمّام؟"), words: ["Tuvalet", "nerede?"], distractors: ["mi", "ne"], explain: L("Subject first, question word after: Tuvalet nerede?", "الفاعل أولًا ثم أداة الاستفهام: Tuvalet nerede?", "Tuvalet nerede?") }) },
    { kind: "exercise", ex: translate({ id: "l8-t1", skill: "writing", tag: "questions", source: G("Who is he?", "من هو؟"), accept: ["O kim", "Kim o"], vocab: ["kim", "o"], explain: L("“O kim?” — literally “He who?”.", "«O kim?» — حرفيًّا «هو من؟».", "O kim?") }) },
    { kind: "exercise", ex: listenText("l8-l1", "Ders ne zaman?", ["Ders ne zaman?", "Ders nerede?", "Ders nasıl?"], L("“ne zaman” = when. “Ders ne zaman?” = When is the lesson?", "«ne zaman» = متى. «Ders ne zaman?» = متى الدرس؟", "Ders ne zaman?"), "questions") },
    { kind: "exercise", ex: turkishChoice("neden", ["nasil", "nerede", "ne"]) },
    { kind: "exercise", ex: speak("l8-speak", "Affedersiniz, metro nerede?", G("Excuse me, where is the metro?", "عفوًا، أين المترو؟"), ["affedersiniz", "nerede"]) },
  ],
};

void meaningChoice;
