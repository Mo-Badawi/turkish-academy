/**
 * B1 · Unit 3 · Amasra — Health, people & places.
 * Reason and purpose (-DIğI için, -mAk için, yüzünden), subject relatives
 * -(y)An, and object relatives -DIK / -(y)AcAK.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  dik: L("relative (-DIK)", "الصلة (‎-DIK)", "sıfat-fiil -DIK"),
  an: L("who / which (-(y)An)", "الذي (‎-(y)An)", "sıfat-fiil -(y)An"),
  poss: L("possessive (whose action)", "الملكية (صاحب الفعل)", "iyelik"),
  icin: L("because / for", "لأنّ / من أجل", "için"),
  acak: L("future relative (-(y)AcAK)", "الصلة المستقبلية (‎-(y)AcAK)", "sıfat-fiil -(y)AcAK"),
  acc: L("object (-I)", "المفعول (‎-I)", "belirtme"),
};

/* ═══════════════════ B1 · Lesson 7 · At the doctor's ═══════════════════ */

const clinic = {
  tr: "Dün gece hiç uyuyamadım çünkü boğazım çok ağrıyordu. Sabah ateşim de vardı. Hasta olduğum için işe gitmedim ve doktordan randevu aldım. Doktor beni muayene etti ve “Grip olmuşsunuz” dedi. İyileşmek için üç gün dinlenmem ve bol su içmem gerekiyormuş. Eczaneye gidip ilaçlarımı aldım. Soğuk havada ince ceketle dışarı çıktığım için hasta oldum galiba!",
  gloss: G(
    "Last night I couldn't sleep at all because my throat was hurting a lot. In the morning I also had a fever. Because I was ill, I didn't go to work and I made an appointment with the doctor. The doctor examined me and said: “You've caught the flu.” To get better I need to rest for three days and drink lots of water, apparently. I went to the pharmacy and got my medicine. I think I got ill because I went out in a thin jacket in the cold weather!",
    "لم أستطع النوم أبدًا ليلة أمس لأن حلقي كان يؤلمني كثيرًا. وفي الصباح كانت عندي حرارة أيضًا. ولأنني مريض لم أذهب إلى العمل، وأخذتُ موعدًا من الطبيب. فحصني الطبيب وقال: «أُصبتَ بالإنفلونزا». ولكي أتعافى يجب أن أرتاح ثلاثة أيام وأشرب ماءً كثيرًا. ذهبتُ إلى الصيدلية وأخذتُ أدويتي. أظنّ أنني مرضتُ لأنني خرجتُ في البرد بسترة خفيفة!",
  ),
};

