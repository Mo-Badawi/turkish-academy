/**
 * B1 · Unit 4 · Sinop — Opinions, reporting & linking actions.
 * Noun clauses -DIğInI / -(y)AcAğInI (düşünüyorum, biliyorum), reported
 * speech (dedi ki, -DIğInI söyledi, -mAsInI istedi, diye sordu) and the
 * converbs -(y)Ip, -(y)ArAk, -(y)IncA, -DIkçA.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  dik: L("that… (-DIK)", "أنّ… (‎-DIK)", "-DIK"),
  poss: L("possessive (who)", "الملكية (من)", "iyelik"),
  acc: L("object (-I)", "المفعول (‎-I)", "belirtme"),
  ma: L("verb-noun (-mA)", "المصدر (‎-mA)", "-mA"),
  ip: L("and then (-(y)Ip)", "ثمّ (‎-(y)Ip)", "-(y)Ip"),
  arak: L("by / while (-(y)ArAk)", "بـ / وهو يفعل (‎-(y)ArAk)", "-(y)ArAk"),
  inca: L("when (-(y)IncA)", "عندما (‎-(y)IncA)", "-(y)IncA"),
};

/* ═══════════════════ B1 · Lesson 10 · I think that… ═══════════════════ */

const forum = {
  tr: "Sinop'ta bir kafede “Turizm şehre iyi mi geliyor?” diye bir tartışma yaptık. Ahmet Bey turizmin şehre para getirdiğini düşünüyor. Ona göre yeni oteller iş demek. Elif Hanım ise sahilin kirlendiğini ve doğanın zarar gördüğünü söylüyor. Bence ikisi de haklı. Turizmin önemli olduğuna inanıyorum ama çevreyi korumamız gerektiğini de biliyorum. Çözüm galiba küçük ve doğaya saygılı oteller.",
  gloss: G(
    "In a café in Sinop we had a discussion: “Is tourism good for the city?” Mr Ahmet thinks tourism brings money to the city. In his opinion new hotels mean jobs. Mrs Elif, on the other hand, says the shore is getting dirty and nature is being harmed. In my opinion they're both right. I believe tourism is important, but I also know that we need to protect the environment. The solution is probably small hotels that respect nature.",
    "أجرينا نقاشًا في مقهى في سينوب: «هل السياحة مفيدة للمدينة؟» يرى السيد أحمد أن السياحة تجلب المال إلى المدينة، والفنادق الجديدة برأيه تعني فرص عمل. أما السيدة إليف فتقول إن الشاطئ يتّسخ وإن الطبيعة تتضرّر. برأيي كلاهما محق. أؤمن بأن السياحة مهمّة، لكنني أعرف أيضًا أنه يجب علينا حماية البيئة. والحلّ على الأرجح فنادق صغيرة تحترم الطبيعة.",
  ),
};

