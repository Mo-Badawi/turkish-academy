/**
 * B2 · Unit 3 · Şanlıurfa — Past worlds and possible worlds.
 * Unreal conditionals (-sAydI … -rdI), the pluperfect (-mIştI) and future
 * in the past (-AcAktI), and inference (-mIş olmalı, olabilir, -DIr).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  cond: L("conditional -sA", "الشرط ‎-sA", "-sA"),
  past: L("past copula -DI", "الماضي ‎-DI", "-DI"),
  person: L("person", "الضمير", "kişi eki"),
  aorist: L("aorist", "المضارع العام", "geniş zaman"),
  mis: L("-mIş", "‎-mIş", "-mIş"),
};

/* ═══════════════════ B2 · Lesson 7 · If only: unreal conditionals ═══════════════════ */

const dream = {
  tr: "Halil Usta otuz yıldır Urfa'da isot üretiyor. “Gençken param olsaydı İstanbul'da bir lokanta açardım,” diyor. “Ama açsaydım belki bu kadar mutlu olmazdım. Burada her akşam komşularla sıra gecesine gidiyoruz, türkü söylüyoruz. Zengin olsaydım bunları kaybederdim. Hayatımı yeniden yaşasaydım yine aynı seçimi yapardım. Pişman değilim.”",
  gloss: G(
    "Master Halil has been producing isot in Urfa for thirty years. “If I had had money when I was young, I would have opened a restaurant in Istanbul,” he says. “But if I had opened it, maybe I wouldn’t be this happy. Here we go to a sıra gecesi with the neighbours every evening and sing folk songs. If I were rich, I would lose these things. If I lived my life again, I would make the same choice. I have no regrets.”",
    "يُنتج المعلّم خليل الإيسوت في أورفا منذ ثلاثين عامًا. يقول: «لو كان معي مال في شبابي لفتحت مطعمًا في إسطنبول. لكن لو فتحته لما كنت ربما بهذه السعادة. هنا نذهب كل مساء مع الجيران إلى سهرة السيرة ونغنّي الأغاني الشعبية. لو كنت غنيًّا لخسرت هذه الأشياء. ولو عشت حياتي من جديد لاخترت الاختيار نفسه. لست نادمًا.»",
  ),
};

