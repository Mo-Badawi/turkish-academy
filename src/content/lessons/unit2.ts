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
  pictureChoice,
  speak,
  suffix,
  translate,
  turkishChoice,
  typeWord,
} from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ Lesson 4 · Introducing yourself ═══════════════════ */

export const introductionsLesson: Lesson = {
  id: "a1-introductions",
  unit: "a1-u2",
  order: 1,
  emoji: "🤝",
  title: L("Introducing Yourself", "التعريف بنفسك", "Kendini Tanıtmak"),
  subtitle: L("Names, jobs and “nice to meet you”", "الأسماء والمهن و«تشرّفت بمعرفتك»", "İsimler, meslekler ve “memnun oldum”"),
  objectives: [
    L("Say your name and ask someone else’s", "قول اسمك والسؤال عن اسم الآخرين", "Adını söylemek ve başkasının adını sormak"),
    L("Say what you do (student, teacher…)", "قول ما تعمله (طالب، معلّم…)", "Mesleğini söylemek"),
    L("Respond politely: “Memnun oldum — Ben de”", "الرد بأدب: «Memnun oldum — Ben de»", "Kibarca karşılık vermek"),
  ],
  vocab: ["ad", "isim", "memnun-oldum", "ben-de", "ogrenci", "ogretmen", "doktor", "muhendis", "ben"],
  grammar: ["to-be"],
  xp: 25,
  steps: [
    {
      kind: "intro",
      scene: "🎈",
      title: L("A balloon ride in Cappadocia", "رحلة منطاد في كابادوكيا", "Kapadokya'da balon turu"),
      text: L(
        "Before sunrise in Göreme, you share a hot-air balloon basket with strangers from all over Türkiye. Time to introduce yourself!",
        "قبل شروق الشمس في غوريمه تتشارك سلة منطاد مع غرباء من كل أنحاء تركيا. حان وقت التعريف بنفسك!",
        "Göreme'de gün doğmadan önce balon sepetini yabancılarla paylaşıyorsun. Kendini tanıtma zamanı!",
      ),
    },
    {
      kind: "dialogue",
      title: L("In the balloon basket", "في سلة المنطاد", "Balon sepetinde"),
      lines: [
        { speaker: "Zeynep", tr: "Merhaba! Benim adım Zeynep. Senin adın ne?", gloss: G("Hello! My name is Zeynep. What's your name?", "مرحبًا! اسمي زينب. ما اسمك؟") },
        { speaker: "Omar", tr: "Merhaba Zeynep! Benim adım Omar.", gloss: G("Hello Zeynep! My name is Omar.", "مرحبًا زينب! اسمي عمر.") },
        { speaker: "Zeynep", tr: "Memnun oldum, Omar.", gloss: G("Nice to meet you, Omar.", "تشرّفت بمعرفتك يا عمر.") },
        { speaker: "Omar", tr: "Ben de memnun oldum. Ben öğrenciyim.", gloss: G("Nice to meet you too. I'm a student.", "وأنا أيضًا تشرّفت. أنا طالب.") },
      ],
    },
    {
      kind: "explain",
      title: L("“My name is…” — Benim adım…", "«اسمي…» — Benim adım…", "Benim adım…"),
      body: L(
        "**ad** = name. Add **-ım** and it becomes **adım** = “my name”. **Benim** (“my”) is optional but common.\nThere is no word for “is”: **Benim adım Omar** = “My name (is) Omar”.\nTo ask: **Adın ne?** (informal, “your name what?”) · **Adınız ne?** (polite).",
        "**ad** = اسم. أضف **-ım** فتصبح **adım** = «اسمي». كلمة **Benim** («لي/ـي») اختيارية لكنها شائعة.\nلا توجد كلمة لـ«يكون»: **Benim adım Omar** = «اسمي عمر».\nللسؤال: **Adın ne?** (غير رسمي) · **Adınız ne?** (رسمي).",
        "**ad + ım = adım**. Soru: **Adın ne?** / **Adınız ne?**",
      ),
      examples: [
        { tr: "Benim adım Leyla.", gloss: G("My name is Leyla.", "اسمي ليلى."), parts: [{ t: "Benim ", role: "subject" }, { t: "ad", role: "root" }, { t: "ım", role: "suffix" }, { t: " Leyla.", role: "object" }] },
        { tr: "Adınız ne?", gloss: G("What is your name? (polite)", "ما اسم حضرتك؟"), parts: [{ t: "Ad", role: "root" }, { t: "ınız", role: "suffix" }, { t: " ne?", role: "q" }] },
      ],
      compare: {
        ar: L(
          "Very close to Arabic! “Adım” works like “اسمي”: a suffix marks “my” (ad-ım ≈ اسم-ي), and no verb “to be” is needed, just like a nominal sentence (جملة اسمية).",
          "قريبة جدًّا من العربية! «adım» تعمل مثل «اسمي»: لاحقة تدل على الملكية (ad-ım ≈ اسم-ي)، ولا حاجة لفعل «يكون» تمامًا كالجملة الاسمية.",
          "Arapçadaki “اسمي” yapısına benzer.",
        ),
        en: L(
          "English needs “is”; Turkish doesn’t. And “my” is a suffix on the noun, not a separate word in front of it (benim is just extra emphasis).",
          "الإنجليزية تحتاج «is» أما التركية فلا.",
          "İngilizcedeki “is” Türkçede yoktur.",
        ),
      },
    },
    { kind: "vocab", title: L("Jobs & people", "المهن والناس", "Meslekler"), items: ["ogrenci", "ogretmen", "doktor", "muhendis", "memnun-oldum", "ben-de"] },
    {
      kind: "exercise",
      ex: fill({
        id: "l4-f1",
        skill: "grammar",
        tag: "to-be",
        sentence: "Benim ___ Ali.",
        gloss: G("My name is Ali.", "اسمي علي."),
        options: ["adım", "adın", "ad"],
        answer: 0,
        explain: L("“adım” = my name (ad + ım). “adın” = your name.", "«adım» = اسمي (ad + ım)، و«adın» = اسمك.", "adım = benim adım"),
      }),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l4-ask-polite",
        skill: "grammar",
        tag: "greetings",
        prompt: L("Ask an older woman her name politely.", "اسأل سيدة أكبر سنًّا عن اسمها بأدب.", "Yaşlı bir hanımefendiye adını kibarca sor."),
        stimulus: { emoji: "👵" },
        options: [{ tr: "Adınız ne?" }, { tr: "Adın ne?" }, { tr: "Adım ne?" }],
        answer: 0,
        explain: L("“Adınız ne?” uses the polite -ınız. “Adım ne?” would mean “What is my name?”", "«Adınız ne?» تستخدم ‎-ınız المهذبة، أما «Adım ne?» فتعني «ما اسمي؟».", "Kibar biçim: Adınız ne?"),
      }),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l4-d1",
        skill: "speaking",
        tag: "greetings",
        lines: [
          { speaker: "Zeynep", tr: "Memnun oldum.", gloss: G("Nice to meet you.", "تشرّفت بمعرفتك.") },
          { speaker: "Sen", tr: "Ben de memnun oldum.", gloss: G("Nice to meet you too.", "وأنا أيضًا تشرّفت.") },
        ],
        gap: 1,
        options: ["Ben de memnun oldum.", "Hoş bulduk.", "Benim adın ne?"],
        answer: 0,
        vocab: ["ben-de", "memnun-oldum"],
        explain: L("“Ben de” = me too. “Ben de memnun oldum” = nice to meet you too.", "«Ben de» = وأنا أيضًا.", "Ben de memnun oldum."),
      }),
    },
    { kind: "exercise", ex: pictureChoice("ogretmen", ["doktor", "ogrenci", "muhendis"]) },
    {
      kind: "explain",
      title: L("“I am a student” — Öğrenciyim", "«أنا طالب» — Öğrenciyim", "Öğrenciyim"),
      body: L(
        "To say “I am a …”, add **-(y)ım / -(y)im / -(y)um / -(y)üm** to the noun, following 4-way vowel harmony. After a vowel, a buffer **y** is added.\n**öğrenci → öğrenciyim** · **doktor → doktorum** · **öğretmen → öğretmenim** · **mühendis → mühendisim**\nYou’ll learn the full pattern for all persons in the next lesson.",
        "لقول «أنا …» أضف **-(y)ım / -(y)im / -(y)um / -(y)üm** إلى الاسم حسب التوافق الصوتي الرباعي. وبعد الحرف المتحرك يُضاف **y** كحرف وصل.\n**öğrenci ← öğrenciyim** · **doktor ← doktorum** · **öğretmen ← öğretmenim**\nستتعلم النمط الكامل في الدرس التالي.",
        "“Ben … -(y)Im”: öğrenciyim, doktorum, öğretmenim.",
      ),
      examples: [
        { tr: "Öğrenciyim.", gloss: G("I am a student.", "أنا طالب."), parts: [{ t: "öğrenci", role: "root" }, { t: "y", role: "buffer" }, { t: "im", role: "suffix" }] },
        { tr: "Doktorum.", gloss: G("I am a doctor.", "أنا طبيب."), parts: [{ t: "doktor", role: "root" }, { t: "um", role: "suffix" }] },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "l4-s1", skill: "grammar", tag: "to-be", root: "öğretmen", rootGloss: G("teacher", "معلّم"), target: G("I am a teacher", "أنا معلّم"), slots: [{ options: ["im", "ım", "um"], answer: "im", role: ROLE.person }], explain: L("Last vowel e → 4-way harmony gives -im: öğretmenim.", "آخر حركة e ← ‎-im: öğretmenim.", "öğretmen + im") }) },
    { kind: "exercise", ex: arrange({ id: "l4-a1", skill: "writing", tag: "to-be", gloss: G("My name is Elif. I'm a doctor.", "اسمي إليف. أنا طبيبة."), words: ["Benim", "adım", "Elif.", "Doktorum."], distractors: ["adın"], explain: L("Benim adım Elif. = My name is Elif. Doktorum. = I'm a doctor.", "Benim adım Elif = اسمي إليف. Doktorum = أنا طبيبة.", "Benim adım Elif. Doktorum.") }) },
    { kind: "exercise", ex: translate({ id: "l4-t1", skill: "writing", tag: "greetings", source: G("Nice to meet you.", "تشرّفت بمعرفتك."), accept: ["Memnun oldum"], vocab: ["memnun-oldum"], explain: L("“Memnun oldum” = I am pleased (to meet you).", "«Memnun oldum» = سُررت / تشرّفت.", "Memnun oldum.") }) },
    { kind: "exercise", ex: listenText("l4-l1", "Benim adım Selin.", ["Benim adım Selin.", "Senin adın Selin.", "Adınız ne?"], L("“Benim adım Selin” = My name is Selin.", "«Benim adım Selin» = اسمي سيلين.", "Benim adım Selin."), "to-be") },
    { kind: "exercise", ex: speak("l4-speak", "Merhaba, benim adım … Memnun oldum.", G("Hello, my name is … Nice to meet you.", "مرحبًا، اسمي … تشرّفت بمعرفتك."), ["ad", "memnun-oldum"]) },
  ],
};

