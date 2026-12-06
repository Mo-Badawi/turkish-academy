/**
 * A2 · Unit 4 · Eskişehir — Past events, abilities, memories.
 * The definite past -DI, ability -(y)Abil / inability -(y)AmA,
 * and the past of "to be" -(y)DI, vardı / yoktu, -ken.
 */
import { L, G, P, ROLE, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ A2 · Lesson 10 · Yesterday: the past tense ═══════════════════ */

const weekendPast = {
  tr: "Geçen hafta sonu Eskişehir'e gittim. Trenle gittim, yolculuk sadece bir buçuk saat sürdü. Cumartesi Odunpazarı'nı gezdim ve çok fotoğraf çektim. Öğlen çiğ börek yedim. Akşam Porsuk Çayı'nda gondola bindik. Pazar günü bir müzeye gittim ama fotoğraf makinemi trende unuttum! Neyse ki istasyonda buldum.",
  gloss: G(
    "Last weekend I went to Eskişehir. I went by train; the journey took only an hour and a half. On Saturday I walked around Odunpazarı and took lots of photos. At noon I ate çiğ börek. In the evening we took a gondola on the Porsuk River. On Sunday I went to a museum, but I forgot my camera on the train! Luckily I found it at the station.",
    "في عطلة نهاية الأسبوع الماضية ذهبت إلى أسكي شهير. ذهبت بالقطار، واستغرقت الرحلة ساعة ونصفًا فقط. يوم السبت تجوّلت في أودونبازاري والتقطت صورًا كثيرة. وفي الظهيرة أكلت «تشيغ بوريك». وفي المساء ركبنا الجندول في نهر بورسوك. ويوم الأحد ذهبت إلى متحف، لكنني نسيت كاميرتي في القطار! ولحسن الحظ وجدتها في المحطة.",
  ),
};

export const pastLesson: Lesson = {
  id: "a2-past",
  unit: "a2-u4",
  order: 1,
  emoji: "📸",
  title: L("Yesterday: The Past Tense", "أمس: الزمن الماضي", "Dün: Geçmiş Zaman"),
  subtitle: L("gittim · gördük · gelmedi · Geldin mi?", "gittim · gördük · gelmedi · Geldin mi?", "-DI'lı geçmiş zaman"),
  objectives: [
    L("Form the past tense: -DI + person (geldim, gittik)", "تصريف الماضي: ‎-DI + الضمير (geldim وgittik)", "-DI ile geçmiş zaman"),
    L("Make negatives and questions: gelmedim · Geldin mi?", "النفي والاستفهام: gelmedim · Geldin mi?", "Olumsuz ve soru"),
    L("Tell the story of a weekend trip", "رواية قصة رحلة نهاية الأسبوع", "Bir geziyi anlatmak"),
  ],
  vocab: ["dun", "gecen", "gormek", "bulmak", "kaybetmek", "unutmak", "tren", "ucak", "konser", "fotograf"],
  grammar: ["past"],
  xp: 45,
  steps: [
    {
      kind: "intro",
      scene: "🚋",
      title: L("A weekend in Eskişehir", "عطلة نهاية الأسبوع في أسكي شهير", "Eskişehir'de bir hafta sonu"),
      text: L(
        "Eskişehir is a young student city: trams, a river with gondolas, and the colourful wooden houses of Odunpazarı. Your friend just came back from a weekend there and can’t stop talking about it. To understand the story you need the past tense: -DI.",
        "أسكي شهير مدينة طلابية شابة: ترام ونهر فيه جندولات وبيوت أودونبازاري الخشبية الملونة. عاد صديقك للتوّ من عطلة نهاية أسبوع هناك ولا يتوقف عن الحديث عنها. ولتفهم القصة تحتاج إلى الزمن الماضي: ‎-DI.",
        "Arkadaşın Eskişehir'den döndü. Hikâyeyi anlamak için -DI lazım.",
      ),
    },
    { kind: "vocab", title: L("Story words", "كلمات للحكاية", "Hikâye kelimeleri"), items: ["dun", "gecen", "gormek", "bulmak", "kaybetmek", "unutmak", "tren", "ucak", "konser", "fotograf"] },
    {
      kind: "explain",
      title: L("Did: -DI + person", "الماضي: ‎-DI + الضمير", "Geçmiş zaman: -DI"),
      body: L(
        "Stem + **-DI** (4-way: dı/di/du/dü) + a short person ending: **-m, -n, —, -k, -nIz, -lAr**.\nAfter a hard consonant (ç, f, h, k, p, s, ş, t) the **d → t**: **gittim, yaptık, içtin, konuştu**.\n**geldim** (I came) · **geldin** · **geldi** · **geldik** · **geldiniz** · **geldiler**\nNotice: **biz → -k** (geldik), not -iz!",
        "الجذر + **-DI** (توافق رباعي: dı/di/du/dü) + لاحقة ضمير قصيرة: **-m و-n و— و-k و-nIz و-lAr**.\nوبعد الحرف القاسي (ç وf وh وk وp وs وş وt) تتحوّل **d ← t**: **gittim وyaptık وiçtin وkonuştu**.\n**geldim** (جئتُ) · **geldin** · **geldi** · **geldik** · **geldiniz** · **geldiler**\nلاحظ: **biz ← ‎-k** ‏(geldik) وليس ‎-iz!",
        "-DI + -m, -n, —, -k, -nIz, -lAr. Sert ünsüzden sonra -TI.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("gelmek", "gelmek", "gelmek"), L("yapmak", "yapmak", "yapmak"), L("okumak", "okumak", "okumak"), L("görmek", "görmek", "görmek")],
        rows: [
          ["ben", "geldim", "yaptım", "okudum", "gördüm"],
          ["sen", "geldin", "yaptın", "okudun", "gördün"],
          ["o", "geldi", "yaptı", "okudu", "gördü"],
          ["biz", "geldik", "yaptık", "okuduk", "gördük"],
          ["siz", "geldiniz", "yaptınız", "okudunuz", "gördünüz"],
          ["onlar", "geldiler", "yaptılar", "okudular", "gördüler"],
        ],
      },
      compare: {
        ar: L(
          "Very close to the Arabic الماضي: ذهبتُ / ذهبتَ / ذهبَ / ذهبنا — the person is a suffix on the verb in both languages! Compare gittim = ذهبتُ, gittik = ذهبنا. No gender in Turkish: gitti = ذهبَ / ذهبتْ.",
          "قريب جدًّا من الماضي في العربية: ذهبتُ / ذهبتَ / ذهبَ / ذهبنا — في اللغتين يكون الضمير لاحقةً في آخر الفعل! قارن: gittim = ذهبتُ وgittik = ذهبنا. ولا تمييز للجنس في التركية: gitti = ذهبَ / ذهبتْ.",
          "Arapçadaki mazi fiiline çok benzer.",
        ),
        en: L("English has many irregular past forms (go → went, see → saw). Turkish has none: every verb takes -DI.", "الإنجليزية فيها أفعال شاذة كثيرة، والتركية لا.", "Düzensiz fiil yok."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l10-s1", skill: "grammar", tag: "past", root: "iç", rootGloss: G("drink", "يشرب"), target: G("we drank", "شربنا"), slots: [{ options: ["ti", "di", "tı"], answer: "ti", role: ROLE.past }, { options: ["k", "m", "niz"], answer: "k", role: ROLE.person }], explain: L("ç is hard → t; vowel i → ti; biz → -k: içtik.", "ç حرف قاسٍ ← t، والحركة i ← ti، وbiz ← ‎-k: içtik.", "içtik") }) },
    { kind: "exercise", ex: suffix({ id: "a2l10-s2", skill: "grammar", tag: "past", root: "oku", rootGloss: G("read", "يقرأ"), target: G("you read (past, sen)", "قرأتَ"), slots: [{ options: ["du", "tu", "dı"], answer: "du", role: ROLE.past }, { options: ["n", "m", "k"], answer: "n", role: ROLE.person }], explain: L("Vowel stem → d; last vowel u → du; sen → -n: okudun.", "جذر بحركة ← d، وآخر حركة u ← du، وsen ← ‎-n: okudun.", "okudun") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l10-c1",
        skill: "grammar",
        tag: "past",
        prompt: L("gitmek — “I went”", "gitmek — «ذهبتُ»", "gitmek → ben?"),
        options: [{ tr: "gittim" }, { tr: "gitdim" }, { tr: "gidim" }],
        answer: 0,
        vocab: ["gitmek"],
        explain: L("git ends in t (hard) → -ti; the stem doesn't soften before a consonant: gittim.", "git تنتهي بـ t (قاسٍ) ← ‎-ti، والجذر لا يلين قبل الساكن: gittim.", "gittim"),
      }),
    },
    {
      kind: "explain",
      title: L("Didn’t, and did you…?", "النفي والاستفهام", "Olumsuz ve soru"),
      body: L(
        "Negative: stem + **-mA** + **-DI**: **gelmedim** (I didn’t come), **yapmadık**, **görmedin**.\nQuestion: put **mi** AFTER the full verb: **Geldin mi?** (Did you come?) · **Gördünüz mü?** · **Yediler mi?**\nTime words: **dün** (yesterday), **geçen hafta / yıl** (last week / year), **iki gün önce** (two days ago).",
        "النفي: الجذر + **-mA** + **-DI**: **gelmedim** (لم آتِ) و**yapmadık** و**görmedin**.\nالاستفهام: ضع **mi** بعد الفعل كاملًا: **Geldin mi?** (هل جئت؟) · **Gördünüz mü?** · **Yediler mi?**\nكلمات الزمن: **dün** (أمس) و**geçen hafta / yıl** (الأسبوع / العام الماضي) و**iki gün önce** (قبل يومين).",
        "Olumsuz: -mAdI. Soru: geldin mi?",
      ),
    },
    { kind: "exercise", ex: fill({ id: "a2l10-f1", skill: "grammar", tag: "past", sentence: "Dün akşam televizyon ___ , kitap okudum.", gloss: G("Last night I didn't watch TV, I read a book.", "مساء أمس لم أشاهد التلفاز، قرأت كتابًا."), options: ["izlemedim", "izlemiyorum", "izledim mi"], answer: 0, vocab: ["izlemek"], explain: L("Negative past, ben: izle + me + di + m.", "نفي الماضي مع ben: izle + me + di + m.", "izlemedim") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l10-d1",
        skill: "speaking",
        tag: "past",
        lines: [
          { speaker: "Can", tr: "Hafta sonu ne yaptın?", gloss: G("What did you do at the weekend?", "ماذا فعلت في عطلة نهاية الأسبوع؟") },
          { speaker: "Sen", tr: "Eskişehir'e gittim. Çok güzeldi!", gloss: G("I went to Eskişehir. It was lovely!", "ذهبت إلى أسكي شهير. كانت جميلة جدًّا!") },
          { speaker: "Can", tr: "Çiğ börek yedin mi?", gloss: G("Did you eat çiğ börek?", "هل أكلت تشيغ بوريك؟") },
        ],
        gap: 1,
        options: ["Eskişehir'e gittim. Çok güzeldi!", "Eskişehir'e gideceğim. Çok güzel!", "Eskişehir'de gidiyorum."],
        answer: 0,
        explain: L("A past question (ne yaptın?) → past answer: gittim.", "سؤال بالماضي (ne yaptın?) ← جواب بالماضي: gittim.", "gittim"),
      }),
    },
    {
      kind: "culture",
      emoji: "🥟",
      title: L("Eskişehir: Crimean Tatar food and a student city", "أسكي شهير: أكل تتار القرم ومدينة الطلاب", "Eskişehir"),
      body: L(
        "Many Crimean Tatars settled in Eskişehir in the 19th century, and their çiğ börek — a crispy fried pastry with minced meat — is now the city’s signature dish. With two big universities, the city is full of students, cafés and bicycles, and its river Porsuk has Venetian-style gondolas.",
        "استقر كثير من تتار القرم في أسكي شهير في القرن التاسع عشر، وأصبحت فطيرتهم «تشيغ بوريك» — عجينة مقلية مقرمشة محشوة باللحم المفروم — طبق المدينة الأشهر. وفي المدينة جامعتان كبيرتان، لذا تمتلئ بالطلاب والمقاهي والدراجات، وفي نهرها بورسوك جندولات على الطراز البندقي.",
        "Çiğ börek, öğrenci şehri, Porsuk'ta gondol.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "a2l10-r1", skill: "reading", tag: "past", prompt: P.read, passage: weekendPast, stimulus: { tr: "Yazar Eskişehir'e nasıl gitti?" }, options: [{ tr: "trenle" }, { tr: "otobüsle" }, { tr: "uçakla" }], answer: 0, explain: L("“Trenle gittim.” = I went by train.", "«Trenle gittim» = ذهبت بالقطار.", "trenle") }) },
    { kind: "exercise", ex: choice({ id: "a2l10-r2", skill: "reading", tag: "past", prompt: P.read, passage: weekendPast, stimulus: { tr: "Yazar neyi unuttu?" }, options: [{ gloss: G("the camera", "الكاميرا") }, { gloss: G("the ticket", "التذكرة") }, { gloss: G("the bag", "الحقيبة") }], answer: 0, explain: L("“…fotoğraf makinemi trende unuttum!”", "«…fotoğraf makinemi trende unuttum!»", "fotoğraf makinesi") }) },
    { kind: "exercise", ex: listenText("a2l10-l1", "Anahtarımı kaybettim.", ["Anahtarımı kaybettim.", "Anahtarımı kaybedeceğim.", "Anahtarımı buldum."], L("kaybettim = I lost (kaybet + ti + m).", "kaybettim = أضعتُ (kaybet + ti + m).", "kaybettim"), "past") },
    { kind: "exercise", ex: translate({ id: "a2l10-t1", skill: "writing", tag: "past", source: G("Did you see the film?", "هل شاهدت الفيلم؟"), accept: ["Filmi gördün mü", "Sen filmi gördün mü", "Filmi izledin mi"], vocab: ["film", "gormek"], explain: L("the film → filmi; gör + dü + n + mü.", "الفيلم ← filmi؛ gör + dü + n + mü.", "Filmi gördün mü?") }) },
    { kind: "exercise", ex: arrange({ id: "a2l10-a1", skill: "writing", tag: "past", gloss: G("Two days ago we went to a concert.", "قبل يومين ذهبنا إلى حفلة موسيقية."), words: ["İki", "gün", "önce", "konsere", "gittik"], distractors: ["gidiyoruz"], explain: L("Time + destination (-e) + past verb, biz → -k.", "الزمن + الوجهة (‎-e) + الفعل الماضي، biz ← ‎-k.", "İki gün önce konsere gittik.") }) },
    { kind: "exercise", ex: matchVocab("a2l10-m1", ["bulmak", "kaybetmek", "unutmak", "gormek"]) },
    { kind: "exercise", ex: pictureChoice("ucak", ["tren", "konser", "fotograf"], "a2l10-pc") },
    { kind: "exercise", ex: speak("a2l10-speak", "Geçen yıl İstanbul'a gittim.", G("Last year I went to Istanbul.", "في العام الماضي ذهبت إلى إسطنبول."), ["gecen", "yil", "gitmek"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 11 · Can & can't ═══════════════════ */

const studentLife = {
  tr: "Ece Eskişehir'de üniversite öğrencisi. Üç dil konuşabiliyor: Türkçe, İngilizce ve biraz Arapça. Gitar çalabiliyor ama şarkı söyleyemiyor. Ece araba süremiyor, ama bisiklete binebiliyor; zaten Eskişehir'de bisikletle her yere gidebilirsiniz. Geçen yıl yemek pişiremiyordu, şimdi güzel menemen yapabiliyor!",
  gloss: G(
    "Ece is a university student in Eskişehir. She can speak three languages: Turkish, English and some Arabic. She can play the guitar but she can't sing. Ece can't drive a car, but she can ride a bike; anyway, in Eskişehir you can go everywhere by bike. Last year she couldn't cook; now she can make a good menemen!",
    "إيجه طالبة جامعية في أسكي شهير. تستطيع التحدث بثلاث لغات: التركية والإنجليزية وقليل من العربية. تستطيع العزف على الغيتار لكنها لا تستطيع الغناء. لا تستطيع إيجه قيادة السيارة، لكنها تستطيع ركوب الدراجة، وعلى كل حال يمكنك الذهاب إلى كل مكان بالدراجة في أسكي شهير. في العام الماضي لم تكن تستطيع الطبخ، والآن تستطيع أن تعدّ منمن لذيذًا!",
  ),
};

export const abilityLesson: Lesson = {
  id: "a2-ability",
  unit: "a2-u4",
  order: 2,
  emoji: "🎸",
  title: L("Can & Can't: -(y)Abil", "أستطيع ولا أستطيع: ‎-(y)Abil", "Yeterlilik: -(y)Abil"),
  subtitle: L("yüzebilirim · gelemem · Girebilir miyim?", "yüzebilirim · gelemem · Girebilir miyim?", "-(y)Abil, -(y)AmA"),
  objectives: [
    L("Say what you can do: Türkçe konuşabilirim", "التعبير عمّا تستطيع فعله: Türkçe konuşabilirim", "-(y)Abil + zaman"),
    L("Say what you can't do: gelemem, yüzemiyorum", "التعبير عمّا لا تستطيع: gelemem وyüzemiyorum", "-(y)AmA"),
    L("Ask for permission and help: Girebilir miyim? Yardım edebilir misiniz?", "طلب الإذن والمساعدة: Girebilir miyim? Yardım edebilir misiniz?", "İzin ve yardım istemek"),
  ],
  vocab: ["surmek", "pisirmek", "sarki", "soylemek", "yardim", "acmak", "kapatmak", "bilmek", "tekrar", "maalesef", "tabii"],
  grammar: ["ability"],
  xp: 45,
  steps: [
    {
      kind: "intro",
      scene: "🎓",
      title: L("A student flat in Eskişehir", "شقة طلابية في أسكي شهير", "Eskişehir'de öğrenci evi"),
      text: L(
        "Ece shares a flat with three other students. Who can cook? Who can fix the bike? Who can’t sing at all? Today you’ll talk about abilities and ask for permission — with one useful suffix, -(y)Abil.",
        "تتشارك إيجه الشقة مع ثلاثة طلاب آخرين. من يستطيع الطبخ؟ من يستطيع إصلاح الدراجة؟ من لا يستطيع الغناء أبدًا؟ اليوم ستتحدث عن القدرات وتطلب الإذن، بلاحقة واحدة مفيدة: ‎-(y)Abil.",
        "Bugün yetenekleri ve izin istemeyi öğreniyoruz.",
      ),
    },
    { kind: "vocab", title: L("Abilities & help", "القدرات والمساعدة", "Yetenekler"), items: ["surmek", "pisirmek", "sarki", "soylemek", "yardim", "acmak", "kapatmak", "bilmek"] },
    {
      kind: "explain",
      title: L("Can: -(y)Abil + a tense", "أستطيع: ‎-(y)Abil + زمن", "-(y)Abil"),
      body: L(
        "Add **-(y)Abil** (ebil/abil) to the stem, then any tense. Most often the aorist (-ir):\n**yüz → yüzebilirim** (I can swim) · **konuş → konuşabilirim** · **oku → okuyabilirim** (y after a vowel)\nOther tenses work too: **yüzebiliyorum** (I’m able to swim — these days), **yüzebildim** (I managed to swim), **yüzebileceğim** (I will be able to).",
        "أضف **-(y)Abil** ‏(ebil/abil) إلى الجذر ثم أيّ زمن، وغالبًا المضارع العام (‎-ir):\n**yüz ← yüzebilirim** (أستطيع السباحة) · **konuş ← konuşabilirim** · **oku ← okuyabilirim** (y بعد الحركة)\nوتعمل الأزمنة الأخرى أيضًا: **yüzebiliyorum** (أستطيع السباحة هذه الأيام) و**yüzebildim** (تمكّنت من السباحة) و**yüzebileceğim** (سأستطيع).",
        "-(y)Abil + zaman: yüzebilirim, okuyabildim.",
      ),
      examples: [
        { tr: "Türkçe konuşabilirim.", gloss: G("I can speak Turkish.", "أستطيع التحدث بالتركية."), parts: [{ t: "Türkçe ", role: "object" }, { t: "konuş", role: "root" }, { t: "abil", role: "suffix" }, { t: "ir", role: "suffix" }, { t: "im.", role: "suffix" }] },
      ],
      compare: {
        ar: L("Arabic uses a separate verb: أستطيع أن أسبح / يمكنني. Turkish builds “can” into the verb: yüz-ebil-ir-im (“swim-able-usually-I”).", "العربية تستخدم فعلًا منفصلًا: أستطيع أن أسبح / يمكنني. أما التركية فتبني «يستطيع» داخل الفعل: yüz-ebil-ir-im.", "Arapçada ayrı fiil."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l11-s1", skill: "grammar", tag: "ability", root: "pişir", rootGloss: G("cook", "يطبخ"), target: G("I can cook", "أستطيع الطبخ"), slots: [{ options: ["ebil", "abil", "bil"], answer: "ebil", role: ROLE.ability }, { options: ["ir", "er", "ar"], answer: "ir", role: ROLE.aorist }, { options: ["im", "ım", "sin"], answer: "im", role: ROLE.person }], explain: L("Last vowel i → -ebil; -bil always takes -ir in the aorist: pişirebilirim.", "آخر حركة i ← ‎-ebil؛ وbil تأخذ ‎-ir دائمًا في المضارع العام: pişirebilirim.", "pişirebilirim") }) },
    {
      kind: "explain",
      title: L("Can’t: -(y)AmA", "لا أستطيع: ‎-(y)AmA", "-(y)AmA"),
      body: L(
        "The negative of “can” is a different suffix: **-(y)AmA** (eme/ama) + tense.\n**gelemem** (I can’t come) · **yüzemiyorum** (I can’t swim) · **anlayamadım** (I couldn’t understand) · **gidemeyeceğim** (I won’t be able to go)\nIn the aorist, ben/biz drop the z just like other negatives: **gelemem, gelemeyiz**, but **gelemez** (he can’t).",
        "نفي «يستطيع» لاحقة مختلفة: **-(y)AmA** ‏(eme/ama) + الزمن.\n**gelemem** (لا أستطيع المجيء) · **yüzemiyorum** (لا أستطيع السباحة) · **anlayamadım** (لم أستطع الفهم) · **gidemeyeceğim** (لن أستطيع الذهاب)\nوفي المضارع العام تُحذف z مع ben/biz كباقي النفي: **gelemem وgelemeyiz**، لكن **gelemez** (هو لا يستطيع).",
        "Olumsuz: -(y)AmA: gelemem, yüzemiyorum, anlayamadım.",
      ),
      table: {
        head: [L("", "", ""), L("can", "يستطيع", "olumlu"), L("can’t", "لا يستطيع", "olumsuz")],
        rows: [
          ["aorist (ben)", "gelebilirim", "gelemem"],
          ["-iyor (ben)", "gelebiliyorum", "gelemiyorum"],
          ["past (ben)", "gelebildim", "gelemedim"],
          ["future (ben)", "gelebileceğim", "gelemeyeceğim"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l11-s2", skill: "grammar", tag: "ability", root: "anla", rootGloss: G("understand", "يفهم"), target: G("I couldn't understand", "لم أستطع الفهم"), slots: [{ options: ["y", "—"], answer: "y", role: ROLE.buffer }, { options: ["ama", "eme", "abil"], answer: "ama", role: ROLE.inability }, { options: ["dı", "di", "tı"], answer: "dı", role: ROLE.past }, { options: ["m", "k", "n"], answer: "m", role: ROLE.person }], explain: L("anla + y + ama + dı + m: anlayamadım.", "anla + y + ama + dı + m: anlayamadım.", "anlayamadım") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l11-c1",
        skill: "grammar",
        tag: "ability",
        prompt: L("“I can't come tomorrow.”", "«لا أستطيع المجيء غدًا.»", "“I can't come tomorrow.”"),
        options: [{ tr: "Yarın gelemem." }, { tr: "Yarın gelmebilirim." }, { tr: "Yarın gelebilmem." }],
        answer: 0,
        explain: L("can't = -(y)AmA: gel + eme + m.", "لا أستطيع = ‎-(y)AmA: gel + eme + m.", "gelemem"),
      }),
    },
    {
      kind: "explain",
      title: L("May I…? Could you…?", "هل يمكنني…؟ هل يمكنك…؟", "İzin ve rica"),
      body: L(
        "The question form of -(y)Abil is used for **permission** and **requests**:\n**Girebilir miyim?** = May I come in? · **Burada oturabilir miyim?** = Can I sit here?\n**Yardım edebilir misiniz?** = Could you help? · **Tekrar edebilir misiniz?** = Could you repeat that?\n**Daha yavaş konuşabilir misiniz?** = Could you speak more slowly? — very useful for learners!\nAnswers: **Tabii!** · **Buyurun.** · **Maalesef…** (Unfortunately…)",
        "تُستخدم صيغة الاستفهام من ‎-(y)Abil **للاستئذان** و**الطلب**:\n**Girebilir miyim?** = هل يمكنني الدخول؟ · **Burada oturabilir miyim?** = هل يمكنني الجلوس هنا؟\n**Yardım edebilir misiniz?** = هل يمكنك المساعدة؟ · **Tekrar edebilir misiniz?** = هل يمكنك أن تعيد؟\n**Daha yavaş konuşabilir misiniz?** = هل يمكنك التحدث ببطء أكثر؟ — مفيدة جدًّا للمتعلّمين!\nالردود: **Tabii!** · **Buyurun.** · **Maalesef…** (للأسف…)",
        "Girebilir miyim? Tekrar edebilir misiniz? Daha yavaş konuşabilir misiniz?",
      ),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l11-d1",
        skill: "speaking",
        tag: "ability",
        lines: [
          { speaker: "Öğretmen", tr: "Bu kelimenin anlamı “hatıra”.", gloss: G("The meaning of this word is “memory”.", "معنى هذه الكلمة «ذكرى».") },
          { speaker: "Sen", tr: "Affedersiniz, tekrar edebilir misiniz?", gloss: G("Sorry, could you repeat that?", "عفوًا، هل يمكنك أن تعيد؟") },
          { speaker: "Öğretmen", tr: "Tabii. Ha-tı-ra.", gloss: G("Of course. Ha-tı-ra.", "طبعًا. ها-تي-را.") },
        ],
        gap: 1,
        options: ["Affedersiniz, tekrar edebilir misiniz?", "Affedersiniz, tekrar edemem.", "Tekrar ediyor musunuz?"],
        answer: 0,
        vocab: ["tekrar", "affedersiniz"],
        explain: L("Polite request: -(y)Abil + question → edebilir misiniz?", "طلب مهذّب: ‎-(y)Abil + استفهام ← edebilir misiniz?", "edebilir misiniz"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l11-r1", skill: "reading", tag: "ability", prompt: P.read, passage: studentLife, stimulus: { tr: "Ece ne yapamıyor?" }, options: [{ gloss: G("sing and drive a car", "الغناء وقيادة السيارة") }, { gloss: G("play the guitar", "العزف على الغيتار") }, { gloss: G("ride a bike", "ركوب الدراجة") }], answer: 0, explain: L("“…şarkı söyleyemiyor… araba süremiyor”.", "«…şarkı söyleyemiyor… araba süremiyor».", "söyleyemiyor, süremiyor") }) },
    { kind: "exercise", ex: choice({ id: "a2l11-r2", skill: "reading", tag: "ability", prompt: P.read, passage: studentLife, stimulus: { tr: "Ece geçen yıl ne yapamıyordu?" }, options: [{ gloss: G("cook", "الطبخ") }, { gloss: G("speak English", "التحدث بالإنجليزية") }, { gloss: G("ride a bike", "ركوب الدراجة") }], answer: 0, explain: L("“Geçen yıl yemek pişiremiyordu.”", "«Geçen yıl yemek pişiremiyordu».", "yemek pişirmek") }) },
    { kind: "exercise", ex: listenText("a2l11-l1", "Daha yavaş konuşabilir misiniz?", ["Daha yavaş konuşabilir misiniz?", "Daha hızlı konuşabilir misiniz?", "Daha yavaş konuşamıyorum."], L("yavaş = slow(ly); konuşabilir misiniz = could you speak.", "yavaş = ببطء؛ konuşabilir misiniz = هل يمكنك التحدث.", "Daha yavaş konuşabilir misiniz?"), "ability") },
    { kind: "exercise", ex: translate({ id: "a2l11-t1", skill: "writing", tag: "ability", source: G("May I open the window?", "هل يمكنني فتح النافذة؟"), accept: ["Pencereyi açabilir miyim", "Pencereyi açabilir miyim lütfen"], vocab: ["pencere", "acmak"], explain: L("the window → pencereyi; aç + abil + ir + miyim.", "النافذة ← pencereyi؛ aç + abil + ir + miyim.", "Pencereyi açabilir miyim?") }) },
    { kind: "exercise", ex: arrange({ id: "a2l11-a1", skill: "writing", tag: "ability", gloss: G("Unfortunately I can't drive a car.", "للأسف لا أستطيع قيادة السيارة."), words: ["Maalesef", "araba", "süremem"], distractors: ["sürebilirim"], explain: L("can't (aorist, ben) → sür + eme + m.", "لا أستطيع (المضارع العام، ben) ← sür + eme + m.", "Maalesef araba süremem.") }) },
    { kind: "exercise", ex: matchVocab("a2l11-m1", ["acmak", "kapatmak", "bilmek", "yardim"]) },
    { kind: "exercise", ex: typeWord("tekrar", "a2l11-tw") },
    { kind: "exercise", ex: speak("a2l11-speak", "Biraz Türkçe konuşabilirim.", G("I can speak a little Turkish.", "أستطيع التحدث بقليل من التركية."), ["turkce", "konusmak"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 12 · Memories: was / used to ═══════════════════ */

const grandma = {
  tr: "Babaannem eskiden Odunpazarı'nda yaşıyordu. Evi küçüktü ama çok güzeldi. Evde buzdolabı yoktu, televizyon da yoktu, ama büyük bir bahçe vardı. Babam çocukken her yaz oradaydı. Bütün mahalle bir aile gibiydi: komşular her akşam birlikte çay içiyordu. Babam o günleri hiç unutmuyor; “Çok mutluyduk” diyor.",
  gloss: G(
    "My grandmother used to live in Odunpazarı. Her house was small but very beautiful. There was no fridge in the house, and no TV either, but there was a big garden. When my father was a child, he was there every summer. The whole neighbourhood was like one family: the neighbours used to drink tea together every evening. My father never forgets those days; he says, “We were very happy.”",
    "كانت جدّتي تعيش قديمًا في أودونبازاري. كان بيتها صغيرًا لكنه جميل جدًّا. لم تكن في البيت ثلاجة ولا تلفاز، لكن كانت هناك حديقة كبيرة. عندما كان أبي طفلًا كان هناك كل صيف. كان الحيّ كله كعائلة واحدة: كان الجيران يشربون الشاي معًا كل مساء. أبي لا ينسى تلك الأيام أبدًا، ويقول: «كنّا سعداء جدًّا».",
  ),
};

export const memoriesLesson: Lesson = {
  id: "a2-memories",
  unit: "a2-u4",
  order: 3,
  emoji: "🕰️",
  title: L("Memories: Was, Were, Used To", "الذكريات: كان، وكانوا يفعلون", "Anılar: -DI ve -iyordu"),
  subtitle: L("evdeydim · mutluyduk · vardı / yoktu · çocukken", "evdeydim · mutluyduk · vardı / yoktu · çocukken", "Ek fiilin geçmişi"),
  objectives: [
    L("Say “was/were” on nouns and adjectives: hastaydım, evdeydik", "التعبير عن «كان» مع الأسماء والصفات: hastaydım وevdeydik", "-(y)DI: hastaydım"),
    L("Say “there was / wasn’t”: vardı, yoktu", "التعبير عن «كان هناك / لم يكن»: vardı وyoktu", "vardı / yoktu"),
    L("Talk about childhood: çocukken, eskiden … -iyordu", "الحديث عن الطفولة: çocukken وeskiden … ‎-iyordu", "Çocukluk anıları"),
  ],
  vocab: ["eskiden", "koy", "komsu", "mahalle", "oyun", "mutlu", "uzgun", "yorgun", "hasta", "unlu", "yasamak", "hatirlamak", "tasinmak"],
  grammar: ["past-to-be"],
  xp: 45,
  steps: [
    {
      kind: "intro",
      scene: "🏚️",
      title: L("Old photos in Odunpazarı", "صور قديمة في أودونبازاري", "Odunpazarı'nda eski fotoğraflar"),
      text: L(
        "In a café inside an old Odunpazarı house, Emre’s father opens a box of black-and-white photos. “This was our house… These were our neighbours… We were so happy.” To understand him you need the past of “to be” and “used to”. This is the last lesson of A2!",
        "في مقهى داخل بيت قديم في أودونبازاري يفتح والد أمره صندوقًا من الصور بالأبيض والأسود: «هذا كان بيتنا… وهؤلاء كانوا جيراننا… كنّا سعداء جدًّا». ولكي تفهمه تحتاج إلى ماضي فعل الكينونة و«كان يفعل». هذا آخر درس في A2!",
        "A2'nin son dersi: anılar.",
      ),
    },
    { kind: "vocab", title: L("Then & now", "قديمًا والآن", "Eskiden ve şimdi"), items: ["eskiden", "koy", "komsu", "mahalle", "oyun", "yasamak", "hatirlamak", "tasinmak"] },
    { kind: "vocab", title: L("Feelings", "المشاعر", "Duygular"), items: ["mutlu", "uzgun", "yorgun", "hasta", "unlu"] },
    {
      kind: "explain",
      title: L("Was / were: -(y)DI on nouns", "كان: ‎-(y)DI مع الأسماء", "Ek fiil: -(y)DI"),
      body: L(
        "To say “was” with a noun, adjective or place, add **-(y)DI** + the past person endings (-m, -n, —, -k, -nIz, -lAr):\n**hasta → hastaydım** (I was ill) · **mutlu → mutluyduk** (we were happy) — y after a vowel\n**evde → evdeydim** (I was at home) · **öğretmen → öğretmendi** (he was a teacher) · **küçük → küçüktü** (t after a hard consonant)\nNegative: **değildim, değildin, değildi…** · Question: **miydin?** → **Evde miydin?** (Were you at home?)",
        "للتعبير عن «كان» مع اسم أو صفة أو مكان أضف **-(y)DI** + لواحق الماضي (‎-m و-n و— و-k و-nIz و-lAr):\n**hasta ← hastaydım** (كنت مريضًا) · **mutlu ← mutluyduk** (كنّا سعداء) — y بعد الحركة\n**evde ← evdeydim** (كنت في البيت) · **öğretmen ← öğretmendi** (كان معلمًا) · **küçük ← küçüktü** (t بعد الحرف القاسي)\nالنفي: **değildim وdeğildin وdeğildi…** · الاستفهام: **miydin?** ← **Evde miydin?** (هل كنت في البيت؟)",
        "İsim + -(y)DI: hastaydım, evdeydik, küçüktü. Olumsuz: değildim.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("mutlu (happy)", "mutlu (سعيد)", "mutlu"), L("evde (at home)", "evde (في البيت)", "evde"), L("not", "لم يكن", "değil")],
        rows: [
          ["ben", "mutluydum", "evdeydim", "değildim"],
          ["sen", "mutluydun", "evdeydin", "değildin"],
          ["o", "mutluydu", "evdeydi", "değildi"],
          ["biz", "mutluyduk", "evdeydik", "değildik"],
          ["siz", "mutluydunuz", "evdeydiniz", "değildiniz"],
          ["onlar", "mutluydular", "evdeydiler", "değildiler"],
        ],
      },
      compare: {
        ar: L("In the Arabic present there is no verb “to be” (أنا مريض), but the past needs كان: كنتُ مريضًا. Turkish is the same: hastayım → hastaydım — only it’s a suffix, not a separate verb.", "في المضارع العربي لا يوجد فعل كينونة (أنا مريض)، لكن الماضي يحتاج إلى «كان»: كنتُ مريضًا. والتركية كذلك: hastayım ← hastaydım، غير أنها لاحقة لا فعل منفصل.", "Arapçadaki كان gibi."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l12-s1", skill: "grammar", tag: "past-to-be", root: "yorgun", rootGloss: G("tired", "متعب"), target: G("I was tired", "كنت متعبًا"), slots: [{ options: ["du", "tu", "ydu"], answer: "du", role: ROLE.pastBe }, { options: ["m", "k", "n"], answer: "m", role: ROLE.person }], explain: L("Consonant ending n (soft) → d; last vowel u → du; ben → -m: yorgundum.", "تنتهي بالساكن n (ليّن) ← d، وآخر حركة u ← du، وben ← ‎-m: yorgundum.", "yorgundum") }) },
    { kind: "exercise", ex: suffix({ id: "a2l12-s2", skill: "grammar", tag: "past-to-be", root: "hasta", rootGloss: G("ill", "مريض"), target: G("she was ill", "كانت مريضة"), slots: [{ options: ["y", "—"], answer: "y", role: ROLE.buffer }, { options: ["dı", "tı", "di"], answer: "dı", role: ROLE.pastBe }], explain: L("Vowel ending → y; last vowel a → dı: hastaydı.", "تنتهي بحركة ← y، وآخر حركة a ← dı: hastaydı.", "hastaydı") }) },
    { kind: "exercise", ex: fill({ id: "a2l12-f1", skill: "grammar", tag: "past-to-be", sentence: "Dün neredeydin? — Evde___ .", gloss: G("Where were you yesterday? — I was at home.", "أين كنت أمس؟ — كنت في البيت."), options: ["ydim", "dim", "yim"], answer: 0, explain: L("evde ends in a vowel → y + di + m: evdeydim.", "evde تنتهي بحركة ← y + di + m: evdeydim.", "evdeydim") }) },
    {
      kind: "explain",
      title: L("There was: vardı / yoktu", "كان هناك: vardı / yoktu", "vardı / yoktu"),
      body: L(
        "**var → vardı** (there was / were) · **yok → yoktu** (there wasn’t)\n**Eskiden burada bir park vardı.** = There used to be a park here.\nWith possessives it means “I had”: **Bir kedim vardı.** = I had a cat. · **Arabamız yoktu.** = We didn’t have a car.",
        "**var ← vardı** (كان هناك) · **yok ← yoktu** (لم يكن هناك)\n**Eskiden burada bir park vardı.** = كانت هنا حديقة في الماضي.\nومع لواحق الملكية تعني «كان لديّ»: **Bir kedim vardı.** = كانت لديّ قطة. · **Arabamız yoktu.** = لم تكن لدينا سيارة.",
        "var → vardı, yok → yoktu. Bir kedim vardı.",
      ),
    },
    { kind: "exercise", ex: translate({ id: "a2l12-t1", skill: "writing", tag: "past-to-be", source: G("I had a dog.", "كان لديّ كلب."), accept: ["Bir köpeğim vardı", "Köpeğim vardı", "Benim bir köpeğim vardı"], vocab: ["kopek", "var"], explain: L("köpek + im (k → ğ) + vardı.", "köpek + im (k ← ğ) + vardı.", "Bir köpeğim vardı.") }) },
    {
      kind: "explain",
      title: L("When I was a child: -ken · Used to: -iyordu", "عندما كنت طفلًا: ‎-ken · كان يفعل: ‎-iyordu", "-ken ve -iyordu"),
      body: L(
        "**-(y)ken** = when / while (being): **çocukken** = when I was a child · **öğrenciyken** = when I was a student. It never changes for harmony!\nFor repeated past actions (“used to”) or a scene in progress, use **-iyor + -du**: **oynuyordum** (I used to play / I was playing) · **yaşıyordu** (she used to live).\n**Çocukken her gün sokakta oynuyorduk.** = When we were children we used to play in the street every day.",
        "**-(y)ken** = عندما / حينما (كان): **çocukken** = عندما كنت طفلًا · **öğrenciyken** = عندما كنت طالبًا. ولا تتغير مع التوافق أبدًا!\nوللأفعال المتكررة في الماضي («كان يفعل») أو المشهد الجاري، استخدم **-iyor + -du**: **oynuyordum** (كنت ألعب) · **yaşıyordu** (كانت تعيش).\n**Çocukken her gün sokakta oynuyorduk.** = عندما كنا أطفالًا كنا نلعب في الشارع كل يوم.",
        "çocukken, öğrenciyken; -iyordu = sürekli geçmiş.",
      ),
      examples: [
        { tr: "Çocukken köyde yaşıyordum.", gloss: G("When I was a child, I used to live in a village.", "عندما كنت طفلًا كنت أعيش في قرية."), parts: [{ t: "Çocuk", role: "root" }, { t: "ken ", role: "suffix" }, { t: "köyde ", role: "object" }, { t: "yaşı", role: "root" }, { t: "yor", role: "suffix" }, { t: "dum.", role: "suffix" }] },
      ],
      compare: {
        ar: L("This is exactly Arabic كان + المضارع: كنتُ أعيش = yaşıyordum, كانوا يلعبون = oynuyorlardı.", "هذا تمامًا «كان + المضارع» في العربية: كنتُ أعيش = yaşıyordum، كانوا يلعبون = oynuyorlardı.", "Arapçadaki «كان يفعل»."),
      },
    },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l12-c1",
        skill: "grammar",
        tag: "past-to-be",
        prompt: L("“When I was a student, I used to read a lot.”", "«عندما كنت طالبًا كنت أقرأ كثيرًا.»", "“When I was a student, I used to read a lot.”"),
        options: [{ tr: "Öğrenciyken çok okuyordum." }, { tr: "Öğrencidim çok okuyorum." }, { tr: "Öğrenciken çok okudum mu." }],
        answer: 0,
        explain: L("öğrenci + y + ken; used to → oku + yor + du + m.", "öğrenci + y + ken؛ كان يفعل ← oku + yor + du + m.", "Öğrenciyken çok okuyordum."),
      }),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l12-d1",
        skill: "speaking",
        tag: "past-to-be",
        lines: [
          { speaker: "Dede", tr: "Ben çocukken burada bir köy vardı.", gloss: G("When I was a child, there was a village here.", "عندما كنت طفلًا كانت هنا قرية.") },
          { speaker: "Sen", tr: "Gerçekten mi? Okul var mıydı?", gloss: G("Really? Was there a school?", "حقًّا؟ هل كانت هناك مدرسة؟") },
          { speaker: "Dede", tr: "Hayır, okul yoktu. Her gün yürüyerek şehre gidiyorduk.", gloss: G("No, there was no school. We used to walk to town every day.", "لا، لم تكن هناك مدرسة. كنا نذهب إلى المدينة مشيًا كل يوم.") },
        ],
        gap: 1,
        options: ["Gerçekten mi? Okul var mıydı?", "Gerçekten mi? Okul var mı olacak?", "Okul vardım."],
        answer: 0,
        explain: L("“Was there…?” = var mıydı?", "«هل كان هناك…؟» = var mıydı?", "var mıydı"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l12-r1", skill: "reading", tag: "past-to-be", prompt: P.read, passage: grandma, stimulus: { tr: "Babaannenin evinde ne yoktu?" }, options: [{ gloss: G("a fridge and a TV", "ثلاجة وتلفاز") }, { gloss: G("a garden", "حديقة") }, { gloss: G("neighbours", "جيران") }], answer: 0, explain: L("“Evde buzdolabı yoktu, televizyon da yoktu.”", "«Evde buzdolabı yoktu, televizyon da yoktu».", "buzdolabı, televizyon") }) },
    { kind: "exercise", ex: choice({ id: "a2l12-r2", skill: "reading", tag: "past-to-be", prompt: P.read, passage: grandma, stimulus: { tr: "Komşular her akşam ne yapıyordu?" }, options: [{ gloss: G("They used to drink tea together.", "كانوا يشربون الشاي معًا.") }, { gloss: G("They used to watch TV.", "كانوا يشاهدون التلفاز.") }, { gloss: G("They used to play football.", "كانوا يلعبون كرة القدم.") }], answer: 0, explain: L("“komşular her akşam birlikte çay içiyordu”", "«komşular her akşam birlikte çay içiyordu»", "çay içiyordu") }) },
    { kind: "exercise", ex: listenText("a2l12-l1", "Çocukken çok mutluyduk.", ["Çocukken çok mutluyduk.", "Çocukken çok mutluyuz.", "Çocuklar çok mutluydu."], L("çocukken = when (we were) children; mutluyduk = we were happy.", "çocukken = عندما كنا أطفالًا؛ mutluyduk = كنا سعداء.", "mutluyduk"), "past-to-be") },
    { kind: "exercise", ex: arrange({ id: "a2l12-a1", skill: "writing", tag: "past-to-be", gloss: G("We used to live in this neighbourhood.", "كنا نعيش في هذا الحيّ."), words: ["Eskiden", "bu", "mahallede", "yaşıyorduk"], distractors: ["yaşadık"], explain: L("Eskiden + place (-DA) + -iyorduk.", "Eskiden + المكان (‎-DA) + ‎-iyorduk.", "Eskiden bu mahallede yaşıyorduk.") }) },
    { kind: "exercise", ex: matchVocab("a2l12-m1", ["mutlu", "uzgun", "yorgun", "hasta"], "emoji") },
    { kind: "exercise", ex: typeWord("komsu", "a2l12-tw") },
    { kind: "exercise", ex: speak("a2l12-speak", "Çocukken her yaz köyde kalıyordum.", G("When I was a child, I used to stay in the village every summer.", "عندما كنت طفلًا كنت أبقى في القرية كل صيف."), ["koy", "yaz"]) },
  ],
};