export const opinionLesson: Lesson = {
  id: "b1-opinion",
  unit: "b1-u4",
  order: 1,
  emoji: "💭",
  title: L("I Think That…: Giving Opinions", "أظنّ أنّ…: إبداء الرأي", "Bence… / … düşünüyorum"),
  subtitle: L("bence · haklı olduğunu düşünüyorum · katılıyorum · bilmiyorum", "bence · haklı olduğunu düşünüyorum · katılıyorum · bilmiyorum", "-DIğInI, -(y)AcAğInI"),
  objectives: [
    L("Say “I think / know / believe that…” with -DIğInI and -(y)AcAğInI", "قول «أظنّ / أعرف / أؤمن أنّ…» بـ ‎-DIğInI و‎-(y)AcAğInI", "İsim cümlesi: -DIğInI"),
    L("Agree, disagree and give opinions politely", "الموافقة والاعتراض وإبداء الرأي بأدب", "Katılmak, katılmamak"),
    L("Discuss the environment and tourism", "مناقشة البيئة والسياحة", "Çevre ve turizm"),
  ],
  vocab: ["dusunmek", "katilmak", "fikir", "tartisma", "cevre", "kirlilik", "doga", "onemli", "sorun", "cozum"],
  grammar: ["noun-clause"],
  xp: 55,
  steps: [
    {
      kind: "intro",
      scene: "☕",
      title: L("A debate in a Sinop café", "نقاش في مقهى في سينوب", "Sinop'ta bir kafe tartışması"),
      text: L(
        "Sinop is the northernmost point of Türkiye, a quiet peninsula town. New hotels are planned — and everyone has an opinion. At B1 you start to say not just “it’s good”, but “I think that it’s good”. In Turkish the “that…” clause becomes a noun with -DIğI + possessive + object ending.",
        "سينوب أقصى نقطة في شمال تركيا، بلدة هادئة على شبه جزيرة. هناك خطط لفنادق جديدة، ولكل واحد رأيه. في B1 تبدأ بقول «أظنّ أنها جيدة» وليس «إنها جيدة» فقط. في التركية تتحوّل جملة «أنّ…» إلى اسم بـ ‎-DIğI + الملكية + لاحقة المفعول.",
        "Sinop'ta turizm tartışması: … düşünüyorum.",
      ),
    },
    { kind: "vocab", title: L("Opinions & environment", "الآراء والبيئة", "Görüş ve çevre"), items: ["dusunmek", "katilmak", "fikir", "tartisma", "cevre", "kirlilik", "doga", "onemli", "sorun", "cozum"] },
    {
      kind: "explain",
      title: L("Easy opinions: bence, bana göre", "آراء سهلة: bence وbana göre", "bence, bana göre"),
      body: L(
        "**Bence** / **Bana göre** (in my opinion) + a normal sentence: **Bence bu fikir çok iyi.**\n**Sence?** (What do you think?) · **Sizce?** · **Ona göre…** (In his opinion…)\nAgreeing: **Sana katılıyorum.** · **Haklısın.** (You’re right.) · **Kesinlikle!**\nDisagreeing politely: **Sana katılmıyorum.** · **Bence öyle değil.** · **Haklısın ama…** · **Emin değilim.**",
        "**Bence** / **Bana göre** (برأيي) + جملة عادية: **Bence bu fikir çok iyi.**\n**Sence?** (ما رأيك؟) · **Sizce?** · **Ona göre…** (برأيه…)\nالموافقة: **Sana katılıyorum.** (أوافقك.) · **Haklısın.** (معك حق.) · **Kesinlikle!** (بالتأكيد!)\nالاعتراض بأدب: **Sana katılmıyorum.** · **Bence öyle değil.** (لا أظنّ ذلك.) · **Haklısın ama…** · **Emin değilim.** (لستُ متأكدًا.)",
        "Bence, sence, katılıyorum, haklısın ama…",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l10-c1", skill: "speaking", tag: "noun-clause", prompt: L("Disagree politely:", "اعترض بأدب:", "Kibarca katılma:"), options: [{ tr: "Haklısın ama bence öyle değil." }, { tr: "Sen yanlışsın, sus!" }, { tr: "Kesinlikle katılıyorum." }], answer: 0, vocab: ["katilmak"], explain: L("Acknowledge, then disagree: Haklısın ama…", "اعترف بوجهة نظره ثم اعترض: Haklısın ama…", "Haklısın ama…") }) },
    {
      kind: "explain",
      title: L("I think that…: -DIğInI düşünüyorum", "أظنّ أنّ…: ‎-DIğInI düşünüyorum", "-DIğInI düşünüyorum"),
      body: L(
        "To say “I think / know / said THAT…”, turn the clause into a noun:\nverb + **-DIK** + possessive (who) + **-I** (object) + düşünmek / bilmek / söylemek / duymak…\n**Haklı olduğunu düşünüyorum.** (I think that you are right.)\n**Ahmet'in geldiğini biliyorum.** (I know that Ahmet came / is coming.) — the subject takes the genitive.\nFor the future: **-(y)AcAğInI**: **Yağmur yağacağını sanmıyorum.** (I don’t think it will rain.)\nSome verbs take other cases: **…olduğuna inanıyorum** (inanmak + -A).",
        "لقول «أظنّ / أعرف / قلتُ أنّ…» حوّل الجملة إلى اسم:\nالفعل + **-DIK** + الملكية (من) + **-I** (المفعول) + düşünmek / bilmek / söylemek / duymak…\n**Haklı olduğunu düşünüyorum.** (أظنّ أنك محق.)\n**Ahmet'in geldiğini biliyorum.** (أعرف أن أحمد جاء / يأتي.) — ويأخذ الفاعل حالة الإضافة.\nوللمستقبل: **-(y)AcAğInI**: **Yağmur yağacağını sanmıyorum.** (لا أظن أنها ستمطر.)\nوبعض الأفعال تأخذ حالات أخرى: **…olduğuna inanıyorum** ‏(inanmak + ‎-A).",
        "-DIğInI / -(y)AcAğInI + düşünmek, bilmek, söylemek.",
      ),
      examples: [
        { tr: "Turizmin önemli olduğunu düşünüyorum.", gloss: G("I think that tourism is important.", "أظنّ أن السياحة مهمّة."), parts: [{ t: "Turizmin ", role: "subject" }, { t: "önemli ", role: "object" }, { t: "ol", role: "root" }, { t: "duğ", role: "suffix" }, { t: "u", role: "suffix" }, { t: "nu ", role: "suffix" }, { t: "düşünüyorum.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic «أظنّ أنّ السياحةَ مهمّة» puts أنّ + sentence AFTER the verb. Turkish puts the clause BEFORE the verb as a noun: “tourism’s being-important-its I think”. Like the Arabic مصدر مؤوّل: «أظنّ كونَ السياحة مهمّة».", "العربية «أظنّ أنّ السياحةَ مهمّة» تضع أنّ + الجملة بعد الفعل، والتركية تضع الجملة قبل الفعل في صورة اسم: «كونَ السياحةِ مهمّةً أظنّ». وهي تشبه المصدر المؤوّل: «أظنّ كونَ السياحة مهمّة».", "Arapçada أنّ fiilden sonra."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l10-s1", skill: "grammar", tag: "noun-clause", root: "haklı ol", rootGloss: G("be right", "يكون محقًّا"), target: G("(I think) that you are right", "(أظنّ) أنك محق"), slots: [{ options: ["duğ", "dığ", "tuğ"], answer: "duğ", role: R.dik }, { options: ["un", "um", "u"], answer: "un", role: R.poss }, { options: ["u", "ı", "a"], answer: "u", role: R.acc }], explain: L("ol + duğ + un (you) + u (object): olduğunu.", "ol + duğ + un (أنت) + u (المفعول): olduğunu.", "haklı olduğunu") }) },
    { kind: "exercise", ex: fill({ id: "b1l10-f1", skill: "grammar", tag: "noun-clause", sentence: "Denizin çok ___ biliyor musun?", gloss: G("Do you know that the sea is very polluted?", "هل تعرف أن البحر ملوّث جدًّا؟"), options: ["kirli olduğunu", "kirli olduğum", "kirli olacak"], answer: 0, vocab: ["kirlilik"], explain: L("Subject denizin (3rd person) → olduğu + nu.", "الفاعل denizin (الغائب) ← olduğu + nu.", "kirli olduğunu") }) },
    { kind: "exercise", ex: fill({ id: "b1l10-f2", skill: "grammar", tag: "noun-clause", sentence: "Yarın yağmur ___ sanmıyorum.", gloss: G("I don't think it will rain tomorrow.", "لا أظن أنها ستمطر غدًا."), options: ["yağacağını", "yağdığını", "yağıyor"], answer: 0, explain: L("Future → -(y)AcAğInI: yağ + acağ + ı + nı.", "المستقبل ← ‎-(y)AcAğInI: yağ + acağ + ı + nı.", "yağacağını") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l10-d1",
        skill: "speaking",
        tag: "noun-clause",
        lines: [
          { speaker: "Ahmet", tr: "Bence yeni oteller şehir için çok iyi.", gloss: G("In my opinion, the new hotels are very good for the city.", "برأيي، الفنادق الجديدة جيدة جدًّا للمدينة.") },
          { speaker: "Sen", tr: "Haklısın ama doğanın zarar göreceğini düşünüyorum.", gloss: G("You're right, but I think nature will be harmed.", "معك حق، لكنني أظنّ أن الطبيعة ستتضرّر.") },
          { speaker: "Ahmet", tr: "Peki, sence çözüm ne?", gloss: G("So what's the solution, in your opinion?", "إذن ما الحلّ برأيك؟") },
        ],
        gap: 1,
        options: ["Haklısın ama doğanın zarar göreceğini düşünüyorum.", "Doğa zarar görecek düşünüyorum.", "Kesinlikle, ben otelim."],
        answer: 0,
        vocab: ["doga", "dusunmek"],
        explain: L("Polite disagreement + a noun clause: doğanın zarar göreceğini düşünüyorum.", "اعتراض مهذّب + جملة اسمية: doğanın zarar göreceğini düşünüyorum.", "göreceğini düşünüyorum"),
      }),
    },
    {
      kind: "culture",
      emoji: "🧭",
      title: L("Sinop: the northern tip", "سينوب: الطرف الشمالي", "Sinop"),
      body: L(
        "Sinop is the birthplace of the philosopher Diogenes, who, the story goes, lived in a barrel and told Alexander the Great to step out of his sunlight. Its natural harbour is the best on the Black Sea coast. In recent years locals have debated nuclear plans and new hotels — Sinop is often called Türkiye’s “happiest” and calmest town.",
        "سينوب مسقط رأس الفيلسوف ديوجين الذي تقول القصة إنه عاش في برميل، وطلب من الإسكندر الأكبر أن يبتعد عن ضوء الشمس عنه. وميناؤها الطبيعي أفضل ميناء على ساحل البحر الأسود. وفي السنوات الأخيرة دار نقاش بين الأهالي حول مشاريع نووية وفنادق جديدة، وكثيرًا ما توصف سينوب بأنها أهدأ مدن تركيا و«أسعدها».",
        "Diyojen'in şehri, doğal liman.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l10-r1", skill: "reading", tag: "noun-clause", prompt: P.read, passage: forum, stimulus: { tr: "Elif Hanım ne düşünüyor?" }, options: [{ gloss: G("The shore is getting dirty and nature is harmed.", "الشاطئ يتّسخ والطبيعة تتضرّر.") }, { gloss: G("Tourism brings money.", "السياحة تجلب المال.") }, { gloss: G("Both are right.", "كلاهما محق.") }], answer: 0, explain: L("“…sahilin kirlendiğini ve doğanın zarar gördüğünü söylüyor.”", "«…sahilin kirlendiğini ve doğanın zarar gördüğünü söylüyor.»", "kirlendiğini") }) },
    { kind: "exercise", ex: choice({ id: "b1l10-r2", skill: "reading", tag: "noun-clause", prompt: P.read, passage: forum, stimulus: { tr: "Yazara göre çözüm ne?" }, options: [{ gloss: G("small hotels that respect nature", "فنادق صغيرة تحترم الطبيعة") }, { gloss: G("no tourism at all", "لا سياحة إطلاقًا") }, { gloss: G("very big hotels", "فنادق كبيرة جدًّا") }], answer: 0, vocab: ["cozum"], explain: L("“Çözüm galiba küçük ve doğaya saygılı oteller.”", "«Çözüm galiba küçük ve doğaya saygılı oteller.»", "küçük oteller") }) },
    { kind: "exercise", ex: listenText("b1l10-l1", "Bu konuda sana katılmıyorum.", ["Bu konuda sana katılmıyorum.", "Bu konuda sana katılıyorum.", "Bu konuya katıldım."], L("katılmıyorum = I don't agree.", "katılmıyorum = لا أوافق.", "katılmıyorum"), "noun-clause") },
    { kind: "exercise", ex: translate({ id: "b1l10-t1", skill: "writing", tag: "noun-clause", source: G("I think you are right.", "أظنّ أنك محق."), accept: ["Haklı olduğunu düşünüyorum", "Bence haklısın", "Senin haklı olduğunu düşünüyorum", "Haklı olduğunuzu düşünüyorum", "Bence haklısınız"], vocab: ["dusunmek"], explain: L("haklı olduğunu düşünüyorum — or simply: Bence haklısın.", "haklı olduğunu düşünüyorum — أو ببساطة: Bence haklısın.", "Haklı olduğunu düşünüyorum.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l10-a1", skill: "writing", tag: "noun-clause", gloss: G("We must find a solution to this problem.", "يجب أن نجد حلًّا لهذه المشكلة."), words: ["Bu", "soruna", "bir", "çözüm", "bulmalıyız"], distractors: ["sorunu"], vocab: ["sorun", "cozum"], explain: L("a solution TO the problem → soruna (-A).", "حلّ للمشكلة ← soruna (‎-A).", "Bu soruna bir çözüm bulmalıyız.") }) },
    { kind: "exercise", ex: matchVocab("b1l10-m1", ["cevre", "kirlilik", "doga", "fikir"], "emoji") },
    { kind: "exercise", ex: typeWord("onemli", "b1l10-tw") },
    { kind: "exercise", ex: speak("b1l10-speak", "Bence ikiniz de haklısınız.", G("In my opinion, you're both right.", "برأيي كلاكما محق."), ["fikir"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 11 · He said that…: reported speech ═══════════════════ */

const messages = {
  tr: "Dün gece annem beni aradı. Önce “Neredesin?” diye sordu. Sinop'ta olduğumu söyledim. Annem çok şaşırdı, çünkü ona haber vermemiştim! Yarın eve dönmemi istedi. Ben de ona söz verdim: “Yarın akşam evde olacağım.” Sonra kardeşim mesaj attı ve annemin bütün gece benden bahsettiğini yazdı. Galiba bir dahaki sefere önce haber vermem gerekiyor!",
  gloss: G(
    "Last night my mother called me. First she asked, “Where are you?” I said that I was in Sinop. My mother was very surprised, because I hadn't told her! She wanted me to come home tomorrow. So I promised her: “I'll be home tomorrow evening.” Then my brother texted me and wrote that my mother had talked about me all night. I think next time I need to let her know first!",
    "اتّصلت بي أمي ليلة أمس. سألت أولًا: «أين أنت؟» فقلتُ إنني في سينوب. تفاجأت أمي كثيرًا لأنني لم أُخبرها! وطلبت أن أعود إلى البيت غدًا. فوعدتُها: «سأكون في البيت مساء الغد». ثم أرسل لي أخي رسالة وكتب أن أمي ظلّت تتحدّث عنّي طوال الليل. أظنّ أنه يجب أن أُخبرها أولًا في المرة القادمة!",
  ),
};

export const reportedLesson: Lesson = {
  id: "b1-reported",
  unit: "b1-u4",
  order: 2,
  emoji: "📞",
  title: L("He Said That…: Reported Speech", "قال إنّ…: الكلام المنقول", "Dolaylı anlatım"),
  subtitle: L("dedi ki · geleceğini söyledi · gelmemi istedi · diye sordu", "dedi ki · geleceğini söyledi · gelmemi istedi · diye sordu", "demek, söylemek, istemek, sormak"),
  objectives: [
    L("Quote with “… dedi” and “dedi ki …”", "النقل الحرفي بـ «… dedi» و«dedi ki …»", "Doğrudan aktarma"),
    L("Report statements and questions: -DIğInI söyledi, … diye sordu", "نقل الأقوال والأسئلة: ‎-DIğInI söyledi و… diye sordu", "Dolaylı aktarma"),
    L("Report requests: -mAmI istedi", "نقل الطلبات: ‎-mAmI istedi", "-mAsInI istemek"),
  ],
  vocab: ["soz", "sormak", "cevap", "anlatmak", "aciklamak", "mesaj", "aramak", "haber-vermek", "rica", "iddia"],
  grammar: ["reported-speech"],
  xp: 55,
  steps: [
    {
      kind: "intro",
      scene: "📱",
      title: L("Mum is calling…", "أمي تتّصل…", "Annem arıyor…"),
      text: L(
        "You went to Sinop without telling anyone. Now the phone is ringing — and later you have to tell your friends what everyone said: Mum asked where I was, she wanted me to come home, my brother wrote that… Reporting speech is everyday Turkish.",
        "ذهبتَ إلى سينوب دون أن تُخبر أحدًا. والآن يرنّ الهاتف، وبعد ذلك عليك أن تحكي لأصدقائك ما قاله الجميع: سألت أمي أين أنا، وطلبت أن أعود، وكتب أخي أنّ… نقل الكلام جزء من التركية اليومية.",
        "Annem aradı, sordu, istedi…",
      ),
    },
    { kind: "vocab", title: L("Communication", "التواصل", "İletişim"), items: ["soz", "sormak", "cevap", "anlatmak", "aciklamak", "mesaj", "aramak", "haber-vermek", "rica", "iddia"] },
    {
      kind: "explain",
      title: L("Quoting: … dedi / dedi ki …", "النقل الحرفي: ‎… dedi / dedi ki …", "… dedi, dedi ki"),
      body: L(
        "The simplest way: quote the words, then **dedi** (said): **“Yarın gelirim” dedi.** (He said, “I’ll come tomorrow.”)\nOr put **dedi ki** first (very common in speech): **Annem dedi ki: “Hemen eve gel!”**\nFor questions and thoughts use **diye** (lit. “saying”): **“Neredesin?” diye sordu.** · **Geç kalırım diye korktum.** (I was afraid I’d be late.)",
        "أبسط طريقة: انقل الكلام ثم **dedi** (قال): **“Yarın gelirim” dedi.** (قال: «سآتي غدًا».)\nأو ضع **dedi ki** أولًا (شائعة جدًّا في الكلام): **Annem dedi ki: “Hemen eve gel!”** (قالت أمي: «تعالَ إلى البيت فورًا!»)\nوللأسئلة والأفكار استخدم **diye** (حرفيًّا «قائلًا»): **“Neredesin?” diye sordu.** (سأل: «أين أنت؟») · **Geç kalırım diye korktum.** (خفتُ أن أتأخّر.)",
        "“…” dedi. Dedi ki: “…”. “…?” diye sordu.",
      ),
      compare: {
        ar: L("«dedi ki» works just like Arabic «قال إنّ»; «diye» is close to «قائلًا». The word order is reversed: the quote comes BEFORE dedi.", "«dedi ki» تعمل مثل «قال إنّ» العربية تمامًا، و«diye» قريبة من «قائلًا». والترتيب معكوس: الكلام المنقول يأتي قبل dedi.", "dedi ki = قال إنّ."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b1l11-f1", skill: "grammar", tag: "reported-speech", sentence: "Öğretmen “Kitabınızı açın” ___ .", gloss: G("The teacher said, “Open your books.”", "قال المعلّم: «افتحوا كتبكم»."), options: ["dedi", "diye", "sordu"], answer: 0, explain: L("Direct quote + dedi.", "اقتباس مباشر + dedi.", "dedi") }) },
    { kind: "exercise", ex: fill({ id: "b1l11-f2", skill: "grammar", tag: "reported-speech", sentence: "Garson “Ne içersiniz?” ___ sordu.", gloss: G("The waiter asked, “What would you like to drink?”", "سأل النادل: «ماذا تشربون؟»"), options: ["diye", "dedi", "ki"], answer: 0, vocab: ["sormak"], explain: L("A quoted question + diye sordu.", "سؤال مقتبس + diye sordu.", "diye sordu") }) },
    {
      kind: "explain",
      title: L("Reporting: -DIğInI söyledi, -mAsInI istedi", "النقل غير المباشر: ‎-DIğInI söyledi و‎-mAsInI istedi", "-DIğInI söyledi, -mAsInI istedi"),
      body: L(
        "**Statements** → noun clause + **söyledi / yazdı / anlattı**:\n“Hastayım.” → **Hasta olduğunu söyledi.** (He said he was ill.)\n“Geleceğim.” → **Geleceğini söyledi.** (He said he would come.)\n**Requests and orders** → **-mA** + possessive + **-(n)I istedi**:\n“Eve dön!” → **Eve dönmemi istedi.** (She wanted me to come home.) · **Gelmeni istiyorum.** (I want you to come.)\n**Questions** → … **diye sordu** or **-Ip -mAdIğInI sordu**: **Gelip gelmeyeceğimi sordu.** (He asked whether I would come.)",
        "**الأقوال** ← جملة اسمية + **söyledi / yazdı / anlattı**:\n«Hastayım.» ← **Hasta olduğunu söyledi.** (قال إنه مريض.)\n«Geleceğim.» ← **Geleceğini söyledi.** (قال إنه سيأتي.)\n**الطلبات والأوامر** ← **-mA** + الملكية + **-(n)I istedi**:\n«Eve dön!» ← **Eve dönmemi istedi.** (طلبت أن أعود إلى البيت.) · **Gelmeni istiyorum.** (أريدك أن تأتي.)\n**الأسئلة** ← … **diye sordu** أو **-Ip -mAdIğInI sordu**: **Gelip gelmeyeceğimi sordu.** (سأل هل سآتي أم لا.)",
        "Söyledi: -DIğInI. İstedi: -mAsInI. Sordu: diye / -Ip -mAdIğInI.",
      ),
      examples: [
        { tr: "Annem eve dönmemi istedi.", gloss: G("My mother wanted me to come home.", "طلبت أمي أن أعود إلى البيت."), parts: [{ t: "Annem ", role: "subject" }, { t: "eve ", role: "object" }, { t: "dön", role: "root" }, { t: "me", role: "suffix" }, { t: "m", role: "suffix" }, { t: "i ", role: "suffix" }, { t: "istedi.", role: "verb" }] },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "b1l11-s1", skill: "grammar", tag: "reported-speech", root: "gel", rootGloss: G("come", "يأتي"), target: G("(she wants) you to come", "(تريد) أن تأتي"), slots: [{ options: ["me", "ma", "dik"], answer: "me", role: R.ma }, { options: ["n", "m", "si"], answer: "n", role: R.poss }, { options: ["i", "ı", "e"], answer: "i", role: R.acc }], explain: L("gel + me + n + i: gelmeni (istiyor).", "gel + me + n + i: gelmeni (istiyor).", "gelmeni") }) },
    { kind: "exercise", ex: choice({ id: "b1l11-c1", skill: "grammar", tag: "reported-speech", prompt: L("Ali: “Yorgunum.” → Report it:", "علي: «Yorgunum.» ← انقلها:", "Ali: “Yorgunum.” →"), options: [{ tr: "Ali yorgun olduğunu söyledi." }, { tr: "Ali yorgun olmasını istedi." }, { tr: "Ali yorgunum söyledi." }], answer: 0, explain: L("A statement → -DIğInI söyledi.", "قول ← ‎-DIğInI söyledi.", "yorgun olduğunu söyledi") }) },
    { kind: "exercise", ex: choice({ id: "b1l11-c2", skill: "grammar", tag: "reported-speech", prompt: L("Doctor: “Dinlenin!” → Report it:", "الطبيب: «Dinlenin!» ← انقلها:", "Doktor: “Dinlenin!” →"), options: [{ tr: "Doktor dinlenmemi istedi." }, { tr: "Doktor dinlendiğimi söyledi." }, { tr: "Doktor dinlen dedi ki istedi." }], answer: 0, explain: L("An order → -mAmI istedi.", "أمر ← ‎-mAmI istedi.", "dinlenmemi istedi") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l11-d1",
        skill: "speaking",
        tag: "reported-speech",
        lines: [
          { speaker: "Deniz", tr: "Selin ne dedi? Gelecek mi?", gloss: G("What did Selin say? Is she coming?", "ماذا قالت سيلين؟ هل ستأتي؟") },
          { speaker: "Sen", tr: "Geleceğini söyledi ama biraz geç kalacakmış.", gloss: G("She said she'd come, but apparently she'll be a bit late.", "قالت إنها ستأتي، لكن يبدو أنها ستتأخّر قليلًا.") },
          { speaker: "Deniz", tr: "Tamam, onu bekleriz.", gloss: G("OK, we'll wait for her.", "حسنًا، سننتظرها.") },
        ],
        gap: 1,
        options: ["Geleceğini söyledi ama biraz geç kalacakmış.", "Gelmemi istedi.", "Geldi mi diye söyledi."],
        answer: 0,
        explain: L("Report her statement: geleceğini söyledi; extra hearsay: kalacakmış.", "انقل قولها: geleceğini söyledi، والخبر المنقول: kalacakmış.", "geleceğini söyledi"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b1l11-r1", skill: "reading", tag: "reported-speech", prompt: P.read, passage: messages, stimulus: { tr: "Annesi neden şaşırdı?" }, options: [{ gloss: G("Because he hadn't told her he was going to Sinop.", "لأنه لم يُخبرها أنه ذهب إلى سينوب.") }, { gloss: G("Because he was ill.", "لأنه كان مريضًا.") }, { gloss: G("Because he called at night.", "لأنه اتّصل ليلًا.") }], answer: 0, vocab: ["haber-vermek"], explain: L("“…çünkü ona haber vermemiştim!”", "«…çünkü ona haber vermemiştim!»", "haber vermemiştim") }) },
    { kind: "exercise", ex: choice({ id: "b1l11-r2", skill: "reading", tag: "reported-speech", prompt: P.read, passage: messages, stimulus: { tr: "Annesi ne istedi?" }, options: [{ gloss: G("that he come home tomorrow", "أن يعود إلى البيت غدًا") }, { gloss: G("that he stay in Sinop", "أن يبقى في سينوب") }, { gloss: G("that he call his brother", "أن يتّصل بأخيه") }], answer: 0, explain: L("“Yarın eve dönmemi istedi.”", "«Yarın eve dönmemi istedi.»", "dönmemi istedi") }) },
    { kind: "exercise", ex: listenText("b1l11-l1", "Bana neden geç kaldığımı sordu.", ["Bana neden geç kaldığımı sordu.", "Bana geç kalmamı istedi.", "Geç kaldım dedi."], L("neden geç kaldığımı sordu = he asked why I was late.", "neden geç kaldığımı sordu = سألني لماذا تأخّرت.", "kaldığımı sordu"), "reported-speech") },
    { kind: "exercise", ex: translate({ id: "b1l11-t1", skill: "writing", tag: "reported-speech", source: G("I want you to come.", "أريدك أن تأتي."), accept: ["Gelmeni istiyorum", "Senin gelmeni istiyorum", "Gelmenizi istiyorum", "Sizin gelmenizi istiyorum"], explain: L("gel + me + n + i istiyorum.", "gel + me + n + i istiyorum.", "Gelmeni istiyorum.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l11-a1", skill: "writing", tag: "reported-speech", gloss: G("I promise, I'll come tomorrow.", "أعدك بأنني سآتي غدًا."), words: ["Söz", "veriyorum", "yarın", "geleceğim"], distractors: ["alıyorum"], vocab: ["soz"], explain: L("söz vermek = to promise.", "söz vermek = يَعِد.", "Söz veriyorum, yarın geleceğim.") }) },
    { kind: "exercise", ex: matchVocab("b1l11-m1", ["sormak", "cevap", "mesaj", "aramak"]) },
    { kind: "exercise", ex: pictureChoice("mesaj", ["soz", "rica", "iddia"], "b1l11-pc") },
    { kind: "exercise", ex: speak("b1l11-speak", "Annem bana dedi ki: “Sana güveniyorum.”", G("My mother said to me: “I trust you.”", "قالت لي أمي: «أنا أثق بك»."), ["anlatmak"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 12 · Linking actions: converbs ═══════════════════ */

const lighthouse = {
  tr: "Sabah erkenden kalkıp bisikletlerimizi aldık. Sahil yolundan yavaş yavaş pedal çevirerek yarımadanın ucuna gittik. Feneri görünce çok heyecanlandık. Fenerin yanında oturup denizi seyrettik. Dönüşte eski cezaevini gezdik; rehber gülerek ilginç hikâyeler anlattı. Yürüdükçe şehri daha çok sevdim. Otele gelir gelmez hemen uyudum.",
  gloss: G(
    "We got up early in the morning and took our bikes. We went to the tip of the peninsula, pedalling slowly along the coast road. When we saw the lighthouse we got very excited. We sat next to the lighthouse and watched the sea. On the way back we visited the old prison; the guide told interesting stories, laughing. The more I walked, the more I loved the city. As soon as I got to the hotel I fell asleep straight away.",
    "استيقظنا باكرًا في الصباح وأخذنا دراجاتنا. وذهبنا إلى طرف شبه الجزيرة ونحن نقود ببطء على الطريق الساحلي. وعندما رأينا المنارة تحمّسنا كثيرًا. جلسنا بجانب المنارة وتأمّلنا البحر. وفي طريق العودة زرنا السجن القديم، وحكى لنا المرشد قصصًا مشوّقة وهو يضحك. وكلما مشيتُ أحببتُ المدينة أكثر. وما إن وصلتُ إلى الفندق حتى نمتُ فورًا.",
  ),
};

export const converbsLesson: Lesson = {
  id: "b1-converbs",
  unit: "b1-u4",
  order: 3,
  emoji: "🚲",
  title: L("Linking Actions: -(y)Ip, -(y)ArAk, -(y)IncA", "ربط الأفعال: ‎-(y)Ip و‎-(y)ArAk و‎-(y)IncA", "Zarf-fiiller"),
  subtitle: L("kalkıp · gülerek · görünce · yürüdükçe · gelir gelmez", "kalkıp · gülerek · görünce · yürüdükçe · gelir gelmez", "-(y)Ip, -(y)ArAk, -(y)IncA, -DIkçA, -Ar -mAz"),
  objectives: [
    L("Join actions with -(y)Ip (and then)", "ربط الأفعال بـ ‎-(y)Ip (ثمّ)", "-(y)Ip"),
    L("Say how / while with -(y)ArAk", "التعبير عن الكيفية والحال بـ ‎-(y)ArAk", "-(y)ArAk"),
    L("Say when / as soon as / the more with -(y)IncA, -Ar -mAz, -DIkçA", "التعبير عن «عندما / ما إن / كلّما» بـ ‎-(y)IncA و‎-Ar -mAz و‎-DIkçA", "-(y)IncA, -Ar -mAz, -DIkçA"),
  ],
  vocab: ["fener", "cezaevi", "yarimada", "bisiklet", "yurumek", "gulmek", "aglamak", "durmadan", "hemen", "yavas-yavas"],
  grammar: ["converbs"],
  xp: 55,
  steps: [
    {
      kind: "intro",
      scene: "🗼",
      title: L("By bike to the lighthouse", "بالدراجة إلى المنارة", "Bisikletle fenere"),
      text: L(
        "Your last day on the Black Sea: a bike ride to the lighthouse at the tip of the Sinop peninsula. To tell the day smoothly — “we got up and took our bikes, pedalling slowly, and when we saw the lighthouse…” — Turkish uses converbs: verb endings that link actions without “and”.",
        "يومك الأخير على البحر الأسود: جولة بالدراجة إلى المنارة في طرف شبه جزيرة سينوب. ولتحكي اليوم بسلاسة — «استيقظنا وأخذنا الدراجات، ونحن نقود ببطء، وعندما رأينا المنارة…» — تستخدم التركية «الأحوال الفعلية»: لواحق تربط الأفعال دون «و».",
        "Zarf-fiillerle akıcı anlatım.",
      ),
    },
    { kind: "vocab", title: L("The last day", "اليوم الأخير", "Son gün"), items: ["fener", "cezaevi", "yarimada", "bisiklet", "yurumek", "gulmek", "aglamak", "durmadan", "hemen", "yavas-yavas"] },
    {
      kind: "explain",
      title: L("And then: -(y)Ip · by/while: -(y)ArAk", "ثمّ: ‎-(y)Ip · بـ / وهو يفعل: ‎-(y)ArAk", "-(y)Ip, -(y)ArAk"),
      body: L(
        "**-(y)Ip** (ıp/ip/up/üp) joins two actions with the same subject and tense — the tense goes only on the last verb:\n**Kalkıp kahvaltı yaptım.** (I got up and had breakfast.) · **Eve gidip uyuyacağım.** (I’ll go home and sleep.)\n**-(y)ArAk** (arak/erek) = by doing / while doing — the manner:\n**Gülerek anlattı.** (She told it laughing.) · **Yürüyerek geldim.** (I came on foot.) · **Çalışarak öğrendim.** (I learned by working.)",
        "**-(y)Ip** ‏(ıp/ip/up/üp) تربط فعلين لهما الفاعل نفسه والزمن نفسه، ويوضع الزمن على الفعل الأخير فقط:\n**Kalkıp kahvaltı yaptım.** (استيقظتُ وتناولتُ الفطور.) · **Eve gidip uyuyacağım.** (سأذهب إلى البيت وأنام.)\n**-(y)ArAk** ‏(arak/erek) = بفعل كذا / وهو يفعل — الكيفية والحال:\n**Gülerek anlattı.** (حكت ذلك وهي تضحك.) · **Yürüyerek geldim.** (جئتُ مشيًا.) · **Çalışarak öğrendim.** (تعلّمتُ بالعمل.)",
        "-(y)Ip: ve sonra. -(y)ArAk: nasıl? (gülerek, yürüyerek).",
      ),
      compare: {
        ar: L("-(y)ArAk is the Arabic الحال: «جاء ضاحكًا» = gülerek geldi; «جئتُ ماشيًا» = yürüyerek geldim. -(y)Ip replaces «و / ثمّ» between two verbs.", "‎-(y)ArAk هي «الحال» في العربية: «جاء ضاحكًا» = gülerek geldi، و«جئتُ ماشيًا» = yürüyerek geldim. أما ‎-(y)Ip فتحلّ محلّ «و / ثمّ» بين فعلين.", "-(y)ArAk = Arapça الحال."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l12-s1", skill: "grammar", tag: "converbs", root: "gül", rootGloss: G("laugh", "يضحك"), target: G("laughing", "ضاحكًا"), slots: [{ options: ["erek", "arak", "üp"], answer: "erek", role: R.arak }], explain: L("Front vowel ü → -erek: gülerek.", "حركة أمامية ü ← ‎-erek: gülerek.", "gülerek") }) },
    { kind: "exercise", ex: fill({ id: "b1l12-f1", skill: "grammar", tag: "converbs", sentence: "Markete ___ ekmek aldım.", gloss: G("I went to the shop and bought bread.", "ذهبتُ إلى البقالة واشتريتُ خبزًا."), options: ["gidip", "giderek", "gidince"], answer: 0, explain: L("Two actions in sequence, same subject → -(y)Ip: gidip.", "فعلان متتاليان والفاعل واحد ← ‎-(y)Ip: gidip.", "gidip") }) },
    { kind: "exercise", ex: fill({ id: "b1l12-f2", skill: "grammar", tag: "converbs", sentence: "Otobüs yoktu, eve ___ döndük.", gloss: G("There was no bus; we went home on foot.", "لم تكن هناك حافلة، فعدنا إلى البيت مشيًا."), options: ["yürüyerek", "yürüyüp", "yürüyünce"], answer: 0, vocab: ["yurumek"], explain: L("How did we go? → -(y)ArAk: yürüyerek.", "كيف عدنا؟ ← ‎-(y)ArAk: yürüyerek.", "yürüyerek") }) },
    {
      kind: "explain",
      title: L("When, as soon as, the more", "عندما، ما إن، كلّما", "-(y)IncA, -Ar -mAz, -DIkçA"),
      body: L(
        "**-(y)IncA** (ınca/ince/unca/ünce) = when / once: **Feneri görünce heyecanlandık.** (When we saw the lighthouse we got excited.) · **Eve gelince ara.** (Call when you get home.)\n**-Ar -mAz** = as soon as: **gelir gelmez** (as soon as he arrives) · **duyar duymaz** · **yatar yatmaz uyudum**\n**-DIkçA** = the more… / whenever: **Okudukça öğreniyorsun.** (The more you read, the more you learn.) · **Gördükçe gülüyorum.**",
        "**-(y)IncA** ‏(ınca/ince/unca/ünce) = عندما / حين: **Feneri görünce heyecanlandık.** (عندما رأينا المنارة تحمّسنا.) · **Eve gelince ara.** (اتّصل عندما تصل إلى البيت.)\n**-Ar -mAz** = ما إن… حتى: **gelir gelmez** (ما إن يصل) · **duyar duymaz** · **yatar yatmaz uyudum** (ما إن استلقيتُ حتى نمت)\n**-DIkçA** = كلّما: **Okudukça öğreniyorsun.** (كلّما قرأتَ تعلّمت.) · **Gördükçe gülüyorum.** (كلّما رأيتُه ضحكت.)",
        "-(y)IncA: -dığında. -Ar -mAz: hemen. -DIkçA: her … -dığında.",
      ),
      table: {
        head: [L("Meaning", "المعنى", "Anlam"), L("görmek", "görmek", "görmek"), L("gelmek", "gelmek", "gelmek"), L("okumak", "okumak", "okumak")],
        rows: [
          ["and then", "görüp", "gelip", "okuyup"],
          ["by / while", "görerek", "gelerek", "okuyarak"],
          ["when", "görünce", "gelince", "okuyunca"],
          ["as soon as", "görür görmez", "gelir gelmez", "okur okumaz"],
          ["the more", "gördükçe", "geldikçe", "okudukça"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l12-s2", skill: "grammar", tag: "converbs", root: "gör", rootGloss: G("see", "يرى"), target: G("when (we) saw", "عندما رأينا"), slots: [{ options: ["ünce", "ince", "ünca"], answer: "ünce", role: R.inca }], explain: L("ö → ü; front → -ünce: görünce.", "ö ← ü، وأمامية ← ‎-ünce: görünce.", "görünce") }) },
    { kind: "exercise", ex: choice({ id: "b1l12-c1", skill: "grammar", tag: "converbs", prompt: L("“As soon as I heard the news, I called you.”", "«ما إن سمعتُ الخبر حتى اتّصلتُ بك.»", "Haberi ___ seni aradım."), options: [{ tr: "Haberi duyar duymaz seni aradım." }, { tr: "Haberi duyarak seni aradım." }, { tr: "Haberi duydukça seni aradım." }], answer: 0, vocab: ["hemen"], explain: L("as soon as → -Ar -mAz: duyar duymaz.", "ما إن ← ‎-Ar -mAz: duyar duymaz.", "duyar duymaz") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l12-d1",
        skill: "speaking",
        tag: "converbs",
        lines: [
          { speaker: "Anne", tr: "Sinop'a varınca beni ara, tamam mı?", gloss: G("Call me when you get to Sinop, OK?", "اتّصل بي عندما تصل إلى سينوب، اتفقنا؟") },
          { speaker: "Sen", tr: "Tamam anne, otele varır varmaz ararım.", gloss: G("OK Mum, I'll call as soon as I get to the hotel.", "حسنًا يا أمي، سأتّصل ما إن أصل إلى الفندق.") },
          { speaker: "Anne", tr: "İyi yolculuklar, canım!", gloss: G("Have a good trip, dear!", "رحلة سعيدة يا عزيزي!") },
        ],
        gap: 1,
        options: ["Tamam anne, otele varır varmaz ararım.", "Otele vararak aradım.", "Otele vardıkça arama."],
        answer: 0,
        explain: L("A promise: as soon as I arrive → varır varmaz.", "وعد: ما إن أصل ← varır varmaz.", "varır varmaz"),
      }),
    },
    {
      kind: "culture",
      emoji: "📚",
      title: L("Sinop’s prison: from jail to museum", "سجن سينوب: من سجن إلى متحف", "Sinop Cezaevi"),
      body: L(
        "The 19th-century Sinop prison held famous writers such as Sabahattin Ali, whose song “Aldırma Gönül” was written there. Today it is a museum, and its walls tell stories of hard lives. The town also has a children’s literature festival — a nice ending for a prison once called “the Bastille of Anatolia”.",
        "ضمّ سجن سينوب الذي بُني في القرن التاسع عشر كتّابًا مشهورين مثل صباح الدين علي، الذي كُتبت أغنيته «Aldırma Gönül» (لا تبالِ يا قلبي) هناك. وهو اليوم متحف تروي جدرانه قصص حياة قاسية. وفي البلدة أيضًا مهرجان لأدب الأطفال — نهاية جميلة لسجن كان يُسمّى «باستيل الأناضول».",
        "Sinop Tarihi Cezaevi, Sabahattin Ali.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l12-r1", skill: "reading", tag: "converbs", prompt: P.read, passage: lighthouse, stimulus: { tr: "Feneri görünce ne hissettiler?" }, options: [{ gloss: G("very excited", "تحمّسوا كثيرًا") }, { gloss: G("tired", "تعبوا") }, { gloss: G("afraid", "خافوا") }], answer: 0, vocab: ["fener"], explain: L("“Feneri görünce çok heyecanlandık.”", "«Feneri görünce çok heyecanlandık.»", "heyecanlandık") }) },
    { kind: "exercise", ex: choice({ id: "b1l12-r2", skill: "reading", tag: "converbs", prompt: P.read, passage: lighthouse, stimulus: { tr: "Rehber hikâyeleri nasıl anlattı?" }, options: [{ gloss: G("laughing", "وهو يضحك") }, { gloss: G("crying", "وهو يبكي") }, { gloss: G("whispering", "هامسًا") }], answer: 0, vocab: ["gulmek"], explain: L("“…rehber gülerek ilginç hikâyeler anlattı.”", "«…rehber gülerek ilginç hikâyeler anlattı.»", "gülerek") }) },
    { kind: "exercise", ex: listenText("b1l12-l1", "Türkçe konuştukça daha kolay geliyor.", ["Türkçe konuştukça daha kolay geliyor.", "Türkçe konuşunca kolay geldi.", "Türkçe konuşarak geldim."], L("konuştukça = the more (I) speak.", "konuştukça = كلّما تكلّمتُ.", "konuştukça"), "converbs") },
    { kind: "exercise", ex: translate({ id: "b1l12-t1", skill: "writing", tag: "converbs", source: G("Call me when you get home.", "اتّصل بي عندما تصل إلى البيت."), accept: ["Eve gelince beni ara", "Eve varınca beni ara", "Eve gidince beni ara", "Eve gelince ara", "Eve varınca ara"], vocab: ["aramak"], explain: L("when you get home → eve gelince / varınca.", "عندما تصل إلى البيت ← eve gelince / varınca.", "Eve gelince beni ara.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l12-a1", skill: "writing", tag: "converbs", gloss: G("We got on our bikes and went to the seaside.", "ركبنا الدراجات وذهبنا إلى الساحل."), words: ["Bisiklete", "binip", "sahile", "gittik"], distractors: ["binerek"], vocab: ["bisiklet"], explain: L("Two actions in sequence → binip … gittik.", "فعلان متتاليان ← binip … gittik.", "Bisiklete binip sahile gittik.") }) },
    { kind: "exercise", ex: matchVocab("b1l12-m1", ["fener", "yarimada", "bisiklet", "cezaevi"], "emoji") },
    { kind: "exercise", ex: typeWord("hemen", "b1l12-tw") },
    { kind: "exercise", ex: speak("b1l12-speak", "Karadeniz'i gördükçe daha çok seviyorum.", G("The more I see the Black Sea, the more I love it.", "كلما رأيتُ البحر الأسود أحببتُه أكثر."), ["yavas-yavas"]) },
  ],
};
