/**
 * C2 · Unit 2 · Akşehir — Humour, colloquial speech and pragmatics.
 * Nasreddin Hoca anecdotes (folk tradition), the -mIş of tales and punchlines,
 * spoken Turkish (fillers, m-reduplication, -sAnA, contractions), and the
 * social formulas that carry meaning beyond the words.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ C2 · Lesson 4 · Nasreddin Hoca: humour ═══════════════════ */

const kazan = {
  tr: "Bir gün Nasreddin Hoca komşusundan bir kazan ödünç almış. Birkaç gün sonra kazanın içine küçük bir tencere koyup geri götürmüş. Komşu şaşırmış: “Bu tencere ne?” Hoca, “Kazanınız doğurdu,” demiş. Komşu gülmüş ama tencereyi de almış. Aradan zaman geçmiş, Hoca kazanı yine istemiş, bu sefer geri getirmemiş. Komşu kapıya gelince Hoca üzgün bir yüzle, “Başınız sağ olsun, kazanınız öldü,” demiş. “Hiç kazan ölür mü?” diye bağırmış komşu. Hoca da gülümseyerek cevap vermiş: “Doğurduğuna inandın da öldüğüne neden inanmıyorsun?”",
  gloss: G(
    "One day Nasreddin Hoca borrowed a cauldron from his neighbour. A few days later he put a small pot inside it and took it back. The neighbour was surprised: “What's this pot?” The Hoca said, “Your cauldron gave birth.” The neighbour laughed, but he took the pot too. Time passed; the Hoca asked for the cauldron again, and this time he didn't bring it back. When the neighbour came to the door, the Hoca said with a sad face, “My condolences — your cauldron has died.” “Since when does a cauldron die?” shouted the neighbour. And the Hoca answered with a smile: “You believed it gave birth — why don't you believe it died?”",
    "استعار نصر الدين خوجة (جحا) يومًا قِدرًا كبيرًا من جاره. وبعد أيام وضع فيه قِدرًا صغيرًا وأعاده. فتعجّب الجار: «ما هذه القِدر؟» فقال الخوجة: «لقد ولدت قِدرُك.» فضحك الجار وأخذ القِدر الصغيرة أيضًا. ومرّ الزمن فاستعار الخوجة القِدر ثانيةً، وهذه المرّة لم يُعِدها. فلمّا جاء الجار إلى الباب قال الخوجة بوجه حزين: «عظّم الله أجرك، ماتت قِدرُك.» فصاح الجار: «وهل تموت القِدر؟!» فأجاب الخوجة مبتسمًا: «صدّقتَ أنها ولدت، فلماذا لا تصدّق أنها ماتت؟»",
  ),
};