/* ═══════════════════ Lesson 5 · Personal pronouns & “to be” ═══════════════════ */

export const pronounsLesson: Lesson = {
  id: "a1-pronouns",
  unit: "a1-u2",
  order: 2,
  emoji: "👥",
  title: L("Pronouns & “To Be”", "الضمائر و«الكينونة»", "Zamirler ve Ek Fiil"),
  subtitle: L("I am, you are, we are…", "أنا، أنت، نحن…", "Ben, sen, o…"),
  objectives: [
    L("Use the six personal pronouns: ben, sen, o, biz, siz, onlar", "استخدام الضمائر الستة: ben وsen وo وbiz وsiz وonlar", "Altı kişi zamirini kullanmak"),
    L("Attach the personal “to be” endings to nouns and adjectives", "إلحاق لواحق الكينونة بالأسماء والصفات", "Ek fiili isim ve sıfatlara eklemek"),
    L("Make negative sentences with “değil”", "صياغة النفي باستخدام «değil»", "“değil” ile olumsuz cümle kurmak"),
  ],
  vocab: ["ben", "sen", "o", "biz", "siz", "onlar", "degil", "arkadas", "turk", "iyi"],
  grammar: ["personal-pronouns", "to-be"],
  xp: 30,
  steps: [
    {
      kind: "intro",
      scene: "🏜️",
      title: L("Who is who?", "من هو من؟", "Kim kim?"),
      text: L(
        "In the fairy-chimney valleys you meet a group of travellers. To talk about them — and yourself — you need pronouns and the little endings that mean “am / is / are”.",
        "في وديان المداخن الخيالية تلتقي مجموعة من المسافرين. وللحديث عنهم وعن نفسك تحتاج إلى الضمائر واللواحق الصغيرة التي تعني «يكون».",
        "Peri bacalarında gezginlerle tanışıyorsun. Onlardan bahsetmek için zamirlere ihtiyacın var.",
      ),
    },
    { kind: "vocab", title: L("The six pronouns", "الضمائر الستة", "Altı zamir"), items: ["ben", "sen", "o", "biz", "siz", "onlar"] },
    {
      kind: "explain",
      title: L("Pronouns", "الضمائر", "Kişi zamirleri"),
      body: L(
        "**o** means he, she **and** it — Turkish has no grammatical gender.\n**sen** = you (one person, informal). **siz** = you (plural) **or** polite “you” to one person.\nPronouns are often dropped, because the verb or noun ending already shows who is meant.",
        "**o** تعني هو وهي **و**الشيء أيضًا، فلا تذكير ولا تأنيث في التركية.\n**sen** = أنتَ/أنتِ (شخص واحد، غير رسمي). **siz** = أنتم **أو** «حضرتك» لشخص واحد.\nكثيرًا ما تُحذف الضمائر لأن اللاحقة تدل على الشخص.",
        "**o** cinsiyet belirtmez. **siz** hem çoğul hem de kibar tekildir.",
      ),
      table: {
        head: [L("Turkish", "التركية", "Türkçe"), L("English", "الإنجليزية", "İngilizce"), L("Arabic", "العربية", "Arapça")],
        rows: [
          ["ben", "I", "أنا"],
          ["sen", "you (sg.)", "أنتَ / أنتِ"],
          ["o", "he / she / it", "هو / هي"],
          ["biz", "we", "نحن"],
          ["siz", "you (pl. / polite)", "أنتم / حضرتك"],
          ["onlar", "they", "هم / هنّ"],
        ],
      },
      compare: {
        ar: L(
          "Arabic has separate masculine/feminine forms (أنتَ/أنتِ، هو/هي) and duals (أنتما، هما). Turkish has none of these: one “sen”, one “o”, no dual.",
          "في العربية صيغ للمذكر والمؤنث (أنتَ/أنتِ، هو/هي) وللمثنى (أنتما، هما). أما التركية فلا شيء من ذلك: «sen» واحدة و«o» واحدة ولا مثنى.",
          "Türkçede cinsiyet ve ikil yoktur.",
        ),
        en: L("“o” covers he, she and it. “siz” is like French “vous”: plural or polite.", "«o» تشمل he وshe وit.", "“o” = he/she/it."),
      },
    },
    { kind: "exercise", ex: matchVocab("l5-m1", ["ben", "sen", "biz", "onlar"]) },
    {
      kind: "exercise",
      ex: choice({
        id: "l5-o",
        skill: "grammar",
        tag: "pronouns",
        prompt: L("“O doktor.” Who could this be about?", "«O doktor.» عمّن قد تتحدث هذه الجملة؟", "“O doktor.” Bu cümle kim hakkında olabilir?"),
        stimulus: { tr: "O doktor.", audio: true },
        options: [
          { text: L("A man or a woman", "رجل أو امرأة", "Bir kadın veya erkek") },
          { text: L("Only a man", "رجل فقط", "Sadece bir erkek") },
          { text: L("Only a woman", "امرأة فقط", "Sadece bir kadın") },
        ],
        answer: 0,
        explain: L("“o” = he or she. Gender is clear only from context.", "«o» = هو أو هي، والسياق وحده يحدد الجنس.", "“o” cinsiyetsizdir."),
      }),
    },
    {
      kind: "explain",
      title: L("“To be” endings", "لواحق الكينونة", "Ek fiil (-im, -sin…)"),
      body: L(
        "“Am / is / are” is a suffix in Turkish. It follows **4-way harmony** (i / ı / u / ü) and gets a buffer **y** after a vowel in the “I” and “we” forms.\nThe “he/she” form usually has **no ending** at all: **O öğrenci.** = He/She is a student.",
        "«يكون» في التركية لاحقة. تتبع **التوافق الرباعي** (i / ı / u / ü) ويُضاف حرف الوصل **y** بعد الحرف المتحرك في صيغتي «أنا» و«نحن».\nصيغة «هو/هي» غالبًا **بلا لاحقة**: **O öğrenci.** = هو طالب.",
        "Ek fiil dört yönlü uyuma uyar; ünlüden sonra “ben” ve “biz” için “y” kaynaştırma harfi gelir.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("öğrenci (student)", "öğrenci (طالب)", "öğrenci"), L("doktor (doctor)", "doktor (طبيب)", "doktor"), L("Türk (Turkish)", "Türk (تركي)", "Türk")],
        rows: [
          ["ben", "öğrenciyim", "doktorum", "Türküm"],
          ["sen", "öğrencisin", "doktorsun", "Türksün"],
          ["o", "öğrenci", "doktor", "Türk"],
          ["biz", "öğrenciyiz", "doktoruz", "Türküz"],
          ["siz", "öğrencisiniz", "doktorsunuz", "Türksünüz"],
          ["onlar", "öğrenci(ler)", "doktor(lar)", "Türk(ler)"],
        ],
      },
      compare: {
        ar: L(
          "Arabic nominal sentences also have no present “to be” (أنا طالب). Turkish adds a personal ending to the noun instead: Ben öğrenci-yim — literally “I student-am”.",
          "الجملة الاسمية في العربية أيضًا بلا فعل «يكون» في الحاضر (أنا طالب). أما التركية فتضيف لاحقة شخصية إلى الاسم: Ben öğrenci-yim، أي حرفيًّا «أنا طالب-أكون».",
          "Arapçada “أنا طالب” denir; Türkçede isme ek gelir.",
        ),
        en: L("Instead of a separate word (am / are), the ending sits at the end of the noun: doktor-um = I am a doctor.", "بدلًا من كلمة منفصلة (am/are) تأتي اللاحقة في آخر الاسم.", "“am/are” yerine ek kullanılır."),
      },
    },
    {
      kind: "suffixDemo",
      title: L("Building “we are students”", "بناء «نحن طلاب»", "“Öğrenciyiz” kelimesini kuralım"),
      root: "öğrenci",
      rootGloss: G("student", "طالب"),
      steps: [
        { suffix: "y", gloss: G("(buffer)", "(حرف وصل)"), note: L("buffer y: öğrenci ends in a vowel", "حرف الوصل y لأن الكلمة تنتهي بحركة", "kaynaştırma harfi y") },
        { suffix: "iz", gloss: G("we are students", "نحن طلاب"), note: L("“we are” — last vowel i → -iz", "«نحن» — آخر حركة i ← ‎-iz", "biz → -iz") },
      ],
    },
    { kind: "exercise", ex: suffix({ id: "l5-s1", skill: "grammar", tag: "to-be", root: "Türk", rootGloss: G("Turkish (person)", "تركي"), target: G("I am Turkish", "أنا تركي"), slots: [{ options: ["üm", "um", "im", "ım"], answer: "üm", role: ROLE.person }], explain: L("Last vowel ü → -üm: Türküm.", "آخر حركة ü ← ‎-üm: Türküm.", "Türk + üm") }) },
    {
      kind: "exercise",
      ex: fill({
        id: "l5-f1",
        skill: "grammar",
        tag: "to-be",
        sentence: "Biz arkadaş___.",
        gloss: G("We are friends.", "نحن أصدقاء."),
        options: ["ız", "iz", "sınız"],
        answer: 0,
        vocab: ["arkadas", "biz"],
        explain: L("arkadaş: last vowel a → 4-way harmony ı → -ız. “-sınız” would be “you (pl.) are”.", "arkadaş: آخر حركة a ← ‎-ız. أما ‎-sınız فهي لـ«أنتم».", "arkadaş → arkadaşız"),
      }),
    },
    {
      kind: "exercise",
      ex: fill({
        id: "l5-f2",
        skill: "grammar",
        tag: "to-be",
        sentence: "Sen doktor ___ ?",
        gloss: G("Are you a doctor?", "هل أنت طبيب؟"),
        options: ["musun", "misin", "müsün"],
        answer: 0,
        explain: L("Question particle + “you” ending: doktor (o) → mu + sun = musun. You’ll practise this more in Unit 3.", "أداة الاستفهام مع لاحقة «أنت»: doktor (o) ← mu + sun = musun.", "doktor musun?"),
      }),
    },
    {
      kind: "explain",
      title: L("Negative: değil", "النفي: değil", "Olumsuz: değil"),
      body: L(
        "To say “not”, put **değil** after the noun and attach the personal ending to **değil**:\n**Ben doktor değilim.** = I am not a doctor.\n**O Türk değil.** = He/She is not Turkish.",
        "للنفي ضع **değil** بعد الاسم وألحق لاحقة الشخص بـ**değil** نفسها:\n**Ben doktor değilim.** = أنا لست طبيبًا.\n**O Türk değil.** = هو/هي ليس تركيًّا.",
        "Olumsuzda kişi eki “değil”e gelir: doktor değilim.",
      ),
      examples: [
        { tr: "Ben öğretmen değilim.", gloss: G("I am not a teacher.", "أنا لست معلّمًا."), parts: [{ t: "Ben ", role: "subject" }, { t: "öğretmen ", role: "object" }, { t: "değil", role: "root" }, { t: "im", role: "suffix" }] },
        { tr: "Biz Türk değiliz.", gloss: G("We are not Turkish.", "نحن لسنا أتراكًا.") },
      ],
      compare: {
        ar: L("“değil” works much like Arabic “ليس” — and like ليس/لستُ/لسنا it carries the person: değil-im, değil-iz.", "«değil» تعمل مثل «ليس» في العربية، وكما تتصرف ليس/لستُ/لسنا تحمل لاحقة الشخص: değil-im وdeğil-iz.", "“değil” Arapçadaki “ليس” gibidir."),
      },
    },
    { kind: "exercise", ex: arrange({ id: "l5-a1", skill: "writing", tag: "negation", gloss: G("I am not a doctor.", "أنا لست طبيبًا."), words: ["Ben", "doktor", "değilim"], distractors: ["doktorum"], explain: L("Negative: noun + değil + personal ending → doktor değilim.", "النفي: الاسم + değil + لاحقة الشخص.", "Ben doktor değilim.") }) },
    { kind: "exercise", ex: translate({ id: "l5-t1", skill: "writing", tag: "to-be", source: G("I am a student.", "أنا طالب."), accept: ["Ben öğrenciyim", "Öğrenciyim"], vocab: ["ogrenci"], explain: L("öğrenci ends in a vowel → buffer y + -im: (Ben) öğrenciyim.", "öğrenci تنتهي بحركة ← y + ‎-im: (Ben) öğrenciyim.", "Ben öğrenciyim.") }) },
    { kind: "exercise", ex: turkishChoice("siz", ["sen", "onlar", "biz"]) },
    { kind: "exercise", ex: listenText("l5-l1", "Onlar öğretmen.", ["Onlar öğretmen.", "Biz öğretmeniz.", "O öğretmen değil."], L("“Onlar öğretmen” = They are teachers. (Plural -ler is optional after “onlar”.)", "«Onlar öğretmen» = هم معلّمون.", "Onlar öğretmen."), "pronouns") },
    { kind: "exercise", ex: speak("l5-speak", "Biz öğrenciyiz. Siz öğretmensiniz.", G("We are students. You are teachers.", "نحن طلاب. أنتم معلّمون."), ["biz", "siz"]) },
  ],
};