export const unrealLesson: Lesson = {
  id: "b2-unreal",
  unit: "b2-u3",
  order: 1,
  emoji: "🌶️",
  title: L("If Only: Unreal Conditionals", "لو: الشرط غير الواقعي", "Gerçek dışı koşul"),
  subtitle: L("olsaydı · yapardım · gelseydin · olmazdı", "olsaydı · yapardım · gelseydin · olmazdı", "-sAydI … -(I)rdI"),
  objectives: [
    L("Imagine the unreal present: zengin olsam … yapardım", "تخيّل الحاضر غير الواقعي: zengin olsam … yapardım", "Şimdiki gerçek dışı"),
    L("Talk about an unreal past: bilseydim … gelirdim", "التحدّث عن ماضٍ غير واقعي: bilseydim … gelirdim", "Geçmiş gerçek dışı"),
    L("Express regret with keşke + -sAydI and pişmanım", "التعبير عن الندم بـ keşke + ‎-sAydI وpişmanım", "Pişmanlık"),
  ],
  vocab: ["zengin", "firsat", "pisman", "hayat", "secim", "balikli-gol", "isot", "sira-gecesi", "davet", "yasamak"],
  grammar: ["unreal-conditional"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🐟",
      title: L("Şanlıurfa: city of prophets", "شانلي أورفا: مدينة الأنبياء", "Peygamberler şehri"),
      text: L(
        "Şanlıurfa — ancient Edessa, called الرُّها in Arabic — is linked in tradition to Prophet Ibrahim. At Balıklıgöl, the sacred carp swim where, the story says, the fire turned into water. In Urfa’s long evenings people like to dream: “If I were rich…”, “If I had known…”. That’s today’s grammar.",
        "شانلي أورفا — الرُّها قديمًا — ترتبط في الموروث بالنبي إبراهيم عليه السلام. وفي بحيرة السمك المقدّس (Balıklıgöl) يسبح الشبّوط حيث تقول الحكاية إن النار صارت ماءً. وفي أمسيات أورفا الطويلة يحبّ الناس الحلم: «لو كنت غنيًّا…» و«لو كنت أعلم…». وهذا هو موضوع قواعد اليوم.",
        "Urfa: Hz. İbrahim, Balıklıgöl; hayal kurmak.",
      ),
    },
    { kind: "vocab", title: L("Life & choices", "الحياة والاختيارات", "Hayat ve seçimler"), items: ["zengin", "firsat", "pisman", "hayat", "secim", "balikli-gol", "isot", "sira-gecesi", "davet", "yasamak"] },
    {
      kind: "explain",
      title: L("Unreal present: -sA … -(I)rdI", "الحاضر غير الواقعي: ‎-sA … ‎-(I)rdI", "-sA … -rdI"),
      body: L(
        "At B1 you met real conditions: **Zaman olursa gelirim.** (If there’s time, I’ll come.)\nFor imaginary situations, use **-sA** in the if-clause and **aorist + -DI** (= would) in the result:\n**Zengin olsam dünyayı gezerdim.** (If I were rich, I would travel the world.)\n**Vaktim olsa sana yardım ederdim.** (If I had time, I’d help you.)\n**Yerinde olsam gitmezdim.** (If I were you, I wouldn’t go.)\nThe “would” form: **gezer + di + m = gezerdim** · negative **gitmez + di + m = gitmezdim**.",
        "تعرّفت في B1 على الشرط الواقعي: **Zaman olursa gelirim.** (إن كان هناك وقت آتي.)\nأما للمواقف الخيالية فاستخدم **-sA** في جملة الشرط و**المضارع العام + ‎-DI** (= كان سـ / لـ) في الجواب:\n**Zengin olsam dünyayı gezerdim.** (لو كنت غنيًّا لجبت العالم.)\n**Vaktim olsa sana yardım ederdim.** (لو كان لديّ وقت لساعدتك.)\n**Yerinde olsam gitmezdim.** (لو كنت مكانك لما ذهبت.)\nصيغة «لـ…»: **gezer + di + m = gezerdim** · والنفي **gitmez + di + m = gitmezdim**.",
        "-sA + geniş zaman + -DI: olsam … gezerdim.",
      ),
      table: {
        head: [L("Type", "النوع", "Tür"), L("If-clause", "جملة الشرط", "Koşul"), L("Result", "الجواب", "Sonuç")],
        rows: [
          ["real", "param olursa", "alırım (I’ll buy)"],
          ["unreal present", "param olsa", "alırdım (I’d buy)"],
          ["unreal past", "param olsaydı", "alırdım (I’d have bought)"],
        ],
      },
      compare: {
        ar: L("Arabic uses «إن / إذا» for real conditions and «لو … لـ» for unreal ones — exactly the split Turkish makes: -sA + aorist vs. -sA + -rdI. «لو كنتُ غنيًّا لسافرت» = Zengin olsam gezerdim.", "تستخدم العربية «إن / إذا» للشرط الواقعي و«لو … لـ» لغير الواقعي، وهو التقسيم نفسه في التركية: ‎-sA + مضارع عام مقابل ‎-sA + ‎-rdI. «لو كنتُ غنيًّا لسافرت» = Zengin olsam gezerdim.", "Arapça لو = -sA … -rdI."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l7-s1", skill: "grammar", tag: "unreal-conditional", root: "gez", rootGloss: G("travel around", "يتجوّل"), target: G("I would travel", "لكنت سأتجوّل / لتجوّلت"), slots: [{ options: ["er", "ir", "ar"], answer: "er", role: R.aorist }, { options: ["di", "dı", "ti"], answer: "di", role: R.past }, { options: ["m", "n", "k"], answer: "m", role: R.person }], explain: L("gez + er + di + m = gezerdim (I would travel).", "gez + er + di + m = gezerdim (لتجوّلت).", "gezerdim") }) },
    { kind: "exercise", ex: fill({ id: "b2l7-f1", skill: "grammar", tag: "unreal-conditional", sentence: "Yerinde ___ o işi kabul ederdim.", gloss: G("If I were you, I would accept that job.", "لو كنت مكانك لقبلت تلك الوظيفة."), options: ["olsam", "olursam", "olunca"], answer: 0, explain: L("Imaginary (I am not you) → olsam.", "خيالي (لست مكانك) ← olsam.", "olsam") }) },
    { kind: "exercise", ex: fill({ id: "b2l7-f2", skill: "grammar", tag: "unreal-conditional", sentence: "Zengin olsam kendime bir ev ___ .", gloss: G("If I were rich, I would buy myself a house.", "لو كنت غنيًّا لاشتريت لنفسي بيتًا."), options: ["alırdım", "alırım", "alacağım"], answer: 0, vocab: ["zengin"], explain: L("Unreal result → aorist + -DI: alırdım.", "جواب غير واقعي ← مضارع عام + ‎-DI: alırdım.", "alırdım") }) },
    {
      kind: "explain",
      title: L("Unreal past & regret: -sAydI", "الماضي غير الواقعي والندم: ‎-sAydI", "-sAydI, keşke, pişman"),
      body: L(
        "For the past that didn’t happen, use **-sAydI** (+ person) in the if-clause:\n**Bilseydim gelirdim.** (If I had known, I would have come.)\n**Erken kalksaydık treni kaçırmazdık.** (If we had got up early, we wouldn’t have missed the train.)\nPerson on -sAydI: **gelseydim, gelseydin, gelseydi, gelseydik, gelseydiniz, gelselerdi**.\nRegret: **Keşke o fırsatı kaçırmasaydım.** (I wish I hadn’t missed that chance.)\n**Pişmanım.** (I regret it.) · **X yaptığıma pişmanım.** (I regret doing X.) · **Pişman değilim.**",
        "للماضي الذي لم يحدث استخدم **-sAydI** (+ الضمير) في جملة الشرط:\n**Bilseydim gelirdim.** (لو كنت أعلم لجئت.)\n**Erken kalksaydık treni kaçırmazdık.** (لو استيقظنا باكرًا لما فاتنا القطار.)\nالضمائر مع ‎-sAydI: **gelseydim, gelseydin, gelseydi, gelseydik, gelseydiniz, gelselerdi**.\nالندم: **Keşke o fırsatı kaçırmasaydım.** (ليتني لم أضيّع تلك الفرصة.)\n**Pişmanım.** (أنا نادم.) · **X yaptığıma pişmanım.** (أنا نادم على فعل X.) · **Pişman değilim.** (لست نادمًا.)",
        "-sAydI … -rdI; keşke -sAydI; -DIğImA pişmanım.",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "b2l7-s2", skill: "grammar", tag: "unreal-conditional", root: "bil", rootGloss: G("know", "يعرف"), target: G("if you had known", "لو كنتَ تعلم"), slots: [{ options: ["se", "sa", "ir"], answer: "se", role: R.cond }, { options: ["ydi", "ydı", "di"], answer: "ydi", role: R.past }, { options: ["n", "m", "k"], answer: "n", role: R.person }], explain: L("bil + se + ydi + n = bilseydin.", "bil + se + ydi + n = bilseydin.", "bilseydin") }) },
    { kind: "exercise", ex: choice({ id: "b2l7-c1", skill: "grammar", tag: "unreal-conditional", prompt: L("“I wish I hadn’t missed that chance.”", "«ليتني لم أضيّع تلك الفرصة.»", "Çevir:"), options: [{ tr: "Keşke o fırsatı kaçırmasaydım." }, { tr: "Keşke o fırsatı kaçırırım." }, { tr: "Keşke o fırsatı kaçıracağım." }], answer: 0, vocab: ["firsat"], explain: L("Past regret → keşke + negative -sAydI: kaçırmasaydım.", "ندم على الماضي ← keşke + ‎-sAydI منفية: kaçırmasaydım.", "kaçırmasaydım") }) },
    { kind: "exercise", ex: fill({ id: "b2l7-f3", skill: "grammar", tag: "unreal-conditional", sentence: "Beni davet etseydin ___ .", gloss: G("If you had invited me, I would have come.", "لو دعوتني لأتيت."), options: ["gelirdim", "gelirim", "geldim"], answer: 0, vocab: ["davet"], explain: L("-sAydI … -rdI: etseydin … gelirdim.", "‎-sAydI … ‎-rdI: etseydin … gelirdim.", "gelirdim") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l7-d1",
        skill: "speaking",
        tag: "unreal-conditional",
        lines: [
          { speaker: "Deniz", tr: "Dün akşam sıra gecesi çok güzeldi. Neden gelmedin?", gloss: G("Last night's sıra gecesi was great. Why didn't you come?", "كانت سهرة السيرة أمس رائعة. لماذا لم تأتِ؟") },
          { speaker: "Omar", tr: "Haberim olsaydı kesinlikle gelirdim! Keşke biri söyleseydi.", gloss: G("If I had known, I would definitely have come! I wish someone had told me.", "لو كنت أعلم لأتيت بالتأكيد! ليت أحدًا أخبرني.") },
          { speaker: "Deniz", tr: "Tamam, gelecek hafta seni de çağırırım.", gloss: G("OK, next week I'll invite you too.", "حسنًا، الأسبوع القادم سأدعوك أيضًا.") },
        ],
        gap: 1,
        options: ["Haberim olsaydı kesinlikle gelirdim! Keşke biri söyleseydi.", "Haberim olursa gelmedim.", "Haberim olsaydı gelirim."],
        answer: 0,
        vocab: ["sira-gecesi"],
        explain: L("Unreal past: olsaydı … gelirdim.", "ماضٍ غير واقعي: olsaydı … gelirdim.", "olsaydı … gelirdim"),
      }),
    },
    {
      kind: "culture",
      emoji: "🎶",
      title: L("Sıra gecesi", "سهرة السيرة", "Sıra gecesi"),
      body: L(
        "A sıra gecesi (“turn night”) is an Urfa tradition: friends take turns hosting an evening of food, çiğ köfte made by hand with isot pepper, and live folk music. Men sit cross-legged around the room and there are strict manners — you don’t interrupt the singer. Tourist versions exist in restaurants; the real ones are in homes.",
        "سهرة السيرة (sıra gecesi، أي «ليلة الدور») تقليد أورفيّ: يتناوب الأصدقاء على استضافة أمسية فيها طعام وكُبّة نيّئة (çiğ köfte) تُعجن يدويًّا بفلفل الإيسوت وموسيقى شعبية حيّة. يجلس الرجال متربّعين حول الغرفة ولها آداب صارمة، فلا تقاطع المغنّي. توجد نسخ سياحية في المطاعم، أما الأصيلة ففي البيوت.",
        "Sıra gecesi: sırayla ev sahipliği, türkü, çiğ köfte.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l7-r1", skill: "reading", tag: "unreal-conditional", prompt: P.read, passage: dream, stimulus: { tr: "Halil Usta gençken parası olsaydı ne yapardı?" }, options: [{ gloss: G("Open a restaurant in Istanbul", "يفتح مطعمًا في إسطنبول") }, { gloss: G("Buy a house in Urfa", "يشتري بيتًا في أورفا") }, { gloss: G("Travel the world", "يجوب العالم") }], answer: 0, explain: L("“Gençken param olsaydı İstanbul'da bir lokanta açardım.”", "«Gençken param olsaydı İstanbul'da bir lokanta açardım.»", "lokanta açardım") }) },
    { kind: "exercise", ex: choice({ id: "b2l7-r2", skill: "reading", tag: "unreal-conditional", prompt: P.read, passage: dream, stimulus: { tr: "Halil Usta seçiminden pişman mı?" }, options: [{ gloss: G("No, he would make the same choice again.", "لا، كان سيختار الاختيار نفسه.") }, { gloss: G("Yes, very much.", "نعم، كثيرًا.") }, { gloss: G("He doesn’t say.", "لا يذكر ذلك.") }], answer: 0, vocab: ["pisman", "secim"], explain: L("“…yine aynı seçimi yapardım. Pişman değilim.”", "«…yine aynı seçimi yapardım. Pişman değilim.»", "Pişman değilim") }) },
    { kind: "exercise", ex: listenText("b2l7-l1", "Vaktim olsa sana yardım ederdim.", ["Vaktim olsa sana yardım ederdim.", "Vaktim olursa sana yardım ederim.", "Vaktim olmadı, yardım etmedim."], L("olsa … ederdim = if I had time, I would help (unreal).", "olsa … ederdim = لو كان لديّ وقت لساعدتك (غير واقعي).", "olsa … ederdim"), "unreal-conditional") },
    { kind: "exercise", ex: translate({ id: "b2l7-t1", skill: "writing", tag: "unreal-conditional", source: G("If I were you, I wouldn’t go.", "لو كنت مكانك لما ذهبت."), accept: ["Yerinde olsam gitmezdim", "Senin yerinde olsam gitmezdim", "Ben senin yerinde olsam gitmezdim", "Ben yerinde olsam gitmezdim"], explain: L("Yerinde olsam + gitmez + di + m.", "Yerinde olsam + gitmez + di + m.", "gitmezdim") }) },
    { kind: "exercise", ex: arrange({ id: "b2l7-a1", skill: "writing", tag: "unreal-conditional", gloss: G("If I lived my life again, I would make the same choice.", "لو عشت حياتي من جديد لاخترت الاختيار نفسه."), words: ["Hayatımı", "yeniden", "yaşasaydım", "aynı", "seçimi", "yapardım"], distractors: ["yaparım"], vocab: ["hayat", "secim"], explain: L("-sAydI … -rdI: yaşasaydım … yapardım.", "‎-sAydI … ‎-rdI: yaşasaydım … yapardım.", "yapardım") }) },
    { kind: "exercise", ex: matchVocab("b2l7-m1", ["zengin", "firsat", "pisman", "davet"]) },
    { kind: "exercise", ex: pictureChoice("isot", ["balikli-gol", "sira-gecesi", "zengin"], "b2l7-pc") },
    { kind: "exercise", ex: speak("b2l7-speak", "Bilseydim mutlaka gelirdim.", G("If I had known, I would certainly have come.", "لو كنت أعلم لأتيت حتمًا."), []) },
  ],
};