export const humourLesson: Lesson = {
  id: "c2-humour",
  unit: "c2-u2",
  order: 1,
  emoji: "🫏",
  title: L("Nasreddin Hoca: The Logic of Humour", "نصر الدين خوجة: منطق الفكاهة", "Nasreddin Hoca ve mizah"),
  subtitle: L("fıkra · -mIş of tales · wordplay · punchlines", "النادرة · ‎-mIş الحكايات · التلاعب بالألفاظ · القفلة", "Fıkra dili, söz oyunları"),
  objectives: [
    L("Follow a fıkra told with the narrative -mIş", "متابعة نادرة تُروى بـ ‎-mIş السردية", "-mIş ile anlatılan fıkra"),
    L("Understand wordplay and why a punchline is funny", "فهم التلاعب بالألفاظ وسبب طرافة القفلة", "Söz oyunu ve nükte"),
    L("Retell a short anecdote in Turkish", "إعادة رواية نادرة قصيرة بالتركية", "Fıkra anlatmak"),
  ],
  vocab: ["fikra", "nukte", "espri", "kavuk", "esek", "kazan", "hazircevap", "saf", "kurnaz", "gulmece"],
  grammar: ["humour"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "🫏",
      title: L("Akşehir, home of the Hoca", "آق شهر: موطن الخوجة", "Hoca'nın şehri Akşehir"),
      text: L(
        "In Akşehir stands the tomb of Nasreddin Hoca — the same wise fool Arabs call Juha (جحا). His tomb has a locked gate but no walls: a joke in stone. Understanding humour is one of the last steps to mastery: you need vocabulary, culture, grammar and timing all at once.",
        "في آق شهر يقع ضريح نصر الدين خوجة، وهو الحكيم الأحمق نفسه الذي يعرفه العرب باسم جحا. ولضريحه بوّابة مقفلة بلا جدران: نكتة من حجر. وفهم الفكاهة من آخر خطوات الإتقان، إذ تحتاج إلى المفردات والثقافة والقواعد والتوقيت في آن واحد.",
        "Akşehir'de Nasreddin Hoca türbesi; mizah = ustalık.",
      ),
    },
    { kind: "vocab", title: L("Humour words", "مفردات الفكاهة", "Mizah kelimeleri"), items: ["fikra", "nukte", "espri", "kavuk", "esek", "kazan", "hazircevap", "saf", "kurnaz", "gulmece"] },
    {
      kind: "explain",
      title: L("How a fıkra is told", "كيف تُروى النادرة", "Fıkra nasıl anlatılır?"),
      body: L(
        "A **fıkra** has a fixed shape:\n• **Opening:** **Bir gün Hoca…** / **Adamın biri…** (A man once…) / **Temel ile Dursun…** (Black Sea jokes)\n• **Tense:** the hearsay **-mIş** (heard, not witnessed): **almış, götürmüş, demiş**\n• **Dialogue:** short lines with **demiş** / **diye sormuş**\n• **Punchline (nükte):** surprising logic, a pun or a reversal — told in **-DI** or as direct speech\nThe Hoca’s humour is **hazırcevap** (quick-witted): he plays **saf** (naive) but wins against the **kurnaz** (cunning). Never explain the joke — if listeners don’t laugh, say **“Anlayan anladı.”** (Those who got it, got it.)",
        "للنادرة (**fıkra**) شكل ثابت:\n• **الافتتاح:** **Bir gün Hoca…** (ذات يوم الخوجة…) / **Adamın biri…** (كان رجل…) / **Temel ile Dursun…** (نكات البحر الأسود)\n• **الزمن:** ‎**-mIş** المنقولة (سُمعت ولم تُشاهَد): **almış وgötürmüş وdemiş**\n• **الحوار:** جمل قصيرة مع **demiş** / **diye sormuş**\n• **القفلة (nükte):** منطق مفاجئ أو جناس أو انقلاب — تُروى بـ ‎**-DI** أو بالكلام المباشر\nوفكاهة الخوجة **حاضرة البديهة**: يتظاهر بـ**السذاجة** لكنه يغلب **الماكر**. ولا تشرح النكتة أبدًا؛ إن لم يضحك السامعون فقل **«Anlayan anladı.»** (مَن فهم فهم.)",
        "Fıkra: Bir gün…, -mIş, demiş, nükte.",
      ),
      table: {
        head: [L("Step", "المرحلة", "Aşama"), L("Example", "مثال", "Örnek")],
        rows: [
          ["opening", "Bir gün Hoca eşeğine ters binmiş."],
          ["question", "“Hocam, neden ters bindin?” diye sormuşlar."],
          ["punchline", "“Ben ters binmedim, eşek ters duruyor!” demiş."],
        ],
      },
      compare: {
        ar: L("The Juha tales are the same stories: «جحا وحماره», «القِدر التي ولدت». Turkish uses -mIş where Arabic uses «يُحكى أنّ…».", "نوادر جحا هي القصص نفسها: «جحا وحماره» و«القِدر التي ولدت». وتستعمل التركية ‎-mIş حيث تستعمل العربية «يُحكى أنّ…».", "Cuha fıkralarıyla aynı."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c2l4-f1", skill: "grammar", tag: "humour", sentence: "Bir gün Hoca pazara git___ .", gloss: G("One day the Hoca went to the market (so the story goes).", "ذات يوم ذهب الخوجة إلى السوق (كما يُحكى)."), options: ["miş", "ecek", "iyor"], answer: 0, explain: L("Tales use the hearsay -mIş.", "الحكايات تستعمل ‎-mIş المنقولة.", "gitmiş") }) },
    { kind: "exercise", ex: suffix({ id: "c2l4-s1", skill: "grammar", tag: "humour", root: "de", rootGloss: G("say", "يقول"), target: G("he said (so the story goes)", "قال (كما يُحكى)"), slots: [{ options: ["miş", "mış", "di"], answer: "miş", role: L("hearsay -mIş", "‎-mIş المنقولة", "rivayet -mIş") }], explain: L("de + miş = demiş — the key verb of every fıkra.", "de + miş = demiş — الفعل الأساسي في كل نادرة.", "demiş") }) },
    { kind: "exercise", ex: choice({ id: "c2l4-c1", skill: "vocabulary", tag: "humour", prompt: L("A person who always has a clever answer ready is…", "الشخص الذي لديه دائمًا جواب ذكي جاهز هو…", "Her zaman zekice cevap veren kişi:"), options: [{ tr: "hazırcevap" }, { tr: "saf" }, { tr: "kurnaz" }], answer: 0, vocab: ["hazircevap"], explain: L("hazır (ready) + cevap (answer).", "hazır (جاهز) + cevap (جواب).", "hazırcevap") }) },
    {
      kind: "explain",
      title: L("Wordplay: why it's funny", "التلاعب بالألفاظ: لماذا يُضحك؟", "Söz oyunu: neden komik?"),
      body: L(
        "Turkish humour loves **puns (cinas)** on homonyms and **literal readings of idioms**:\n• **yüz** = face / hundred / swim: **“Yüzme bilmiyorum ama yüz lira veririm!”**\n• **çay** = tea / stream · **dolu** = full / hail · **ocak** = January / stove / hearth\n• Literal idiom: Hoca is told **“Kulak ver!”** (Listen!) and asks **“Hangisini?”** (Which ear?)\n• **Logical reversal:** the Hoca accepts the neighbour’s absurd premise and follows it to the end (the cauldron that gave birth must also be able to die).\nAt C2 you should catch these instantly — and enjoy them.",
        "تحبّ الفكاهة التركية **الجناس (cinas)** في الكلمات المشتركة لفظًا و**القراءة الحرفية للتعابير الاصطلاحية**:\n• **yüz** = وجه / مئة / يسبح: **«Yüzme bilmiyorum ama yüz lira veririm!»** (لا أعرف السباحة لكنني أدفع مئة ليرة!)\n• **çay** = شاي / جدول ماء · **dolu** = ممتلئ / بَرَد · **ocak** = كانون الثاني / موقد\n• التعبير بالحرف: يُقال للخوجة **«Kulak ver!»** (أصغِ! حرفيًّا: أعطِ أذنًا) فيسأل **«Hangisini?»** (أيّهما؟)\n• **الانقلاب المنطقي:** يقبل الخوجة فرضية الجار العبثية ويتبعها إلى نهايتها (القِدر التي تلد لا بدّ أن تموت).\nوفي C2 ينبغي أن تلتقط هذه فورًا وتستمتع بها.",
        "Cinas: yüz, çay, dolu; deyimi gerçek anlamda almak.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l4-c2", skill: "reading", tag: "humour", prompt: L("“Yüzme bilmiyorum ama yüz lira veririm!” — what makes it a pun?", "«Yüzme bilmiyorum ama yüz lira veririm!» — ما الجناس هنا؟", "Söz oyunu nerede?"), options: [{ gloss: G("“yüz” = swim and “yüz” = hundred", "«yüz» = يسبح و«yüz» = مئة") }, { gloss: G("“lira” has two meanings", "«lira» لها معنيان") }, { gloss: G("“bilmek” means swim", "«bilmek» تعني يسبح") }], answer: 0, explain: L("Homonyms: yüzmek (swim) / yüz (100).", "كلمتان متشابهتان لفظًا: yüzmek (يسبح) / yüz (مئة).", "yüz") }) },
    { kind: "exercise", ex: fill({ id: "c2l4-f2", skill: "vocabulary", tag: "humour", sentence: "Saf görünen Hoca, ___ komşusuna güzel bir ders vermiş.", gloss: G("The naive-looking Hoca taught his cunning neighbour a fine lesson.", "لقّن الخوجة الذي يبدو ساذجًا جارَه الماكر درسًا جميلًا."), options: ["kurnaz", "hazırcevap", "eli açık"], answer: 0, vocab: ["kurnaz", "saf"], explain: L("saf ↔ kurnaz: the classic opposition.", "saf ↔ kurnaz: التضادّ الكلاسيكي.", "kurnaz") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l4-d1",
        skill: "speaking",
        tag: "humour",
        lines: [
          { speaker: "Arkadaş", tr: "Bir fıkra anlat da gülelim!", gloss: G("Tell a joke so we can laugh!", "احكِ نادرة لنضحك!") },
          { speaker: "Sen", tr: "Bir gün Hoca eşeğine ters binmiş. “Neden ters bindin?” diye sormuşlar. “Ben ters binmedim, eşek ters duruyor!” demiş.", gloss: G("One day the Hoca rode his donkey backwards. They asked, “Why did you get on backwards?” He said, “I didn't — the donkey is facing the wrong way!”", "ذات يوم ركب الخوجة حماره بالمقلوب. فسألوه: «لماذا ركبت بالمقلوب؟» فقال: «لم أركب بالمقلوب، الحمار هو الواقف بالمقلوب!»") },
          { speaker: "Arkadaş", tr: "Hahaha, çok iyi!", gloss: G("Hahaha, very good!", "هههه، رائعة!") },
        ],
        gap: 1,
        options: ["Bir gün Hoca eşeğine ters binmiş. “Neden ters bindin?” diye sormuşlar. “Ben ters binmedim, eşek ters duruyor!” demiş.", "Hoca bir eşektir, bitti.", "Fıkra anlatmayı bilmem ama yarın bir fıkra olacak."],
        answer: 0,
        vocab: ["esek", "fikra"],
        explain: L("Opening + -mIş + dialogue + punchline.", "افتتاح + ‎-mIş + حوار + قفلة.", "demiş"),
      }),
    },
    {
      kind: "culture",
      emoji: "😂",
      title: L("Temel, Dursun and Aziz Nesin", "تمل ودورسون وعزيز نسين", "Temel, Dursun ve Aziz Nesin"),
      body: L(
        "Besides the Hoca, every Turk knows the Black Sea characters Temel and Dursun, whose jokes play on regional stereotypes. Modern Turkish satire (gülmece) was shaped by Aziz Nesin, whose short stories mock bureaucracy, and by cartoon magazines like Gırgır, LeMan and Uykusuz. Political jokes are a long tradition — Ottoman shadow theatre (Karagöz and Hacivat) already laughed at officials.",
        "إلى جانب الخوجة يعرف كل تركي شخصيتَي البحر الأسود تمل ودورسون اللتين تلعب نكاتهما على الصور النمطية المحلّية. وقد شكّل عزيز نسين الأدب الساخر التركي الحديث بقصصه القصيرة التي تسخر من البيروقراطية، ومعه مجلّات الكاريكاتير مثل «Gırgır» و«LeMan» و«Uykusuz». والنكتة السياسية تقليد قديم، فقد ضحك مسرح خيال الظلّ العثماني (قره كوز وحاجيواد) على المسؤولين منذ زمن.",
        "Temel ile Dursun, Aziz Nesin, Karagöz ve Hacivat.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l4-r1", skill: "reading", tag: "humour", prompt: P.read, passage: kazan, stimulus: { tr: "Hoca kazanı ilk kez geri verirken ne yaptı?" }, options: [{ gloss: G("He put a small pot inside it", "وضع فيه قِدرًا صغيرة") }, { gloss: G("He kept it", "احتفظ به") }, { gloss: G("He broke it", "كسره") }], answer: 0, vocab: ["kazan"], explain: L("“…kazanın içine küçük bir tencere koyup geri götürmüş.”", "«…kazanın içine küçük bir tencere koyup geri götürmüş.»", "tencere") }) },
    { kind: "exercise", ex: choice({ id: "c2l4-r2", skill: "reading", tag: "humour", prompt: P.read, passage: kazan, stimulus: { tr: "Fıkranın nüktesi nedir?" }, options: [{ gloss: G("If a cauldron can give birth, it can also die.", "إذا كانت القِدر تلد فيمكنها أن تموت أيضًا.") }, { gloss: G("Cauldrons are expensive.", "القدور غالية.") }, { gloss: G("Neighbours should not lend things.", "يجب ألّا يُعير الجيران أشياءهم.") }], answer: 0, vocab: ["nukte"], explain: L("The Hoca turns the greedy neighbour's own logic against him.", "يقلب الخوجة منطق الجار الطمّاع عليه.", "Doğurduğuna inandın da…") }) },
    { kind: "exercise", ex: listenText("c2l4-l1", "Hoca gülümseyerek cevap vermiş.", ["Hoca gülümseyerek cevap vermiş.", "Hoca ağlayarak kaçmış.", "Hoca cevap vermemiş."], L("-(y)ArAk + -mIş: storytelling style.", "‎-(y)ArAk + ‎-mIş: أسلوب الحكاية.", "gülümseyerek"), "humour") },
    { kind: "exercise", ex: translate({ id: "c2l4-t1", skill: "writing", tag: "humour", source: G("Those who got it, got it. (set phrase after a joke)", "مَن فهم فهم. (عبارة ثابتة بعد النكتة)"), accept: ["Anlayan anladı"], explain: L("Anlayan anladı — never explain the joke.", "Anlayan anladı — لا تشرح النكتة أبدًا.", "Anlayan anladı") }) },
    { kind: "exercise", ex: arrange({ id: "c2l4-a1", skill: "writing", tag: "humour", gloss: G("The Hoca's turban was very big.", "كانت عمامة الخوجة كبيرة جدًّا."), words: ["Hoca'nın", "kavuğu", "çok", "büyükmüş"], distractors: ["kazanı"], vocab: ["kavuk"], explain: L("Narrative -mIş on a noun predicate: büyükmüş.", "‎-mIş السردية مع الخبر الاسمي: büyükmüş.", "büyükmüş") }) },
    { kind: "exercise", ex: matchVocab("c2l4-m1", ["fikra", "esek", "kazan", "kavuk"]) },
    { kind: "exercise", ex: pictureChoice("esek", ["kazan", "kavuk", "fikra"], "c2l4-pc") },
    { kind: "exercise", ex: speak("c2l4-speak", "Doğurduğuna inandın da öldüğüne neden inanmıyorsun?", G("You believed it gave birth — why don't you believe it died?", "صدّقتَ أنها ولدت فلماذا لا تصدّق أنها ماتت؟"), ["kazan"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 5 · How Turks really talk ═══════════════════ */

const chat = {
  tr: "— Ayşe, naber ya? Bayağı zamandır görüşmedik!\n— Valla iyiyim, sen? Şey… duydun mu, Mert işten ayrılmış!\n— Yok artık! O işi ne kadar seviyordu.\n— Aynen. Patronla tartışmışlar falan filan, sonra istifa etmiş.\n— Hadi ya! Peki şimdi ne yapıyormuş?\n— Kafe mafe açacakmış, bilmiyorum. Acayip heyecanlıymış ama.\n— Eyvah, otobüsüm geldi! Sonra ararım seni, tamam mı?\n— Tamam, boş ver, koş koş!",
  gloss: G(
    "— Ayşe, what's up? We haven't seen each other for ages!\n— Honestly I'm fine, you? Um… did you hear, Mert has apparently quit his job!\n— No way! He loved that job so much.\n— Exactly. He argued with the boss and stuff, then apparently resigned.\n— Come on! So what's he doing now?\n— He's going to open a café or something, I don't know. But apparently he's incredibly excited.\n— Oh no, my bus has come! I'll call you later, OK?\n— OK, never mind, run, run!",
    "— عائشة، شو الأخبار؟ صار لنا زمان ما شفنا بعض!\n— والله منيحة، وإنتِ؟ يعني… سمعتِ؟ ميرت ترك شغله على ما يبدو!\n— معقول؟! كان يحبّ هالشغل كتير.\n— بالضبط. تخانق مع المدير وهيك، وبعدين استقال.\n— لا والله! طيّب شو عم يعمل هلّق؟\n— بدّه يفتح كافيه أو شي هيك، ما بعرف. بس متحمّس كتير.\n— يا ويلي، إجا الباص! بحكيكِ بعدين، ماشي؟\n— ماشي، ولا يهمّك، ركضي ركضي!",
  ),
};

export const colloquialLesson: Lesson = {
  id: "c2-colloquial",
  unit: "c2-u2",
  order: 2,
  emoji: "💬",
  title: L("How Turks Really Talk", "كيف يتكلّم الأتراك فعلًا", "Gündelik konuşma dili"),
  subtitle: L("şey · ya · falan · m-reduplication · -sAnA · yok artık", "şey · ya · falan · التكرار بالميم · ‎-sAnA · yok artık", "Dolgu sözcükleri, ikilemeler, ünlemler"),
  objectives: [
    L("Understand fast informal speech, fillers and contractions", "فهم الكلام العامّي السريع وكلمات الحشو والاختصارات", "Hızlı konuşmayı anlamak"),
    L("Use m-reduplication (kafe mafe), -sAnA and reaction words", "استعمال التكرار بالميم (kafe mafe) و‎-sAnA وكلمات ردّ الفعل", "İkilemeler ve ünlemler"),
    L("Know when colloquial forms are (in)appropriate", "معرفة متى تناسب الصيغ العامّية ومتى لا تناسب", "Doğru bağlamda kullanmak"),
  ],
  vocab: ["falan-filan", "valla", "yok-artik", "hadi-ya", "bos-ver", "eyvah", "bayagi", "acayip", "resmen", "sey"],
  grammar: ["colloquial"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "🚌",
      title: L("At the Akşehir bus station", "في محطّة حافلات آق شهر", "Akşehir otogarında"),
      text: L(
        "Textbook Turkish says “Ne yapıyorsun?”; real Turkish says “Napıyon ya?”. Two friends meet at the bus station and talk at full speed, full of fillers, reactions and half-finished sentences. At C2 you need to understand this effortlessly — and use some of it, carefully, with friends.",
        "تقول تركية الكتب «Ne yapıyorsun?»، أما التركية الحقيقية فتقول «Napıyon ya?». تلتقي صديقتان في محطّة الحافلات وتتكلّمان بأقصى سرعة، والكلام مليء بكلمات الحشو وردود الفعل والجمل غير المكتملة. وفي C2 عليك أن تفهم هذا بلا جهد، وأن تستعمل بعضه بحذر مع الأصدقاء.",
        "Ders kitabı Türkçesi ≠ sokak Türkçesi.",
      ),
    },
    { kind: "vocab", title: L("Spoken words", "كلمات الكلام اليومي", "Konuşma dili"), items: ["falan-filan", "valla", "yok-artik", "hadi-ya", "bos-ver", "eyvah", "bayagi", "acayip", "resmen", "sey"] },
    {
      kind: "explain",
      title: L("Fillers, particles and reactions", "كلمات الحشو والأدوات وردود الفعل", "Dolgu, edat ve tepki sözcükleri"),
      body: L(
        "**Fillers** buy time: **şey…** (um, thing) · **yani** (I mean) · **hani** (you know) · **işte** (well, you see) · **nasıl desem** (how shall I put it)\n**Particles** add emotion: **ya** (softens or stresses: **Gel ya!**) · **ki** at the end (**Bilmem ki…** = I really don’t know) · **be** (rough: **Sus be!**) · **yahu** (oh come on)\n**Reactions:** **Yok artık!** (No way!) · **Hadi ya!** (Really?!) · **Aynen!** (Exactly!) · **Eyvah!** (Oh no!) · **Oh be!** (Ahh, relief!) · **Of ya!** (Ugh!)\n**Intensifiers:** **bayağı** (pretty), **acayip** (incredibly), **resmen** (literally), **feci** (terribly), **çok fena** (crazy good / bad — context!)",
        "**كلمات الحشو** تكسب الوقت: **şey…** (يعني / الشيء) · **yani** (أقصد) · **hani** (تعرف) · **işte** (يعني / ها هو) · **nasıl desem** (كيف أقول)\n**الأدوات** تضيف العاطفة: **ya** (تلطّف أو تؤكّد: **Gel ya!** تعال بقى!) · **ki** في آخر الجملة (**Bilmem ki…** = والله ما بعرف) · **be** (خشنة: **Sus be!** اسكت!) · **yahu** (يا رجل!)\n**ردود الفعل:** **Yok artık!** (معقول؟!) · **Hadi ya!** (حقًّا؟!) · **Aynen!** (بالضبط!) · **Eyvah!** (يا ويلي!) · **Oh be!** (آه، ارتحت!) · **Of ya!** (أفّ!)\n**المكثّفات:** **bayağı** (كثيرًا)، **acayip** (للغاية)، **resmen** (حرفيًّا)، **feci** (بشكل فظيع)، **çok fena** (رائع جدًّا أو سيّئ جدًّا — حسب السياق!)",
        "şey, yani, hani, işte; ya, be; Yok artık!, Hadi ya!, Aynen!",
      ),
      compare: {
        ar: L("Like Levantine «يعني», «هيك», «والله», «شو؟!»: Turkish yani, işte, valla and Hadi ya! do the same work. Valla even comes from «والله» — but in Turkish it carries no oath, it is just “honestly”.", "مثل «يعني» و«هيك» و«والله» و«شو؟!» في الشامية: تؤدّي yani وişte وvalla وHadi ya! الوظيفة نفسها. بل إن valla من «والله»، لكنها في التركية لا تحمل معنى القسم، بل تعني «بصراحة» فحسب.", "yani = يعني"),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l5-c1", skill: "listening", tag: "colloquial", prompt: L("Your friend says “Piyangoyu kazandım!” Natural reaction:", "يقول صديقك «Piyangoyu kazandım!» ردّ الفعل الطبيعي:", "Doğal tepki:"), options: [{ tr: "Yok artık!" }, { tr: "Saygılarımla." }, { tr: "Başınız sağ olsun." }], answer: 0, vocab: ["yok-artik"], explain: L("Yok artık! = No way!", "Yok artık! = معقول؟!", "Yok artık") }) },
    { kind: "exercise", ex: fill({ id: "c2l5-f1", skill: "listening", tag: "colloquial", sentence: "___ , anahtarı evde unuttum!", gloss: G("Oh no, I forgot the key at home!", "يا ويلي، نسيت المفتاح في البيت!"), options: ["Eyvah", "Aynen", "Valla"], answer: 0, vocab: ["eyvah"], explain: L("Eyvah = oh no (alarm).", "Eyvah = يا ويلي (فزع).", "Eyvah") }) },
    {
      kind: "explain",
      title: L("m-reduplication, -sAnA and contractions", "التكرار بالميم و‎-sAnA والاختصارات", "m'li ikileme, -sAnA ve kısaltmalar"),
      body: L(
        "**m-reduplication** = “and stuff like that”, often dismissive: **kitap mitap** (books and such) · **kafe mafe** · **çay may** · words beginning with m use **falan**: **masa falan**.\n**-sAnA / -sAnIzA** = impatient or friendly imperative: **Gelsene!** (Come on, come!) · **Baksana!** (Hey, look!) · **Otursanıza!** (Do sit down!)\n**Contractions** in speech:\n• **-yor-sun → -yon:** geliyon, napıyon · **-yor-um → -yom:** biliyom\n• **bir → bi’** · **şimdi → şimdi/şindi** · **ne yapayım → napim**\n• **-AcAk → -cAk:** gelicem (= geleceğim)\nNEVER write these in formal texts or exams — but you must understand them in films, series and on the street.",
        "**التكرار بالميم** = «وما شابه»، وكثيرًا ما يحمل استخفافًا: **kitap mitap** (كتب وما شابه) · **kafe mafe** · **çay may** · والكلمات التي تبدأ بالميم تستعمل **falan**: **masa falan**.\n**-sAnA / -sAnIzA** = أمر نافد الصبر أو ودّي: **Gelsene!** (تعال بقى!) · **Baksana!** (اسمع / انظر!) · **Otursanıza!** (تفضّلوا اجلسوا!)\n**الاختصارات** في الكلام:\n• **-yor-sun ← -yon:** geliyon وnapıyon · **-yor-um ← -yom:** biliyom\n• **bir ← bi’** · **ne yapayım ← napim**\n• **-AcAk ← -cAk:** gelicem (= geleceğim)\nلا تكتبها أبدًا في النصوص الرسمية أو الامتحانات، لكن عليك أن تفهمها في الأفلام والمسلسلات وفي الشارع.",
        "kitap mitap; Gelsene!; geliyon, biliyom, gelicem.",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "c2l5-s1", skill: "grammar", tag: "colloquial", root: "bak", rootGloss: G("look", "ينظر"), target: G("hey, look! (friendly / impatient)", "انظر! / اسمع! (ودّي / نافد الصبر)"), slots: [{ options: ["sana", "sene", "san"], answer: "sana", role: L("-sAnA imperative", "الأمر ‎-sAnA", "-sAnA") }], explain: L("bak + sana = Baksana!", "bak + sana = Baksana!", "Baksana") }) },
    { kind: "exercise", ex: choice({ id: "c2l5-c2", skill: "listening", tag: "colloquial", prompt: L("“Gelicem” in standard written Turkish is…", "«Gelicem» بالتركية المكتوبة المعيارية هي…", "Yazı dilinde:"), options: [{ tr: "geleceğim" }, { tr: "geliyorum" }, { tr: "gelirim" }], answer: 0, explain: L("gelicem = geleceğim (spoken).", "gelicem = geleceğim (منطوقة).", "geleceğim") }) },
    { kind: "exercise", ex: fill({ id: "c2l5-f2", skill: "vocabulary", tag: "colloquial", sentence: "Film ___ güzeldi, bence mutlaka izle.", gloss: G("The film was pretty good; I think you should definitely watch it.", "كان الفيلم جميلًا جدًّا، برأيي شاهده حتمًا."), options: ["bayağı", "resmî", "saygılı"], answer: 0, vocab: ["bayagi"], explain: L("bayağı = pretty, quite (colloquial).", "bayağı = كثيرًا (عامّية).", "bayağı") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l5-d1",
        skill: "speaking",
        tag: "colloquial",
        lines: [
          { speaker: "Can", tr: "Ya, dün maçı izledin mi? Acayip bir maçtı!", gloss: G("Hey, did you watch the match yesterday? It was an incredible match!", "شفت الماتش مبارح؟ كان ماتش خرافي!") },
          { speaker: "Sen", tr: "Yok ya, izleyemedim. Şey… işten geç çıktım. Kim kazandı?", gloss: G("Nah, I couldn't watch it. Um… I left work late. Who won?", "لا والله، ما قدرت أشوفه. يعني… طلعت من الشغل متأخّر. مين ربح؟") },
          { speaker: "Can", tr: "Üç sıfır kazandık, resmen şov yaptık!", gloss: G("We won three–nil, we literally put on a show!", "ربحنا ثلاثة صفر، عملنا شو حرفيًّا!") },
        ],
        gap: 1,
        options: ["Yok ya, izleyemedim. Şey… işten geç çıktım. Kim kazandı?", "Sayın Can, maçı izlemediğimi bildiririm.", "Maç mı? Gereğini arz ederim."],
        answer: 0,
        vocab: ["sey", "acayip", "resmen"],
        explain: L("Informal register matches informal question: Yok ya, şey…", "مستوى عامّي يناسب سؤالًا عامّيًّا: Yok ya، şey…", "Yok ya"),
      }),
    },
    {
      kind: "culture",
      emoji: "📺",
      title: L("Learning from dizi", "التعلّم من المسلسلات", "Dizilerden öğrenmek"),
      body: L(
        "Turkish TV series (dizi) are watched in over 150 countries and are one of the best sources of real spoken Turkish. A useful method: watch with Turkish subtitles, pause at every “ya”, “şey”, “hadi ya” and note how the tone changes the meaning. But beware: dizi characters swear, exaggerate and use slang that you shouldn’t copy at a job interview!",
        "تُشاهد المسلسلات التركية في أكثر من 150 دولة، وهي من أفضل مصادر التركية المحكية الحقيقية. وطريقة مفيدة: شاهِد بترجمة تركية، وأوقف المشهد عند كل «ya» و«şey» و«hadi ya» ولاحظ كيف تغيّر النبرة المعنى. لكن انتبه: شخصيات المسلسلات تشتم وتبالغ وتستعمل عامّية لا ينبغي أن تقلّدها في مقابلة عمل!",
        "Dizi = gerçek konuşma dili; ama argoya dikkat.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l5-r1", skill: "reading", tag: "colloquial", prompt: P.read, passage: chat, stimulus: { tr: "Mert ne yapmış?" }, options: [{ gloss: G("He quit his job", "ترك عمله") }, { gloss: G("He got married", "تزوّج") }, { gloss: G("He missed the bus", "فاتته الحافلة") }], answer: 0, vocab: ["yok-artik"], explain: L("“Mert işten ayrılmış!” … “istifa etmiş.”", "«Mert işten ayrılmış!» … «istifa etmiş.»", "işten ayrılmış") }) },
    { kind: "exercise", ex: choice({ id: "c2l5-r2", skill: "reading", tag: "colloquial", prompt: P.read, passage: chat, stimulus: { tr: "“Kafe mafe açacakmış” ne anlatıyor?" }, options: [{ gloss: G("He'll open a café or something like that (not sure)", "سيفتح كافيه أو شيئًا من هذا القبيل (غير متأكّدة)") }, { gloss: G("He'll open two cafés", "سيفتح مقهيين") }, { gloss: G("He already opened a café", "فتح مقهى بالفعل") }], answer: 0, explain: L("m-reduplication = vague “and so on”; -mIş = hearsay.", "التكرار بالميم = «وما شابه» على نحو مبهم؛ ‎-mIş = خبر منقول.", "kafe mafe") }) },
    { kind: "exercise", ex: listenText("c2l5-l1", "Boş ver, önemli değil, sonra konuşuruz.", ["Boş ver, önemli değil, sonra konuşuruz.", "Boş değil, şimdi konuşalım.", "Önemli bir konu, hemen konuşmalıyız."], L("Boş ver = never mind.", "Boş ver = لا تهتمّ / انسَ الأمر.", "Boş ver"), "colloquial") },
    { kind: "exercise", ex: translate({ id: "c2l5-t1", skill: "writing", tag: "colloquial", source: G("Honestly, I don't know. (colloquial)", "والله ما بعرف. (عامّية)"), accept: ["Valla bilmiyorum", "Valla bilmiyom", "Vallahi bilmiyorum", "Valla bilmem"], vocab: ["valla"], explain: L("valla = honestly (from vallahi).", "valla = بصراحة (من vallahi).", "Valla") }) },
    { kind: "exercise", ex: arrange({ id: "c2l5-a1", skill: "writing", tag: "colloquial", gloss: G("I bought bread, cheese and stuff.", "اشتريت خبزًا وجبنًا وهكذا."), words: ["Ekmek,", "peynir", "falan", "filan", "aldım"], distractors: ["saygılarımla"], vocab: ["falan-filan"], explain: L("falan filan = and stuff.", "falan filan = وما شابه.", "falan filan") }) },
    { kind: "exercise", ex: matchVocab("c2l5-m1", ["eyvah", "bos-ver", "valla", "acayip"]) },
    { kind: "exercise", ex: typeWord("bayagi", "c2l5-tw") },
    { kind: "exercise", ex: speak("c2l5-speak", "Hadi ya, şaka yapıyorsun!", G("Come on, you're joking!", "معقول؟! أنت تمزح!"), ["hadi-ya"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 6 · Saying more than the words ═══════════════════ */

const visit = {
  tr: "Komşumuz Nermin Hanım geçen hafta ameliyat oldu. Annemle birlikte “geçmiş olsun” ziyaretine gittik. Kapıda “Hoş geldiniz, zahmet ettiniz,” dedi. Annem, “Estağfurullah, ne zahmeti,” diye karşılık verdi. Nermin Hanım’ın torunu da oradaydı; annem çocuğu görünce “Maşallah, ne kadar büyümüş, nazar değmesin!” dedi. Çıkarken Nermin Hanım, “Yine bekleriz,” dedi. Annem de “İnşallah, siz de bize buyurun,” dedi. Eve dönünce anneme “Gerçekten tekrar gidecek miyiz?” diye sordum. Gülümsedi: “Bakarız, kızım.”",
  gloss: G(
    "Our neighbour Nermin Hanım had surgery last week. My mother and I went on a “get well” visit. At the door she said, “Welcome, you shouldn't have troubled yourselves.” My mother replied, “Not at all, what trouble?” Nermin Hanım's grandchild was there too; when my mother saw the child she said, “Mashallah, how big he's grown — touch wood!” As we left, Nermin Hanım said, “Come again.” My mother said, “God willing, and you come to us too.” When we got home I asked my mother, “Are we really going again?” She smiled: “We'll see, my girl.”",
    "أجرت جارتنا نرمين هانم عملية جراحية الأسبوع الماضي، فذهبت مع أمّي في زيارة «سلامتك». وعند الباب قالت: «أهلًا وسهلًا، تكلّفتم.» فردّت أمّي: «العفو، أيّ كلفة؟» وكان حفيد نرمين هانم هناك أيضًا، فلمّا رأته أمّي قالت: «ما شاء الله، كم كبر! اللهم بارك!» وعند خروجنا قالت نرمين هانم: «ننتظركم ثانيةً.» فقالت أمّي: «إن شاء الله، وأنتم تفضّلوا عندنا.» ولمّا عدنا إلى البيت سألت أمّي: «هل سنذهب ثانيةً فعلًا؟» فابتسمت: «سنرى يا ابنتي.»",
  ),
};

export const pragmaticsLesson: Lesson = {
  id: "c2-pragmatics",
  unit: "c2-u2",
  order: 3,
  emoji: "🧿",
  title: L("Saying More Than the Words", "ما وراء الكلمات", "Sözün ötesi: edimbilim"),
  subtitle: L("inşallah · maşallah · estağfurullah · bakarız · indirect refusals", "inşallah · maşallah · estağfurullah · bakarız · الرفض غير المباشر", "Kalıp sözler ve dolaylı anlam"),
  objectives: [
    L("Use social formulas for illness, death, success, food and visits", "استعمال العبارات الاجتماعية في المرض والموت والنجاح والطعام والزيارات", "Durumlara göre kalıp sözler"),
    L("Understand indirect refusals and polite insistence", "فهم الرفض غير المباشر والإلحاح المهذّب", "Dolaylı ret ve ısrar"),
    L("Notice where Turkish use differs from Arabic (estağfurullah, inşallah)", "ملاحظة اختلاف الاستعمال التركي عن العربي (estağfurullah وinşallah)", "Arapçadan farklı kullanımlar"),
  ],
  vocab: ["insallah", "masallah", "estagfurullah", "eline-saglik", "basiniz-sag-olsun", "hayirli-olsun", "gecmis-olsun", "bakariz", "nazar-degmesin", "kismet"],
  grammar: ["pragmatics"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "🧿",
      title: L("The unwritten rules", "القواعد غير المكتوبة", "Yazılı olmayan kurallar"),
      text: L(
        "Grammar tells you what a sentence means; pragmatics tells you what the speaker means. “Bakarız” (we’ll see) often means “no”; “Zahmet ettiniz” (you troubled yourself) is a thank-you; and the right formula at a funeral or a birth matters more than perfect grammar. This is where many advanced learners still sound foreign.",
        "تخبرك القواعد بما تعنيه الجملة، أما التداولية فتخبرك بما يعنيه المتكلّم. فـ «Bakarız» (سنرى) تعني غالبًا «لا»، و«Zahmet ettiniz» (تكلّفتم) شكر، واختيار العبارة الصحيحة في العزاء أو عند الولادة أهمّ من القواعد الكاملة. وهنا ما زال كثير من المتعلّمين المتقدّمين يبدون أجانب.",
        "Edimbilim: söylenen ≠ kastedilen.",
      ),
    },
    { kind: "vocab", title: L("Social formulas", "العبارات الاجتماعية", "Kalıp sözler"), items: ["insallah", "masallah", "estagfurullah", "eline-saglik", "basiniz-sag-olsun", "hayirli-olsun", "gecmis-olsun", "bakariz", "nazar-degmesin", "kismet"] },
    {
      kind: "explain",
      title: L("A formula for every moment", "عبارة لكل موقف", "Her duruma bir söz"),
      body: L(
        "**Illness / accident:** **Geçmiş olsun!** → reply **Sağ ol / Teşekkürler.**\n**Death:** **Başınız sağ olsun.** / **Allah rahmet eylesin.** → reply **Dostlar sağ olsun.**\n**New job, house, car, baby:** **Hayırlı olsun!** / **Güle güle kullan / otur.** → reply **Sağ ol.**\n**After a meal:** **Elinize sağlık!** → reply **Afiyet olsun.**\n**Admiring a child or something beautiful:** **Maşallah! Nazar değmesin!** (protects against the evil eye)\n**Future plans:** **İnşallah** (hopefully) — very common, also among non-religious people.\n**Someone works:** **Kolay gelsin.** → **Sağ ol.**\n**Someone comes back from a trip / bath / haircut:** **Hoş geldin! / Sıhhatler olsun!**",
        "**المرض / الحادث:** **Geçmiş olsun!** (سلامتك!) ← الردّ **Sağ ol / Teşekkürler.**\n**الوفاة:** **Başınız sağ olsun.** / **Allah rahmet eylesin.** (رحمه الله) ← الردّ **Dostlar sağ olsun.** (وسلامة الأحبّة)\n**عمل أو بيت أو سيّارة أو مولود جديد:** **Hayırlı olsun!** (مبروك) / **Güle güle kullan / otur.** (تستعمله بالهناء) ← الردّ **Sağ ol.**\n**بعد الطعام:** **Elinize sağlık!** (سلمت يداك) ← الردّ **Afiyet olsun.** (بالهناء)\n**الإعجاب بطفل أو بشيء جميل:** **Maşallah! Nazar değmesin!** (للوقاية من العين)\n**الخطط المستقبلية:** **İnşallah** — شائعة جدًّا حتى لدى غير المتديّنين.\n**لمن يعمل:** **Kolay gelsin.** (الله يعطيك العافية) ← **Sağ ol.**\n**لمن عاد من سفر / حمّام / حلاقة:** **Hoş geldin! / Sıhhatler olsun!** (نعيمًا)",
        "Geçmiş olsun, Başınız sağ olsun, Hayırlı olsun, Elinize sağlık…",
      ),
      table: {
        head: [L("Situation", "الموقف", "Durum"), L("You say", "تقول", "Söylenen"), L("Reply", "الردّ", "Cevap")],
        rows: [
          ["illness", "Geçmiş olsun!", "Sağ ol."],
          ["death", "Başınız sağ olsun.", "Dostlar sağ olsun."],
          ["new job / house", "Hayırlı olsun!", "Sağ ol."],
          ["after a meal", "Elinize sağlık!", "Afiyet olsun."],
          ["someone working", "Kolay gelsin.", "Sağ ol."],
        ],
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l6-c1", skill: "speaking", tag: "pragmatics", prompt: L("A colleague tells you her father has died. You say:", "تخبرك زميلة بوفاة والدها. تقول:", "Babası vefat etmiş. Ne dersin?"), options: [{ tr: "Başınız sağ olsun." }, { tr: "Hayırlı olsun." }, { tr: "Afiyet olsun." }], answer: 0, vocab: ["basiniz-sag-olsun"], explain: L("Condolence formula: Başınız sağ olsun.", "عبارة التعزية: Başınız sağ olsun.", "Başınız sağ olsun") }) },
    { kind: "exercise", ex: fill({ id: "c2l6-f1", skill: "speaking", tag: "pragmatics", sentence: "— Yeni eve taşındık! — Ooo, ___ olsun!", gloss: G("— We moved into a new house! — Oh, congratulations!", "— انتقلنا إلى بيت جديد! — أوه، مبروك!"), options: ["hayırlı", "geçmiş", "afiyet"], answer: 0, vocab: ["hayirli-olsun"], explain: L("New things → Hayırlı olsun.", "الأشياء الجديدة ← Hayırlı olsun.", "Hayırlı olsun") }) },
    { kind: "exercise", ex: choice({ id: "c2l6-c2", skill: "speaking", tag: "pragmatics", prompt: L("Your host says “Sizi de yorduk, kusura bakmayın.” (We tired you out, sorry.) Best reply:", "يقول مضيفك «Sizi de yorduk, kusura bakmayın.» (أتعبناكم، المعذرة.) أفضل ردّ:", "En iyi cevap:"), options: [{ tr: "Estağfurullah, ne yorgunluğu!" }, { tr: "Evet, çok yorulduk." }, { tr: "İnşallah yorarsınız." }], answer: 0, vocab: ["estagfurullah"], explain: L("Estağfurullah politely rejects the apology.", "Estağfurullah ترفض الاعتذار بلطف.", "Estağfurullah") }) },
    {
      kind: "explain",
      title: L("Indirect meaning", "المعنى غير المباشر", "Dolaylı anlam"),
      body: L(
        "Turks often avoid a direct **hayır**:\n• **Bakarız / Düşünürüz / Kısmetse** = probably not\n• **Biraz zor gibi…** = no\n• **Şimdilik kalsın** = no, thanks (for now)\n**Insistence (ısrar)** is polite: hosts offer food three times; a first “no” is expected to be overruled. To really refuse: **Gerçekten doydum, elinize sağlık.**\n**Estağfurullah** differs from Arabic «أستغفر الله»: it rejects self-criticism or excessive humility: **— Ben bir şey bilmem. — Estağfurullah!** (Don’t say that!)\n**İnşallah** can be genuine hope or a gentle “maybe not”: tone decides.\n**Rica ederim** = you’re welcome · **Ne demek!** = Don’t mention it!",
        "يتجنّب الأتراك كثيرًا قول **hayır** صراحة:\n• **Bakarız / Düşünürüz / Kısmetse** = على الأرجح لا\n• **Biraz zor gibi…** (يبدو صعبًا قليلًا…) = لا\n• **Şimdilik kalsın** (فلْيبقَ الآن) = لا، شكرًا\n**الإلحاح (ısrar)** من الأدب: يعرض المضيف الطعام ثلاث مرّات، ويُتوقّع أن يُتجاوَز الرفض الأول. وللرفض الحقيقي: **Gerçekten doydum, elinize sağlık.** (شبعت حقًّا، سلمت يداك.)\n**Estağfurullah** تختلف عن «أستغفر الله» العربية: فهي ترفض انتقاد الذات أو التواضع المبالغ فيه: **— Ben bir şey bilmem. — Estağfurullah!** (لا تقل ذلك!)\n**İnşallah** قد تكون أملًا صادقًا أو «ربّما لا» بلطف، والنبرة تحسم.\n**Rica ederim** = عفوًا · **Ne demek!** = لا شكر على واجب!",
        "Bakarız = muhtemelen hayır; ısrar; Estağfurullah; Ne demek!",
      ),
      compare: {
        ar: L("Arabic «إن شاء الله» has the same double life — sincere hope or polite avoidance. But «أستغفر الله» in Arabic usually expresses disapproval; Turkish estağfurullah is a warm, modest “oh, not at all!”.", "لـ «إن شاء الله» العربية الحياة المزدوجة نفسها: أمل صادق أو تهرّب مهذّب. أما «أستغفر الله» فتعبّر في العربية عادةً عن الاستنكار، في حين أن estağfurullah التركية «العفو، لا تقل هذا!» دافئة ومتواضعة.", "Estağfurullah'ın Türkçedeki anlamı farklı."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l6-c3", skill: "listening", tag: "pragmatics", prompt: L("You invite a colleague; she answers “Bakarız, kısmetse…”. Most likely she means:", "تدعو زميلة فتجيب «Bakarız, kısmetse…». الأرجح أنها تعني:", "Muhtemelen ne demek istiyor?"), options: [{ gloss: G("Probably not", "على الأرجح لا") }, { gloss: G("Definitely yes", "نعم بالتأكيد") }, { gloss: G("She is angry", "إنها غاضبة") }], answer: 0, vocab: ["bakariz", "kismet"], explain: L("Bakarız + kısmetse = polite, vague refusal.", "Bakarız + kısmetse = رفض مهذّب مبهم.", "dolaylı ret") }) },
    { kind: "exercise", ex: fill({ id: "c2l6-f2", skill: "speaking", tag: "pragmatics", sentence: "— Bebeğimiz dün yürümeye başladı! — ___ , nazar değmesin!", gloss: G("— Our baby started walking yesterday! — Mashallah, touch wood!", "— بدأ طفلنا المشي أمس! — ما شاء الله، اللهم بارك!"), options: ["Maşallah", "Estağfurullah", "Geçmiş olsun"], answer: 0, vocab: ["masallah", "nazar-degmesin"], explain: L("Admiration + protection: Maşallah, nazar değmesin.", "إعجاب + وقاية: Maşallah، nazar değmesin.", "Maşallah") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l6-d1",
        skill: "speaking",
        tag: "pragmatics",
        lines: [
          { speaker: "Ev sahibi", tr: "Biraz daha dolma alın, lütfen!", gloss: G("Please have some more dolma!", "خذوا مزيدًا من المحشي من فضلكم!") },
          { speaker: "Sen", tr: "Çok teşekkür ederim ama gerçekten doydum. Elinize sağlık, harika olmuş!", gloss: G("Thank you very much, but I'm really full. Well done, it's wonderful!", "شكرًا جزيلًا، لكنني شبعت حقًّا. سلمت يداك، كان رائعًا!") },
          { speaker: "Ev sahibi", tr: "Afiyet olsun!", gloss: G("Bon appétit / enjoy!", "بالهناء والشفاء!") },
        ],
        gap: 1,
        options: ["Çok teşekkür ederim ama gerçekten doydum. Elinize sağlık, harika olmuş!", "Hayır. İstemiyorum.", "Başınız sağ olsun, dolma bitti."],
        answer: 0,
        vocab: ["eline-saglik"],
        explain: L("Refuse firmly but warmly + Elinize sağlık.", "ارفض بحزم ودفء + Elinize sağlık.", "Elinize sağlık"),
      }),
    },
    {
      kind: "culture",
      emoji: "🧿",
      title: L("The evil eye (nazar)", "العين والحسد (nazar)", "Nazar"),
      body: L(
        "The blue glass bead (nazar boncuğu) hangs in homes, cars and over babies’ cots to deflect envy. When someone praises a child, a new car or good fortune, Turks add “Maşallah” or “Nazar değmesin” and may knock on wood (“tahtaya vur”). Excessive praise without these words can make people uneasy — a belief shared across the Middle East.",
        "تُعلَّق الخرزة الزرقاء (nazar boncuğu) في البيوت والسيّارات وفوق أسرّة الأطفال لصدّ الحسد. وحين يمدح أحدهم طفلًا أو سيّارة جديدة أو حظًّا حسنًا يضيف الأتراك «ما شاء الله» أو «Nazar değmesin»، وقد يطرقون على الخشب («tahtaya vur»). والمديح المبالغ فيه بلا هذه العبارات قد يُقلق الناس، وهو اعتقاد مشترك في الشرق الأوسط.",
        "Nazar boncuğu, Maşallah, tahtaya vurmak.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l6-r1", skill: "reading", tag: "pragmatics", prompt: P.read, passage: visit, stimulus: { tr: "Anne neden “Estağfurullah” dedi?" }, options: [{ gloss: G("To reject Nermin Hanım's “you troubled yourselves” politely", "لترفض بلطف قول نرمين هانم «تكلّفتم»") }, { gloss: G("Because she was angry", "لأنها كانت غاضبة") }, { gloss: G("To ask for forgiveness for a sin", "لتطلب المغفرة على ذنب") }], answer: 0, vocab: ["estagfurullah"], explain: L("“Zahmet ettiniz.” → “Estağfurullah, ne zahmeti.”", "«Zahmet ettiniz.» ← «Estağfurullah, ne zahmeti.»", "Estağfurullah") }) },
    { kind: "exercise", ex: choice({ id: "c2l6-r2", skill: "reading", tag: "pragmatics", prompt: P.read, passage: visit, stimulus: { tr: "Annenin son cevabı “Bakarız” ne anlama geliyor olabilir?" }, options: [{ gloss: G("They probably won't go again soon", "على الأرجح لن يذهبوا ثانيةً قريبًا") }, { gloss: G("They will go tomorrow", "سيذهبون غدًا") }, { gloss: G("She wants to look at something", "تريد أن تنظر إلى شيء") }], answer: 0, vocab: ["bakariz"], explain: L("Bakarız = a soft, non-committal no.", "Bakarız = «لا» ناعمة غير ملزِمة.", "Bakarız") }) },
    { kind: "exercise", ex: listenText("c2l6-l1", "Geçmiş olsun, en kısa zamanda iyileşmenizi dilerim.", ["Geçmiş olsun, en kısa zamanda iyileşmenizi dilerim.", "Hayırlı olsun, yeni işinizde başarılar.", "Afiyet olsun, yemek çok güzeldi."], L("Geçmiş olsun = get well soon.", "Geçmiş olsun = سلامتك.", "Geçmiş olsun"), "pragmatics") },
    { kind: "exercise", ex: translate({ id: "c2l6-t1", skill: "writing", tag: "pragmatics", source: G("Congratulations on your new job! (formula)", "مبروك العمل الجديد! (عبارة ثابتة)"), accept: ["Yeni işin hayırlı olsun", "Yeni işiniz hayırlı olsun", "Yeni işin hayırlı uğurlu olsun", "Yeni işiniz hayırlı uğurlu olsun"], vocab: ["hayirli-olsun"], explain: L("Yeni işin hayırlı olsun!", "Yeni işin hayırlı olsun!", "hayırlı olsun") }) },
    { kind: "exercise", ex: arrange({ id: "c2l6-a1", skill: "writing", tag: "pragmatics", gloss: G("If fate allows, we'll meet again next year.", "إن كان لنا نصيب نلتقي ثانيةً العام المقبل."), words: ["Kısmetse", "seneye", "yine", "görüşürüz"], distractors: ["estağfurullah"], vocab: ["kismet"], explain: L("Kısmetse = if fate allows.", "Kısmetse = إن كان لنا نصيب.", "Kısmetse") }) },
    { kind: "exercise", ex: matchVocab("c2l6-m1", ["insallah", "masallah", "gecmis-olsun", "hayirli-olsun"]) },
    { kind: "exercise", ex: typeWord("kismet", "c2l6-tw") },
    { kind: "exercise", ex: speak("c2l6-speak", "Elinize sağlık, yemek harika olmuş!", G("Well done, the food is wonderful!", "سلمت يداك، الطعام رائع!"), ["eline-saglik"]) },
  ],
};
