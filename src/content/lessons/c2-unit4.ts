/**
 * C2 · Unit 4 · Galata (Istanbul) — Mastery.
 * Poetry (Yunus Emre and the folk/divan traditions — public-domain texts),
 * stylistics (inversion, word choice, faulty expression, register of
 * synonyms) and a capstone lesson integrating summary, paraphrase and synthesis.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ C2 · Lesson 10 · Reading Turkish poetry ═══════════════════ */

const yunus = {
  tr: "Ben gelmedim dava için\nBenim işim sevi için\nDostun evi gönüllerdir\nGönüller yapmaya geldim\n\n— Yunus Emre (13.–14. yüzyıl)",
  gloss: G(
    "I did not come for strife,\nMy work is for love;\nThe Friend's home is in hearts —\nI came to build hearts.\n\n— Yunus Emre (13th–14th century)",
    "ما جئتُ من أجل الخصام\nعملي من أجل المحبّة\nبيتُ الحبيب هو القلوب\nجئتُ لأعمّر القلوب\n\n— يونس أمره (القرن 13–14)",
  ),
};

export const poetryLesson: Lesson = {
  id: "c2-poetry",
  unit: "c2-u4",
  order: 1,
  emoji: "🌹",
  title: L("Reading Turkish Poetry", "قراءة الشعر التركي", "Türk şiirini okumak"),
  subtitle: L("Yunus Emre · hece & aruz · dize · uyak · mecaz", "يونس أمره · الوزن المقطعي والعروض · السطر · القافية · المجاز", "Halk, tasavvuf ve divan şiiri"),
  objectives: [
    L("Read and understand short classical poems (Yunus Emre)", "قراءة قصائد كلاسيكية قصيرة وفهمها (يونس أمره)", "Yunus Emre'yi okumak"),
    L("Recognise poetic grammar: old forms, inversion, dropped suffixes", "التعرّف على قواعد الشعر: الصيغ القديمة والقلب وحذف اللواحق", "Şiir dilinin özellikleri"),
    L("Talk about metre, rhyme, image and metaphor", "الحديث عن الوزن والقافية والصورة والمجاز", "Ölçü, uyak, imge"),
  ],
  vocab: ["dize", "uyak", "hece-olcusu", "aruz", "tasavvuf", "ilahi", "mecaz", "imge", "ozan", "divan-siiri"],
  grammar: ["poetry"],
  xp: 90,
  steps: [
    {
      kind: "intro",
      scene: "🌉",
      title: L("Galata: the poets' hill", "غلطة: تلّة الشعراء", "Şairlerin tepesi Galata"),
      text: L(
        "Below the Galata Tower stands the Galata Mevlevihanesi, where Sufi poets once gathered, and above it the cafés where 20th-century poets wrote about Istanbul. Turkish poetry runs from the folk-Sufi verses of Yunus Emre, through Ottoman divan poetry in aruz metre, to modern free verse. Reading it is the summit of C2.",
        "تحت برج غلطة يقع «مولوي خانه غلطة» حيث كان الشعراء الصوفيون يجتمعون، وفوقه المقاهي التي كتب فيها شعراء القرن العشرين عن إسطنبول. ويمتدّ الشعر التركي من أبيات يونس أمره الشعبية الصوفية، مرورًا بشعر الديوان العثماني على العَروض، إلى الشعر الحرّ الحديث. وقراءته قمّة C2.",
        "Galata Mevlevihanesi; halk, tasavvuf, divan ve modern şiir.",
      ),
    },
    { kind: "vocab", title: L("Poetry words", "مفردات الشعر", "Şiir kelimeleri"), items: ["dize", "uyak", "hece-olcusu", "aruz", "tasavvuf", "ilahi", "mecaz", "imge", "ozan", "divan-siiri"] },
    {
      kind: "explain",
      title: L("Three traditions", "ثلاثة تقاليد", "Üç gelenek"),
      body: L(
        "**Folk & Sufi poetry (halk / tasavvuf şiiri):** Yunus Emre, Karacaoğlan, Pir Sultan Abdal. Plain Turkish, **hece ölçüsü** (syllable count: 7, 8 or 11 syllables per line), sung as **ilahi** or **türkü**. Themes: divine love, death, nature, separation.\n**Divan poetry (divan şiiri):** the Ottoman court (Baki, Fuzuli, Nedim). **Aruz** metre (long/short syllables, from Arabic «العروض»), many Arabic and Persian words and **izafet**: **gül-i rânâ** (the lovely rose). Forms: **gazel, kaside**.\n**Modern poetry:** from the 1940s free verse (Orhan Veli: **“İstanbul'u dinliyorum, gözlerim kapalı”**) — everyday words, no fixed metre.",
        "**الشعر الشعبي والصوفي:** يونس أمره وقره جه أوغلان وبير سلطان أبدال. تركية بسيطة، و**وزن مقطعي** (عدد المقاطع: 7 أو 8 أو 11 مقطعًا في السطر)، ويُنشد **إلاهي** (إنشادًا دينيًّا) أو **تركو** (أغنية شعبية). موضوعاته: الحبّ الإلهي والموت والطبيعة والفراق.\n**شعر الديوان:** بلاط العثمانيين (باقي وفضولي ونديم). وزن **العَروض** (مقاطع طويلة وقصيرة من العروض العربية)، وكلمات عربية وفارسية كثيرة و**الإضافة الفارسية**: **gül-i rânâ** (الوردة الحسناء). أشكاله: **الغزل والقصيدة**.\n**الشعر الحديث:** الشعر الحرّ منذ الأربعينيات (أورخان ولي: **«أُصغي إلى إسطنبول مغمض العينين»**) — كلمات يومية بلا وزن ثابت.",
        "Halk/tasavvuf: hece; divan: aruz, gazel; modern: serbest şiir.",
      ),
      table: {
        head: [L("Tradition", "التقليد", "Gelenek"), L("Metre", "الوزن", "Ölçü"), L("Language", "اللغة", "Dil")],
        rows: [
          ["halk / tasavvuf", "hece (7, 8, 11)", "plain Turkish"],
          ["divan", "aruz", "Ottoman: Arabic + Persian"],
          ["modern", "serbest (free)", "everyday Turkish"],
        ],
      },
      compare: {
        ar: L("Aruz is the Arabic ʿarūḍ adapted to Turkish; the gazel is the Arabic غزل; divan poets knew Arabic and Persian poetry by heart. Fuzuli even wrote divans in Turkish, Arabic and Persian.", "العَروض التركي هو العروض العربي مكيَّفًا مع التركية، والغزل هو الغزل العربي، وكان شعراء الديوان يحفظون الشعر العربي والفارسي. بل إن فضولي كتب دواوين بالتركية والعربية والفارسية.", "Aruz = Arap aruzu."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l10-c1", skill: "vocabulary", tag: "poetry", prompt: L("Which metre is based on counting syllables?", "أيّ وزن يقوم على عدّ المقاطع؟", "Hece sayısına dayanan ölçü:"), options: [{ tr: "hece ölçüsü" }, { tr: "aruz" }, { tr: "serbest şiir" }], answer: 0, vocab: ["hece-olcusu"], explain: L("hece = syllable.", "hece = مقطع.", "hece ölçüsü") }) },
    { kind: "exercise", ex: fill({ id: "c2l10-f1", skill: "vocabulary", tag: "poetry", sentence: "Yunus Emre'nin şiirleri ___ düşüncesiyle doludur: Tanrı sevgisi ve insan sevgisi.", gloss: G("Yunus Emre's poems are full of Sufi thought: love of God and love of people.", "قصائد يونس أمره مليئة بالفكر الصوفي: حبّ الله وحبّ الإنسان."), options: ["tasavvuf", "aruz", "manşet"], answer: 0, vocab: ["tasavvuf"], explain: L("tasavvuf = Sufism.", "tasavvuf = التصوّف.", "tasavvuf") }) },
    {
      kind: "explain",
      title: L("The grammar of poems", "قواعد القصيدة", "Şiirin dilbilgisi"),
      body: L(
        "Poetry bends grammar for rhythm and rhyme:\n• **Inversion (devrik):** the verb comes first: **Gel gör beni aşk neyledi** (Come, see what love has done to me)\n• **Old forms:** **neyledi** (= ne eyledi = ne yaptı) · **içeru** (= içeri) · **-uben** (= -ip): **varuban** (= varıp)\n• **Dropped suffixes:** **Dostun evi gönüllerdir** — no extra particles\n• **sevi** (old word for sevgi, love) · **gönül** (heart, soul) · **dost** (friend = God in Sufi poetry!)\n• **Metaphor (mecaz):** **gönül yapmak** (to build a heart = to make someone happy) · **gönül yıkmak** (to break a heart)\nRead the poem twice: once for the literal meaning, once for the **mecaz** and **imge** (image).",
        "يطوّع الشعر القواعد للإيقاع والقافية:\n• **القلب (devrik):** يأتي الفعل أوّلًا: **Gel gör beni aşk neyledi** (تعالَ وانظر ماذا فعل بي العشق)\n• **صيغ قديمة:** **neyledi** (= ne eyledi = ne yaptı) · **içeru** (= içeri) · **-uben** (= ‎-ip): **varuban** (= varıp)\n• **حذف اللواحق:** **Dostun evi gönüllerdir** — بلا أدوات زائدة\n• **sevi** (كلمة قديمة بمعنى sevgi، الحبّ) · **gönül** (القلب، الروح) · **dost** (الصديق = الله في الشعر الصوفي!)\n• **المجاز (mecaz):** **gönül yapmak** (يعمّر القلب = يُسعد أحدًا) · **gönül yıkmak** (يكسر القلب)\nاقرأ القصيدة مرّتين: مرّة للمعنى الحرفي، ومرّة لـ**المجاز** و**الصورة**.",
        "Devrik yapı, eski biçimler (neyledi, -uben), mecaz.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l10-c2", skill: "reading", tag: "poetry", prompt: L("In Yunus Emre's “Gönüller yapmaya geldim”, gönül yapmak means…", "في قول يونس أمره «Gönüller yapmaya geldim» تعني gönül yapmak…", "“Gönül yapmak” ne demek?"), options: [{ gloss: G("to make people happy, mend hearts", "إسعاد الناس وجبر القلوب") }, { gloss: G("to build houses", "بناء البيوت") }, { gloss: G("to write poems", "كتابة القصائد") }], answer: 0, vocab: ["mecaz"], explain: L("Figurative: gönül yapmak ↔ gönül yıkmak.", "مجازي: gönül yapmak ↔ gönül yıkmak.", "mecaz") }) },
    { kind: "exercise", ex: fill({ id: "c2l10-f2", skill: "grammar", tag: "poetry", sentence: "“Neyledi” kelimesinin bugünkü karşılığı “ne ___”.", gloss: G("The modern equivalent of “neyledi” is “ne yaptı” (what did it do).", "المقابل الحديث لـ «neyledi» هو «ne yaptı» (ماذا فعل)."), options: ["yaptı", "yapacak", "yapalım"], answer: 0, explain: L("ne eyledi → neyledi = ne yaptı.", "ne eyledi ← neyledi = ne yaptı.", "ne yaptı") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l10-d1",
        skill: "speaking",
        tag: "poetry",
        lines: [
          { speaker: "Arkadaş", tr: "Bu şiirde “dost” kim sence?", gloss: G("Who do you think the “friend” is in this poem?", "برأيك مَن «الصديق» في هذه القصيدة؟") },
          { speaker: "Sen", tr: "Tasavvuf şiirinde “dost” genellikle Allah'tır; yani şair, Allah'ın evinin insanların gönlü olduğunu söylüyor.", gloss: G("In Sufi poetry the “friend” is usually God; so the poet is saying that God's home is people's hearts.", "في الشعر الصوفي يكون «الصديق» عادةً هو الله؛ أي إن الشاعر يقول إن بيت الله قلوب الناس.") },
          { speaker: "Arkadaş", tr: "Ne güzel bir imge!", gloss: G("What a beautiful image!", "يا لها من صورة جميلة!") },
        ],
        gap: 1,
        options: ["Tasavvuf şiirinde “dost” genellikle Allah'tır; yani şair, Allah'ın evinin insanların gönlü olduğunu söylüyor.", "Dost, şairin komşusudur, başka anlamı yok.", "Şiirde dost kelimesi geçmiyor."],
        answer: 0,
        vocab: ["tasavvuf", "imge"],
        explain: L("Interpret the Sufi metaphor.", "تفسير المجاز الصوفي.", "dost = Allah"),
      }),
    },
    {
      kind: "culture",
      emoji: "🕊️",
      title: L("Yunus Emre", "يونس أمره", "Yunus Emre"),
      body: L(
        "Yunus Emre (c. 1240–1320) wrote in the spoken Turkish of Anatolia when the court used Persian, which is why he is considered a founder of Turkish literature. His message of love for all people made him beloved across faiths; UNESCO declared 1991 the Year of Yunus Emre, and Türkiye's cultural institutes abroad bear his name. Many of his poems are still sung as ilahis today.",
        "كتب يونس أمره (نحو 1240–1320) بالتركية الأناضولية المحكية في زمن كان البلاط يستعمل الفارسية، ولذلك يُعدّ من مؤسّسي الأدب التركي. وجعلته رسالته في محبّة الناس جميعًا محبوبًا لدى أتباع الأديان كلّها، فقد أعلنت اليونسكو عام 1991 «عام يونس أمره»، وتحمل المراكز الثقافية التركية في الخارج اسمه. وما زالت قصائد كثيرة له تُنشد إلاهياتٍ حتى اليوم.",
        "Yunus Emre, Türk edebiyatının kurucularından; Yunus Emre Enstitüsü.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l10-r1", skill: "reading", tag: "poetry", prompt: P.read, passage: yunus, stimulus: { tr: "Şair ne için geldiğini söylüyor?" }, options: [{ gloss: G("For love, to build hearts", "من أجل المحبّة ولتعمير القلوب") }, { gloss: G("For a lawsuit", "من أجل دعوى") }, { gloss: G("To build a house", "لبناء بيت") }], answer: 0, vocab: ["dize"], explain: L("“Benim işim sevi için … Gönüller yapmaya geldim.”", "«Benim işim sevi için … Gönüller yapmaya geldim.»", "sevi, gönül") }) },
    { kind: "exercise", ex: choice({ id: "c2l10-r2", skill: "reading", tag: "poetry", prompt: P.read, passage: yunus, stimulus: { tr: "İlk dizedeki “dava” burada ne anlama gelir?" }, options: [{ gloss: G("Strife, quarrel, claim", "الخصام والنزاع") }, { gloss: G("A court case only", "قضية في المحكمة فقط") }, { gloss: G("An invitation", "دعوة") }], answer: 0, vocab: ["mecaz"], explain: L("Context changes meaning: in the poem dava = quarrel, claim.", "السياق يغيّر المعنى: dava في القصيدة = الخصام والدعوى.", "dava") }) },
    { kind: "exercise", ex: listenText("c2l10-l1", "Gel gör beni aşk neyledi.", ["Gel gör beni aşk neyledi.", "Gel, aşkı birlikte görelim.", "Aşk beni hiç görmedi."], L("Inversion + old form neyledi (= ne yaptı).", "قلب + صيغة قديمة neyledi (= ne yaptı).", "neyledi"), "poetry") },
    { kind: "exercise", ex: translate({ id: "c2l10-t1", skill: "writing", tag: "poetry", source: G("Rhyme is very important in folk poetry.", "القافية مهمّة جدًّا في الشعر الشعبي."), accept: ["Halk şiirinde uyak çok önemlidir", "Halk şiirinde kafiye çok önemlidir", "Halk şiirinde uyak çok önemli", "Halk şiirinde kafiye çok önemli"], vocab: ["uyak"], explain: L("uyak / kafiye = rhyme.", "uyak / kafiye = القافية.", "uyak") }) },
    { kind: "exercise", ex: arrange({ id: "c2l10-a1", skill: "writing", tag: "poetry", gloss: G("Divan poets wrote in aruz metre.", "كان شعراء الديوان ينظمون على العَروض."), words: ["Divan", "şairleri", "aruzla", "yazardı"], distractors: ["heceyle"], vocab: ["aruz"], explain: L("Divan → aruz; folk → hece.", "الديوان ← العروض؛ الشعبي ← المقطعي.", "aruzla") }) },
    { kind: "exercise", ex: matchVocab("c2l10-m1", ["dize", "uyak", "ozan", "ilahi"]) },
    { kind: "exercise", ex: pictureChoice("ozan", ["dize", "uyak", "imge"], "c2l10-pc") },
    { kind: "exercise", ex: speak("c2l10-speak", "Dostun evi gönüllerdir, gönüller yapmaya geldim.", G("The Friend's home is in hearts; I came to build hearts.", "بيت الحبيب هو القلوب، جئتُ لأعمّر القلوب."), ["tasavvuf"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 11 · Style: choosing every word ═══════════════════ */

const editor = {
  tr: "Genç bir yazar, ilk öyküsünü İstanbul'daki bir yayınevine götürdü. Editör metni okuduktan sonra şöyle dedi: “Konunuz özgün, ama üslubunuz ağdalı. Aynı paragrafta hem ‘mesele’ hem ‘sorun’ hem ‘problem’ kullanmışsınız; okur hangisinin neden seçildiğini anlamıyor. Ayrıca ‘geri iade etmek’ gibi anlatım bozuklukları var. Cümlelerinizi kısaltın, sözcüklerinizi bağlama göre seçin. Yalın yazmak kolay değildir; ama okuru en çok etkileyen şey budur.” Yazar, öyküyü üç kez yeniden yazdı. Bir yıl sonra kitabı yayımlandığında eleştirmenler en çok akıcı dilini övdü.",
  gloss: G(
    "A young writer took his first short story to a publishing house in Istanbul. After reading the text the editor said: “Your subject is original, but your style is ornate. In the same paragraph you've used ‘mesele’, ‘sorun’ and ‘problem’; the reader doesn't understand which was chosen and why. There are also faulty expressions like ‘geri iade etmek’ (to give back back). Shorten your sentences and choose your words according to context. Writing plainly isn't easy, but it's what moves the reader most.” The writer rewrote the story three times. When his book was published a year later, critics praised above all its fluent language.",
    "حمل كاتب شابّ قصّته القصيرة الأولى إلى دار نشر في إسطنبول. وبعد أن قرأ المحرّر النصّ قال: «موضوعك أصيل، لكن أسلوبك متكلّف. لقد استعملت في الفقرة نفسها ‘mesele’ و‘sorun’ و‘problem’، فلا يفهم القارئ أيّها اختير ولماذا. وفيه أيضًا أخطاء في التعبير مثل ‘geri iade etmek’ (يُرجع إرجاعًا). قصّر جملك واختر كلماتك بحسب السياق. الكتابة البسيطة ليست سهلة، لكنها أكثر ما يؤثّر في القارئ.» فأعاد الكاتب كتابة القصّة ثلاث مرّات. ولمّا نُشر كتابه بعد عام أثنى النقّاد أكثر ما أثنوا على لغته السلسة.",
  ),
};

export const stylisticsLesson: Lesson = {
  id: "c2-stylistics",
  unit: "c2-u4",
  order: 2,
  emoji: "🎨",
  title: L("Style: Choosing Every Word", "الأسلوب: اختيار كل كلمة", "Üslup: her sözcüğü seçmek"),
  subtitle: L("synonyms & register · inversion · anlatım bozukluğu · yalın / ağdalı", "المترادفات والمستوى · القلب · خلل التعبير · البسيط / المتكلّف", "Eş anlamlılar, devrik cümle, anlatım bozuklukları"),
  objectives: [
    L("Choose between synonyms of Turkish, Arabic and Western origin", "الاختيار بين المترادفات ذات الأصل التركي والعربي والغربي", "Kökene göre eş anlamlılar"),
    L("Use inversion and word order for stylistic effect", "استعمال القلب وترتيب الكلمات لغرض أسلوبي", "Devrik cümle"),
    L("Find and fix typical faulty expressions", "اكتشاف أخطاء التعبير الشائعة وتصحيحها", "Anlatım bozukluklarını düzeltmek"),
  ],
  vocab: ["devrik-cumle", "es-anlamli", "ozturkce", "anlatim-bozuklugu", "akici", "yalin", "agdali", "baglam", "cagrisim", "sozcuk-secimi"],
  grammar: ["stylistics"],
  xp: 90,
  steps: [
    {
      kind: "intro",
      scene: "✒️",
      title: L("Istiklal Street's publishers", "دور النشر في شارع الاستقلال", "İstiklal'in yayınevleri"),
      text: L(
        "Between Galata and Taksim, Istanbul's old publishing houses still receive manuscripts every day. Editors don’t ask “Is it correct?” but “Is it the best way to say it?”. At C2 grammar is no longer the problem — style is: which synonym, which order, which rhythm.",
        "بين غلطة وتقسيم ما زالت دور النشر القديمة في إسطنبول تتلقّى المخطوطات كل يوم. ولا يسأل المحرّرون «هل هذا صحيح؟» بل «هل هذه أفضل طريقة لقوله؟». وفي C2 لم تعد القواعد هي المشكلة، بل الأسلوب: أيّ مرادف، وأيّ ترتيب، وأيّ إيقاع.",
        "Doğru mu? → En iyi ifade mi?",
      ),
    },
    { kind: "vocab", title: L("Style words", "مفردات الأسلوب", "Üslup kelimeleri"), items: ["devrik-cumle", "es-anlamli", "ozturkce", "anlatim-bozuklugu", "akici", "yalin", "agdali", "baglam", "cagrisim", "sozcuk-secimi"] },
    {
      kind: "explain",
      title: L("Three layers of synonyms", "ثلاث طبقات من المترادفات", "Eş anlamlıların üç katmanı"),
      body: L(
        "Turkish often has three words for one idea — and each has its own **connotation (çağrışım)**:\n• **Öztürkçe** (neutral, modern, official): **sorun, olanak, özgürlük, gelecek, yanıt**\n• **Arabic/Persian** (traditional, elevated, emotional or religious): **mesele, imkân, hürriyet, istikbal, cevap**\n• **Western** (technical, trendy, sometimes criticised): **problem, şans, opsiyon, feedback**\nExamples: **“Hürriyet”** sounds like a poem or a 19th-century slogan; **“özgürlük”** like a law or a newspaper. **“Cevap”** is everyday; **“yanıt”** is slightly more formal/written.\nStyle rule: **be consistent** within a text — don’t jump between **mesele / sorun / problem** without reason.",
        "كثيرًا ما يكون للفكرة الواحدة في التركية ثلاث كلمات، ولكل منها **إيحاؤها (çağrışım)**:\n• **التركية الخالصة** (محايدة حديثة رسمية): **sorun وolanak وözgürlük وgelecek وyanıt**\n• **العربية/الفارسية** (تقليدية راقية عاطفية أو دينية): **mesele وimkân وhürriyet وistikbal وcevap**\n• **الغربية** (تقنية أو عصرية، وتُنتقد أحيانًا): **problem وşans وopsiyon وfeedback**\nأمثلة: **«Hürriyet»** تبدو كقصيدة أو شعار من القرن التاسع عشر، و**«özgürlük»** كقانون أو صحيفة. **«Cevap»** يومية، و**«yanıt»** أكثر رسمية / كتابية قليلًا.\nقاعدة أسلوبية: **كن متّسقًا** داخل النصّ — لا تتنقّل بين **mesele / sorun / problem** بلا سبب.",
        "Öztürkçe – Arapça/Farsça – Batı kökenli eş anlamlılar.",
      ),
      table: {
        head: [L("Öztürkçe", "تركي خالص", "Öztürkçe"), L("Arabic / Persian", "عربي / فارسي", "Arapça / Farsça"), L("Western", "غربي", "Batı")],
        rows: [
          ["sorun", "mesele", "problem"],
          ["olanak", "imkân", "şans / fırsat"],
          ["özgürlük", "hürriyet", "—"],
          ["yanıt", "cevap", "—"],
          ["örnek", "misal", "—"],
        ],
      },
      compare: {
        ar: L("For you, the Arabic layer will feel warm and familiar — but in a neutral modern text, the Öztürkçe word is often the safer choice.", "ستشعر بأن الطبقة العربية دافئة ومألوفة، لكن الكلمة التركية الخالصة كثيرًا ما تكون الاختيار الأسلم في النصّ الحديث المحايد.", "Arapça kökenliler size tanıdık gelir."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l11-c1", skill: "writing", tag: "stylistics", prompt: L("Which word best fits a modern official report: “Bu ___ en kısa sürede çözülmelidir.”", "أيّ كلمة تناسب تقريرًا رسميًّا حديثًا: «Bu ___ en kısa sürede çözülmelidir.»", "Resmî rapora uygun:"), options: [{ tr: "sorun" }, { tr: "dert" }, { tr: "bela" }], answer: 0, vocab: ["es-anlamli"], explain: L("sorun = neutral, official.", "sorun = محايدة رسمية.", "sorun") }) },
    { kind: "exercise", ex: fill({ id: "c2l11-f1", skill: "vocabulary", tag: "stylistics", sentence: "“Olanak” Öztürkçe bir kelimedir; Arapça kökenli eş anlamlısı “___”dır.", gloss: G("“Olanak” is a pure-Turkish word; its Arabic-origin synonym is “imkân”.", "«olanak» كلمة تركية خالصة، ومرادفها العربي الأصل «imkân»."), options: ["imkân", "örnek", "gelecek"], answer: 0, vocab: ["ozturkce"], explain: L("olanak = imkân (إمكان).", "olanak = imkân (إمكان).", "imkân") }) },
    {
      kind: "explain",
      title: L("Inversion and faulty expression", "القلب وخلل التعبير", "Devrik cümle ve anlatım bozuklukları"),
      body: L(
        "**Devrik cümle** (verb not at the end) adds emotion or rhythm: **Gitti işte, dönmeyecek.** · **Bilmiyordum bunu!** Common in speech, songs and poetry; use sparingly in formal writing.\n**Anlatım bozukluğu** (faulty expression) — the classic C2 exam topic:\n• **redundancy:** **geri iade etmek** (iade = give back) → **iade etmek** · **en optimum** → **optimum / en uygun** · **yaklaşık 50 kadar** → **yaklaşık 50**\n• **wrong word:** **Fiyatlar ucuzladı** ✗ → **Fiyatlar düştü** (prices are low, goods are cheap)\n• **missing element:** **Türkçeyi ve Türkçeye ilgi duyuyorum** ✗ → **Türkçeyi seviyorum ve Türkçeye ilgi duyuyorum**\n• **logic:** **Kesinlikle belki gelirim** ✗ (certainly + maybe)\n**Yalın** (plain) > **ağdalı** (ornate): short, clear sentences read as more confident.",
        "**الجملة المقلوبة** (الفعل ليس في آخرها) تضيف العاطفة أو الإيقاع: **Gitti işte, dönmeyecek.** (رحل وانتهى، لن يعود.) · **Bilmiyordum bunu!** (ما كنت أعرف هذا!) شائعة في الكلام والأغاني والشعر، وقليلة في الكتابة الرسمية.\n**خلل التعبير (anlatım bozukluğu)** — الموضوع الكلاسيكي في امتحانات C2:\n• **الحشو:** **geri iade etmek** (iade = إرجاع أصلًا) ← **iade etmek** · **en optimum** ← **optimum / en uygun** · **yaklaşık 50 kadar** ← **yaklaşık 50**\n• **الكلمة الخطأ:** **Fiyatlar ucuzladı** ✗ ← **Fiyatlar düştü** (الأسعار تنخفض، والسلع ترخص)\n• **العنصر الناقص:** **Türkçeyi ve Türkçeye ilgi duyuyorum** ✗ ← **Türkçeyi seviyorum ve Türkçeye ilgi duyuyorum**\n• **المنطق:** **Kesinlikle belki gelirim** ✗ (بالتأكيد + ربّما)\n**البسيط** > **المتكلّف**: الجمل القصيرة الواضحة تبدو أكثر ثقة.",
        "Devrik cümle; gereksiz sözcük, yanlış sözcük, eksik öge, mantık hatası.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l11-c2", skill: "writing", tag: "stylistics", prompt: L("Which sentence has NO faulty expression?", "أيّ جملة ليس فيها خلل في التعبير؟", "Anlatım bozukluğu olmayan cümle:"), options: [{ tr: "Ürünü mağazaya iade ettim." }, { tr: "Ürünü mağazaya geri iade ettim." }, { tr: "Yaklaşık elli kadar kişi geldi." }], answer: 0, vocab: ["anlatim-bozuklugu"], explain: L("iade already means “give back”; yaklaşık + kadar is redundant.", "iade تعني «إرجاع» أصلًا؛ وyaklaşık + kadar حشو.", "iade ettim") }) },
    { kind: "exercise", ex: fill({ id: "c2l11-f2", skill: "writing", tag: "stylistics", sentence: "Benzin fiyatları geçen ay ___ .", gloss: G("Petrol prices fell last month.", "انخفضت أسعار البنزين الشهر الماضي."), options: ["düştü", "ucuzladı", "kısaldı"], answer: 0, explain: L("Prices fall (düşer); goods get cheap (ucuzlar).", "الأسعار تنخفض (düşer)، والسلع ترخص (ucuzlar).", "düştü") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l11-d1",
        skill: "speaking",
        tag: "stylistics",
        lines: [
          { speaker: "Editör", tr: "Bu paragrafta hem “mesele” hem “problem” demişsiniz.", gloss: G("I see you've said both “mesele” and “problem” in this paragraph.", "أرى أنك قلت «mesele» و«problem» كلتيهما في هذه الفقرة.") },
          { speaker: "Sen", tr: "Haklısınız. Metin resmî bir rapor olduğu için tutarlı olmak adına her yerde “sorun” kullanacağım.", gloss: G("You're right. Since the text is an official report, I'll use “sorun” everywhere for the sake of consistency.", "معك حق. ولأن النصّ تقرير رسمي سأستعمل «sorun» في كل المواضع حرصًا على الاتّساق.") },
          { speaker: "Editör", tr: "Çok iyi, metin daha akıcı olacak.", gloss: G("Very good, the text will flow better.", "جيّد جدًّا، سيصبح النصّ أكثر سلاسة.") },
        ],
        gap: 1,
        options: ["Haklısınız. Metin resmî bir rapor olduğu için tutarlı olmak adına her yerde “sorun” kullanacağım.", "Problem değil, mesele yok, sorun da yok.", "Eş anlamlı kelimeler aynıdır, fark etmez."],
        answer: 0,
        vocab: ["sozcuk-secimi", "akici"],
        explain: L("Consistency + register-appropriate synonym.", "الاتّساق + مرادف مناسب للمستوى.", "tutarlılık"),
      }),
    },
    {
      kind: "culture",
      emoji: "📚",
      title: L("The language reform debate", "الجدل حول إصلاح اللغة", "Dil devrimi tartışması"),
      body: L(
        "From 1932 the Turkish Language Association replaced thousands of Arabic and Persian words with newly coined or revived Turkish ones (okul, sözcük, olanak, yanıt). Some writers embraced Öztürkçe; others, like the poet Yahya Kemal, defended the Ottoman heritage. Today most writers mix both layers consciously — and the choice still says something about a writer’s style and even worldview.",
        "منذ عام 1932 استبدل مجمع اللغة التركية آلاف الكلمات العربية والفارسية بكلمات تركية مستحدثة أو مُحياة (okul وsözcük وolanak وyanıt). فتبنّى بعض الكتّاب التركية الخالصة، ودافع آخرون مثل الشاعر يحيى كمال عن الإرث العثماني. واليوم يمزج معظم الكتّاب الطبقتين عن وعي، وما زال الاختيار يقول شيئًا عن أسلوب الكاتب بل عن رؤيته للعالم.",
        "TDK, Öztürkçecilik, Yahya Kemal.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l11-r1", skill: "reading", tag: "stylistics", prompt: P.read, passage: editor, stimulus: { tr: "Editöre göre metnin asıl sorunu nedir?" }, options: [{ gloss: G("An ornate, inconsistent style", "أسلوب متكلّف وغير متّسق") }, { gloss: G("An unoriginal subject", "موضوع غير أصيل") }, { gloss: G("Too many short sentences", "كثرة الجمل القصيرة") }], answer: 0, vocab: ["agdali"], explain: L("“Konunuz özgün, ama üslubunuz ağdalı.”", "«Konunuz özgün, ama üslubunuz ağdalı.»", "ağdalı") }) },
    { kind: "exercise", ex: choice({ id: "c2l11-r2", skill: "reading", tag: "stylistics", prompt: P.read, passage: editor, stimulus: { tr: "Eleştirmenler kitabın en çok neyini övdü?" }, options: [{ gloss: G("Its fluent language", "لغته السلسة") }, { gloss: G("Its length", "طوله") }, { gloss: G("Its Ottoman words", "كلماته العثمانية") }], answer: 0, vocab: ["akici"], explain: L("“…en çok akıcı dilini övdü.”", "«…en çok akıcı dilini övdü.»", "akıcı") }) },
    { kind: "exercise", ex: listenText("c2l11-l1", "Gitti işte, bir daha dönmeyecek.", ["Gitti işte, bir daha dönmeyecek.", "İşe gitti, yarın dönecek.", "Gitmedi, burada kalacak."], L("An inverted, emotional sentence.", "جملة مقلوبة عاطفية.", "devrik cümle"), "stylistics") },
    { kind: "exercise", ex: translate({ id: "c2l11-t1", skill: "writing", tag: "stylistics", source: G("A word's meaning changes according to context.", "يتغيّر معنى الكلمة بحسب السياق."), accept: ["Bir kelimenin anlamı bağlama göre değişir", "Kelimenin anlamı bağlama göre değişir", "Bir sözcüğün anlamı bağlama göre değişir", "Sözcüğün anlamı bağlama göre değişir"], vocab: ["baglam"], explain: L("bağlam + a göre.", "bağlam + a göre.", "bağlama göre") }) },
    { kind: "exercise", ex: arrange({ id: "c2l11-a1", skill: "writing", tag: "stylistics", gloss: G("Writing plainly is not easy.", "الكتابة البسيطة ليست سهلة."), words: ["Yalın", "yazmak", "kolay", "değildir"], distractors: ["ağdalı"], vocab: ["yalin"], explain: L("-mAk as subject + değildir.", "‎-mAk فاعلًا + değildir.", "Yalın yazmak") }) },
    { kind: "exercise", ex: matchVocab("c2l11-m1", ["yalin", "agdali", "akici", "baglam"]) },
    { kind: "exercise", ex: typeWord("cagrisim", "c2l11-tw") },
    { kind: "exercise", ex: speak("c2l11-speak", "Sözcüklerinizi bağlama göre seçin.", G("Choose your words according to context.", "اختر كلماتك بحسب السياق."), ["sozcuk-secimi"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 12 · Capstone: from A0 to C2 ═══════════════════ */

const lecture = {
  tr: "İstanbul, tarih boyunca farklı dillerin bir arada yaşadığı bir şehir olmuştur. Galata'da on dokuzuncu yüzyılda Türkçe, Rumca, Ermenice, Ladino ve Fransızca aynı sokakta duyulabiliyordu. Bazı tarihçiler bu çok dilliliğin şehrin ticari başarısının temel nedeni olduğunu ileri sürer; çünkü tüccarlar farklı topluluklarla kendi dillerinde anlaşabiliyordu. Öte yandan başka araştırmacılar, bu tablonun fazla romantik olduğunu ve topluluklar arasındaki gerilimlerin göz ardı edildiğini vurgular. Her iki görüş de bir gerçeği yansıtır: Dil, hem köprü hem de sınır olabilir. Bugün İstanbul'da yüzlerce dil konuşuluyor; bu dillerden biri de, artık ustalıkla konuştuğunuz Türkçedir.",
  gloss: G(
    "Throughout history Istanbul has been a city where different languages lived together. In nineteenth-century Galata, Turkish, Greek, Armenian, Ladino and French could be heard in the same street. Some historians argue that this multilingualism was the main reason for the city's commercial success, because merchants could deal with different communities in their own languages. On the other hand, other researchers stress that this picture is too romantic and that tensions between the communities are overlooked. Both views reflect a truth: language can be both a bridge and a border. Today hundreds of languages are spoken in Istanbul — and one of them is Turkish, which you now speak with mastery.",
    "كانت إسطنبول عبر التاريخ مدينة تتعايش فيها لغات مختلفة. ففي غلطة في القرن التاسع عشر كان يمكن أن تُسمع في الشارع نفسه التركية واليونانية والأرمنية واللادينو والفرنسية. ويرى بعض المؤرّخين أن هذا التعدّد اللغوي كان السبب الرئيسي لنجاح المدينة التجاري، لأن التجّار كانوا يتعاملون مع الجماعات المختلفة بلغاتها. ومن جهة أخرى يؤكّد باحثون آخرون أن هذه الصورة رومانسية أكثر من اللازم، وأن التوتّرات بين الجماعات تُغفَل. ويعكس الرأيان كلاهما حقيقة: فاللغة قد تكون جسرًا وحدًّا في آن. واليوم تُتكلَّم في إسطنبول مئات اللغات، ومنها التركية التي صرت تتكلّمها بإتقان.",
  ),
};

export const capstoneLesson: Lesson = {
  id: "c2-capstone",
  unit: "c2-u4",
  order: 3,
  emoji: "🏆",
  title: L("Capstone: Summarise, Paraphrase, Synthesise", "المشروع الختامي: التلخيص وإعادة الصياغة والتوليف", "Bitirme: özet, yeniden ifade, sentez"),
  subtitle: L("ana fikir · özetlemek · yeniden ifade · sentez · kaynak göstermek", "الفكرة الرئيسية · التلخيص · إعادة الصياغة · التوليف · توثيق المصادر", "Bütünleşik beceriler"),
  objectives: [
    L("Identify main and supporting ideas in a complex text", "تحديد الأفكار الرئيسية والمساندة في نصّ معقّد", "Ana ve yardımcı fikir"),
    L("Summarise and paraphrase without copying", "التلخيص وإعادة الصياغة دون نسخ", "Özetleme ve yeniden ifade"),
    L("Synthesise two viewpoints and cite them correctly", "التوليف بين وجهتَي نظر وتوثيقهما توثيقًا صحيحًا", "Sentez ve kaynak gösterme"),
  ],
  vocab: ["ozetlemek", "yeniden-ifade", "sentez", "alinti", "intihal", "ana-fikir", "yardimci-fikir", "kaynak-gostermek", "ustalik", "anadil-duzeyi"],
  grammar: ["capstone"],
  xp: 100,
  steps: [
    {
      kind: "intro",
      scene: "🗼",
      title: L("From the top of Galata Tower", "من أعلى برج غلطة", "Galata Kulesi'nden"),
      text: L(
        "From the top of Galata Tower you can see the whole journey: Istanbul where you learned your first “Merhaba”, the Bosphorus, the old city. This last lesson brings every skill together — reading a lecture, finding its main idea, summarising, paraphrasing, comparing two views and citing them like a scholar. Tebrikler: you are almost at the summit.",
        "من أعلى برج غلطة ترى الرحلة كلّها: إسطنبول حيث تعلّمت أوّل «مرحبا»، والبوسفور، والمدينة القديمة. وهذا الدرس الأخير يجمع كل المهارات: قراءة محاضرة، وتحديد فكرتها الرئيسية، والتلخيص، وإعادة الصياغة، والمقارنة بين رأيين، وتوثيقهما كالباحثين. تهانينا: أنت على وشك بلوغ القمّة.",
        "Bütün becerilerin buluştuğu son ders.",
      ),
    },
    { kind: "vocab", title: L("Integrated skills", "المهارات المتكاملة", "Bütünleşik beceriler"), items: ["ozetlemek", "yeniden-ifade", "sentez", "alinti", "intihal", "ana-fikir", "yardimci-fikir", "kaynak-gostermek", "ustalik", "anadil-duzeyi"] },
    {
      kind: "explain",
      title: L("Summary and paraphrase", "التلخيص وإعادة الصياغة", "Özet ve yeniden ifade"),
      body: L(
        "**Ana fikir** (main idea) = the one sentence the author wants you to remember. **Yardımcı fikirler** support it with reasons and examples.\n**Özetlemek** (summarise): ~ ⅓ of the length, only the main and key supporting ideas, **in your own words**, no new opinions. Useful frames:\n**Metinde … ele alınmaktadır.** (The text addresses …) · **Yazar, … olduğunu ileri sürmektedir.** · **Metne göre …**\n**Yeniden ifade etmek** (paraphrase): same meaning, new structure and words:\n**Dil hem köprü hem sınır olabilir.** → **Dil, insanları birleştirebildiği gibi ayırabilir de.**\nTechniques: change word class (birleştirmek → birleşme), change voice (active ↔ passive), use synonyms, restructure clauses (-DIğI için ↔ çünkü).",
        "**الفكرة الرئيسية** = الجملة الواحدة التي يريدك الكاتب أن تتذكّرها. و**الأفكار المساندة** تدعمها بالأسباب والأمثلة.\n**التلخيص:** نحو ثلث الطول، الفكرة الرئيسية وأهمّ المساندة فقط، **بكلماتك أنت**، بلا آراء جديدة. صيغ مفيدة:\n**Metinde … ele alınmaktadır.** (يتناول النصّ …) · **Yazar, … olduğunu ileri sürmektedir.** (يرى الكاتب أنّ …) · **Metne göre …** (بحسب النصّ …)\n**إعادة الصياغة:** المعنى نفسه ببنية وكلمات جديدة:\n**Dil hem köprü hem sınır olabilir.** ← **Dil, insanları birleştirebildiği gibi ayırabilir de.** (كما تستطيع اللغة أن توحّد الناس تستطيع أن تفرّقهم.)\nالتقنيات: تغيير نوع الكلمة (birleştirmek ← birleşme)، وتغيير البناء (معلوم ↔ مجهول)، واستعمال المرادفات، وإعادة بناء الجمل (‎-DIğI için ↔ çünkü).",
        "Ana fikir, özet (1/3), yeniden ifade teknikleri.",
      ),
      compare: {
        ar: L("The same academic skills as «التلخيص» and «إعادة الصياغة» in Arabic composition — and the same rule: a summary is not a copy.", "المهارات الأكاديمية نفسها التي في «التلخيص» و«إعادة الصياغة» في الإنشاء العربي — والقاعدة نفسها: الملخّص ليس نسخة.", "Arapça kompozisyondaki gibi."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l12-c1", skill: "reading", tag: "capstone", prompt: L("Which is the best paraphrase of “Dil hem köprü hem sınır olabilir.”?", "أيّها أفضل إعادة صياغة لـ «Dil hem köprü hem sınır olabilir.»؟", "En iyi yeniden ifade:"), options: [{ tr: "Dil, insanları birleştirebildiği gibi ayırabilir de." }, { tr: "Dil bir köprüdür." }, { tr: "Köprüler ve sınırlar dildir." }], answer: 0, vocab: ["yeniden-ifade"], explain: L("Same meaning, new structure (-DIğI gibi … da).", "المعنى نفسه ببنية جديدة (‎-DIğI gibi … da).", "birleştirebildiği gibi") }) },
    { kind: "exercise", ex: fill({ id: "c2l12-f1", skill: "writing", tag: "capstone", sentence: "Metinde İstanbul'un çok dilli geçmişi ele ___ .", gloss: G("The text addresses Istanbul's multilingual past.", "يتناول النصّ ماضي إسطنبول المتعدّد اللغات."), options: ["alınmaktadır", "almaktayım", "alsın"], answer: 0, vocab: ["ozetlemek"], explain: L("Summary frame: … ele alınmaktadır.", "صيغة التلخيص: … ele alınmaktadır.", "ele alınmaktadır") }) },
    {
      kind: "explain",
      title: L("Synthesis and citation", "التوليف والتوثيق", "Sentez ve kaynak gösterme"),
      body: L(
        "**Sentez** combines sources into a new argument:\n**X, … olduğunu ileri sürerken, Y … olduğunu vurgular.** (While X argues …, Y stresses …)\n**Her iki görüş de … konusunda birleşir.** (Both views agree on …)\n**Bu iki yaklaşım birlikte değerlendirildiğinde …** (When the two approaches are considered together …)\n**Citation (kaynak gösterme):**\n• direct quote (**alıntı**): **Yazarın ifadesiyle, “…” (Kaya, 2019, s. 45).**\n• indirect: **Kaya'ya (2019) göre …** · **…-DIğI belirtilmektedir (Kaya, 2019).**\n**İntihal** (plagiarism) = using words or ideas without citing. Even a good paraphrase needs a source.",
        "**التوليف (sentez)** يجمع المصادر في حجّة جديدة:\n**X, … olduğunu ileri sürerken, Y … olduğunu vurgular.** (بينما يرى X أنّ …، يؤكّد Y أنّ …)\n**Her iki görüş de … konusunda birleşir.** (يلتقي الرأيان في …)\n**Bu iki yaklaşım birlikte değerlendirildiğinde …** (حين يُنظر في المقاربتين معًا …)\n**التوثيق (kaynak gösterme):**\n• الاقتباس المباشر (**alıntı**): **Yazarın ifadesiyle, “…” (Kaya, 2019, s. 45).** (بعبارة الكاتب: «…»)\n• غير المباشر: **Kaya'ya (2019) göre …** · **…-DIğI belirtilmektedir (Kaya, 2019).**\n**الانتحال (İntihal)** = استعمال كلمات الآخرين أو أفكارهم دون توثيق. حتى إعادة الصياغة الجيّدة تحتاج إلى ذكر المصدر.",
        "Sentez kalıpları; doğrudan ve dolaylı alıntı; intihal.",
      ),
      table: {
        head: [L("Purpose", "الغرض", "Amaç"), L("Frame", "الصيغة", "Kalıp")],
        rows: [
          ["contrast two sources", "X … ileri sürerken, Y … vurgular."],
          ["agreement", "Her iki görüş de … konusunda birleşir."],
          ["indirect citation", "Kaya'ya (2019) göre …"],
          ["direct quotation", "Yazarın ifadesiyle, “…”"],
        ],
      },
    },
    { kind: "exercise", ex: fill({ id: "c2l12-f2", skill: "writing", tag: "capstone", sentence: "Bazı tarihçiler çok dilliliği bir avantaj olarak görürken, diğerleri gerilimleri ___ .", gloss: G("While some historians see multilingualism as an advantage, others stress the tensions.", "بينما يرى بعض المؤرّخين التعدّد اللغوي ميزة، يؤكّد آخرون التوتّرات."), options: ["vurgular", "vurulur", "vurgulanmasın"], answer: 0, vocab: ["sentez"], explain: L("Synthesis: X … -ken, Y … vurgular.", "التوليف: X … ‎-ken، Y … vurgular.", "görürken … vurgular") }) },
    { kind: "exercise", ex: choice({ id: "c2l12-c2", skill: "writing", tag: "capstone", prompt: L("You copy two sentences from an article into your essay without a source. This is…", "تنسخ جملتين من مقال إلى مقالتك دون ذكر المصدر. هذا…", "Bu nedir?"), options: [{ tr: "intihal" }, { tr: "sentez" }, { tr: "özet" }], answer: 0, vocab: ["intihal", "kaynak-gostermek"], explain: L("intihal = plagiarism (انتحال).", "intihal = الانتحال.", "intihal") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l12-d1",
        skill: "speaking",
        tag: "capstone",
        lines: [
          { speaker: "Jüri üyesi", tr: "Okuduğunuz metnin ana fikrini bir cümleyle söyler misiniz?", gloss: G("Could you state the main idea of the text you read in one sentence?", "هل تذكر الفكرة الرئيسية للنصّ الذي قرأته في جملة واحدة؟") },
          { speaker: "Sen", tr: "Metne göre İstanbul'un çok dilli geçmişi hem bir zenginlik hem de bir gerilim kaynağıdır; yani dil, insanları birleştirebildiği gibi ayırabilir de.", gloss: G("According to the text, Istanbul's multilingual past is both a source of wealth and of tension; in other words, language can unite people as much as divide them.", "بحسب النصّ، ماضي إسطنبول المتعدّد اللغات مصدر ثراء وتوتّر معًا؛ أي إن اللغة كما توحّد الناس قد تفرّقهم.") },
          { speaker: "Jüri üyesi", tr: "Mükemmel. Türkçeniz gerçekten ana dili düzeyinde.", gloss: G("Excellent. Your Turkish is truly at native level.", "ممتاز. تركيتك فعلًا بمستوى اللغة الأم.") },
        ],
        gap: 1,
        options: ["Metne göre İstanbul'un çok dilli geçmişi hem bir zenginlik hem de bir gerilim kaynağıdır; yani dil, insanları birleştirebildiği gibi ayırabilir de.", "Metin İstanbul hakkında, çok güzel bir şehir.", "Galata'da Fransızca konuşuluyor."],
        answer: 0,
        vocab: ["ana-fikir", "anadil-duzeyi"],
        explain: L("Main idea + both sides + paraphrase.", "الفكرة الرئيسية + الجانبان + إعادة صياغة.", "ana fikir"),
      }),
    },
    {
      kind: "culture",
      emoji: "🎓",
      title: L("After C2: what next?", "بعد C2: ماذا بعد؟", "C2'den sonra"),
      body: L(
        "Official proof of your level comes from exams such as the Yunus Emre Institute's TYS or university TÖMER exams — this course can prepare you, but it is not an official certificate. Keep your Turkish alive: read a novel a month (Sabahattin Ali, Ahmet Hamdi Tanpınar, Orhan Pamuk, Elif Şafak), follow a podcast, write a diary and talk with people. Mastery is not a finish line — it is a way of living in a language.",
        "يأتي الإثبات الرسمي لمستواك من امتحانات مثل امتحان TYS لمعهد يونس أمره أو امتحانات مراكز TÖMER الجامعية — يمكن لهذه الدورة أن تهيّئك لها، لكنها ليست شهادة رسمية. حافظ على حياة تركيتك: اقرأ رواية كل شهر (صباح الدين علي، أحمد حمدي طانبنار، أورهان باموق، أليف شافاق)، وتابع بودكاست، واكتب يوميّاتك، وتحدّث مع الناس. الإتقان ليس خطّ نهاية، بل طريقة للعيش في لغة.",
        "TYS, TÖMER; roman, podcast, günlük.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l12-r1", skill: "reading", tag: "capstone", prompt: P.read, passage: lecture, stimulus: { tr: "Metnin ana fikri nedir?" }, options: [{ gloss: G("Istanbul's multilingualism was both a bridge and a border.", "كان تعدّد اللغات في إسطنبول جسرًا وحدًّا معًا.") }, { gloss: G("French was the main language of Galata.", "كانت الفرنسية اللغة الرئيسية في غلطة.") }, { gloss: G("Merchants didn't speak other languages.", "لم يكن التجّار يتكلّمون لغات أخرى.") }], answer: 0, vocab: ["ana-fikir"], explain: L("“Dil, hem köprü hem de sınır olabilir.”", "«Dil, hem köprü hem de sınır olabilir.»", "köprü ve sınır") }) },
    { kind: "exercise", ex: choice({ id: "c2l12-r2", skill: "reading", tag: "capstone", prompt: P.read, passage: lecture, stimulus: { tr: "Bazı araştırmacılar neyi eleştiriyor?" }, options: [{ gloss: G("That the picture is too romantic and ignores tensions", "أن الصورة رومانسية أكثر من اللازم وتُغفل التوتّرات") }, { gloss: G("That Galata was too small", "أن غلطة كانت صغيرة جدًّا") }, { gloss: G("That merchants were dishonest", "أن التجّار كانوا غير أمناء") }], answer: 0, vocab: ["sentez"], explain: L("“…bu tablonun fazla romantik olduğunu ve … gerilimlerin göz ardı edildiğini vurgular.”", "«…bu tablonun fazla romantik olduğunu ve … gerilimlerin göz ardı edildiğini vurgular.»", "fazla romantik") }) },
    { kind: "exercise", ex: listenText("c2l12-l1", "Her iki görüş de dilin gücü konusunda birleşir.", ["Her iki görüş de dilin gücü konusunda birleşir.", "İki görüş hiçbir konuda birleşmez.", "Tek bir görüş vardır, o da yanlıştır."], L("Synthesis frame: Her iki görüş de … konusunda birleşir.", "صيغة التوليف: Her iki görüş de … konusunda birleşir.", "birleşir"), "capstone") },
    { kind: "exercise", ex: translate({ id: "c2l12-t1", skill: "writing", tag: "capstone", source: G("Summarise the text in three sentences.", "لخّص النصّ في ثلاث جمل."), accept: ["Metni üç cümleyle özetle", "Metni üç cümlede özetle", "Metni üç cümleyle özetleyin", "Metni üç cümlede özetleyin", "Metni üç cümleyle özetleyiniz"], vocab: ["ozetlemek"], explain: L("üç cümleyle / cümlede özetlemek.", "üç cümleyle / cümlede özetlemek.", "özetle") }) },
    { kind: "exercise", ex: arrange({ id: "c2l12-a1", skill: "writing", tag: "capstone", gloss: G("Mastery of a language takes years.", "إتقان اللغة يتطلّب سنوات."), words: ["Bir", "dilde", "ustalık", "yıllar", "ister"], distractors: ["intihal"], vocab: ["ustalik"], explain: L("X yıllar ister = X takes years.", "X yıllar ister = X يتطلّب سنوات.", "yıllar ister") }) },
    { kind: "exercise", ex: matchVocab("c2l12-m1", ["alinti", "intihal", "sentez", "ana-fikir"]) },
    { kind: "exercise", ex: typeWord("ozetlemek", "c2l12-tw") },
    { kind: "exercise", ex: speak("c2l12-speak", "Türkçeyi artık ustalıkla konuşuyorum.", G("I now speak Turkish with mastery.", "صرتُ أتكلّم التركية بإتقان."), ["ustalik"]) },
  ],
};