/* ═══════════════════ B2 · Lesson 8 · Before history: the pluperfect ═══════════════════ */

const gobekli = {
  tr: "1994 yılında bir çiftçi, tarlasını sürerken üzerinde kabartmalar olan büyük bir taş buldu. Aslında bölgede daha önce de araştırma yapılmıştı, ama kimse bu taşların önemini anlamamıştı. Alman arkeolog Klaus Schmidt kazılara başladığında, dünyanın en eski tapınağını bulacağını henüz bilmiyordu. Göbeklitepe yaklaşık 11.600 yıl önce inşa edilmişti: yani yazı icat edilmeden, hatta tarım başlamadan önce. Bu keşif insanlık tarihine bakışımızı tamamen değiştirdi.",
  gloss: G(
    "In 1994 a farmer, while ploughing his field, found a large stone with reliefs on it. In fact, research had been done in the area before, but nobody had understood the importance of these stones. When the German archaeologist Klaus Schmidt began the excavations, he did not yet know that he would find the world’s oldest temple. Göbeklitepe had been built about 11,600 years ago: that is, before writing was invented, even before farming began. This discovery completely changed our view of human history.",
    "في عام 1994 وجد مزارع وهو يحرث حقله حجرًا كبيرًا عليه نقوش بارزة. والحقيقة أن أبحاثًا كانت قد أُجريت في المنطقة من قبل، لكن أحدًا لم يكن قد أدرك أهمية هذه الحجارة. وعندما بدأ عالم الآثار الألماني كلاوس شميت الحفريات لم يكن يعلم بعد أنه سيعثر على أقدم معبد في العالم. لقد كان غوبكلي تبه قد بُني قبل نحو 11,600 عام، أي قبل اختراع الكتابة بل قبل بدء الزراعة. وقد غيّر هذا الاكتشاف نظرتنا إلى تاريخ البشرية تمامًا.",
  ),
};