export const healthLesson: Lesson = {
  id: "b1-health",
  unit: "b1-u3",
  order: 1,
  emoji: "🩺",
  title: L("Health: Reasons & Purposes", "الصحة: الأسباب والأغراض", "Sağlık: sebep ve amaç"),
  subtitle: L("Başım ağrıyor · hasta olduğum için · iyileşmek için · yüzünden", "Başım ağrıyor · hasta olduğum için · iyileşmek için · yüzünden", "-DIğI için, -mAk için"),
  objectives: [
    L("Describe symptoms: Başım ağrıyor, ateşim var", "وصف الأعراض: Başım ağrıyor وateşim var", "Belirtileri anlatmak"),
    L("Give reasons with -DIğI için and yüzünden", "ذكر الأسباب بـ ‎-DIğI için وyüzünden", "Sebep: -DIğI için"),
    L("Express purpose with -mAk için", "التعبير عن الغرض بـ ‎-mAk için", "Amaç: -mAk için"),
  ],
  vocab: ["bas", "mide", "bogaz", "ates", "ilac", "eczane", "agrimak", "oksuruk", "grip", "saglikli", "randevu"],
  grammar: ["reason-purpose"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "🤒",
      title: L("Caught a cold in Amasra", "زكام في أماسرا", "Amasra'da üşüttüm"),
      text: L(
        "Black Sea weather changes fast: sun at noon, cold rain in the evening. You went out in a thin jacket — and now your throat hurts. Today you’ll talk to a doctor, explain why you’re ill, and say what you need to do to get better.",
        "طقس البحر الأسود يتغيّر بسرعة: شمس في الظهيرة ومطر بارد في المساء. خرجتَ بسترة خفيفة، والآن حلقك يؤلمك. اليوم ستتحدّث مع الطبيب، وتشرح سبب مرضك، وتقول ما يجب فعله لتتعافى.",
        "Doktorla konuşmak, sebep ve amaç bildirmek.",
      ),
    },
    { kind: "vocab", title: L("Body & health", "الجسم والصحة", "Vücut ve sağlık"), items: ["bas", "mide", "bogaz", "ates", "ilac", "eczane", "agrimak", "oksuruk", "grip", "saglikli", "randevu"] },
    {
      kind: "explain",
      title: L("Saying what hurts", "التعبير عمّا يؤلمك", "Neren ağrıyor?"),
      body: L(
        "Turkish says “my head hurts”, with a possessive: **Başım ağrıyor.** · **Boğazım ağrıyor.** · **Midem bulanıyor.** (I feel sick.)\nHaving something: **Ateşim var.** (I have a fever.) · **Öksürüğüm var.** · **Grip oldum.** (I’ve got flu.)\nThe doctor asks: **Neyiniz var?** / **Şikâyetiniz ne?** (What’s the problem?) · **Ne zamandan beri?** (Since when?)\nAnd everyone says: **Geçmiş olsun!** (Get well soon!)",
        "التركية تقول «رأسي يؤلمني» بلاحقة الملكية: **Başım ağrıyor.** · **Boğazım ağrıyor.** · **Midem bulanıyor.** (أشعر بالغثيان.)\nوللتعبير عن الإصابة: **Ateşim var.** (عندي حرارة.) · **Öksürüğüm var.** (عندي سعال.) · **Grip oldum.** (أُصبتُ بالإنفلونزا.)\nويسأل الطبيب: **Neyiniz var?** / **Şikâyetiniz ne?** (ما شكواك؟) · **Ne zamandan beri?** (منذ متى؟)\nويقول لك الجميع: **Geçmiş olsun!** (سلامتك!)",
        "Başım ağrıyor, ateşim var, geçmiş olsun.",
      ),
      compare: {
        ar: L("Very close to Arabic: «رأسي يؤلمني» = Başım ağrıyor; «عندي حرارة» = Ateşim var. And «سلامتك» = Geçmiş olsun.", "قريب جدًّا من العربية: «رأسي يؤلمني» = Başım ağrıyor، و«عندي حرارة» = Ateşim var، و«سلامتك» = Geçmiş olsun.", "Arapçaya çok benzer."),
      },
    },
    { kind: "exercise", ex: choice({ id: "b1l7-c1", skill: "vocabulary", tag: "reason-purpose", prompt: L("“My stomach hurts.”", "«معدتي تؤلمني.»", "Midem…"), options: [{ tr: "Midem ağrıyor." }, { tr: "Mide ağrıyorum." }, { tr: "Midemi ağrıyor." }], answer: 0, vocab: ["mide", "agrimak"], explain: L("The body part is the subject + possessive: midem ağrıyor.", "عضو الجسم هو الفاعل + الملكية: midem ağrıyor.", "Midem ağrıyor.") }) },
    {
      kind: "explain",
      title: L("Because & in order to", "لأنّ ومن أجل", "Çünkü, -DIğI için, -mAk için"),
      body: L(
        "**Reason:** verb + **-DIğI** + possessive + **için**: **hasta olduğum için** (because I’m/was ill) · **geç kaldığın için** · **yağmur yağdığı için**\nThe possessive shows who: **olduğum** (I) · **olduğun** (you) · **olduğu** (he) · **olduğumuz** (we).\nWith nouns: **X yüzünden** (because of X — usually bad): **Kar yüzünden okullar kapalı.**\nSimple alternative: **çünkü** + a full sentence: **İşe gitmedim çünkü hastaydım.**\n**Purpose:** **-mAk için** = in order to: **İyileşmek için dinlenmelisin.** · **Türkçe öğrenmek için buraya geldim.**",
        "**السبب:** الفعل + **-DIğI** + الملكية + **için**: **hasta olduğum için** (لأنني مريض/كنتُ مريضًا) · **geç kaldığın için** (لأنك تأخّرت) · **yağmur yağdığı için** (لأنها أمطرت)\nوتُبيّن الملكية الفاعل: **olduğum** (أنا) · **olduğun** (أنت) · **olduğu** (هو) · **olduğumuz** (نحن).\nومع الأسماء: **X yüzünden** (بسبب X — غالبًا للأمور السيئة): **Kar yüzünden okullar kapalı.**\nوالبديل البسيط: **çünkü** + جملة كاملة: **İşe gitmedim çünkü hastaydım.**\n**الغرض:** **-mAk için** = من أجل / لكي: **İyileşmek için dinlenmelisin.** · **Türkçe öğrenmek için buraya geldim.**",
        "Sebep: -DIğI için, yüzünden, çünkü. Amaç: -mAk için.",
      ),
      examples: [
        { tr: "Hasta olduğum için işe gitmedim.", gloss: G("Because I was ill, I didn't go to work.", "لأنني كنتُ مريضًا لم أذهب إلى العمل."), parts: [{ t: "Hasta ", role: "object" }, { t: "ol", role: "root" }, { t: "duğ", role: "suffix" }, { t: "um ", role: "suffix" }, { t: "için ", role: "q" }, { t: "işe gitmedim.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic «لأنّني مريض» puts the reason after; Turkish usually puts it first: hasta olduğum için… «لكي أتعافى» = iyileşmek için. Note: için means both “for” and “because”.", "العربية «لأنّني مريض» تضع السبب بعد الجملة غالبًا، والتركية تضعه قبلها: hasta olduğum için… و«لكي أتعافى» = iyileşmek için. ولاحظ أن için تعني «من أجل» و«لأنّ» معًا.", "için hem amaç hem sebep."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l7-s1", skill: "grammar", tag: "reason-purpose", root: "geç kal", rootGloss: G("be late", "يتأخر"), target: G("because you were late", "لأنك تأخّرت"), slots: [{ options: ["dığ", "dik", "tığ"], answer: "dığ", role: R.dik }, { options: ["ın", "ım", "ı"], answer: "ın", role: R.poss }, { options: [" için", " gibi", " yüzünden"], answer: " için", role: R.icin }], explain: L("kal + dığ + ın + için: kaldığın için (k → ğ before a vowel).", "kal + dığ + ın + için: kaldığın için (k ← ğ قبل الحركة).", "kaldığın için") }) },
    { kind: "exercise", ex: fill({ id: "b1l7-f1", skill: "grammar", tag: "reason-purpose", sentence: "Ateşim ___ için doktora gittim.", gloss: G("I went to the doctor because I had a fever.", "ذهبتُ إلى الطبيب لأنه كانت عندي حرارة."), options: ["olduğu", "olmak", "oldum"], answer: 0, vocab: ["ates"], explain: L("“My fever existed” → ateşim olduğu için (the subject is ateş, 3rd person).", "«حرارتي كانت موجودة» ← ateşim olduğu için (الفاعل ateş، الغائب).", "olduğu için") }) },
    { kind: "exercise", ex: fill({ id: "b1l7-f2", skill: "grammar", tag: "reason-purpose", sentence: "İlaç ___ için eczaneye gidiyorum.", gloss: G("I'm going to the pharmacy to buy medicine.", "أنا ذاهب إلى الصيدلية لأشتري دواءً."), options: ["almak", "aldığım", "alırsam"], answer: 0, vocab: ["ilac", "eczane"], explain: L("Purpose → -mAk için: almak için.", "الغرض ← ‎-mAk için: almak için.", "almak için") }) },
    { kind: "exercise", ex: choice({ id: "b1l7-c2", skill: "grammar", tag: "reason-purpose", prompt: L("“The flights were cancelled because of the fog.”", "«أُلغيت الرحلات بسبب الضباب.»", "Sis ___ uçuşlar iptal edildi."), options: [{ tr: "Sis yüzünden uçuşlar iptal edildi." }, { tr: "Sis için uçuşlar iptal edildi." }, { tr: "Sisi için uçuşlar iptal edildi." }], answer: 0, explain: L("Noun + yüzünden = because of (something bad).", "اسم + yüzünden = بسبب (شيء سيئ).", "Sis yüzünden") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l7-d1",
        skill: "speaking",
        tag: "reason-purpose",
        lines: [
          { speaker: "Doktor", tr: "Geçmiş olsun. Şikâyetiniz ne?", gloss: G("Get well soon. What's the problem?", "سلامتك. ما شكواك؟") },
          { speaker: "Sen", tr: "Boğazım çok ağrıyor ve ateşim var.", gloss: G("My throat hurts a lot and I have a fever.", "حلقي يؤلمني كثيرًا وعندي حرارة.") },
          { speaker: "Doktor", tr: "Ne zamandan beri?", gloss: G("Since when?", "منذ متى؟") },
          { speaker: "Sen", tr: "Dünden beri.", gloss: G("Since yesterday.", "منذ أمس.") },
        ],
        gap: 1,
        options: ["Boğazım çok ağrıyor ve ateşim var.", "Boğaz ağrıyorum, ateş varım.", "Sağ olun, iyiyim."],
        answer: 0,
        vocab: ["bogaz", "ates", "agrimak"],
        explain: L("Body part + possessive + ağrıyor; ateşim var.", "عضو الجسم + الملكية + ağrıyor؛ ateşim var.", "Boğazım ağrıyor."),
      }),
    },
    {
      kind: "culture",
      emoji: "💊",
      title: L("Nöbetçi eczane and Turkish home remedies", "الصيدلية المناوبة والعلاجات المنزلية التركية", "Nöbetçi eczane"),
      body: L(
        "At night and on Sundays one pharmacy in each district stays open: the nöbetçi eczane (duty pharmacy). Every closed pharmacy posts its address on the door. Family doctors (aile hekimi) are free for residents. And every Turkish grandmother has a cure for a cold: ıhlamur (linden tea) with honey and lemon, and a bowl of hot soup.",
        "في الليل وأيام الأحد تبقى صيدلية واحدة مفتوحة في كل حيّ: «الصيدلية المناوبة» (nöbetçi eczane)، وتعلّق كل صيدلية مغلقة عنوانها على بابها. وطبيب الأسرة (aile hekimi) مجاني للمقيمين. ولكل جدّة تركية علاج للزكام: شاي الزيزفون (ıhlamur) مع العسل والليمون، وصحن شوربة ساخنة.",
        "Nöbetçi eczane, aile hekimi, ıhlamur.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l7-r1", skill: "reading", tag: "reason-purpose", prompt: P.read, passage: clinic, stimulus: { tr: "Yazar neden işe gitmedi?" }, options: [{ gloss: G("because he was ill", "لأنه كان مريضًا") }, { gloss: G("because of the snow", "بسبب الثلج") }, { gloss: G("because it was Sunday", "لأنه يوم أحد") }], answer: 0, explain: L("“Hasta olduğum için işe gitmedim.”", "«Hasta olduğum için işe gitmedim.»", "hasta olduğum için") }) },
    { kind: "exercise", ex: choice({ id: "b1l7-r2", skill: "reading", tag: "reason-purpose", prompt: P.read, passage: clinic, stimulus: { tr: "İyileşmek için ne yapması gerekiyor?" }, options: [{ gloss: G("rest for three days and drink lots of water", "يرتاح ثلاثة أيام ويشرب ماءً كثيرًا") }, { gloss: G("go to work", "يذهب إلى العمل") }, { gloss: G("go swimming", "يذهب للسباحة") }], answer: 0, explain: L("“İyileşmek için üç gün dinlenmem ve bol su içmem gerekiyormuş.”", "«İyileşmek için üç gün dinlenmem ve bol su içmem gerekiyormuş.»", "dinlenmek, su içmek") }) },
    { kind: "exercise", ex: listenText("b1l7-l1", "Kötü bir öksürüğüm var.", ["Kötü bir öksürüğüm var.", "Kötü bir öksürük yok.", "Öksürüyor musun?"], L("öksürük + üm → öksürüğüm (k → ğ).", "öksürük + üm ← öksürüğüm (k ← ğ).", "öksürüğüm"), "reason-purpose") },
    { kind: "exercise", ex: translate({ id: "b1l7-t1", skill: "writing", tag: "reason-purpose", source: G("I came here to learn Turkish.", "جئتُ إلى هنا لأتعلّم التركية."), accept: ["Türkçe öğrenmek için buraya geldim", "Buraya Türkçe öğrenmek için geldim"], explain: L("Purpose → öğrenmek için.", "الغرض ← öğrenmek için.", "Türkçe öğrenmek için buraya geldim.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l7-a1", skill: "writing", tag: "reason-purpose", gloss: G("I made an appointment with the doctor.", "أخذتُ موعدًا من الطبيب."), words: ["Doktordan", "randevu", "aldım"], distractors: ["Doktora"], vocab: ["randevu"], explain: L("Get an appointment FROM the doctor: doktordan randevu almak.", "يأخذ موعدًا من الطبيب: doktordan randevu almak.", "Doktordan randevu aldım.") }) },
    { kind: "exercise", ex: matchVocab("b1l7-m1", ["bas", "mide", "bogaz", "ates"], "emoji") },
    { kind: "exercise", ex: pictureChoice("ilac", ["grip", "eczane", "saglikli"], "b1l7-pc") },
    { kind: "exercise", ex: speak("b1l7-speak", "Geçmiş olsun, çabuk iyileş!", G("Get well soon — recover quickly!", "سلامتك، تعافَ سريعًا!"), ["saglikli"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 8 · The man who wears glasses: -(y)An ═══════════════════ */

const lostChild = {
  tr: "Anons: Sayın ziyaretçiler, kaleye giden yolda küçük bir çocuk bulduk. Çocuk yaklaşık beş yaşında, kırmızı mont giyen, kıvırcık saçlı bir erkek çocuk. Adı Mert. Çocuğu tanıyan veya ailesini gören varsa lütfen bilet gişesindeki polis memuruna haber versin. Teşekkür ederiz.",
  gloss: G(
    "Announcement: Dear visitors, we have found a little child on the road that goes to the castle. The child is a boy of about five, wearing a red coat, with curly hair. His name is Mert. If there is anyone who knows the child or has seen his family, please let the police officer at the ticket office know. Thank you.",
    "إعلان: أيها الزوار الكرام، وجدنا طفلًا صغيرًا على الطريق المؤدّي إلى القلعة. الطفل صبيّ في الخامسة تقريبًا، يلبس معطفًا أحمر، شعره مجعّد، واسمه مرت. إن كان هناك من يعرف الطفل أو رأى عائلته فليُخبر الشرطي عند شبّاك التذاكر. شكرًا لكم.",
  ),
};

export const relAnLesson: Lesson = {
  id: "b1-rel-an",
  unit: "b1-u3",
  order: 2,
  emoji: "👓",
  title: L("The One Who…: Relative Clauses with -(y)An", "الذي…: جمل الصلة بـ ‎-(y)An", "Sıfat-fiil: -(y)An"),
  subtitle: L("gözlük takan adam · bekleyen kadın · gelenler", "gözlük takan adam · bekleyen kadın · gelenler", "-(y)An ile insanları tanımlamak"),
  objectives: [
    L("Describe people with -(y)An: gözlük takan adam", "وصف الناس بـ ‎-(y)An: gözlük takan adam", "-(y)An"),
    L("Use -(y)An as a noun: gelenler, bilen var mı?", "استخدام ‎-(y)An اسمًا: gelenler وbilen var mı?", "-(y)An isim olarak"),
    L("Describe appearance: height, hair, glasses, beard", "وصف المظهر: الطول والشعر والنظارة واللحية", "Dış görünüş"),
  ],
  vocab: ["gozluk", "sakal", "sac", "boy", "giymek", "takmak", "tanimak", "kibar", "sessiz", "kilo"],
  grammar: ["relative-an"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "📢",
      title: L("A lost child at the castle", "طفل تائه عند القلعة", "Kalede kayıp çocuk"),
      text: L(
        "Amasra is a tiny fishing town on two peninsulas, with a Genoese castle and a bridge to an island. It’s a busy summer Sunday — and an announcement: a lost child “wearing a red coat”. To describe people, Turkish uses a participle in front of the noun: kırmızı mont giyen çocuk.",
        "أماسرا بلدة صيد صغيرة على شبه جزيرتين، فيها قلعة جنوية وجسر إلى جزيرة. إنه يوم أحد صيفي مزدحم، وفجأة إعلان: طفل تائه «يلبس معطفًا أحمر». لوصف الناس تستخدم التركية اسم فاعل قبل الاسم: kırmızı mont giyen çocuk.",
        "Kayıp çocuk: “kırmızı mont giyen çocuk”.",
      ),
    },
    { kind: "vocab", title: L("Describing people", "وصف الناس", "İnsanları tanımlamak"), items: ["gozluk", "sakal", "sac", "boy", "giymek", "takmak", "tanimak", "kibar", "sessiz", "kilo"] },
    {
      kind: "explain",
      title: L("The one who does: -(y)An", "الذي يفعل: ‎-(y)An", "-(y)An"),
      body: L(
        "Verb stem + **-(y)An** (en/an) = “who / which does (did, is doing)”, placed BEFORE the noun:\n**gözlük takan adam** (the man who wears glasses) · **bekleyen kadın** (the woman who is waiting) · **kaleye giden yol** (the road that goes to the castle)\nThe tense comes from context: **dün gelen misafir** (the guest who came yesterday).\nNegative: **gözlük takmayan** (who doesn’t wear glasses).\nUse it when the noun is the **subject** of the action.",
        "جذر الفعل + **-(y)An** ‏(en/an) = «الذي يفعل (فعل، يفعل الآن)»، ويوضع قبل الاسم:\n**gözlük takan adam** (الرجل الذي يضع نظارة) · **bekleyen kadın** (المرأة التي تنتظر) · **kaleye giden yol** (الطريق الذي يذهب إلى القلعة)\nويُفهم الزمن من السياق: **dün gelen misafir** (الضيف الذي جاء أمس).\nالنفي: **gözlük takmayan** (الذي لا يضع نظارة).\nاستخدمها عندما يكون الاسم هو **فاعل** الفعل.",
        "-(y)An: özne olan isim. gözlük takan adam.",
      ),
      examples: [
        { tr: "Gözlük takan adam benim öğretmenim.", gloss: G("The man wearing glasses is my teacher.", "الرجل الذي يضع النظارة هو معلّمي."), parts: [{ t: "Gözlük ", role: "object" }, { t: "tak", role: "root" }, { t: "an ", role: "suffix" }, { t: "adam ", role: "subject" }, { t: "benim öğretmenim.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic puts the relative after the noun: «الرجلُ الذي يضعُ نظارة». Turkish reverses it: Gözlük takan adam = “glasses-wearing man”. Closer to Arabic اسم الفاعل: «الرجل الواضع النظارة».", "العربية تضع جملة الصلة بعد الاسم: «الرجلُ الذي يضعُ نظارة»، والتركية تعكس الترتيب: Gözlük takan adam = «النظارة-الواضع الرجل». وهي أقرب إلى اسم الفاعل العربي: «الرجل الواضع النظارة».", "Arapçada الذي isimden sonra."),
        en: L("English: “the man who wears glasses” — Turkish: “glasses-wearing man”.", "الإنجليزية: the man who wears glasses.", "İngilizce: the man who…"),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l8-s1", skill: "grammar", tag: "relative-an", root: "bekle", rootGloss: G("wait", "ينتظر"), target: G("(the woman) who is waiting", "(المرأة) التي تنتظر"), slots: [{ options: ["y", "—", "n"], answer: "y", role: L("buffer", "حرف وصل", "kaynaştırma") }, { options: ["en", "an", "in"], answer: "en", role: R.an }], explain: L("Vowel stem → y; last vowel e → -en: bekleyen.", "جذر بحركة ← y، وآخر حركة e ← ‎-en: bekleyen.", "bekleyen") }) },
    { kind: "exercise", ex: fill({ id: "b1l8-f1", skill: "grammar", tag: "relative-an", sentence: "Kırmızı mont ___ çocuk kayboldu.", gloss: G("The child wearing a red coat got lost.", "الطفل الذي يلبس معطفًا أحمر ضاع."), options: ["giyen", "giydiği", "giyiyor"], answer: 0, vocab: ["giymek"], explain: L("The child is the subject (he wears) → -(y)An: giyen.", "الطفل هو الفاعل (هو يلبس) ← ‎-(y)An: giyen.", "giyen") }) },
    { kind: "exercise", ex: choice({ id: "b1l8-c1", skill: "grammar", tag: "relative-an", prompt: L("“the people who live in Amasra”", "«الناس الذين يعيشون في أماسرا»", "Amasra'da ___ insanlar"), options: [{ tr: "Amasra'da yaşayan insanlar" }, { tr: "Amasra'da yaşıyor insanlar" }, { tr: "İnsanlar Amasra'da yaşayan" }], answer: 0, explain: L("Participle BEFORE the noun: yaşa + y + an + insanlar.", "اسم الفاعل قبل الاسم: yaşa + y + an + insanlar.", "yaşayan insanlar") }) },
    {
      kind: "explain",
      title: L("-(y)An as a noun & appearance", "‎-(y)An اسمًا ووصف المظهر", "-(y)An isim olarak"),
      body: L(
        "Without a noun, -(y)An means “the one who”: **gelenler** (those who came) · **Bilen var mı?** (Does anyone know?) · **Türkçe konuşan var mı?** (Is there anyone who speaks Turkish?)\nDescribing appearance:\n**uzun boylu / kısa boylu** (tall / short) · **sarışın / esmer** (blond / dark) · **kıvırcık / düz saçlı** (curly- / straight-haired) · **sakallı, gözlüklü** · **kilolu / zayıf** (overweight / thin)\nGlasses, ties and jewellery: **takmak**; clothes: **giymek**.",
        "بلا اسم تعني ‎-(y)An «الذي / من»: **gelenler** (الذين جاؤوا) · **Bilen var mı?** (هل يعرف أحد؟) · **Türkçe konuşan var mı?** (هل يوجد من يتكلّم التركية؟)\nلوصف المظهر:\n**uzun boylu / kısa boylu** (طويل / قصير) · **sarışın / esmer** (أشقر / أسمر) · **kıvırcık / düz saçlı** (شعر مجعّد / ناعم) · **sakallı وgözlüklü** (ملتحٍ، بنظارة) · **kilolu / zayıf** (بدين / نحيف)\nالنظارة وربطة العنق والحليّ: **takmak**، والملابس: **giymek**.",
        "gelenler, bilen var mı? Dış görünüş: uzun boylu, sarışın, sakallı.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "b1l8-f2", skill: "grammar", tag: "relative-an", sentence: "Burada Arapça ___ var mı?", gloss: G("Is there anyone here who speaks Arabic?", "هل يوجد هنا من يتكلّم العربية؟"), options: ["konuşan", "konuşuyor", "konuştuğu"], answer: 0, explain: L("-(y)An as a noun: konuşan = someone who speaks.", "‎-(y)An اسمًا: konuşan = من يتكلّم.", "konuşan var mı?") }) },
    { kind: "exercise", ex: choice({ id: "b1l8-c2", skill: "vocabulary", tag: "relative-an", prompt: L("Which verb goes with “gözlük” (glasses)?", "أيّ فعل يُستخدم مع «gözlük» (النظارة)؟", "Gözlük…"), options: [{ tr: "takmak" }, { tr: "giymek" }, { tr: "almak" }], answer: 0, vocab: ["gozluk", "takmak"], explain: L("Glasses, jewellery, ties → takmak. Clothes → giymek.", "النظارة والحليّ وربطة العنق ← takmak، والملابس ← giymek.", "gözlük takmak") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l8-d1",
        skill: "speaking",
        tag: "relative-an",
        lines: [
          { speaker: "Polis", tr: "Kardeşiniz nasıl biri? Tarif eder misiniz?", gloss: G("What does your brother look like? Can you describe him?", "كيف يبدو أخوك؟ هل تصفه لي؟") },
          { speaker: "Sen", tr: "Uzun boylu, sakallı, gözlük takan bir adam.", gloss: G("A tall man with a beard who wears glasses.", "رجل طويل ملتحٍ يضع نظارة.") },
          { speaker: "Polis", tr: "Tamam, hemen arıyoruz.", gloss: G("OK, we're looking right away.", "حسنًا، سنبحث فورًا.") },
        ],
        gap: 1,
        options: ["Uzun boylu, sakallı, gözlük takan bir adam.", "Gözlük takıyor uzun adam sakallı.", "Kardeşim yarın gelecek."],
        answer: 0,
        vocab: ["sakal", "gozluk"],
        explain: L("Adjectives and the -(y)An clause all go before “adam”.", "الصفات وجملة ‎-(y)An كلها قبل «adam».", "gözlük takan bir adam"),
      }),
    },
    {
      kind: "culture",
      emoji: "🏰",
      title: L("Amasra: Genoese walls and the salad of the sea", "أماسرا: أسوار جنوية وسلطة البحر", "Amasra"),
      body: L(
        "Amasra was a Greek colony, then Roman, Byzantine and Genoese before the Ottomans took it in 1460. The town is famous for its fish restaurants and for the Amasra salad, and for the Kemere Bridge to Boztepe island. Fishermen still go out at dawn: the fish you eat at lunch was swimming that morning.",
        "كانت أماسرا مستعمرة يونانية، ثم رومانية وبيزنطية وجنوية، قبل أن يفتحها العثمانيون عام 1460. وتشتهر البلدة بمطاعم السمك و«سلطة أماسرا»، وبجسر كَمَره إلى جزيرة بوزتبه. وما زال الصيادون يخرجون عند الفجر: السمك الذي تأكله على الغداء كان يسبح ذلك الصباح.",
        "Ceneviz kalesi, balık restoranları, Kemere Köprüsü.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l8-r1", skill: "reading", tag: "relative-an", prompt: P.read, passage: lostChild, stimulus: { tr: "Çocuk nasıl biri?" }, options: [{ gloss: G("a boy wearing a red coat, with curly hair", "صبيّ يلبس معطفًا أحمر وشعره مجعّد") }, { gloss: G("a girl with glasses", "بنت تضع نظارة") }, { gloss: G("a tall boy with straight hair", "صبيّ طويل بشعر ناعم") }], answer: 0, explain: L("“kırmızı mont giyen, kıvırcık saçlı bir erkek çocuk”", "«kırmızı mont giyen, kıvırcık saçlı bir erkek çocuk»", "kırmızı mont giyen") }) },
    { kind: "exercise", ex: choice({ id: "b1l8-r2", skill: "reading", tag: "relative-an", prompt: P.read, passage: lostChild, stimulus: { tr: "Kim polise haber vermeli?" }, options: [{ gloss: G("anyone who knows the child or saw his family", "كل من يعرف الطفل أو رأى عائلته") }, { gloss: G("only the parents", "الوالدان فقط") }, { gloss: G("the ticket seller", "بائع التذاكر") }], answer: 0, vocab: ["tanimak"], explain: L("“Çocuğu tanıyan veya ailesini gören varsa…”", "«Çocuğu tanıyan veya ailesini gören varsa…»", "tanıyan, gören") }) },
    { kind: "exercise", ex: listenText("b1l8-l1", "Dün gelen misafirler çok kibardı.", ["Dün gelen misafirler çok kibardı.", "Dün misafirler geldi, kibar.", "Yarın gelecek misafirler kibar."], L("dün gelen misafirler = the guests who came yesterday.", "dün gelen misafirler = الضيوف الذين جاؤوا أمس.", "gelen misafirler"), "relative-an") },
    { kind: "exercise", ex: translate({ id: "b1l8-t1", skill: "writing", tag: "relative-an", source: G("Who is the man with the beard?", "من الرجل الملتحي؟"), accept: ["Sakallı adam kim", "O sakallı adam kim", "Sakalı olan adam kim"], vocab: ["sakal"], explain: L("sakal + lı = bearded: Sakallı adam kim?", "sakal + lı = ملتحٍ: Sakallı adam kim?", "Sakallı adam kim?") }) },
    { kind: "exercise", ex: arrange({ id: "b1l8-a1", skill: "writing", tag: "relative-an", gloss: G("The road that goes to the castle is closed.", "الطريق الذي يؤدّي إلى القلعة مغلق."), words: ["Kaleye", "giden", "yol", "kapalı"], distractors: ["gidiyor"], explain: L("Participle clause before the noun: kaleye giden yol.", "جملة اسم الفاعل قبل الاسم: kaleye giden yol.", "Kaleye giden yol kapalı.") }) },
    { kind: "exercise", ex: matchVocab("b1l8-m1", ["gozluk", "sakal", "sac", "boy"], "emoji") },
    { kind: "exercise", ex: typeWord("sessiz", "b1l8-tw") },
    { kind: "exercise", ex: speak("b1l8-speak", "Türkçe bilen var mı?", G("Does anyone speak Turkish?", "هل يوجد من يعرف التركية؟"), ["tanimak"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 9 · The fish I ate: -DIK / -(y)AcAK ═══════════════════ */

const postcard = {
  tr: "Sevgili Leyla, Amasra'dan selamlar! Kaldığımız pansiyon tam limanın yanında. Odamızdan gördüğümüz manzara inanılmaz. Dün balıkçının sabah yakaladığı balıkları yedik. Sana aldığım hediyeyi görünce çok seveceksin! Yarın tekneyle gideceğimiz adada yüzmek istiyorum. Ama en çok sahilde yaptığımız akşam yürüyüşlerini özleyeceğim. Sevgiler, Sara",
  gloss: G(
    "Dear Leyla, greetings from Amasra! The guesthouse where we're staying is right next to the harbour. The view we see from our room is incredible. Yesterday we ate the fish the fisherman caught that morning. You'll love the gift I bought you when you see it! Tomorrow I want to swim at the island we'll go to by boat. But most of all I'll miss the evening walks we take along the shore. Love, Sara",
    "عزيزتي ليلى، تحياتي من أماسرا! النُّزُل الذي نقيم فيه بجانب الميناء تمامًا. والمنظر الذي نراه من غرفتنا لا يُصدَّق. أمس أكلنا السمك الذي اصطاده الصياد في الصباح. وستحبّين كثيرًا الهدية التي اشتريتُها لكِ عندما ترينها! وغدًا أريد أن أسبح في الجزيرة التي سنذهب إليها بالقارب. لكن أكثر ما سأشتاق إليه هو نزهات المساء التي نقوم بها على الشاطئ. مع حبّي، سارة",
  ),
};

export const relDikLesson: Lesson = {
  id: "b1-rel-dik",
  unit: "b1-u3",
  order: 3,
  emoji: "🎣",
  title: L("The Thing I Did: -DIK and -(y)AcAK", "الشيء الذي فعلتُه: ‎-DIK و‎-(y)AcAK", "Sıfat-fiil: -DIK ve -(y)AcAK"),
  subtitle: L("aldığım hediye · kaldığımız otel · gideceğimiz ada", "aldığım hediye · kaldığımız otel · gideceğimiz ada", "Nesne ilgi cümleleri"),
  objectives: [
    L("Make object relatives with -DIK + possessive: aldığım hediye", "صياغة صلة المفعول بـ ‎-DIK + الملكية: aldığım hediye", "-DIK + iyelik"),
    L("Talk about future plans with -(y)AcAK: gideceğimiz yer", "التحدث عن الخطط بـ ‎-(y)AcAK: gideceğimiz yer", "-(y)AcAK + iyelik"),
    L("Choose between -(y)An and -DIK", "التمييز بين ‎-(y)An و‎-DIK", "-(y)An mı -DIK mı?"),
  ],
  vocab: ["kale", "liman", "balikci", "tekne", "manzara", "hediye", "ani", "yuruyus", "sahil", "ada"],
  grammar: ["relative-dik"],
  xp: 55,
  steps: [
    {
      kind: "intro",
      scene: "✉️",
      title: L("A postcard from the harbour", "بطاقة بريدية من الميناء", "Limandan bir kartpostal"),
      text: L(
        "Sara is writing a postcard to her friend: the guesthouse WE stay in, the view WE see, the gift I bought… When the noun is the object (or place) of someone else’s action, Turkish uses -DIK + a possessive that shows who did it.",
        "تكتب سارة بطاقة بريدية لصديقتها: النُّزُل الذي نقيم فيه، والمنظر الذي نراه، والهدية التي اشتريتُها… عندما يكون الاسم مفعولًا (أو مكانًا) لفعل شخص آخر، تستخدم التركية ‎-DIK + لاحقة ملكية تُبيّن من قام بالفعل.",
        "Sara'nın kartpostalı: kaldığımız, gördüğümüz, aldığım.",
      ),
    },
    { kind: "vocab", title: L("By the harbour", "عند الميناء", "Limanda"), items: ["kale", "liman", "balikci", "tekne", "manzara", "hediye", "ani", "yuruyus", "sahil", "ada"] },
    {
      kind: "explain",
      title: L("The thing someone did: -DIK + possessive", "الشيء الذي فعله أحدهم: ‎-DIK + الملكية", "-DIK + iyelik"),
      body: L(
        "Verb + **-DIK** (dık/dik/duk/dük; tık… after hard consonants) + **possessive** + noun:\n**aldığım hediye** (the gift I bought) · **aldığın hediye** (you bought) · **aldığı** (he) · **aldığımız** (we) · **aldığınız** · **aldıkları** (they)\nk → ğ before the possessive vowel: aldık + ım → **aldığım**.\nIt covers past and present: **okuduğum kitap** = the book I read / am reading.\nThe doer can be named with the genitive: **balıkçının yakaladığı balık** (the fish the fisherman caught).",
        "الفعل + **-DIK** ‏(dık/dik/duk/dük، وtık… بعد الحروف القاسية) + **الملكية** + الاسم:\n**aldığım hediye** (الهدية التي اشتريتُها) · **aldığın hediye** (اشتريتَها) · **aldığı** (اشتراها) · **aldığımız** (اشتريناها) · **aldığınız** · **aldıkları** (اشتروها)\nتتحوّل k إلى ğ قبل حركة الملكية: aldık + ım ← **aldığım**.\nوتشمل الماضي والحاضر: **okuduğum kitap** = الكتاب الذي قرأتُه / أقرؤه.\nويمكن ذكر الفاعل بالإضافة: **balıkçının yakaladığı balık** (السمك الذي اصطاده الصياد).",
        "-DIK + iyelik: aldığım, aldığın, aldığı, aldığımız, aldıkları.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("almak", "almak", "almak"), L("görmek", "görmek", "görmek"), L("gitmek (future)", "gitmek (مستقبل)", "gitmek (gelecek)")],
        rows: [
          ["ben", "aldığım", "gördüğüm", "gideceğim"],
          ["sen", "aldığın", "gördüğün", "gideceğin"],
          ["o", "aldığı", "gördüğü", "gideceği"],
          ["biz", "aldığımız", "gördüğümüz", "gideceğimiz"],
          ["siz", "aldığınız", "gördüğünüz", "gideceğiniz"],
          ["onlar", "aldıkları", "gördükleri", "gidecekleri"],
        ],
      },
      compare: {
        ar: L("Arabic «الهدية التي اشتريتُها» has the pronoun twice (تُ and ها). Turkish has it once, as a possessive: aldığım hediye = literally “my-buying gift”.", "في العربية «الهدية التي اشتريتُها» يتكرّر الضمير (تُ وها)، وفي التركية يأتي مرة واحدة في صورة ملكية: aldığım hediye = حرفيًّا «هدية شرائي».", "Arapçada التي + zamir."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l9-s1", skill: "grammar", tag: "relative-dik", root: "gör", rootGloss: G("see", "يرى"), target: G("(the view) we see", "(المنظر) الذي نراه"), slots: [{ options: ["düğ", "dığ", "tüğ"], answer: "düğ", role: R.dik }, { options: ["ümüz", "ımız", "üm"], answer: "ümüz", role: R.poss }], explain: L("ö → dük → düğ + ümüz: gördüğümüz.", "ö ← dük ← düğ + ümüz: gördüğümüz.", "gördüğümüz") }) },
    { kind: "exercise", ex: fill({ id: "b1l9-f1", skill: "grammar", tag: "relative-dik", sentence: "Sana ___ hediyeyi beğendin mi?", gloss: G("Did you like the gift I bought you?", "هل أعجبتك الهدية التي اشتريتُها لك؟"), options: ["aldığım", "alan", "aldım"], answer: 0, vocab: ["hediye"], explain: L("I bought it (the gift is the object) → -DIK + -Im: aldığım.", "أنا اشتريتُها (الهدية مفعول) ← ‎-DIK + ‎-Im: aldığım.", "aldığım hediye") }) },
    { kind: "exercise", ex: fill({ id: "b1l9-f2", skill: "grammar", tag: "relative-dik", sentence: "Balıkçının ___ balıklar çok tazeydi.", gloss: G("The fish the fisherman caught were very fresh.", "السمك الذي اصطاده الصياد كان طازجًا جدًّا."), options: ["yakaladığı", "yakalayan", "yakaladım"], answer: 0, vocab: ["balikci"], explain: L("Genitive doer (balıkçının) + -DIK + 3rd person possessive: yakaladığı.", "الفاعل بالإضافة (balıkçının) + ‎-DIK + ملكية الغائب: yakaladığı.", "yakaladığı") }) },
    {
      kind: "explain",
      title: L("Future relatives & -(y)An vs -DIK", "الصلة المستقبلية والتمييز بين ‎-(y)An و‎-DIK", "-(y)AcAK ve seçim"),
      body: L(
        "For the future, use **-(y)AcAK** + possessive: **gideceğimiz ada** (the island we will go to) · **yapacağın şey** (the thing you’ll do) · **okuyacağım kitap**\n**Which one?** Ask: is the noun the DOER?\n• Yes → **-(y)An**: **balık tutan adam** (the man who catches fish — the man does it)\n• No (object, place, time) → **-DIK**: **adamın tuttuğu balık** (the fish the man caught) · **kaldığımız otel** (the hotel we stay at)",
        "للمستقبل استخدم **-(y)AcAK** + الملكية: **gideceğimiz ada** (الجزيرة التي سنذهب إليها) · **yapacağın şey** (الشيء الذي ستفعله) · **okuyacağım kitap**\n**أيّهما أختار؟** اسأل: هل الاسم هو الفاعل؟\n• نعم ← **-(y)An**: **balık tutan adam** (الرجل الذي يصطاد السمك — الرجل هو الفاعل)\n• لا (مفعول، مكان، زمن) ← **-DIK**: **adamın tuttuğu balık** (السمك الذي اصطاده الرجل) · **kaldığımız otel** (الفندق الذي نقيم فيه)",
        "Gelecek: -(y)AcAK + iyelik. Özne → -(y)An; nesne/yer → -DIK.",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "b1l9-s2", skill: "grammar", tag: "relative-dik", root: "git", rootGloss: G("go", "يذهب"), target: G("(the island) we will go to", "(الجزيرة) التي سنذهب إليها"), slots: [{ options: ["eceğ", "acağ", "ecek"], answer: "eceğ", role: R.acak }, { options: ["imiz", "ımız", "im"], answer: "imiz", role: R.poss }], explain: L("git → gid + eceğ + imiz: gideceğimiz (t → d, k → ğ).", "git ← gid + eceğ + imiz: gideceğimiz (t ← d، وk ← ğ).", "gideceğimiz") }) },
    { kind: "exercise", ex: choice({ id: "b1l9-c1", skill: "grammar", tag: "relative-dik", prompt: L("“the man who caught the fish” vs “the fish the man caught” — choose “the fish the man caught”", "«الرجل الذي اصطاد السمك» أم «السمك الذي اصطاده الرجل»؟ اختر «السمك الذي اصطاده الرجل»", "Adamın … balık"), options: [{ tr: "adamın tuttuğu balık" }, { tr: "balık tutan adam" }, { tr: "adamın tutan balık" }], answer: 0, explain: L("The fish is the object → -DIK with the doer in the genitive.", "السمك مفعول ← ‎-DIK مع الفاعل في حالة الإضافة.", "adamın tuttuğu balık") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l9-d1",
        skill: "speaking",
        tag: "relative-dik",
        lines: [
          { speaker: "Garson", tr: "Ne alırsınız?", gloss: G("What would you like?", "ماذا تطلبون؟") },
          { speaker: "Sen", tr: "Bugün tuttuğunuz balıklardan ne var?", gloss: G("Which of the fish you caught today do you have?", "ما المتوفر من السمك الذي اصطدتموه اليوم؟") },
          { speaker: "Garson", tr: "Barbun ve istavrit var, çok taze.", gloss: G("We have red mullet and horse mackerel — very fresh.", "عندنا سلطان إبراهيم وسمك الإسقمري الصغير، طازج جدًّا.") },
        ],
        gap: 1,
        options: ["Bugün tuttuğunuz balıklardan ne var?", "Bugün tutan balıklar ne var?", "Balık tutuyor musunuz?"],
        answer: 0,
        vocab: ["balikci"],
        explain: L("The fish is the object of “you caught” → tuttuğunuz.", "السمك مفعول «اصطدتموه» ← tuttuğunuz.", "tuttuğunuz"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b1l9-r1", skill: "reading", tag: "relative-dik", prompt: P.read, passage: postcard, stimulus: { tr: "Pansiyon nerede?" }, options: [{ gloss: G("right next to the harbour", "بجانب الميناء تمامًا") }, { gloss: G("on the island", "في الجزيرة") }, { gloss: G("in the castle", "في القلعة") }], answer: 0, vocab: ["liman"], explain: L("“Kaldığımız pansiyon tam limanın yanında.”", "«Kaldığımız pansiyon tam limanın yanında.»", "limanın yanında") }) },
    { kind: "exercise", ex: choice({ id: "b1l9-r2", skill: "reading", tag: "relative-dik", prompt: P.read, passage: postcard, stimulus: { tr: "Sara en çok neyi özleyecek?" }, options: [{ gloss: G("the evening walks on the shore", "نزهات المساء على الشاطئ") }, { gloss: G("the fish", "السمك") }, { gloss: G("the boat", "القارب") }], answer: 0, vocab: ["yuruyus", "sahil"], explain: L("“…sahilde yaptığımız akşam yürüyüşlerini özleyeceğim.”", "«…sahilde yaptığımız akşam yürüyüşlerini özleyeceğim.»", "yürüyüşler") }) },
    { kind: "exercise", ex: listenText("b1l9-l1", "Okuduğun kitabı bana verir misin?", ["Okuduğun kitabı bana verir misin?", "Okuyan kitabı bana verir misin?", "Kitabı okudun mu?"], L("okuduğun kitap = the book you are reading / read.", "okuduğun kitap = الكتاب الذي تقرؤه / قرأتَه.", "okuduğun"), "relative-dik") },
    { kind: "exercise", ex: translate({ id: "b1l9-t1", skill: "writing", tag: "relative-dik", source: G("The view we saw was wonderful.", "المنظر الذي رأيناه كان رائعًا."), accept: ["Gördüğümüz manzara harikaydı", "Gördüğümüz manzara çok güzeldi", "Gördüğümüz manzara muhteşemdi"], vocab: ["manzara"], explain: L("gör + düğ + ümüz manzara; was wonderful → harikaydı.", "gör + düğ + ümüz manzara؛ كان رائعًا ← harikaydı.", "Gördüğümüz manzara harikaydı.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l9-a1", skill: "writing", tag: "relative-dik", gloss: G("This is the hotel where we stayed.", "هذا هو الفندق الذي أقمنا فيه."), words: ["Bu", "kaldığımız", "otel"], distractors: ["kalan"], explain: L("A place where we stayed → -DIK: kaldığımız otel.", "مكان أقمنا فيه ← ‎-DIK: kaldığımız otel.", "Bu kaldığımız otel.") }) },
    { kind: "exercise", ex: matchVocab("b1l9-m1", ["kale", "liman", "tekne", "ada"], "emoji") },
    { kind: "exercise", ex: pictureChoice("manzara", ["hediye", "ani", "sahil"], "b1l9-pc") },
    { kind: "exercise", ex: speak("b1l9-speak", "Bu, hayatımda yediğim en güzel balık!", G("This is the best fish I've ever eaten!", "هذا أطيب سمك أكلتُه في حياتي!"), ["balikci"]) },
  ],
};
