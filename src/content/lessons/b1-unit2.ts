/**
 * B1 · Unit 2 · Rize — Work, study & plans.
 * Necessity (-mAlI, gerek, lazım, zorunda), the conditional -sA,
 * wishes and suggestions (keşke, -sA, -sAnA, -(y)AlIm, -sIn).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  must: L("must (-mAlI)", "يجب (‎-mAlI)", "gereklilik"),
  person: L("person", "الضمير", "kişi eki"),
  cond: L("if (-sA)", "الشرط (‎-sA)", "şart eki"),
  aorist: L("aorist", "المضارع العام", "geniş zaman"),
  past: L("past", "الماضي", "geçmiş"),
  neg: L("negative", "النفي", "olumsuzluk"),
};

/* ═══════════════════ B1 · Lesson 4 · Must & have to ═══════════════════ */

const teaFactory = {
  tr: "Ben Rize'de bir çay fabrikasında çalışıyorum. Mayıs ayında çay toplama zamanı başlıyor ve çok çalışmamız gerekiyor. Sabah altıda fabrikada olmak zorundayım. Mesai akşam altıda bitiyor ama bazen fazla mesai yapmam lazım. Patronum iyi biri; ona göre her çalışan yılda bir kere izin almalı. Ben de eylülde izin alıp İstanbul'a gideceğim.",
  gloss: G(
    "I work at a tea factory in Rize. In May the tea-picking season starts and we need to work very hard. I have to be at the factory at six in the morning. Work finishes at six in the evening, but sometimes I need to do overtime. My boss is a good person; in his opinion every worker should take leave once a year. So I'll take leave in September and go to Istanbul.",
    "أعمل في مصنع شاي في ريزه. في شهر أيار يبدأ موسم قطف الشاي ونحتاج إلى العمل كثيرًا. يجب أن أكون في المصنع في السادسة صباحًا. ينتهي الدوام في السادسة مساءً، لكنني أحتاج أحيانًا إلى العمل ساعات إضافية. مديري شخص طيّب، ويرى أن على كل موظف أن يأخذ إجازة مرة في السنة. وأنا سآخذ إجازة في أيلول وأذهب إلى إسطنبول.",
  ),
};