export const pluperfectLesson: Lesson = {
  id: "b2-pluperfect",
  unit: "b2-u3",
  order: 2,
  emoji: "🗿",
  title: L("Before History: the Pluperfect", "قبل التاريخ: الماضي الأسبق", "-mIştI ve -AcAktI"),
  subtitle: L("yapılmıştı · gitmiştik · bilmiyordu · olacaktı", "yapılmıştı · gitmiştik · bilmiyordu · olacaktı", "Geçmişin geçmişi"),
  objectives: [
    L("Use -mIştI for “had done”", "استخدام ‎-mIştI بمعنى «كان قد فعل»", "-mIştI"),
    L("Use -(y)AcAktI for “was going to / would”", "استخدام ‎-(y)AcAktI بمعنى «كان سيفعل»", "-(y)AcAktI"),
    L("Order events with zaten, henüz, daha önce", "ترتيب الأحداث بـ zaten وhenüz وdaha önce", "zaten, henüz"),
  ],
  vocab: ["arkeolog", "kazi", "tapinak", "tas", "kesfetmek", "donem", "insanlik", "zaten", "henuz", "tam"],
  grammar: ["pluperfect"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🏺",
      title: L("Göbeklitepe", "غوبكلي تبه", "Göbeklitepe"),
      text: L(
        "Fifteen kilometres from Urfa lies Göbeklitepe, a ring of carved stone pillars about 11,600 years old — older than Stonehenge and the pyramids. Its story is full of “had already”, “had not yet” and “was going to”. Turkish has neat suffixes for each.",
        "على بُعد خمسة عشر كيلومترًا من أورفا يقع غوبكلي تبه: حلقة من الأعمدة الحجرية المنقوشة عمرها نحو 11,600 عام، أقدم من ستونهنج والأهرامات. وقصّته مليئة بعبارات «كان قد…» و«لم يكن قد… بعد» و«كان سـ…». وللتركية لاحقة أنيقة لكل منها.",
        "Göbeklitepe: 11.600 yıllık tapınak.",
      ),
    },
    { kind: "vocab", title: L("Archaeology words", "كلمات الآثار", "Arkeoloji kelimeleri"), items: ["arkeolog", "kazi", "tapinak", "tas", "kesfetmek", "donem", "insanlik", "zaten", "henuz", "tam"] },
    {
      kind: "explain",
      title: L("Had done: -mIştI", "كان قد فعل: ‎-mIştI", "-mIştI"),
      body: L(
        "**-mIş + -DI = -mIştI**: an action completed before another past moment:\n**Eve geldiğimde annem yemeği zaten pişirmişti.** (When I got home, mum had already cooked.)\n**Daha önce hiç Urfa'ya gitmemiştim.** (I had never been to Urfa before.)\nPersons: **gitmiştim, gitmiştin, gitmişti, gitmiştik, gitmiştiniz, gitmişlerdi**.\nIn everyday speech -mIştI also tells a finished background fact in a story: **O gün çok yorulmuştum.** (I was very tired that day.)",
        "**-mIş + -DI = -mIştI**: فعل اكتمل قبل لحظة أخرى في الماضي:\n**Eve geldiğimde annem yemeği zaten pişirmişti.** (حين وصلت البيت كانت أمي قد طبخت الطعام.)\n**Daha önce hiç Urfa'ya gitmemiştim.** (لم أكن قد ذهبت إلى أورفا قبل ذلك قطّ.)\nالضمائر: **gitmiştim, gitmiştin, gitmişti, gitmiştik, gitmiştiniz, gitmişlerdi**.\nوفي الكلام اليومي تروي ‎-mIştI أيضًا حقيقة خلفية منتهية في القصة: **O gün çok yorulmuştum.** (كنت متعبًا جدًّا ذلك اليوم.)",
        "-mIştI: geçmişten önceki geçmiş.",
      ),
      table: {
        head: [L("Tense", "الزمن", "Zaman"), L("Example", "مثال", "Örnek"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["-DI", "Tren kalktı.", "The train left."],
          ["-mIştI", "Geldiğimde tren kalkmıştı.", "When I came, the train had left."],
          ["-(I)yordu", "Geldiğimde tren kalkıyordu.", "When I came, the train was leaving."],
          ["-(y)AcAktI", "Tren kalkacaktı.", "The train was going to leave."],
        ],
      },
      compare: {
        ar: L("Arabic «كان قد + الماضي» = -mIştI: «كان قد خرج» = çıkmıştı. And «كان سـ + المضارع» = -(y)AcAktI: «كان سيخرج» = çıkacaktı.", "«كان قد + الماضي» في العربية = ‎-mIştI: «كان قد خرج» = çıkmıştı. و«كان سـ + المضارع» = ‎-(y)AcAktI: «كان سيخرج» = çıkacaktı.", "Arapça كان قد = -mIştI."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l8-s1", skill: "grammar", tag: "pluperfect", root: "gör", rootGloss: G("see", "يرى"), target: G("we had seen", "كنّا قد رأينا"), slots: [{ options: ["müş", "miş", "muş"], answer: "müş", role: R.mis }, { options: ["tü", "dü", "ti"], answer: "tü", role: R.past }, { options: ["k", "m", "z"], answer: "k", role: R.person }], explain: L("gör + müş + tü + k = görmüştük (ş → t).", "gör + müş + tü + k = görmüştük (بعد ş تصير ‎-dü ‎-tü).", "görmüştük") }) },
    { kind: "exercise", ex: fill({ id: "b2l8-f1", skill: "grammar", tag: "pluperfect", sentence: "Sinemaya vardığımızda film ___ .", gloss: G("When we arrived at the cinema, the film had (already) started.", "حين وصلنا إلى السينما كان الفيلم قد بدأ."), options: ["başlamıştı", "başlayacak", "başlıyor"], answer: 0, explain: L("Before another past moment → -mIştI.", "قبل لحظة ماضية أخرى ← ‎-mIştI.", "başlamıştı") }) },
    { kind: "exercise", ex: fill({ id: "b2l8-f2", skill: "grammar", tag: "pluperfect", sentence: "Daha önce hiç böyle bir tapınak ___ .", gloss: G("I had never seen such a temple before.", "لم أكن قد رأيت معبدًا كهذا من قبل قطّ."), options: ["görmemiştim", "görmeyeceğim", "görmüyorum"], answer: 0, vocab: ["tapinak"], explain: L("Negative pluperfect: gör + me + miş + ti + m.", "الماضي الأسبق المنفي: gör + me + miş + ti + m.", "görmemiştim") }) },
    {
      kind: "explain",
      title: L("Was going to: -(y)AcAktI · zaten, henüz", "كان سيفعل: ‎-(y)AcAktI · zaten وhenüz", "-AcAktI, zaten, henüz"),
      body: L(
        "**-(y)AcAk + -DI = -(y)AcAktI** has two uses:\n1. a plan that didn’t happen: **Sana yazacaktım ama unuttum.** (I was going to write to you but forgot.)\n2. the future seen from the past: **O zaman büyük bir arkeolog olacağını bilmiyordu.** (He didn’t know then he would become a great archaeologist.)\n**Time words:**\n**zaten** = already, anyway: **Biliyorum zaten.**\n**henüz / daha** + negative = not yet: **Henüz bitmedi.** · **Daha gelmedi.**\n**tam** = just (at that moment): **Tam çıkıyordum, telefon çaldı.**",
        "**-(y)AcAk + -DI = -(y)AcAktI** لها استعمالان:\n1. خطة لم تتحقّق: **Sana yazacaktım ama unuttum.** (كنت سأكتب لك لكنني نسيت.)\n2. المستقبل من منظور الماضي: **O zaman büyük bir arkeolog olacağını bilmiyordu.** (لم يكن يعلم حينها أنه سيصبح عالم آثار كبيرًا.)\n**كلمات الزمن:**\n**zaten** = أصلًا، على كل حال: **Biliyorum zaten.** (أعرف أصلًا.)\n**henüz / daha** + النفي = لم … بعد: **Henüz bitmedi.** · **Daha gelmedi.**\n**tam** = لتوّه، بالضبط في تلك اللحظة: **Tam çıkıyordum, telefon çaldı.** (كنت على وشك الخروج حين رنّ الهاتف.)",
        "-(y)AcAktI: gerçekleşmeyen plan; zaten, henüz, tam.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l8-c1", skill: "grammar", tag: "pluperfect", prompt: L("“I was going to call you, but my phone died.”", "«كنت سأتصل بك، لكن هاتفي انطفأ.»", "Çevir:"), options: [{ tr: "Seni arayacaktım ama telefonum kapandı." }, { tr: "Seni aramıştım ama telefonum kapandı." }, { tr: "Seni arayacağım ama telefonum kapandı." }], answer: 0, explain: L("An unfulfilled plan → -(y)AcAktI: arayacaktım.", "خطة لم تتحقّق ← ‎-(y)AcAktI: arayacaktım.", "arayacaktım") }) },
    { kind: "exercise", ex: fill({ id: "b2l8-f3", skill: "grammar", tag: "pluperfect", sentence: "Kazı ___ bitmedi; arkeologlar hâlâ çalışıyor.", gloss: G("The excavation hasn’t finished yet; the archaeologists are still working.", "لم تنتهِ الحفريات بعد، وعلماء الآثار ما زالوا يعملون."), options: ["henüz", "zaten", "tam"], answer: 0, vocab: ["henuz", "kazi"], explain: L("not yet = henüz + negative.", "لم … بعد = henüz + نفي.", "henüz") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l8-d1",
        skill: "speaking",
        tag: "pluperfect",
        lines: [
          { speaker: "Rehber", tr: "Bu taşlar yaklaşık on bir bin yıllık.", gloss: G("These stones are about eleven thousand years old.", "عمر هذه الحجارة نحو أحد عشر ألف عام.") },
          { speaker: "Turist", tr: "İnanılmaz! Ben daha önce hiç bu kadar eski bir yer görmemiştim.", gloss: G("Incredible! I had never seen such an old place before.", "مذهل! لم أكن قد رأيت مكانًا بهذا القِدَم من قبل.") },
          { speaker: "Rehber", tr: "Herkes aynı şeyi söylüyor.", gloss: G("Everyone says the same thing.", "الجميع يقولون الشيء نفسه.") },
        ],
        gap: 1,
        options: ["İnanılmaz! Ben daha önce hiç bu kadar eski bir yer görmemiştim.", "İnanılmaz! Ben yarın görmüştüm.", "Henüz görmüştüm zaten."],
        answer: 0,
        vocab: ["tas"],
        explain: L("Experience before that moment → görmemiştim.", "تجربة قبل تلك اللحظة ← görmemiştim.", "görmemiştim"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b2l8-r1", skill: "reading", tag: "pluperfect", prompt: P.read, passage: gobekli, stimulus: { tr: "Göbeklitepe ne zaman inşa edilmişti?" }, options: [{ gloss: G("About 11,600 years ago", "قبل نحو 11,600 عام") }, { gloss: G("In 1994", "عام 1994") }, { gloss: G("After writing was invented", "بعد اختراع الكتابة") }], answer: 0, vocab: ["donem"], explain: L("“…yaklaşık 11.600 yıl önce inşa edilmişti.”", "«…yaklaşık 11.600 yıl önce inşa edilmişti.»", "11.600 yıl önce") }) },
    { kind: "exercise", ex: choice({ id: "b2l8-r2", skill: "reading", tag: "pluperfect", prompt: P.read, passage: gobekli, stimulus: { tr: "Schmidt kazılara başladığında neyi bilmiyordu?" }, options: [{ gloss: G("That he would find the oldest temple in the world", "أنه سيعثر على أقدم معبد في العالم") }, { gloss: G("Where Urfa was", "أين تقع أورفا") }, { gloss: G("That a farmer had found a stone", "أن مزارعًا وجد حجرًا") }], answer: 0, vocab: ["kesfetmek"], explain: L("“…dünyanın en eski tapınağını bulacağını henüz bilmiyordu.”", "«…dünyanın en eski tapınağını bulacağını henüz bilmiyordu.»", "bulacağını") }) },
    { kind: "exercise", ex: listenText("b2l8-l1", "Eve geldiğimde herkes zaten uyumuştu.", ["Eve geldiğimde herkes zaten uyumuştu.", "Eve geldiğimde herkes uyuyacaktı.", "Eve gelince herkes uyanıyordu."], L("uyumuştu = had (already) fallen asleep.", "uyumuştu = كانوا قد ناموا.", "uyumuştu"), "pluperfect") },
    { kind: "exercise", ex: translate({ id: "b2l8-t1", skill: "writing", tag: "pluperfect", source: G("I was going to come, but I got sick.", "كنت سآتي لكنني مرضت."), accept: ["Gelecektim ama hastalandım", "Gelecektim fakat hastalandım", "Ben gelecektim ama hastalandım", "Gelecektim ama hasta oldum"], explain: L("Unfulfilled plan: gelecektim.", "خطة لم تتحقّق: gelecektim.", "gelecektim") }) },
    { kind: "exercise", ex: arrange({ id: "b2l8-a1", skill: "writing", tag: "pluperfect", gloss: G("This discovery changed the history of humanity.", "غيّر هذا الاكتشاف تاريخ البشرية."), words: ["Bu", "keşif", "insanlık", "tarihini", "değiştirdi"], distractors: ["değiştirecekti"], vocab: ["insanlik", "kesfetmek"], explain: L("keşif (discovery) ← keşfetmek.", "keşif (اكتشاف) ← keşfetmek.", "keşif") }) },
    { kind: "exercise", ex: matchVocab("b2l8-m1", ["arkeolog", "kazi", "tapinak", "donem"]) },
    { kind: "exercise", ex: pictureChoice("tapinak", ["arkeolog", "tas", "kazi"], "b2l8-pc") },
    { kind: "exercise", ex: speak("b2l8-speak", "Daha önce hiç buraya gelmemiştim.", G("I had never been here before.", "لم أكن قد جئت إلى هنا من قبل."), []) },
  ],
};

/* ═══════════════════ B2 · Lesson 9 · It must be…: inference ═══════════════════ */

const mystery = {
  tr: "Otel odasının kapısı açıktı ama içeride kimse yoktu. Masada yarım bir kahve duruyordu; kahve hâlâ sıcaktı, yani adam çok uzaklaşmamış olmalı. Yerde çamurlu ayak izleri vardı: dışarıda yağmur yağıyordu, demek ki biri dışarıdan gelmişti. Dedektif valizi inceledi. “Pasaport yok,” dedi. “Muhtemelen havaalanına gitmiştir. Ama bu kadar acele etmesinin bir nedeni olmalı.”",
  gloss: G(
    "The door of the hotel room was open, but there was nobody inside. On the table stood a half-finished coffee; the coffee was still hot, so the man must not have gone far. There were muddy footprints on the floor: it was raining outside, which means someone had come in from outside. The detective examined the suitcase. “No passport,” he said. “He has probably gone to the airport. But there must be a reason he was in such a hurry.”",
    "كان باب غرفة الفندق مفتوحًا لكن لم يكن أحد في الداخل. وعلى الطاولة فنجان قهوة نصف ممتلئ، وكانت القهوة لا تزال ساخنة، أي أن الرجل لا بدّ أنه لم يبتعد كثيرًا. وعلى الأرض آثار أقدام موحلة؛ كانت السماء تمطر في الخارج، ما يعني أن أحدًا جاء من الخارج. فحص المحقّق الحقيبة وقال: «لا جواز سفر. على الأرجح ذهب إلى المطار. لكن لا بدّ من سبب لاستعجاله هكذا.»",
  ),
};

export const inferenceLesson: Lesson = {
  id: "b2-inference",
  unit: "b2-u3",
  order: 3,
  emoji: "🕵️",
  title: L("It Must Be…: Inference", "لا بدّ أنه…: الاستنتاج", "Çıkarım ve olasılık"),
  subtitle: L("gitmiş olmalı · olabilir · muhtemelen · -DIr · demek ki", "gitmiş olmalı · olabilir · muhtemelen · ‎-DIr · demek ki", "Tahmin ve çıkarım"),
  objectives: [
    L("Make deductions: -mIş olmalı (must have), -IyOr olmalı", "الاستنتاج: ‎-mIş olmalı (لا بدّ أنه فعل)", "-mIş olmalı"),
    L("Show degrees of probability: kesin, muhtemelen, belki, olabilir", "التعبير عن درجات الاحتمال: kesin وmuhtemelen وbelki وolabilir", "Olasılık dereceleri"),
    L("Use the assumption -DIr and demek ki", "استخدام ‎-DIr الافتراضية وdemek ki", "-DIr, demek ki"),
  ],
  vocab: ["muhtemelen", "kesin", "ihtimal", "iz", "kanit", "tahmin", "anlasilmak", "supheli", "dedektif", "ipucu"],
  grammar: ["inference"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🔍",
      title: L("A mystery in Harran", "لغز في حرّان", "Harran'da bir sır"),
      text: L(
        "South of Urfa, in the beehive houses of Harran, a guest has vanished from his room. You’re the detective. Detectives don’t say “he went” — they say “he must have gone”, “he has probably left”, “it could be him”. Turkish grades certainty very precisely.",
        "جنوب أورفا، في بيوت حرّان القبابية، اختفى نزيل من غرفته. أنت المحقّق. والمحقّقون لا يقولون «ذهب» بل «لا بدّ أنه ذهب» و«على الأرجح غادر» و«قد يكون هو». والتركية تدرّج اليقين بدقّة كبيرة.",
        "Harran: kayıp bir misafir; sen dedektifsin.",
      ),
    },
    { kind: "vocab", title: L("Detective words", "كلمات التحقيق", "Dedektif kelimeleri"), items: ["muhtemelen", "kesin", "ihtimal", "iz", "kanit", "tahmin", "anlasilmak", "supheli", "dedektif", "ipucu"] },
    {
      kind: "explain",
      title: L("Must have: -mIş olmalı", "لا بدّ أنه: ‎-mIş olmalı", "-mIş olmalı"),
      body: L(
        "**olmalı** (must be) expresses a strong guess:\n• present: **Evde olmalı.** (He must be at home.) · **Uyuyor olmalı.** (She must be sleeping.)\n• past: **-mIş olmalı**: **Otobüsü kaçırmış olmalı.** (He must have missed the bus.)\n• negative: **görmemiş olmalı** (must not have seen)\nFormal / written: **-mIş olmalıdır**.\nAlso: **-mIş olabilir** (may have): **Unutmuş olabilir.** (She may have forgotten.)",
        "تعبّر **olmalı** (لا بدّ أن يكون) عن تخمين قويّ:\n• الحاضر: **Evde olmalı.** (لا بدّ أنه في البيت.) · **Uyuyor olmalı.** (لا بدّ أنها نائمة.)\n• الماضي: **-mIş olmalı**: **Otobüsü kaçırmış olmalı.** (لا بدّ أنه فاتته الحافلة.)\n• النفي: **görmemiş olmalı** (لا بدّ أنه لم يرَ)\nبالأسلوب الرسمي: **-mIş olmalıdır**.\nوأيضًا: **-mIş olabilir** (ربما يكون قد): **Unutmuş olabilir.** (ربما نسيت.)",
        "olmalı (güçlü tahmin), -mIş olmalı, -mIş olabilir.",
      ),
      table: {
        head: [L("Certainty", "درجة اليقين", "Kesinlik"), L("Turkish", "التركية", "Türkçe"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["100%", "Kesin gitti. / Gittiği kesin.", "He definitely went."],
          ["90%", "Gitmiş olmalı.", "He must have gone."],
          ["70%", "Muhtemelen gitti. / Gitmiştir.", "He probably went."],
          ["50%", "Gitmiş olabilir. / Belki gitti.", "He may have gone."],
          ["10%", "Gitmiş olamaz. / Gittiğini sanmıyorum.", "He can’t have gone."],
        ],
      },
      compare: {
        ar: L("Arabic: «لا بدّ أنه ذهب» = gitmiş olmalı; «لعلّه / ربما ذهب» = gitmiş olabilir; «من المستحيل أن يكون ذهب» = gitmiş olamaz.", "العربية: «لا بدّ أنه ذهب» = gitmiş olmalı؛ و«لعلّه / ربما ذهب» = gitmiş olabilir؛ و«من المستحيل أن يكون ذهب» = gitmiş olamaz.", "Arapça لا بدّ أنه = olmalı."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b2l9-f1", skill: "grammar", tag: "inference", sentence: "Kahve hâlâ sıcak; adam yeni ___ olmalı.", gloss: G("The coffee is still hot; the man must have just left.", "القهوة لا تزال ساخنة، لا بدّ أن الرجل غادر للتوّ."), options: ["çıkmış", "çıkacak", "çıkıyor mu"], answer: 0, explain: L("Past deduction → -mIş olmalı.", "استنتاج عن الماضي ← ‎-mIş olmalı.", "çıkmış olmalı") }) },
    { kind: "exercise", ex: choice({ id: "b2l9-c1", skill: "grammar", tag: "inference", prompt: L("Which is the WEAKEST guess?", "أيّ تخمين هو الأضعف؟", "En zayıf tahmin hangisi?"), options: [{ tr: "Evde olabilir." }, { tr: "Evde olmalı." }, { tr: "Kesin evde." }], answer: 0, explain: L("olabilir (may be) < olmalı (must be) < kesin (definitely).", "olabilir (قد يكون) < olmalı (لا بدّ أنه) < kesin (بالتأكيد).", "olabilir") }) },
    { kind: "exercise", ex: fill({ id: "b2l9-f2", skill: "grammar", tag: "inference", sentence: "Telefonu açmıyor; ___ uyuyordur.", gloss: G("She isn’t answering the phone; she’s probably asleep.", "لا تردّ على الهاتف؛ على الأرجح أنها نائمة."), options: ["muhtemelen", "kesinlikle değil", "asla"], answer: 0, vocab: ["muhtemelen"], explain: L("muhtemelen + -DIr = probably.", "muhtemelen + ‎-DIr = على الأرجح.", "muhtemelen") }) },
    {
      kind: "explain",
      title: L("Assumption -DIr & demek ki", "‎-DIr الافتراضية وdemek ki", "-DIr, demek ki"),
      body: L(
        "In speech, **-DIr** on a verb or noun makes a soft assumption — “I suppose, probably”:\n**Yorulmuşsundur.** (You must be tired, I suppose.) · **Ali şimdi evdedir.** (Ali is probably home now.) · **Biliyordur.** (He probably knows.)\nBe careful: in news and definitions -DIr is a firm fact (lesson 2). Context tells you which.\n**demek ki / demek** = so, which means: **Işıklar kapalı, demek ki evde yok.**\n**anlaşılan / anlaşılıyor ki** = apparently, it seems: **Anlaşılan yağmur yağmış.**",
        "في الكلام، تجعل **-DIr** على الفعل أو الاسم افتراضًا لطيفًا بمعنى «أظنّ، على الأرجح»:\n**Yorulmuşsundur.** (لا بدّ أنك تعبت على ما أظن.) · **Ali şimdi evdedir.** (عليّ في البيت الآن على الأرجح.) · **Biliyordur.** (على الأرجح يعرف.)\nانتبه: في الأخبار والتعريفات تكون ‎-DIr حقيقة مؤكّدة (الدرس 2)، والسياق يحدّد المعنى.\n**demek ki / demek** = إذن، ما يعني أنّ: **Işıklar kapalı, demek ki evde yok.** (الأضواء مطفأة، إذن ليس في البيت.)\n**anlaşılan / anlaşılıyor ki** = يبدو أنّ: **Anlaşılan yağmur yağmış.** (يبدو أن المطر هطل.)",
        "-DIr (tahmin); demek ki; anlaşılan.",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "b2l9-s1", skill: "grammar", tag: "inference", root: "yorul", rootGloss: G("get tired", "يتعب"), target: G("you must be tired (I suppose)", "لا بدّ أنك متعب"), slots: [{ options: ["muş", "miş", "dı"], answer: "muş", role: R.mis }, { options: ["sun", "sın", "um"], answer: "sun", role: R.person }, { options: ["dur", "dır", "tur"], answer: "dur", role: L("assumption -DIr", "‎-DIr الافتراضية", "-DIr") }], explain: L("yorul + muş + sun + dur = yorulmuşsundur.", "yorul + muş + sun + dur = yorulmuşsundur.", "yorulmuşsundur") }) },
    { kind: "exercise", ex: fill({ id: "b2l9-f3", skill: "grammar", tag: "inference", sentence: "Yerde ıslak ayak izleri var; ___ dışarıda yağmur yağıyor.", gloss: G("There are wet footprints on the floor; so it’s raining outside.", "على الأرض آثار أقدام مبلّلة، إذن السماء تمطر في الخارج."), options: ["demek ki", "rağmen", "üstelik"], answer: 0, vocab: ["iz"], explain: L("Evidence → conclusion: demek ki.", "دليل ← استنتاج: demek ki.", "demek ki") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l9-d1",
        skill: "speaking",
        tag: "inference",
        lines: [
          { speaker: "Komiser", tr: "Şüpheli dün gece neredeydi sence?", gloss: G("Where do you think the suspect was last night?", "أين تظنّ أن المشتبه به كان ليلة أمس؟") },
          { speaker: "Dedektif", tr: "Ayakkabıları çamurlu. Bahçeye çıkmış olmalı.", gloss: G("His shoes are muddy. He must have gone out into the garden.", "حذاؤه موحل، لا بدّ أنه خرج إلى الحديقة.") },
          { speaker: "Komiser", tr: "İyi bir ipucu. Bahçeye bakalım.", gloss: G("A good clue. Let's look at the garden.", "دليل جيد، لنفحص الحديقة.") },
        ],
        gap: 1,
        options: ["Ayakkabıları çamurlu. Bahçeye çıkmış olmalı.", "Ayakkabıları çamurlu, kesin olabilir değil.", "Bahçeye çıkacaktır olmalı."],
        answer: 0,
        vocab: ["supheli", "ipucu"],
        explain: L("Evidence + -mIş olmalı.", "دليل + ‎-mIş olmalı.", "çıkmış olmalı"),
      }),
    },
    {
      kind: "culture",
      emoji: "🛖",
      title: L("Harran: beehive houses", "حرّان: البيوت القبابية", "Harran'ın kümbet evleri"),
      body: L(
        "Harran, near the Syrian border, has mud-brick houses with cone-shaped roofs that stay cool in 45 °C summers. In the Middle Ages it had one of the first Islamic universities, where Arab astronomers and mathematicians worked. Many villagers here speak Arabic as a mother tongue.",
        "في حرّان قرب الحدود السورية بيوت من الطوب اللبن ذات أسقف مخروطية تبقى باردة في صيف تبلغ حرارته 45 درجة. وكان فيها في العصور الوسطى من أوائل الجامعات الإسلامية، عمل فيها فلكيون ورياضيون عرب. وكثير من القرويين هنا لغتهم الأم العربية.",
        "Harran: kümbet evler, ilk İslam üniversitelerinden biri.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l9-r1", skill: "reading", tag: "inference", prompt: P.read, passage: mystery, stimulus: { tr: "Dedektif neden adamın uzaklaşmadığını düşünüyor?" }, options: [{ gloss: G("Because the coffee was still hot", "لأن القهوة كانت لا تزال ساخنة") }, { gloss: G("Because the door was open", "لأن الباب كان مفتوحًا") }, { gloss: G("Because the passport was there", "لأن جواز السفر كان موجودًا") }], answer: 0, vocab: ["kanit"], explain: L("“…kahve hâlâ sıcaktı, yani adam çok uzaklaşmamış olmalı.”", "«…kahve hâlâ sıcaktı, yani adam çok uzaklaşmamış olmalı.»", "kahve hâlâ sıcaktı") }) },
    { kind: "exercise", ex: choice({ id: "b2l9-r2", skill: "reading", tag: "inference", prompt: P.read, passage: mystery, stimulus: { tr: "Dedektifin tahmini nedir?" }, options: [{ gloss: G("The man probably went to the airport.", "على الأرجح ذهب الرجل إلى المطار.") }, { gloss: G("The man is hiding in the room.", "الرجل مختبئ في الغرفة.") }, { gloss: G("The man never came to the hotel.", "الرجل لم يأتِ إلى الفندق أصلًا.") }], answer: 0, vocab: ["tahmin"], explain: L("“Muhtemelen havaalanına gitmiştir.”", "«Muhtemelen havaalanına gitmiştir.»", "Muhtemelen") }) },
    { kind: "exercise", ex: listenText("b2l9-l1", "Anahtarlarını evde unutmuş olabilir.", ["Anahtarlarını evde unutmuş olabilir.", "Anahtarlarını evde unutmuş olamaz.", "Anahtarlarını evde unutacak."], L("-mIş olabilir = may have (done).", "‎-mIş olabilir = ربما يكون قد (فعل).", "unutmuş olabilir"), "inference") },
    { kind: "exercise", ex: translate({ id: "b2l9-t1", skill: "writing", tag: "inference", source: G("He must have missed the bus.", "لا بدّ أنه فاتته الحافلة."), accept: ["Otobüsü kaçırmış olmalı", "O otobüsü kaçırmış olmalı", "Otobüsü kaçırmış olmalıdır"], explain: L("kaçır + mış olmalı.", "kaçır + mış olmalı.", "kaçırmış olmalı") }) },
    { kind: "exercise", ex: arrange({ id: "b2l9-a1", skill: "writing", tag: "inference", gloss: G("There is no proof yet, but there is a strong possibility.", "لا يوجد دليل بعد، لكن هناك احتمال قوي."), words: ["Henüz", "kanıt", "yok", "ama", "güçlü", "bir", "ihtimal", "var"], distractors: ["olmalı"], vocab: ["kanit", "ihtimal"], explain: L("ihtimal = possibility; kanıt = proof.", "ihtimal = احتمال؛ kanıt = دليل.", "ihtimal") }) },
    { kind: "exercise", ex: matchVocab("b2l9-m1", ["iz", "kanit", "ipucu", "supheli"]) },
    { kind: "exercise", ex: typeWord("dedektif", "b2l9-tw") },
    { kind: "exercise", ex: speak("b2l9-speak", "Kapıyı kilitlemeyi unutmuş olmalıyım.", G("I must have forgotten to lock the door.", "لا بدّ أنني نسيت قفل الباب."), []) },
  ],
};