/* ═══════════════════ Lesson 6 · Numbers ═══════════════════ */

export const numbersLesson: Lesson = {
  id: "a1-numbers",
  unit: "a1-u2",
  order: 3,
  emoji: "🔢",
  title: L("Numbers & Prices", "الأرقام والأسعار", "Sayılar ve Fiyatlar"),
  subtitle: L("Count, pay and tell your age", "العدّ والدفع وقول عمرك", "Saymak, ödemek, yaşını söylemek"),
  objectives: [
    L("Count from 0 to 1000", "العد من 0 إلى 1000", "0'dan 1000'e kadar saymak"),
    L("Use a singular noun after numbers (iki çay)", "استخدام المفرد بعد الأعداد (iki çay)", "Sayılardan sonra tekil isim kullanmak"),
    L("Ask and understand prices and ages", "السؤال عن الأسعار والأعمار وفهمها", "Fiyat ve yaş sormak"),
  ],
  vocab: ["bir", "iki", "uc", "dort", "bes", "alti", "yedi", "sekiz", "dokuz", "on", "yirmi", "otuz", "kirk", "elli", "yuz", "bin", "lira", "kac", "ne-kadar", "yas"],
  grammar: ["numbers"],
  xp: 30,
  steps: [
    {
      kind: "intro",
      scene: "🏺",
      title: L("At the pottery market in Avanos", "في سوق الفخار في أفانوس", "Avanos çömlek pazarında"),
      text: L(
        "Avanos is famous for its red-clay pottery. To buy a souvenir you need numbers, prices — and a little bargaining.",
        "تشتهر أفانوس بفخارها الأحمر. ولشراء تذكار تحتاج إلى الأرقام والأسعار وقليل من المساومة.",
        "Avanos kırmızı çömlekleriyle ünlüdür. Hediyelik almak için sayılara ihtiyacın var.",
      ),
    },
    { kind: "vocab", title: L("0 – 10", "من 0 إلى 10", "0 – 10"), items: ["bir", "iki", "uc", "dort", "bes", "alti", "yedi", "sekiz", "dokuz", "on"] },
    { kind: "exercise", ex: matchVocab("l6-m1", ["uc", "bes", "yedi", "dokuz"]) },
    { kind: "exercise", ex: listenWord("alti", ["yedi", "iki", "sekiz"]) },
    { kind: "vocab", title: L("Tens, hundred, thousand", "العشرات والمئة والألف", "Onlar, yüz, bin"), items: ["yirmi", "otuz", "kirk", "elli", "yuz", "bin"] },
    {
      kind: "explain",
      title: L("Big numbers are simple addition", "الأعداد الكبيرة مجرد جمع", "Büyük sayılar toplama gibidir"),
      body: L(
        "Say the tens first, then the units — like building blocks:\n**on bir** (10+1) = 11 · **yirmi beş** = 25 · **kırk iki** = 42\n**yüz** = 100 (not “bir yüz”), **iki yüz** = 200, **bin** = 1000, **iki bin yirmi altı** = 2026.",
        "قل العشرات أولًا ثم الآحاد، كقطع البناء:\n**on bir** (10+1) = 11 · **yirmi beş** = 25 · **kırk iki** = 42\n**yüz** = 100 (وليس «bir yüz»)، **iki yüz** = 200، **bin** = 1000، **iki bin yirmi altı** = 2026.",
        "Önce onlar, sonra birler: yirmi beş, kırk iki. 100 = yüz, 1000 = bin.",
      ),
      examples: [
        { tr: "on yedi", gloss: G("17", "17") },
        { tr: "otuz dört", gloss: G("34", "34") },
        { tr: "yüz elli", gloss: G("150", "150") },
      ],
      compare: {
        ar: L(
          "Arabic says units before tens (خمسة وعشرون). Turkish always says tens first, with no “and”: yirmi beş = “twenty five”.",
          "العربية تقدّم الآحاد على العشرات (خمسة وعشرون)، أما التركية فتقدّم العشرات دائمًا وبدون «و»: yirmi beş = «عشرون خمسة».",
          "Arapçada birler önce gelir; Türkçede onlar önce gelir.",
        ),
        en: L("Same order as English “twenty-five”, and 11–19 are perfectly regular: on bir, on iki…", "نفس ترتيب الإنجليزية.", "İngilizceyle aynı sıra."),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "l6-45",
        skill: "vocabulary",
        tag: "numbers",
        prompt: L("How do you say 45?", "كيف تقول 45؟", "45 nasıl söylenir?"),
        stimulus: { emoji: "45" },
        options: [{ tr: "kırk beş" }, { tr: "beş kırk" }, { tr: "dört beş" }, { tr: "elli dört" }],
        answer: 0,
        explain: L("Tens first: kırk (40) + beş (5) = kırk beş.", "العشرات أولًا: kırk (40) + beş (5) = kırk beş.", "kırk + beş"),
      }),
    },
    { kind: "exercise", ex: listenText("l6-l17", "on yedi", ["on yedi", "yetmiş", "yedi"], L("“on yedi” = 10 + 7 = 17. “yetmiş” = 70.", "«on yedi» = 10 + 7 = 17، و«yetmiş» = 70.", "on yedi = 17"), "numbers") },
    {
      kind: "explain",
      title: L("After a number: always singular!", "بعد العدد: المفرد دائمًا!", "Sayıdan sonra tekil!"),
      body: L(
        "When you count things, the noun stays **singular**. The number already tells you there are many.\n**iki çay** (two teas) — ✗ iki çaylar\n**üç kitap** (three books) — ✗ üç kitaplar",
        "عند العدّ يبقى الاسم **مفردًا**، فالعدد نفسه يدلّ على الكثرة.\n**iki çay** (شايان) — ✗ iki çaylar\n**üç kitap** (ثلاثة كتب) — ✗ üç kitaplar",
        "Sayıdan sonra isim tekil kalır: iki çay, üç kitap.",
      ),
      compare: {
        ar: L(
          "Arabic changes the counted noun (ثلاثة كتب، أحد عشر كتابًا، مئة كتاب). Turkish is much simpler: always the singular, whatever the number.",
          "العربية تغيّر المعدود (ثلاثة كتب، أحد عشر كتابًا، مئة كتاب). أما التركية فأبسط بكثير: المفرد دائمًا مهما كان العدد.",
          "Arapçadaki temyiz kuralları Türkçede yoktur.",
        ),
        en: L("Unlike English “three books”, Turkish says “three book”.", "على عكس الإنجليزية.", "İngilizcenin aksine."),
      },
    },
    {
      kind: "exercise",
      ex: fill({
        id: "l6-f1",
        skill: "grammar",
        tag: "numbers",
        sentence: "İki ___ , lütfen.",
        gloss: G("Two teas, please.", "شايان من فضلك."),
        options: ["çay", "çaylar", "çayı"],
        answer: 0,
        vocab: ["cay", "iki"],
        explain: L("After a number the noun stays singular: iki çay.", "بعد العدد يبقى الاسم مفردًا: iki çay.", "iki çay"),
      }),
    },
    {
      kind: "dialogue",
      title: L("How much is it?", "بكم هذا؟", "Ne kadar?"),
      lines: [
        { speaker: "Sen", tr: "Affedersiniz, bu vazo ne kadar?", gloss: G("Excuse me, how much is this vase?", "عفوًا، بكم هذه المزهرية؟") },
        { speaker: "Satıcı", tr: "Üç yüz lira.", gloss: G("Three hundred lira.", "ثلاثمئة ليرة.") },
        { speaker: "Sen", tr: "Çok pahalı! İki yüz elli olur mu?", gloss: G("Too expensive! How about 250?", "غالية جدًّا! هل تصبح بمئتين وخمسين؟") },
        { speaker: "Satıcı", tr: "Tamam, iki yüz yetmiş.", gloss: G("Okay, 270.", "حسنًا، مئتان وسبعون.") },
      ],
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "l6-d1",
        skill: "listening",
        tag: "numbers",
        lines: [
          { speaker: "Sen", tr: "Simit ne kadar?", gloss: G("How much is the simit?", "بكم السميت؟") },
          { speaker: "Satıcı", tr: "On beş lira.", gloss: G("Fifteen lira.", "خمس عشرة ليرة.") },
        ],
        gap: 0,
        options: ["Simit ne kadar?", "Simit nerede?", "Simit kim?"],
        answer: 0,
        vocab: ["ne-kadar", "simit"],
        explain: L("“Ne kadar?” asks the price. “Nerede?” = where, “kim?” = who.", "«Ne kadar?» للسؤال عن السعر. «Nerede?» = أين، «kim?» = من.", "Fiyat için “ne kadar?”"),
      }),
    },
    {
      kind: "explain",
      title: L("How old are you?", "كم عمرك؟", "Kaç yaşındasın?"),
      body: L(
        "**Kaç yaşındasın?** = How old are you? (literally “at how many years are you?”)\nAnswer with the number + **yaşındayım**: **Yirmi iki yaşındayım.** = I am 22.\nPolite: **Kaç yaşındasınız?**",
        "**Kaç yaşındasın?** = كم عمرك؟ (حرفيًّا: في كم سنة أنت؟)\nالإجابة: العدد + **yaşındayım**: **Yirmi iki yaşındayım.** = عمري 22 سنة.\nبأدب: **Kaç yaşındasınız?**",
        "Kaç yaşındasın? — Yirmi iki yaşındayım.",
      ),
      examples: [{ tr: "Otuz yaşındayım.", gloss: G("I am thirty years old.", "عمري ثلاثون سنة.") }],
    },
    { kind: "exercise", ex: arrange({ id: "l6-a1", skill: "writing", tag: "numbers", gloss: G("I am twenty-five years old.", "عمري خمس وعشرون سنة."), words: ["Yirmi", "beş", "yaşındayım"], distractors: ["on", "kaç"],explain: L("Tens first (yirmi), then units (beş), then yaşındayım.", "العشرات أولًا (yirmi) ثم الآحاد (beş) ثم yaşındayım.", "Yirmi beş yaşındayım.") }) },
    { kind: "exercise", ex: translate({ id: "l6-t1", skill: "writing", tag: "numbers", source: G("three teas", "ثلاثة أكواب شاي"), accept: ["üç çay"], vocab: ["uc", "cay"], explain: L("Number + singular noun: üç çay.", "العدد + الاسم المفرد: üç çay.", "üç çay") }) },
    { kind: "exercise", ex: typeWord("sekiz", "l6-tw8") },
    { kind: "exercise", ex: speak("l6-speak", "Bu ne kadar? Yüz elli lira.", G("How much is this? 150 lira.", "بكم هذا؟ مئة وخمسون ليرة."), ["ne-kadar", "yuz", "elli", "lira"]) },
  ],
};

void match;
void meaningChoice;
void pictureChoice;