export const mustLesson: Lesson = {
  id: "b1-must",
  unit: "b1-u2",
  order: 1,
  emoji: "🌱",
  title: L("Must & Have To: -mAlI, gerek, zorunda", "يجب ويتعيّن: ‎-mAlI وgerek وzorunda", "Gereklilik: -mAlI, gerek, zorunda"),
  subtitle: L("gitmeliyim · çalışmam gerek · beklemek zorundayız · lazım", "gitmeliyim · çalışmam gerek · beklemek zorundayız · lazım", "Zorunluluk bildirmek"),
  objectives: [
    L("Say what you must/should do with -mAlI", "التعبير عمّا يجب / ينبغي فعله بـ ‎-mAlI", "-mAlI"),
    L("Use gerek / lazım and -mAk zorunda for need and obligation", "استخدام gerek / lazım و‎-mAk zorunda للحاجة والإلزام", "gerek, lazım, zorunda"),
    L("Talk about your job, hours and duties", "التحدث عن عملك وساعاته ومهامّه", "İş hakkında konuşmak"),
  ],
  vocab: ["meslek", "maas", "patron", "toplanti", "gorev", "mesai", "izin", "zorunda", "gerek", "lazim", "cay-bahcesi"],
  grammar: ["necessity"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "🍵",
      title: L("Rize: the capital of tea", "ريزه: عاصمة الشاي", "Rize: çayın başkenti"),
      text: L(
        "Almost every glass of tea you drink in Türkiye grows on the steep green hills of Rize. In picking season, everyone must work hard: “Çalışmamız gerekiyor!” Today: four ways to say must, need and have to.",
        "كل كأس شاي تقريبًا تشربه في تركيا تنمو أوراقه على تلال ريزه الخضراء الشديدة الانحدار. وفي موسم القطف يجب على الجميع أن يعملوا بجدّ: «Çalışmamız gerekiyor!» اليوم: أربع طرق للتعبير عن الوجوب والحاجة والاضطرار.",
        "Rize'de çay zamanı: herkes çalışmalı!",
      ),
    },
    { kind: "vocab", title: L("Work words", "كلمات العمل", "İş kelimeleri"), items: ["meslek", "maas", "patron", "toplanti", "gorev", "mesai", "izin", "cay-bahcesi"] },
    {
      kind: "explain",
      title: L("Must / should: -mAlI", "يجب / ينبغي: ‎-mAlI", "-mAlI"),
      body: L(
        "Stem + **-mAlI** (meli/malı) + “to be” endings: **gitmeliyim** (I must go) · **gitmelisin** · **gitmeli** · **gitmeliyiz** · **gitmelisiniz** · **gitmeliler**\nNegative: **gitmemeliyim** (I mustn’t go). Question: **Gitmeli miyim?** (Should I go?)\n-mAlI is a strong recommendation or a personal duty: **Daha çok su içmelisin.** (You should drink more water.)",
        "الجذر + **-mAlI** ‏(meli/malı) + لواحق الكينونة: **gitmeliyim** (يجب أن أذهب) · **gitmelisin** · **gitmeli** · **gitmeliyiz** · **gitmelisiniz** · **gitmeliler**\nالنفي: **gitmemeliyim** (يجب ألّا أذهب). السؤال: **Gitmeli miyim?** (هل ينبغي أن أذهب؟)\nو‎-mAlI توصية قوية أو واجب شخصي: **Daha çok su içmelisin.** (ينبغي أن تشرب ماءً أكثر.)",
        "-mAlI + kişi: gitmeliyim, gitmemeliyim, gitmeli miyim?",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("çalışmak", "çalışmak", "çalışmak"), L("gelmek", "gelmek", "gelmek")],
        rows: [
          ["ben", "çalışmalıyım", "gelmeliyim"],
          ["sen", "çalışmalısın", "gelmelisin"],
          ["o", "çalışmalı", "gelmeli"],
          ["biz", "çalışmalıyız", "gelmeliyiz"],
          ["siz", "çalışmalısınız", "gelmelisiniz"],
          ["onlar", "çalışmalılar", "gelmeliler"],
        ],
      },
      compare: {
        ar: L("Arabic: يجب أن أذهب / عليّ أن أذهب / ينبغي أن… — a separate word + a verb. Turkish: one word, gitmeliyim.", "العربية: يجب أن أذهب / عليّ أن أذهب / ينبغي أن… — كلمة مستقلة + فعل. والتركية: كلمة واحدة gitmeliyim.", "Arapçada يجب أن + fiil."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l4-s1", skill: "grammar", tag: "necessity", root: "çalış", rootGloss: G("work", "يعمل"), target: G("we must work", "يجب أن نعمل"), slots: [{ options: ["malı", "meli", "mali"], answer: "malı", role: R.must }, { options: ["yız", "yiz", "sınız"], answer: "yız", role: R.person }], explain: L("Last vowel ı → -malı; biz → -yız (buffer y): çalışmalıyız.", "آخر حركة ı ← ‎-malı، وbiz ← ‎-yız (مع y): çalışmalıyız.", "çalışmalıyız") }) },
    { kind: "exercise", ex: fill({ id: "b1l4-f1", skill: "grammar", tag: "necessity", sentence: "Çok yorgunsun, biraz ___ .", gloss: G("You're very tired; you should rest a bit.", "أنت متعب جدًّا، ينبغي أن ترتاح قليلًا."), options: ["dinlenmelisin", "dinlendin", "dinlenmeliyim"], answer: 0, explain: L("Advice to sen → -mAlIsIn: dinlenmelisin.", "نصيحة لـ sen ← ‎-mAlIsIn: dinlenmelisin.", "dinlenmelisin") }) },
    {
      kind: "explain",
      title: L("Need and have to: gerek, lazım, zorunda", "الحاجة والاضطرار: gerek وlazım وzorunda", "gerek, lazım, zorunda"),
      body: L(
        "**-mAm gerek / lazım** = I need to (possessive on the verb-noun!): **gitmem gerek** (I need to go) · **gitmen lazım** (you need to go) · **gitmemiz gerekiyor** (we need to go)\n**-mAk zorundayım** = I have to (no choice): **çalışmak zorundayım** · **beklemek zorundaydık** (we had to wait)\n**Gerek yok** = no need: **Acele etmene gerek yok.**\nWith nouns: **Bana bir kalem lazım.** (I need a pen.)",
        "**-mAm gerek / lazım** = أحتاج إلى (لاحقة الملكية على المصدر!): **gitmem gerek** (أحتاج أن أذهب) · **gitmen lazım** (تحتاج أن تذهب) · **gitmemiz gerekiyor** (نحتاج أن نذهب)\n**-mAk zorundayım** = أنا مضطرّ (لا خيار لي): **çalışmak zorundayım** · **beklemek zorundaydık** (اضطُررنا إلى الانتظار)\n**Gerek yok** = لا داعي: **Acele etmene gerek yok.**\nومع الأسماء: **Bana bir kalem lazım.** (أحتاج إلى قلم.)",
        "-mAm gerek/lazım, -mAk zorundayım, gerek yok.",
      ),
      examples: [
        { tr: "Yarın erken kalkmam lazım.", gloss: G("I need to get up early tomorrow.", "يجب أن أستيقظ باكرًا غدًا."), parts: [{ t: "Yarın erken ", role: "object" }, { t: "kalk", role: "root" }, { t: "ma", role: "suffix" }, { t: "m ", role: "suffix" }, { t: "lazım.", role: "verb" }] },
      ],
      compare: {
        ar: L("lazım is the Arabic لازم and is used almost the same way: «لازم أروح» = gitmem lazım. Note the Turkish possessive: gitme-m = “my going” is necessary.", "lazım هي «لازم» العربية وتُستخدم بالطريقة نفسها تقريبًا: «لازم أروح» = gitmem lazım. لاحظ لاحقة الملكية التركية: gitme-m = «ذهابي» لازم.", "lazım = Arapça لازم."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b1l4-f2", skill: "grammar", tag: "necessity", sentence: "Saat dokuzda toplantıya ___ zorundayım.", gloss: G("I have to go to the meeting at nine.", "أنا مضطرّ للذهاب إلى الاجتماع في التاسعة."), options: ["gitmek", "gitmem", "gitmeliyim"], answer: 0, vocab: ["toplanti", "zorunda"], explain: L("zorunda takes the plain infinitive: gitmek zorundayım.", "zorunda تأخذ المصدر العادي: gitmek zorundayım.", "gitmek zorundayım") }) },
    { kind: "exercise", ex: fill({ id: "b1l4-f3", skill: "grammar", tag: "necessity", sentence: "Bu raporu bugün ___ gerekiyor.", gloss: G("We need to finish this report today.", "نحتاج إلى إنهاء هذا التقرير اليوم."), options: ["bitirmemiz", "bitirmek", "bitirmeliyiz"], answer: 0, vocab: ["gerek"], explain: L("gerek(iyor) takes verb-noun + possessive: bitirme + miz.", "gerek(iyor) تأخذ المصدر + الملكية: bitirme + miz.", "bitirmemiz gerekiyor") }) },
    { kind: "exercise", ex: choice({ id: "b1l4-c1", skill: "grammar", tag: "necessity", prompt: L("“There’s no need to bring anything.”", "«لا داعي لإحضار أي شيء.»", "Bir şey getirmene gerek yok."), options: [{ tr: "Bir şey getirmene gerek yok." }, { tr: "Bir şey getirmelisin." }, { tr: "Bir şey getirmek zorundasın." }], answer: 0, vocab: ["gerek"], explain: L("gerek yok = no need; getirme + n + e gerek yok.", "gerek yok = لا داعي؛ getirme + n + e gerek yok.", "gerek yok") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l4-d1",
        skill: "speaking",
        tag: "necessity",
        lines: [
          { speaker: "Patron", tr: "Yarın sabah toplantı var, gelebilir misin?", gloss: G("There's a meeting tomorrow morning — can you come?", "هناك اجتماع صباح الغد، هل تستطيع الحضور؟") },
          { speaker: "Sen", tr: "Maalesef, doktora gitmem lazım. Öğleden sonra gelebilirim.", gloss: G("Unfortunately I need to go to the doctor. I can come in the afternoon.", "للأسف يجب أن أذهب إلى الطبيب. أستطيع المجيء بعد الظهر.") },
          { speaker: "Patron", tr: "Tamam, sorun değil. Geçmiş olsun.", gloss: G("OK, no problem. Get well soon.", "حسنًا، لا مشكلة. سلامتك.") },
        ],
        gap: 1,
        options: ["Maalesef, doktora gitmem lazım. Öğleden sonra gelebilirim.", "Evet, toplantıya gitmeliydin.", "Doktor gitmek lazım."],
        answer: 0,
        vocab: ["lazim", "toplanti"],
        explain: L("Polite refusal + reason with lazım + an alternative.", "اعتذار مهذّب + السبب بـ lazım + بديل.", "gitmem lazım"),
      }),
    },
    {
      kind: "culture",
      emoji: "🫖",
      title: L("Çay: the national drink", "الشاي: المشروب الوطني", "Çay"),
      body: L(
        "Turks drink more tea per person than almost anyone in the world — about 3 kg a year. It is brewed in a double teapot (çaydanlık) and served in small tulip-shaped glasses, açık (light) or koyu (strong). Offering tea is the basic act of hospitality, in shops, offices and homes. Refusing every glass can seem cold — saying “Sağ olun, şimdi içtim” is a polite way out.",
        "يشرب الأتراك من الشاي للفرد أكثر من أي شعب تقريبًا — نحو 3 كغ في السنة. يُحضَّر في إبريق مزدوج (çaydanlık) ويُقدَّم في كؤوس صغيرة على شكل زهرة التوليب، açık (خفيف) أو koyu (ثقيل). وتقديم الشاي أبسط صور الضيافة، في المحلات والمكاتب والبيوت. ورفض كل كأس قد يبدو جفاءً، وعبارة «Sağ olun, şimdi içtim» (شكرًا، شربتُ للتو) مخرج مهذّب.",
        "Çaydanlık, ince belli bardak, açık / koyu.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l4-r1", skill: "reading", tag: "necessity", prompt: P.read, passage: teaFactory, stimulus: { tr: "Yazar sabah kaçta fabrikada olmak zorunda?" }, options: [{ tr: "altıda" }, { tr: "sekizde" }, { tr: "dokuzda" }], answer: 0, explain: L("“Sabah altıda fabrikada olmak zorundayım.”", "«Sabah altıda fabrikada olmak zorundayım.»", "altıda") }) },
    { kind: "exercise", ex: choice({ id: "b1l4-r2", skill: "reading", tag: "necessity", prompt: P.read, passage: teaFactory, stimulus: { tr: "Patrona göre her çalışan ne yapmalı?" }, options: [{ gloss: G("take leave once a year", "أخذ إجازة مرة في السنة") }, { gloss: G("do overtime every day", "العمل الإضافي كل يوم") }, { gloss: G("move to Istanbul", "الانتقال إلى إسطنبول") }], answer: 0, vocab: ["izin"], explain: L("“…her çalışan yılda bir kere izin almalı.”", "«…her çalışan yılda bir kere izin almalı.»", "izin almalı") }) },
    { kind: "exercise", ex: listenText("b1l4-l1", "Hafta sonu da çalışmak zorundayım.", ["Hafta sonu da çalışmak zorundayım.", "Hafta sonu çalışmam gerek yok.", "Hafta sonu çalışmamalıyım."], L("çalışmak zorundayım = I have to work.", "çalışmak zorundayım = أنا مضطرّ للعمل.", "zorundayım"), "necessity") },
    { kind: "exercise", ex: translate({ id: "b1l4-t1", skill: "writing", tag: "necessity", source: G("You should drink more water.", "ينبغي أن تشرب ماءً أكثر."), accept: ["Daha çok su içmelisin", "Daha fazla su içmelisin", "Sen daha çok su içmelisin"], explain: L("Advice → -mAlI: iç + meli + sin.", "نصيحة ← ‎-mAlI: iç + meli + sin.", "Daha çok su içmelisin.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l4-a1", skill: "writing", tag: "necessity", gloss: G("What is your profession?", "ما مهنتك؟"), words: ["Mesleğiniz", "ne"], distractors: ["Meslek"], vocab: ["meslek"], explain: L("meslek + iniz → mesleğiniz (k → ğ before a vowel).", "meslek + iniz ← mesleğiniz (k ← ğ قبل الحركة).", "Mesleğiniz ne?") }) },
    { kind: "exercise", ex: matchVocab("b1l4-m1", ["maas", "patron", "mesai", "izin"]) },
    { kind: "exercise", ex: pictureChoice("cay-bahcesi", ["toplanti", "maas", "gorev"], "b1l4-pc") },
    { kind: "exercise", ex: speak("b1l4-speak", "Yarın erken kalkmam lazım.", G("I need to get up early tomorrow.", "يجب أن أستيقظ باكرًا غدًا."), ["lazim"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 5 · If: the conditional -sA ═══════════════════ */

const scholarship = {
  tr: "Merhaba, ben Yusuf. Halepliyim ama beş yıldır Rize'de yaşıyorum. Bu yıl liseden mezun oluyorum. Üniversite sınavında başarılı olursam İstanbul'da mühendislik okumak istiyorum. Eğer burs kazanırsam ailemden para istemem. Burs kazanamazsam da sorun değil: yazın çay bahçesinde çalışırım. Annem hep şöyle der: “İstersen yaparsın!”",
  gloss: G(
    "Hello, I'm Yusuf. I'm from Aleppo, but I've been living in Rize for five years. This year I'm graduating from high school. If I'm successful in the university exam, I want to study engineering in Istanbul. If I win a scholarship, I won't ask my family for money. And if I can't win a scholarship, it's no problem: I'll work in the tea plantation in the summer. My mother always says: “If you want, you can do it!”",
    "مرحبًا، أنا يوسف. أنا من حلب، لكنني أعيش في ريزه منذ خمس سنوات. هذا العام أتخرّج من الثانوية. إن نجحتُ في امتحان الجامعة أريد أن أدرس الهندسة في إسطنبول. وإن حصلتُ على منحة فلن أطلب المال من عائلتي. وإن لم أحصل على منحة فلا مشكلة: سأعمل في مزرعة الشاي في الصيف. أمي تقول دائمًا: «إن أردتَ فستفعل!»",
  ),
};

export const ifLesson: Lesson = {
  id: "b1-if",
  unit: "b1-u2",
  order: 2,
  emoji: "🎓",
  title: L("If…: the Conditional -sA", "إذا…: الشرط ‎-sA", "Şart: -sA"),
  subtitle: L("gelirsem · zamanın varsa · yağmur yağarsa · eğer…", "gelirsem · zamanın varsa · yağmur yağarsa · eğer…", "-sA ile şart cümleleri"),
  objectives: [
    L("Make real conditions: aorist + -sA (gelirsem, yağarsa)", "صياغة الشرط الممكن: المضارع العام + ‎-sA (gelirsem وyağarsa)", "Gerçek şart: -(I)rsA"),
    L("Use varsa / yoksa / -sA on nouns (zamanın varsa, hastaysan)", "استخدام varsa / yoksa و‎-sA مع الأسماء (zamanın varsa وhastaysan)", "varsa, yoksa, isimlerle -sA"),
    L("Talk about exams, applications and study plans", "التحدث عن الامتحانات والتقديم وخطط الدراسة", "Sınav ve eğitim planları"),
  ],
  vocab: ["sinav", "basvuru", "burs", "mezun", "basarili", "kazanmak", "eger", "yoksa", "sans"],
  grammar: ["conditional"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "📚",
      title: L("Exam season", "موسم الامتحانات", "Sınav zamanı"),
      text: L(
        "Yusuf came to Rize from Aleppo as a child. Now he is preparing for the big university exam, and his whole future is full of “ifs”: if I pass, if I win a scholarship, if I can’t… Turkish builds “if” into the verb with -sA.",
        "جاء يوسف إلى ريزه من حلب وهو طفل. والآن يستعدّ لامتحان الجامعة الكبير، ومستقبله كله مليء بـ «إذا»: إن نجحتُ، إن حصلتُ على منحة، إن لم أستطع… والتركية تبني «إذا» داخل الفعل بـ ‎-sA.",
        "Yusuf'un geleceği “şart”larla dolu.",
      ),
    },
    { kind: "vocab", title: L("Study words", "كلمات الدراسة", "Eğitim kelimeleri"), items: ["sinav", "basvuru", "burs", "mezun", "basarili", "kazanmak", "eger", "yoksa", "sans"] },
    {
      kind: "explain",
      title: L("If: aorist + -sA + person", "إذا: المضارع العام + ‎-sA + الضمير", "Geniş zaman + -sA"),
      body: L(
        "For real, possible conditions, take the **aorist** and add **-sA** (se/sa) + a short ending: **-m, -n, —, -k, -nIz, -lAr** (like the past -DI!).\n**gelir → gelirsem** (if I come) · **gelirsen** · **gelirse** · **gelirsek** · **gelirseniz** · **gelirlerse**\nNegative: **gelmezsem** (if I don’t come).\nThe result clause is usually aorist, future or an imperative: **Yağmur yağarsa evde kalırız.** (If it rains, we’ll stay at home.)\n**eğer** (from Arabic) can start the sentence, but it’s optional: **Eğer vaktin olursa…**",
        "للشرط الممكن الحقيقي خُذ **المضارع العام** وأضف **-sA** ‏(se/sa) + لاحقة قصيرة: **-m و-n و— و-k و-nIz و-lAr** (مثل الماضي ‎-DI!).\n**gelir ← gelirsem** (إن جئتُ) · **gelirsen** · **gelirse** · **gelirsek** · **gelirseniz** · **gelirlerse**\nالنفي: **gelmezsem** (إن لم آتِ).\nوجواب الشرط غالبًا مضارع عام أو مستقبل أو أمر: **Yağmur yağarsa evde kalırız.** (إن أمطرت نبقى في البيت.)\nويمكن أن تبدأ الجملة بـ **eğer** (من العربية «إن»)، لكنها اختيارية: **Eğer vaktin olursa…**",
        "Geniş zaman + -sA + m/n/—/k/nIz/lAr. Olumsuz: -mAzsA.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("gelmek", "gelmek", "gelmek"), L("almak", "almak", "almak"), L("negative", "النفي", "olumsuz")],
        rows: [
          ["ben", "gelirsem", "alırsam", "gelmezsem"],
          ["sen", "gelirsen", "alırsan", "gelmezsen"],
          ["o", "gelirse", "alırsa", "gelmezse"],
          ["biz", "gelirsek", "alırsak", "gelmezsek"],
          ["siz", "gelirseniz", "alırsanız", "gelmezseniz"],
          ["onlar", "gelirlerse", "alırlarsa", "gelmezlerse"],
        ],
      },
      compare: {
        ar: L("Arabic «إنْ / إذا» stands before the verb; Turkish -sA is glued to the end. Word order is also reversed: إن أمطرت بقينا = Yağmur yağarsa evde kalırız (condition first, always).", "«إنْ / إذا» في العربية تسبق الفعل، و‎-sA في التركية تلتصق بآخره. ويأتي الشرط في التركية أولًا دائمًا: إن أمطرت بقينا = Yağmur yağarsa evde kalırız.", "Arapçada إنْ fiilden önce."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l5-s1", skill: "grammar", tag: "conditional", root: "kazan", rootGloss: G("win", "يربح"), target: G("if I win", "إن ربحتُ"), slots: [{ options: ["ır", "ar", "er"], answer: "ır", role: R.aorist }, { options: ["sa", "se", "sı"], answer: "sa", role: R.cond }, { options: ["m", "n", "k"], answer: "m", role: R.person }], explain: L("kazan → aorist kazanır; + sa + m: kazanırsam.", "kazan ← المضارع العام kazanır؛ + sa + m: kazanırsam.", "kazanırsam") }) },
    { kind: "exercise", ex: suffix({ id: "b1l5-s2", skill: "grammar", tag: "conditional", root: "gel", rootGloss: G("come", "يأتي"), target: G("if you (siz) don't come", "إن لم تأتوا"), slots: [{ options: ["mez", "me", "mıyor"], answer: "mez", role: R.neg }, { options: ["se", "sa", "si"], answer: "se", role: R.cond }, { options: ["niz", "nız", "k"], answer: "niz", role: R.person }], explain: L("Negative aorist gelmez + se + niz: gelmezseniz.", "المضارع العام المنفي gelmez + se + niz: gelmezseniz.", "gelmezseniz") }) },
    { kind: "exercise", ex: fill({ id: "b1l5-f1", skill: "grammar", tag: "conditional", sentence: "Sınavı ___ İstanbul'a gideceğim.", gloss: G("If I pass the exam, I'll go to Istanbul.", "إن نجحتُ في الامتحان سأذهب إلى إسطنبول."), options: ["geçersem", "geçtim", "geçeceğim"], answer: 0, vocab: ["sinav"], explain: L("Condition → aorist + -sA: geçer + se + m.", "الشرط ← المضارع العام + ‎-sA: geçer + se + m.", "geçersem") }) },
    {
      kind: "explain",
      title: L("If there is / if it is: varsa, -(y)sA", "إن كان / إن وُجد: varsa و‎-(y)sA", "varsa, yoksa, -(y)sA"),
      body: L(
        "-(y)sA also attaches to nouns, adjectives and var/yok:\n**Zamanın varsa** gel. (If you have time, come.) · **Paran yoksa** ben öderim.\n**Hastaysan** evde kal. (If you’re ill, stay at home.) · **Evdeyse** ararım.\n**yoksa** alone = otherwise / or else: **Acele et, yoksa geç kalacağız.**\nUseful formulas: **İstersen…** (If you like…) · **Mümkünse…** (If possible…) · **Sence sakıncası yoksa…** (If you don’t mind…)",
        "تتّصل ‎-(y)sA أيضًا بالأسماء والصفات وvar/yok:\n**Zamanın varsa** gel. (إن كان لديك وقت فتعال.) · **Paran yoksa** ben öderim. (إن لم يكن معك مال فأنا أدفع.)\n**Hastaysan** evde kal. (إن كنتَ مريضًا فابقَ في البيت.) · **Evdeyse** ararım.\nو**yoksa** وحدها = وإلّا: **Acele et, yoksa geç kalacağız.**\nعبارات مفيدة: **İstersen…** (إن شئت…) · **Mümkünse…** (إن أمكن…) · **Sakıncası yoksa…** (إن لم يكن هناك مانع…)",
        "varsa, yoksa, hastaysan, mümkünse, istersen.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "b1l5-f2", skill: "grammar", tag: "conditional", sentence: "Yarın vaktin ___ bize yemeğe gel.", gloss: G("If you have time tomorrow, come to us for dinner.", "إن كان لديك وقت غدًا فتعال إلينا على العشاء."), options: ["varsa", "vardı", "var mı"], answer: 0, explain: L("var + sa = if there is: vaktin varsa.", "var + sa = إن وُجد: vaktin varsa.", "varsa") }) },
    { kind: "exercise", ex: choice({ id: "b1l5-c1", skill: "grammar", tag: "conditional", prompt: L("“Hurry up, otherwise we’ll miss the bus.”", "«أسرع وإلّا فاتتنا الحافلة.»", "Acele et, ___ otobüsü kaçıracağız."), options: [{ tr: "yoksa" }, { tr: "varsa" }, { tr: "eğer" }], answer: 0, vocab: ["yoksa"], explain: L("yoksa = otherwise / or else.", "yoksa = وإلّا.", "yoksa") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l5-d1",
        skill: "speaking",
        tag: "conditional",
        lines: [
          { speaker: "Öğretmen", tr: "Başvurular cuma günü bitiyor.", gloss: G("Applications close on Friday.", "ينتهي التقديم يوم الجمعة.") },
          { speaker: "Sen", tr: "Başvuruyu bugün yaparsam sonuç ne zaman çıkar?", gloss: G("If I apply today, when will the result come out?", "إن قدّمتُ الطلب اليوم فمتى تصدر النتيجة؟") },
          { speaker: "Öğretmen", tr: "İki hafta içinde. Bol şans!", gloss: G("Within two weeks. Good luck!", "خلال أسبوعين. حظًّا موفقًا!") },
        ],
        gap: 1,
        options: ["Başvuruyu bugün yaparsam sonuç ne zaman çıkar?", "Başvuruyu dün yaparsam bitti.", "Başvuru yapsam mı yaptım?"],
        answer: 0,
        vocab: ["basvuru", "sans"],
        explain: L("A real condition about the future: yap + ar + sa + m.", "شرط ممكن عن المستقبل: yap + ar + sa + m.", "yaparsam"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b1l5-r1", skill: "reading", tag: "conditional", prompt: P.read, passage: scholarship, stimulus: { tr: "Yusuf burs kazanamazsa ne yapacak?" }, options: [{ gloss: G("work in the tea plantation in summer", "يعمل في مزرعة الشاي صيفًا") }, { gloss: G("go back to Aleppo", "يعود إلى حلب") }, { gloss: G("ask his family for money", "يطلب المال من عائلته") }], answer: 0, vocab: ["burs"], explain: L("“Burs kazanamazsam… yazın çay bahçesinde çalışırım.”", "«Burs kazanamazsam… yazın çay bahçesinde çalışırım.»", "çay bahçesinde çalışırım") }) },
    { kind: "exercise", ex: choice({ id: "b1l5-r2", skill: "reading", tag: "conditional", prompt: P.read, passage: scholarship, stimulus: { tr: "“İstersen yaparsın” ne demek?" }, options: [{ gloss: G("If you want, you can do it.", "إن أردتَ فستفعل.") }, { gloss: G("You must do it.", "يجب أن تفعله.") }, { gloss: G("You did it.", "لقد فعلته.") }], answer: 0, explain: L("ister + sen = if you want; yaparsın = you (will) do.", "ister + sen = إن أردتَ؛ yaparsın = تفعل.", "İstersen yaparsın.") }) },
    { kind: "exercise", ex: listenText("b1l5-l1", "Hava güzel olursa denize gideriz.", ["Hava güzel olursa denize gideriz.", "Hava güzeldi, denize gittik.", "Hava güzel olmazsa evdeyiz."], L("olursa = if it is; gideriz = we (will) go.", "olursa = إن كان؛ gideriz = نذهب.", "olursa"), "conditional") },
    { kind: "exercise", ex: translate({ id: "b1l5-t1", skill: "writing", tag: "conditional", source: G("If you're ill, stay at home.", "إن كنتَ مريضًا فابقَ في البيت."), accept: ["Hastaysan evde kal", "Eğer hastaysan evde kal", "Hasta isen evde kal"], explain: L("hasta + y + sa + n; command: kal.", "hasta + y + sa + n؛ والأمر: kal.", "Hastaysan evde kal.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l5-a1", skill: "writing", tag: "conditional", gloss: G("I graduated from university last year.", "تخرّجتُ من الجامعة العام الماضي."), words: ["Geçen", "yıl", "üniversiteden", "mezun", "oldum"], distractors: ["üniversiteyi"], vocab: ["mezun"], explain: L("mezun olmak takes -DAn: üniversiteden mezun oldum.", "mezun olmak يأخذ ‎-DAn: üniversiteden mezun oldum.", "üniversiteden mezun oldum") }) },
    { kind: "exercise", ex: matchVocab("b1l5-m1", ["sinav", "burs", "basvuru", "sans"], "emoji") },
    { kind: "exercise", ex: typeWord("basarili", "b1l5-tw") },
    { kind: "exercise", ex: speak("b1l5-speak", "Mümkünse yarın sabah görüşelim.", G("If possible, let's meet tomorrow morning.", "إن أمكن لنلتقِ صباح الغد."), ["eger"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 6 · Wishes & suggestions ═══════════════════ */

const yayla = {
  tr: "Ayder Yaylası'ndayız. Annem “Keşke her yaz burada olsak!” diyor. Babam “Emekli olunca buraya bir ev alalım mı?” diye soruyor. Kardeşim hemen “Alalım! Ben de her hafta sonu gelirim” diyor. Ben de bir öneride bulunuyorum: “Önce tasarruf edelim, sonra karar verelim.” Herkes gülüyor. Keşke hayaller hemen gerçek olsa!",
  gloss: G(
    "We are at Ayder highland. My mother says: “I wish we were here every summer!” My father asks: “When I retire, shall we buy a house here?” My brother immediately says: “Let's buy one! I'll come every weekend too.” I make a suggestion: “Let's save first, then decide.” Everyone laughs. If only dreams came true right away!",
    "نحن في هضبة أيدر. تقول أمي: «ليتنا هنا كل صيف!» ويسأل أبي: «حين أتقاعد، هل نشتري بيتًا هنا؟» فيقول أخي فورًا: «لنشترِ! وأنا سآتي كل نهاية أسبوع.» وأقدّم أنا اقتراحًا: «لندّخر أولًا ثم نقرّر.» فيضحك الجميع. ليت الأحلام تتحقّق فورًا!",
  ),
};

export const wishLesson: Lesson = {
  id: "b1-wish",
  unit: "b1-u2",
  order: 3,
  emoji: "🌠",
  title: L("Wishes & Suggestions: keşke, -sA, -(y)AlIm", "الأمنيات والاقتراحات: keşke و‎-sA و‎-(y)AlIm", "Dilek ve öneri"),
  subtitle: L("Keşke gelsen! · Gidelim mi? · Otursana! · Gelsin.", "Keşke gelsen! · Gidelim mi? · Otursana! · Gelsin.", "keşke, -sA, -(y)AlIm, -sAnA, -sIn"),
  objectives: [
    L("Make wishes with keşke + -sA / -sAydI", "التعبير عن الأمنيات بـ keşke + ‎-sA / ‎-sAydI", "keşke + -sA"),
    L("Suggest with -(y)AlIm (mı?), -sAnA and -sA mı?", "الاقتراح بـ ‎-(y)AlIm (mı?) و‎-sAnA و‎-sA mı?", "Öneri kalıpları"),
    L("Let someone do something: -sIn (Gelsin, Otursun)", "السماح لشخص ثالث: ‎-sIn (Gelsin وOtursun)", "-sIn"),
  ],
  vocab: ["keske", "dilek", "oneri", "tavsiye", "hayal", "plan", "emeklilik", "tasarruf", "yayla"],
  grammar: ["wish"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "🏞️",
      title: L("Up on the highland pasture", "فوق المرعى الجبلي", "Yaylada"),
      text: L(
        "In summer, Black Sea families go up to the yayla — green pastures above the clouds with wooden houses. Up there, people dream: “If only we lived here!”, “Let’s buy a house!”, “Why don’t you come too?” Today you’ll learn to wish and suggest.",
        "في الصيف تصعد عائلات البحر الأسود إلى «اليايلا» — مراعٍ خضراء فوق الغيوم فيها بيوت خشبية. وهناك يحلم الناس: «ليتنا نعيش هنا!» و«لنشترِ بيتًا!» و«لماذا لا تأتي أنت أيضًا؟» اليوم ستتعلّم التمنّي والاقتراح.",
        "Yaylada hayaller: keşke, -AlIm, -sAnA.",
      ),
    },
    { kind: "vocab", title: L("Dreams & plans", "الأحلام والخطط", "Hayaller ve planlar"), items: ["keske", "dilek", "oneri", "tavsiye", "hayal", "plan", "emeklilik", "tasarruf", "yayla"] },
    {
      kind: "explain",
      title: L("I wish: keşke + -sA / -sAydI", "ليت: keşke + ‎-sA / ‎-sAydI", "keşke"),
      body: L(
        "**keşke** + verb stem + **-sA** + person = a wish about now or the future:\n**Keşke burada olsam.** (I wish I were here.) · **Keşke yarın gelsen!** (I wish you’d come tomorrow!)\n**keşke** + **-sAydI** = a regret about the past:\n**Keşke daha çok çalışsaydım.** (I wish I had studied more.)\nNote: for wishes -sA goes directly on the stem (gel-se-m), not on the aorist.",
        "**keşke** + جذر الفعل + **-sA** + الضمير = أمنية عن الحاضر أو المستقبل:\n**Keşke burada olsam.** (ليتني هنا.) · **Keşke yarın gelsen!** (ليتك تأتي غدًا!)\n**keşke** + **-sAydI** = ندم على الماضي:\n**Keşke daha çok çalışsaydım.** (ليتني درستُ أكثر.)\nلاحظ: في الأمنيات تتّصل ‎-sA بالجذر مباشرة (gel-se-m)، لا بالمضارع العام.",
        "keşke + -sA (şimdi/gelecek), keşke + -sAydI (geçmiş).",
      ),
      examples: [
        { tr: "Keşke daha çok zamanım olsa.", gloss: G("I wish I had more time.", "ليت لديّ وقتًا أكثر.") },
        { tr: "Keşke o filmi izlemeseydim.", gloss: G("I wish I hadn't watched that film.", "ليتني لم أشاهد ذلك الفيلم.") },
      ],
      compare: {
        ar: L("keşke = «ليت» (from Persian). Like Arabic, the past form expresses regret: ليتني درستُ = Keşke çalışsaydım.", "keşke = «ليت» (من الفارسية). وكما في العربية، تعبّر صيغة الماضي عن الندم: ليتني درستُ = Keşke çalışsaydım.", "keşke = Arapça ليت."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l6-s1", skill: "grammar", tag: "wish", root: "ol", rootGloss: G("be", "يكون"), target: G("I wish we were (here)", "ليتنا نكون (هنا)"), slots: [{ options: ["sa", "se", "ur"], answer: "sa", role: R.cond }, { options: ["k", "m", "nız"], answer: "k", role: R.person }], explain: L("Stem + sa + k (biz): olsak. Keşke burada olsak!", "الجذر + sa + k (biz): olsak. Keşke burada olsak!", "olsak") }) },
    { kind: "exercise", ex: fill({ id: "b1l6-f1", skill: "grammar", tag: "wish", sentence: "Keşke dün akşam partiye ___ ! Çok eğlenceliymiş.", gloss: G("I wish I had gone to the party last night! Apparently it was great fun.", "ليتني ذهبتُ إلى الحفلة مساء أمس! يُقال إنها كانت ممتعة جدًّا."), options: ["gitseydim", "gitsem", "gideceğim"], answer: 0, vocab: ["keske"], explain: L("Regret about the past → -sAydI: git + se + y + di + m.", "ندم على الماضي ← ‎-sAydI: git + se + y + di + m.", "gitseydim") }) },
    {
      kind: "explain",
      title: L("Let’s, why don’t you, let him", "لنفعل، لماذا لا تفعل، دَعْه يفعل", "-(y)AlIm, -sAnA, -sIn"),
      body: L(
        "**-(y)AlIm** = let’s: **gidelim** (let’s go) · **oturalım** · **Gidelim mi?** (Shall we go?)\n**-sA mı?** = should I / shall I: **Pencereyi açsam mı?** (Shall I open the window?) · **Ne yapsak?** (What should we do?)\n**-sAnA / -sAnIzA** = friendly push, “why don’t you…”: **Otursana!** (Sit down, go on!) · **Gelsenize!**\n**-sIn** = let him / may he: **Gelsin.** (Let him come.) · **Kolay gelsin!** (May it come easy — said to people working.) · **Afiyet olsun!**",
        "**-(y)AlIm** = لِنفعل: **gidelim** (لنذهب) · **oturalım** · **Gidelim mi?** (هل نذهب؟)\n**-sA mı?** = هل أفعل؟: **Pencereyi açsam mı?** (هل أفتح النافذة؟) · **Ne yapsak?** (ماذا نفعل يا تُرى؟)\n**-sAnA / -sAnIzA** = حثّ ودّي، «هيّا افعل…»: **Otursana!** (اجلس، هيّا!) · **Gelsenize!**\n**-sIn** = دَعْه يفعل / لِيفعل: **Gelsin.** (دَعْه يأتِ.) · **Kolay gelsin!** (يعطيك العافية — تُقال لمن يعمل.) · **Afiyet olsun!** (بالهناء والشفاء!)",
        "-(y)AlIm, -sA mı?, -sAnA, -sIn.",
      ),
      compare: {
        ar: L("-(y)AlIm = «لِنذهب / هيّا بنا»; -sIn = «لِيأتِ / دَعْه يأتِ». Arabic uses لام الأمر for both; Turkish uses two suffixes. “Kolay gelsin” ≈ «يعطيك العافية».", "‎-(y)AlIm = «لِنذهب / هيّا بنا»، و‎-sIn = «لِيأتِ / دَعْه يأتِ». العربية تستخدم لام الأمر في الحالتين، والتركية تستخدم لاحقتين. و«Kolay gelsin» ≈ «يعطيك العافية».", "Arapçada لام الأمر."),
      },
    },
    { kind: "exercise", ex: choice({ id: "b1l6-c1", skill: "grammar", tag: "wish", prompt: L("“Shall we go to the highland this weekend?”", "«هل نذهب إلى الهضبة نهاية هذا الأسبوع؟»", "Bu hafta sonu yaylaya…?"), options: [{ tr: "Bu hafta sonu yaylaya gidelim mi?" }, { tr: "Bu hafta sonu yaylaya gittik mi?" }, { tr: "Bu hafta sonu yaylaya gitsin mi?" }], answer: 0, vocab: ["yayla"], explain: L("Shall we…? → -(y)AlIm mı?", "هل نفعل…؟ ← ‎-(y)AlIm mı?", "gidelim mi?") }) },
    { kind: "exercise", ex: fill({ id: "b1l6-f2", skill: "grammar", tag: "wish", sentence: "Ayakta durma, ___ !", gloss: G("Don't stand — sit down, go on!", "لا تبقَ واقفًا، اجلس هيّا!"), options: ["otursana", "oturalım", "otursun"], answer: 0, explain: L("A friendly push to sen: otur + sana.", "حثّ ودّي لـ sen: otur + sana.", "otursana") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l6-d1",
        skill: "speaking",
        tag: "wish",
        lines: [
          { speaker: "Deniz", tr: "Bu akşam ne yapsak?", gloss: G("What should we do this evening?", "ماذا نفعل هذا المساء؟") },
          { speaker: "Sen", tr: "Sahilde yürüyelim mi? Hava çok güzel.", gloss: G("Shall we walk on the seafront? The weather's lovely.", "هل نتمشّى على الشاطئ؟ الجو جميل جدًّا.") },
          { speaker: "Deniz", tr: "İyi fikir! Ali de gelsin mi?", gloss: G("Good idea! Should Ali come too?", "فكرة جيدة! هل يأتي علي أيضًا؟") },
        ],
        gap: 1,
        options: ["Sahilde yürüyelim mi? Hava çok güzel.", "Sahilde yürüdük mü?", "Keşke yürüseydim."],
        answer: 0,
        vocab: ["oneri"],
        explain: L("A suggestion answers “ne yapsak?”: -(y)AlIm mı?", "الاقتراح يجيب عن «ne yapsak?»: ‎-(y)AlIm mı?", "yürüyelim mi?"),
      }),
    },
    {
      kind: "culture",
      emoji: "🎶",
      title: L("Horon and kemençe", "رقصة الهورون والكمنجة", "Horon ve kemençe"),
      body: L(
        "At Black Sea weddings and yayla festivals people dance the horon: a fast line dance with shaking shoulders, led by the screaming sound of the small kemençe fiddle. Every summer the highland festivals (yayla şenlikleri) bring whole villages together — and someone will always say to you “Sen de katılsana!” (Why don’t you join in?)",
        "في أعراس البحر الأسود ومهرجانات الهضاب يرقص الناس «الهورون»: رقصة جماعية سريعة في صف واحد مع اهتزاز الأكتاف، تقودها الكمنجة الصغيرة بصوتها الحادّ. وفي كل صيف تجمع مهرجانات الهضاب (yayla şenlikleri) قرى بأكملها، وسيقول لك أحدهم دائمًا: «Sen de katılsana!» (انضمّ إلينا، هيّا!)",
        "Horon, kemençe, yayla şenlikleri.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l6-r1", skill: "reading", tag: "wish", prompt: P.read, passage: yayla, stimulus: { tr: "Anne ne diliyor?" }, options: [{ gloss: G("to be at the yayla every summer", "أن يكونوا في الهضبة كل صيف") }, { gloss: G("to retire", "أن تتقاعد") }, { gloss: G("to save money", "أن تدّخر المال") }], answer: 0, vocab: ["keske", "yayla"], explain: L("“Keşke her yaz burada olsak!”", "«Keşke her yaz burada olsak!»", "keşke … olsak") }) },
    { kind: "exercise", ex: choice({ id: "b1l6-r2", skill: "reading", tag: "wish", prompt: P.read, passage: yayla, stimulus: { tr: "Yazarın önerisi ne?" }, options: [{ gloss: G("Save first, then decide.", "الادّخار أولًا ثم القرار.") }, { gloss: G("Buy a house right now.", "شراء بيت الآن.") }, { gloss: G("Go home.", "العودة إلى البيت.") }], answer: 0, vocab: ["tasarruf"], explain: L("“Önce tasarruf edelim, sonra karar verelim.”", "«Önce tasarruf edelim, sonra karar verelim.»", "tasarruf edelim") }) },
    { kind: "exercise", ex: listenText("b1l6-l1", "Keşke biraz daha kalsaydık.", ["Keşke biraz daha kalsaydık.", "Biraz daha kalalım.", "Biraz daha kalsın."], L("kalsaydık = (I wish) we had stayed — a regret.", "kalsaydık = (ليتنا) بقينا — ندم.", "kalsaydık"), "wish") },
    { kind: "exercise", ex: translate({ id: "b1l6-t1", skill: "writing", tag: "wish", source: G("I wish I had more time.", "ليت لديّ وقتًا أكثر."), accept: ["Keşke daha çok zamanım olsa", "Keşke daha fazla zamanım olsa", "Keşke daha çok vaktim olsa", "Keşke daha fazla vaktim olsa"], vocab: ["keske"], explain: L("keşke + zamanım + olsa.", "keşke + zamanım + olsa.", "Keşke daha çok zamanım olsa.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l6-a1", skill: "writing", tag: "wish", gloss: G("Can you recommend a restaurant to me?", "هل تنصحني بمطعم؟"), words: ["Bana", "bir", "restoran", "tavsiye", "eder", "misin"], distractors: ["beni"], vocab: ["tavsiye"], explain: L("tavsiye etmek + -(y)A for the person: bana tavsiye eder misin?", "tavsiye etmek + ‎-(y)A للشخص: bana tavsiye eder misin?", "Bana bir restoran tavsiye eder misin?") }) },
    { kind: "exercise", ex: matchVocab("b1l6-m1", ["dilek", "hayal", "emeklilik", "tasarruf"]) },
    { kind: "exercise", ex: pictureChoice("yayla", ["hayal", "dilek", "plan"], "b1l6-pc") },
    { kind: "exercise", ex: speak("b1l6-speak", "Kolay gelsin!", G("May it be easy for you! (said to someone working)", "يعطيك العافية!"), ["dilek"]) },
  ],
};
