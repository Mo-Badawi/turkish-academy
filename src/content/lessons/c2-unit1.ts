/**
 * C2 · Unit 1 · Topkapı (Istanbul) — The Ottoman layer.
 * Arabic & Persian loans in Turkish (izafet, Arabic plurals, old vs. new
 * words), Arabic–Turkish false friends, and the language of the law.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ C2 · Lesson 1 · Ottoman words in modern Turkish ═══════════════════ */

const palace = {
  tr: "Topkapı Sarayı, dört yüz yıl boyunca Osmanlı padişahlarının hem evi hem de devletin yönetim merkezi olmuştur. Sarayın ikinci avlusundaki Divan-ı Hümayun'da vezirler haftada birkaç kez toplanır, devlet işlerini görüşürdü. Padişah ise kafesli bir pencerenin ardından toplantıları gizlice dinleyebilirdi. Bugün müzenin hazine dairesinde Kaşıkçı Elması gibi eşsiz eserler sergilenmektedir. Kapıların üzerindeki kitabeler Osmanlıca yazılmış olduğundan, çoğu ziyaretçi onları ancak rehberin yardımıyla anlayabilir.",
  gloss: G(
    "For four hundred years Topkapı Palace was both the home of the Ottoman sultans and the administrative centre of the state. In the Imperial Council (Divan-ı Hümayun) in the second courtyard, the viziers would meet several times a week to discuss affairs of state. The sultan, for his part, could secretly listen to the meetings from behind a latticed window. Today unique works such as the Spoonmaker's Diamond are exhibited in the museum's treasury. Since the inscriptions above the gates are written in Ottoman Turkish, most visitors can understand them only with a guide's help.",
    "ظلّ قصر طوب قابي أربعمئة عام بيتًا للسلاطين العثمانيين ومركزًا لإدارة الدولة في آن واحد. وفي «الديوان الهمايوني» في الفناء الثاني كان الوزراء يجتمعون عدّة مرّات في الأسبوع للتداول في شؤون الدولة، بينما كان السلطان يستطيع أن يستمع إلى الاجتماعات خِفيةً من وراء نافذة مشبّكة. واليوم تُعرض في جناح الخزينة بالمتحف قطع فريدة مثل «ألماس صانع الملاعق». ولأن الكتابات المنقوشة فوق الأبواب مكتوبة بالعثمانية، فإن أغلب الزوّار لا يفهمونها إلا بمساعدة مرشد.",
  ),
};

export const ottomanLesson: Lesson = {
  id: "c2-ottoman",
  unit: "c2-u1",
  order: 1,
  emoji: "👑",
  title: L("The Ottoman Layer", "الطبقة العثمانية", "Osmanlıca mirası"),
  subtitle: L("izafet · Arabic plurals · old vs. new words", "الإضافة الفارسية · الجموع العربية · الكلمات القديمة والجديدة", "İzafet, Arapça çoğullar, eski–yeni kelimeler"),
  objectives: [
    L("Recognise izafet (Bab-ı Âli) and Arabic broken plurals (ahval, eşya)", "التعرّف على الإضافة الفارسية (Bab-ı Âli) وجموع التكسير العربية (ahval وeşya)", "İzafet ve Arapça çoğullar"),
    L("Match old Ottoman words with their modern equivalents", "مطابقة الكلمات العثمانية القديمة بمقابلاتها الحديثة", "Eski–yeni karşılıklar"),
    L("Read a heritage text about Topkapı Palace", "قراءة نصّ تراثي عن قصر طوب قابي", "Topkapı metni"),
  ],
  vocab: ["osmanlica", "izafet", "divan", "harem", "padisah", "vezir", "ferman", "hazine", "kitabe", "lugat"],
  grammar: ["ottoman-loans"],
  xp: 80,
  steps: [
    {
      kind: "intro",
      scene: "🕌",
      title: L("Topkapı: where three languages met", "طوب قابي: حيث التقت ثلاث لغات", "Üç dilin buluştuğu saray"),
      text: L(
        "Ottoman Turkish was written in Arabic script and mixed Turkish grammar with thousands of Arabic and Persian words. The 1928 alphabet reform and the language reform that followed replaced many of them — but thousands survive. For an Arabic speaker this is a gift: at C2 you learn to recognise the Ottoman layer, use it in formal and literary Turkish, and avoid the traps.",
        "كانت التركية العثمانية تُكتب بالحرف العربي وتمزج القواعد التركية بآلاف الكلمات العربية والفارسية. وقد استبدل إصلاح الأبجدية عام 1928 وإصلاح اللغة الذي تلاه كثيرًا منها، لكن الآلاف بقيت. وهذه هدية للناطق بالعربية: في C2 تتعلّم التعرّف على الطبقة العثمانية واستعمالها في التركية الرسمية والأدبية وتجنّب فخاخها.",
        "Osmanlıca: Türkçe dilbilgisi + Arapça ve Farsça kelimeler.",
      ),
    },
    { kind: "vocab", title: L("Palace and heritage words", "مفردات القصر والتراث", "Saray ve miras kelimeleri"), items: ["osmanlica", "izafet", "divan", "harem", "padisah", "vezir", "ferman", "hazine", "kitabe", "lugat"] },
    {
      kind: "explain",
      title: L("Izafet and Arabic plurals", "الإضافة الفارسية والجموع العربية", "İzafet ve Arapça çoğullar"),
      body: L(
        "**Izafet** (Persian linking -ı / -i / -u / -ü) joins nouns and adjectives in the *Persian* order — head first:\n**Bab-ı Âli** (the Sublime Porte) · **Dâr-ı Saadet** (House of Felicity = Istanbul) · **Divan-ı Hümayun** (Imperial Council) · **Hünkâr Beğendi** is Turkish order, but **ehl-i keyf** (pleasure-lover) is izafet.\nModern Turkish uses it only in fixed names and titles; never build new ones.\n**Arabic broken plurals** survive as *singular* words:\n**eşya** (things, belongings — from أشياء) · **ahval** (circumstances) · **evrak** (documents) · **ulema** (scholars) · **akraba** (relatives) · **ecdat** (ancestors)\nSo: **Eşyalarım nerede?** — Turkish adds its own plural -lAr!",
        "**الإضافة الفارسية** (الرابط ‎-ı / ‎-i / ‎-u / ‎-ü) تربط الأسماء والصفات بالترتيب *الفارسي* — المضاف أولًا:\n**Bab-ı Âli** (الباب العالي) · **Dâr-ı Saadet** (دار السعادة = إسطنبول) · **Divan-ı Hümayun** (الديوان الهمايوني) · و**ehl-i keyf** (أهل الكيف) إضافة فارسية.\nلا تستعملها التركية الحديثة إلا في الأسماء والألقاب الثابتة؛ لا تُنشئ إضافات جديدة.\n**جموع التكسير العربية** بقيت كلمات *مفردة* في التركية:\n**eşya** (الأغراض — من «أشياء») · **ahval** (الأحوال) · **evrak** (الأوراق / الوثائق) · **ulema** (العلماء) · **akraba** (الأقارب) · **ecdat** (الأجداد)\nلذلك نقول: **Eşyalarım nerede?** — فالتركية تضيف جمعها الخاص ‎-lAr!",
        "İzafet: Bab-ı Âli; Arapça çoğullar tekil gibi: eşya, evrak, akraba.",
      ),
      table: {
        head: [L("Ottoman", "عثماني", "Osmanlıca"), L("Arabic source", "الأصل العربي", "Kaynak"), L("Today", "اليوم", "Bugün")],
        rows: [
          ["eşya", "أشياء", "eşya(lar) = belongings"],
          ["evrak", "أوراق", "evrak = documents"],
          ["akraba", "أقرباء", "akraba(lar) = relatives"],
          ["ecdat", "أجداد", "ecdat = ancestors (formal)"],
          ["ulema", "علماء", "ulema = religious scholars"],
        ],
      },
      compare: {
        ar: L("Arabic speakers recognise the roots instantly — but the meaning can drift, and Turkish treats these plurals as singular nouns: «akrabam» = one of my relatives.", "يتعرّف الناطق بالعربية على الجذور فورًا، لكن المعنى قد ينحرف، والتركية تعامل هذه الجموع معاملة الأسماء المفردة: «akrabam» = أحد أقاربي.", "Arapça konuşanlar kökleri hemen tanır."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l1-c1", skill: "vocabulary", tag: "ottoman-loans", prompt: L("“Eşyalarımı topladım.” What did the speaker gather?", "«Eşyalarımı topladım.» ماذا جمع المتكلّم؟", "Ne topladı?"), options: [{ gloss: G("my belongings", "أغراضي") }, { gloss: G("my friends", "أصدقائي") }, { gloss: G("my thoughts", "أفكاري") }], answer: 0, explain: L("eşya (from أشياء) = belongings; Turkish adds -lAr.", "eşya (من «أشياء») = الأغراض؛ والتركية تضيف ‎-lAr.", "eşya") }) },
    { kind: "exercise", ex: fill({ id: "c2l1-f1", skill: "vocabulary", tag: "ottoman-loans", sentence: "Babıali'nin eski adı “Bab-___ Âli”dir.", gloss: G("The old name of Babıali is “Bab-ı Âli” (the Sublime Porte).", "الاسم القديم لـ Babıali هو «الباب العالي»."), options: ["ı", "ın", "lı"], answer: 0, vocab: ["izafet"], explain: L("Izafet linker after a back vowel: -ı.", "رابط الإضافة بعد حركة خلفية: ‎-ı.", "Bab-ı Âli") }) },
    {
      kind: "explain",
      title: L("Old word, new word", "كلمة قديمة وكلمة جديدة", "Eski kelime, yeni kelime"),
      body: L(
        "After the 1932 language reform (Türk Dil Kurumu), many Arabic/Persian words got **Öztürkçe** replacements. Today both often coexist, with different **register**:\n**mesele → sorun** (problem) · **imkân → olanak** (possibility) · **misal → örnek** (example) · **lügat → sözlük** (dictionary) · **mektep → okul** · **talebe → öğrenci** · **hürriyet → özgürlük** (freedom) · **istikbal → gelecek** (future)\nRule of thumb: the Arabic word often sounds **older, more religious or more elevated**; the Öztürkçe word sounds **neutral, modern, official**. Newspapers mix both; poetry and speeches love the old words.",
        "بعد إصلاح اللغة عام 1932 (مجمع اللغة التركية) حصلت كلمات عربية وفارسية كثيرة على بدائل **تركية خالصة**. واليوم يتعايش الاثنان غالبًا بـ**مستوى** مختلف:\n**mesele ← sorun** (مشكلة) · **imkân ← olanak** (إمكانية) · **misal ← örnek** (مثال) · **lügat ← sözlük** (قاموس) · **mektep ← okul** (مدرسة) · **talebe ← öğrenci** (طالب) · **hürriyet ← özgürlük** (حرّية) · **istikbal ← gelecek** (مستقبل)\nقاعدة عامة: الكلمة العربية تبدو غالبًا **أقدم أو أكثر دينية أو أرقى**، والكلمة التركية الخالصة تبدو **محايدة حديثة رسمية**. تمزج الصحف بين الاثنين، ويحبّ الشعر والخطابات الكلمات القديمة.",
        "Dil devrimi: mesele/sorun, imkân/olanak, misal/örnek.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l1-c2", skill: "vocabulary", tag: "ottoman-loans", prompt: L("Öztürkçe equivalent of “istikbal”:", "المقابل التركي الخالص لـ «istikbal»:", "“İstikbal”in Öztürkçesi:"), options: [{ tr: "gelecek" }, { tr: "geçmiş" }, { tr: "özgürlük" }], answer: 0, explain: L("istikbal (استقبال) = future → gelecek.", "istikbal (استقبال) = المستقبل ← gelecek.", "gelecek") }) },
    { kind: "exercise", ex: fill({ id: "c2l1-f2", skill: "vocabulary", tag: "ottoman-loans", sentence: "Eski metinleri okumak için bir ___ gerekiyor; bugün buna sözlük diyoruz.", gloss: G("To read old texts you need a “lügat”; today we call it a dictionary (sözlük).", "لقراءة النصوص القديمة تحتاج إلى «لغة»؛ ونسمّيه اليوم قاموسًا."), options: ["lügat", "ferman", "harem"], answer: 0, vocab: ["lugat"], explain: L("lügat = old word for sözlük.", "lügat = الكلمة القديمة لـ sözlük.", "lügat") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l1-d1",
        skill: "speaking",
        tag: "ottoman-loans",
        lines: [
          { speaker: "Rehber", tr: "Bu kapının üzerindeki kitabeyi okuyabilen var mı?", gloss: G("Can anyone read the inscription above this gate?", "هل يستطيع أحد قراءة الكتابة المنقوشة فوق هذه البوابة؟") },
          { speaker: "Sen", tr: "Arap harflerini okuyabiliyorum ama Osmanlıca olduğu için bazı kelimeleri anlamıyorum.", gloss: G("I can read the Arabic letters, but since it's Ottoman I don't understand some words.", "أستطيع قراءة الحروف العربية، لكن لأنها عثمانية لا أفهم بعض الكلمات.") },
          { speaker: "Rehber", tr: "Çok normal; Osmanlıca Arapça değil, Türkçedir.", gloss: G("Perfectly normal; Ottoman isn't Arabic, it's Turkish.", "هذا طبيعي جدًّا؛ فالعثمانية ليست عربية بل تركية.") },
        ],
        gap: 1,
        options: ["Arap harflerini okuyabiliyorum ama Osmanlıca olduğu için bazı kelimeleri anlamıyorum.", "Kitabe bir sözlüktür.", "Padişah kitabeyi yarın okuyacak."],
        answer: 0,
        vocab: ["kitabe", "osmanlica"],
        explain: L("Ottoman = Turkish grammar in Arabic script.", "العثمانية = قواعد تركية بالحرف العربي.", "Osmanlıca"),
      }),
    },
    {
      kind: "culture",
      emoji: "✒️",
      title: L("The 1928 alphabet reform", "إصلاح الأبجدية عام 1928", "1928 Harf Devrimi"),
      body: L(
        "On 1 November 1928 Türkiye switched from the Arabic to the Latin alphabet; within months, newspapers and books changed script. Older generations went to “Millet Mektepleri” (Nation’s Schools) to learn the new letters. Today Ottoman Turkish is taught as an elective in some high schools and at universities — and archive researchers from all over the world learn it to read Ottoman documents about the Arab lands.",
        "في 1 تشرين الثاني 1928 انتقلت تركيا من الأبجدية العربية إلى اللاتينية، وخلال أشهر غيّرت الصحف والكتب خطّها. وذهب الكبار إلى «مدارس الأمّة» لتعلّم الحروف الجديدة. واليوم تُدرَّس العثمانية مادةً اختيارية في بعض المدارس الثانوية وفي الجامعات، ويتعلّمها باحثو الأرشيف من أنحاء العالم لقراءة الوثائق العثمانية عن البلاد العربية.",
        "1 Kasım 1928; Millet Mektepleri; Osmanlı arşivi.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l1-r1", skill: "reading", tag: "ottoman-loans", prompt: P.read, passage: palace, stimulus: { tr: "Padişah Divan toplantılarını nasıl takip ederdi?" }, options: [{ gloss: G("By secretly listening from behind a latticed window", "بالاستماع خِفيةً من وراء نافذة مشبّكة") }, { gloss: G("By chairing every meeting", "برئاسة كل اجتماع") }, { gloss: G("By reading the viziers' letters", "بقراءة رسائل الوزراء") }], answer: 0, vocab: ["divan", "padisah"], explain: L("“…kafesli bir pencerenin ardından toplantıları gizlice dinleyebilirdi.”", "«…kafesli bir pencerenin ardından toplantıları gizlice dinleyebilirdi.»", "kafesli pencere") }) },
    { kind: "exercise", ex: choice({ id: "c2l1-r2", skill: "reading", tag: "ottoman-loans", prompt: P.read, passage: palace, stimulus: { tr: "Ziyaretçiler kitabeleri neden kolayca anlayamıyor?" }, options: [{ gloss: G("Because they are written in Ottoman Turkish", "لأنها مكتوبة بالعثمانية") }, { gloss: G("Because they are too high", "لأنها مرتفعة جدًّا") }, { gloss: G("Because they have been destroyed", "لأنها مُتلَفة") }], answer: 0, vocab: ["kitabe"], explain: L("“…Osmanlıca yazılmış olduğundan…”", "«…Osmanlıca yazılmış olduğundan…»", "Osmanlıca") }) },
    { kind: "exercise", ex: listenText("c2l1-l1", "Evraklarınızı yarın getirmeniz gerekiyor.", ["Evraklarınızı yarın getirmeniz gerekiyor.", "Akrabalarınızı yarın getirmeniz gerekiyor.", "Eşyalarınızı dün getirdiniz."], L("evrak (أوراق) = documents, used as a singular noun.", "evrak (أوراق) = الوثائق، وتُستعمل اسمًا مفردًا.", "evrak"), "ottoman-loans") },
    { kind: "exercise", ex: translate({ id: "c2l1-t1", skill: "writing", tag: "ottoman-loans", source: G("The sultan issued a decree.", "أصدر السلطان فرمانًا."), accept: ["Padişah bir ferman yayımladı", "Padişah ferman yayımladı", "Padişah bir ferman çıkardı", "Padişah ferman çıkardı", "Padişah bir ferman verdi", "Padişah bir ferman yayınladı"], vocab: ["padisah", "ferman"], explain: L("ferman yayımlamak / çıkarmak = issue a decree.", "ferman yayımlamak / çıkarmak = يُصدر فرمانًا.", "ferman") }) },
    { kind: "exercise", ex: arrange({ id: "c2l1-a1", skill: "writing", tag: "ottoman-loans", gloss: G("The viziers met in the Imperial Council.", "اجتمع الوزراء في الديوان الهمايوني."), words: ["Vezirler", "Divan-ı", "Hümayun'da", "toplanırdı"], distractors: ["padişahı"], vocab: ["vezir", "divan"], explain: L("Izafet names are fixed: Divan-ı Hümayun.", "أسماء الإضافة ثابتة: Divan-ı Hümayun.", "Divan-ı Hümayun") }) },
    { kind: "exercise", ex: matchVocab("c2l1-m1", ["padisah", "vezir", "hazine", "harem"]) },
    { kind: "exercise", ex: pictureChoice("padisah", ["vezir", "kitabe", "hazine"], "c2l1-pc") },
    { kind: "exercise", ex: speak("c2l1-speak", "Topkapı Sarayı dört yüz yıl boyunca devletin merkezi oldu.", G("For four hundred years Topkapı Palace was the centre of the state.", "ظلّ قصر طوب قابي أربعمئة عام مركز الدولة."), ["padisah"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 2 · False friends ═══════════════════ */

const letter = {
  tr: "Sevgili Leyla, Ankara'ya taşındığımdan beri tuhaf tesadüfler yaşıyorum. Geçen hafta bir devlet dairesinde memur olan ihtiyar bir beyle sohbet ettim; meğer o da Halep'te doğmuş! Bu sefer Türkçemle gurur duydum, çünkü ilk aylarda yaptığım hatalar tam bir rezaletti. Hatırlıyor musun, bir keresinde “Çok garip bir insansın” demek isterken adamı “zavallı” diye çağırmıştım. Adam bunu hakaret sanmıştı. Kısacası, Arapça bilmek Türkçede hem yardım ediyor hem de tuzak kuruyor. Fena değilim, merak etme!",
  gloss: G(
    "Dear Leyla, since moving to Ankara I've been experiencing strange coincidences. Last week I chatted with an elderly gentleman who is a civil servant in a government office — and it turns out he was born in Aleppo too! This time I felt proud of my Turkish, because the mistakes I made in the first months were a complete disgrace. Remember, once, when I wanted to say “You're a very strange person”, I ended up calling the man “poor thing”. He took it as an insult. In short, knowing Arabic both helps and sets traps in Turkish. I'm not bad — don't worry!",
    "عزيزتي ليلى، منذ انتقالي إلى أنقرة وأنا أعيش مصادفات عجيبة. فالأسبوع الماضي تحدّثت مع رجل مسنّ يعمل موظّفًا في دائرة حكومية، وإذا به قد وُلد في حلب أيضًا! وهذه المرّة شعرت بالفخر بتركيتي، لأن الأخطاء التي ارتكبتها في الأشهر الأولى كانت فضيحة حقيقية. أتذكرين حين أردتُ مرّة أن أقول «أنت إنسان عجيب جدًّا» فناديتُ الرجل «يا مسكين»؟ فظنّ ذلك إهانة. باختصار، معرفة العربية تساعد في التركية وتنصب الفخاخ أيضًا. أنا لست بسوء، فلا تقلقي!",
  ),
};

export const falseFriendsLesson: Lesson = {
  id: "c2-false-friends",
  unit: "c2-u1",
  order: 2,
  emoji: "🪤",
  title: L("False Friends: Arabic ↔ Turkish", "الأصدقاء المخادعون: العربية ↔ التركية", "Yalancı eşdeğerler"),
  subtitle: L("sohbet · ihtiyar · sefer · garip · memur · fena", "sohbet · ihtiyar · sefer · garip · memur · fena", "Arapça kökenli ama anlamı farklı"),
  objectives: [
    L("Spot Arabic-origin words whose Turkish meaning has shifted", "اكتشاف الكلمات العربية الأصل التي تغيّر معناها في التركية", "Anlam kayması"),
    L("Avoid embarrassing mistakes (garip, rezalet, hakaret)", "تجنّب الأخطاء المحرجة (garip وrezalet وhakaret)", "Utandırıcı hatalar"),
    L("Use the false friends correctly in context", "استعمال هذه الكلمات استعمالًا صحيحًا في سياقها", "Doğru kullanım"),
  ],
  vocab: ["sohbet", "ihtiyar", "sefer", "garip", "tesaduf", "mektep", "rezalet", "memur", "hakaret", "fena"],
  grammar: ["false-friends"],
  xp: 80,
  steps: [
    {
      kind: "intro",
      scene: "🪤",
      title: L("The advantage that bites", "الميزة التي تَلدَغ", "Isıran avantaj"),
      text: L(
        "About 6,000 Turkish words come from Arabic. Most keep a related meaning, so you can guess them — but dozens have drifted. An Aleppo-born student who calls an old man “ihtiyar” feels he has praised his wisdom (اختيار?) — in Turkish he has just called him “old”. At C2, knowing which friends are false is part of sounding native.",
        "تأتي نحو 6000 كلمة تركية من العربية. ومعظمها يحتفظ بمعنى قريب فتستطيع تخمينه، لكن العشرات انحرف معناها. فالطالب الحلبي الذي يصف رجلًا عجوزًا بـ «ihtiyar» قد يظنّ أنه يمدحه — وهو في التركية وصفه للتوّ بأنه «عجوز». وفي C2 تُعدّ معرفة الأصدقاء المخادعين جزءًا من الكلام كأهل اللغة.",
        "Yaklaşık 6.000 Arapça kökenli kelime; bazılarının anlamı kaymış.",
      ),
    },
    { kind: "vocab", title: L("False friends", "الأصدقاء المخادعون", "Yalancı eşdeğerler"), items: ["sohbet", "ihtiyar", "sefer", "garip", "tesaduf", "mektep", "rezalet", "memur", "hakaret", "fena"] },
    {
      kind: "explain",
      title: L("Same root, different meaning", "جذر واحد ومعنى مختلف", "Aynı kök, farklı anlam"),
      body: L(
        "Meaning drifts in four ways:\n• **narrowing**: **sefer** (سفر travel) → military campaign, a trip, or “time”: **bu sefer** (this time)\n• **shift**: **ihtiyar** (اختيار choice) → **old (person)** · **mektep** (مكتب office) → **school** · **memur** (مأمور ordered) → **civil servant**\n• **weakening / strengthening**: **rezalet** (رذالة vileness) → **public scandal** · **hakaret** (حقارة baseness) → **insult**\n• **unrelated**: **fena** (فناء annihilation) → **bad** · **sohbet** (صحبة company) → **chat**\nAnd **garip** (غريب stranger) means **strange / odd** or, with pity, **poor thing** — for “foreigner” Turkish says **yabancı**.",
        "ينحرف المعنى بأربع طرق:\n• **التضييق**: **sefer** (سفر) ← حملة عسكرية أو رحلة أو «مرّة»: **bu sefer** (هذه المرّة)\n• **الانتقال**: **ihtiyar** (اختيار) ← **مسنّ** · **mektep** (مكتب) ← **مدرسة** · **memur** (مأمور) ← **موظّف حكومي**\n• **الإضعاف / التقوية**: **rezalet** (رذالة) ← **فضيحة علنية** · **hakaret** (حقارة) ← **إهانة**\n• **لا علاقة**: **fena** (فناء) ← **سيّئ** · **sohbet** (صحبة) ← **دردشة / حديث**\nأما **garip** (غريب) فتعني **عجيب / غريب الأطوار** أو، بشفقة، **مسكين** — وللأجنبي تقول التركية **yabancı**.",
        "Daralma, kayma, güçlenme ve ilgisiz anlamlar.",
      ),
      table: {
        head: [L("Turkish", "التركية", "Türkçe"), L("Arabic look-alike", "الشبيه العربي", "Arapça"), L("Turkish meaning", "المعنى التركي", "Türkçe anlamı")],
        rows: [
          ["ihtiyar", "اختيار (choice)", "old (person)"],
          ["mektep", "مكتب (office)", "school"],
          ["sohbet", "صحبة (company)", "chat"],
          ["fena", "فناء (annihilation)", "bad"],
          ["garip", "غريب (stranger)", "strange / pitiable"],
          ["rezalet", "رذالة (vileness)", "scandal"],
        ],
      },
      compare: {
        ar: L("Don’t translate from Arabic in your head: «هو رجل غريب» (a stranger) = Yabancı bir adam; «Garip bir adam» = an odd man.", "لا تترجم من العربية في ذهنك: «هو رجل غريب» (أجنبي) = Yabancı bir adam؛ أما «Garip bir adam» فهو رجل غريب الأطوار.", "Kafanda Arapçadan çevirme."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l2-c1", skill: "vocabulary", tag: "false-friends", prompt: L("“Parkta ihtiyar bir adam oturuyordu.” Who was sitting in the park?", "«Parkta ihtiyar bir adam oturuyordu.» مَن كان جالسًا في الحديقة؟", "Kim oturuyordu?"), options: [{ gloss: G("an old man", "رجل مسنّ") }, { gloss: G("a chosen man", "رجل مختار") }, { gloss: G("a strange man", "رجل غريب الأطوار") }], answer: 0, vocab: ["ihtiyar"], explain: L("ihtiyar = old, not “choice”.", "ihtiyar = مسنّ، لا «اختيار».", "ihtiyar") }) },
    { kind: "exercise", ex: fill({ id: "c2l2-f1", skill: "vocabulary", tag: "false-friends", sentence: "Geçen sefer otobüsü kaçırdım; bu ___ erken çıkacağım.", gloss: G("Last time I missed the bus; this time I'll leave early.", "في المرّة الماضية فاتتني الحافلة؛ هذه المرّة سأخرج باكرًا."), options: ["sefer", "seyahat", "safar"], answer: 0, vocab: ["sefer"], explain: L("bu sefer = this time.", "bu sefer = هذه المرّة.", "bu sefer") }) },
    { kind: "exercise", ex: choice({ id: "c2l2-c2", skill: "vocabulary", tag: "false-friends", prompt: L("You want to say “He is a foreigner (stranger) here.”", "تريد أن تقول «هو غريب (أجنبي) هنا.»", "“Burada yabancı” demek istiyorsun:"), options: [{ tr: "O burada yabancı." }, { tr: "O burada garip." }, { tr: "O burada ihtiyar." }], answer: 0, vocab: ["garip"], explain: L("Stranger / foreigner = yabancı; garip = odd.", "الأجنبي = yabancı؛ أما garip فتعني عجيبًا.", "yabancı") }) },
    {
      kind: "explain",
      title: L("Faithful friends and half-friends", "أصدقاء أوفياء وأنصاف أصدقاء", "Sadık ve yarı dostlar"),
      body: L(
        "Many Arabic loans keep their meaning — **kitap, kalem, sabah, fikir, kalp, hayat, ilim** — so trust them. Some are **half-friends**: same core, different **usage**:\n• **tesadüf** (تصادف) = coincidence — **Ne tesadüf!** (What a coincidence!)\n• **rica** (رجاء hope) = request — **Rica ederim** = You’re welcome / I request\n• **tamam** (تمام complete) = OK — **Tamam, geliyorum.**\n• **lazım** (لازم) = needed — used like “gerek”: **Bana kalem lazım.**\n• **kafa** (قفا back of the neck) = head!\nStrategy: when an Arabic-looking word seems odd in context, check a Turkish dictionary — not your Arabic intuition.",
        "كثير من الكلمات العربية تحتفظ بمعناها — **kitap وkalem وsabah وfikir وkalp وhayat وilim** — فثِق بها. وبعضها **أنصاف أصدقاء**: نواة واحدة لكن **استعمال** مختلف:\n• **tesadüf** (تصادف) = صدفة — **Ne tesadüf!** (يا لها من صدفة!)\n• **rica** (رجاء) = طلب — **Rica ederim** = عفوًا / أرجو\n• **tamam** (تمام) = حسنًا — **Tamam, geliyorum.**\n• **lazım** (لازم) = مطلوب، تُستعمل مثل gerek: **Bana kalem lazım.**\n• **kafa** (قفا) = الرأس!\nالاستراتيجية: إذا بدت لك كلمة عربية الشكل غريبة في سياقها فارجع إلى قاموس تركي — لا إلى حدسك العربي.",
        "Sadık: kitap, kalem; yarı dost: rica, tamam, kafa.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c2l2-f2", skill: "vocabulary", tag: "false-friends", sentence: "Toplantıdaki kavga tam bir ___ idi; herkes utandı.", gloss: G("The fight at the meeting was a total disgrace; everyone was embarrassed.", "كان الشجار في الاجتماع فضيحة حقيقية؛ وخجل الجميع."), options: ["rezalet", "rezervasyon", "rehavet"], answer: 0, vocab: ["rezalet"], explain: L("rezalet = scandal, disgrace.", "rezalet = فضيحة.", "rezalet") }) },
    { kind: "exercise", ex: choice({ id: "c2l2-c3", skill: "vocabulary", tag: "false-friends", prompt: L("“Fena değil.” means…", "«Fena değil.» تعني…", "Ne demek?"), options: [{ gloss: G("Not bad.", "ليس سيّئًا.") }, { gloss: G("It hasn’t vanished.", "لم يَفنَ.") }, { gloss: G("Not at all.", "إطلاقًا.") }], answer: 0, vocab: ["fena"], explain: L("fena = bad (not فناء).", "fena = سيّئ (لا «فناء»).", "fena") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l2-d1",
        skill: "speaking",
        tag: "false-friends",
        lines: [
          { speaker: "Komşu", tr: "Akşam bize gel, biraz sohbet ederiz.", gloss: G("Come over this evening, we'll chat a bit.", "تعالَ إلينا مساءً، نتحدّث قليلًا.") },
          { speaker: "Sen", tr: "Çok isterim ama bu akşam olmaz; başka bir sefer gelirim, inşallah.", gloss: G("I'd love to, but not this evening; I'll come another time, hopefully.", "يسعدني ذلك، لكن ليس هذا المساء؛ سآتي مرّة أخرى إن شاء الله.") },
          { speaker: "Komşu", tr: "Tamam, kapımız her zaman açık.", gloss: G("OK, our door is always open.", "حسنًا، بابنا مفتوح دائمًا.") },
        ],
        gap: 1,
        options: ["Çok isterim ama bu akşam olmaz; başka bir sefer gelirim, inşallah.", "Sohbet çok fena, gelmem.", "Bu akşam seyahat ediyorum, sohbet ihtiyar."],
        answer: 0,
        vocab: ["sohbet", "sefer"],
        explain: L("Polite refusal + başka bir sefer (another time).", "رفض مهذّب + başka bir sefer (مرّة أخرى).", "başka bir sefer"),
      }),
    },
    {
      kind: "culture",
      emoji: "📖",
      title: L("Ottoman words in Arabic, too", "كلمات تركية في العربية أيضًا", "Arapçada Türkçe kelimeler"),
      body: L(
        "Borrowing went both ways. Levantine and Egyptian Arabic took hundreds of Turkish words during Ottoman rule: «أوضة» (oda, room), «كوبري» (köprü, bridge), «شنطة» (çanta, bag), «طقم» (takım, set), «بالطو» via Turkish palto, and the suffixes «-جي» (-cı, as in «قهوجي») and «-خانة» (-hane). An Arabic speaker learning Turkish keeps finding old friends — in both directions.",
        "سار الاقتراض في الاتّجاهين. فقد أخذت العاميات الشامية والمصرية مئات الكلمات التركية في العهد العثماني: «أوضة» (oda) و«كوبري» (köprü) و«شنطة» (çanta) و«طقم» (takım)، واللاحقتين «-جي» (‎-cı كما في «قهوجي») و«-خانة» (‎-hane). فالناطق بالعربية الذي يتعلّم التركية يجد أصدقاء قدامى في الاتّجاهين.",
        "Arapçadaki Türkçe kelimeler: oda, köprü, çanta, -cı.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l2-r1", skill: "reading", tag: "false-friends", prompt: P.read, passage: letter, stimulus: { tr: "Yazar ihtiyar memurla ne yaptı?" }, options: [{ gloss: G("He chatted with him", "تحدّث معه") }, { gloss: G("He travelled with him", "سافر معه") }, { gloss: G("He argued with him", "تجادل معه") }], answer: 0, vocab: ["sohbet", "memur"], explain: L("“…ihtiyar bir beyle sohbet ettim.”", "«…ihtiyar bir beyle sohbet ettim.»", "sohbet ettim") }) },
    { kind: "exercise", ex: choice({ id: "c2l2-r2", skill: "reading", tag: "false-friends", prompt: P.read, passage: letter, stimulus: { tr: "Yazarın eski hatası neydi?" }, options: [{ gloss: G("He used “garip” and the man took it as an insult", "استعمل «garip» فظنّها الرجل إهانة") }, { gloss: G("He forgot the man's name", "نسي اسم الرجل") }, { gloss: G("He spoke Arabic to him", "كلّمه بالعربية") }], answer: 0, vocab: ["garip", "hakaret"], explain: L("“…‘zavallı’ diye çağırmıştım. Adam bunu hakaret sanmıştı.”", "«…‘zavallı’ diye çağırmıştım. Adam bunu hakaret sanmıştı.»", "hakaret") }) },
    { kind: "exercise", ex: listenText("c2l2-l1", "Ne tesadüf, ben de tam seni arayacaktım!", ["Ne tesadüf, ben de tam seni arayacaktım!", "Ne rezalet, seni hiç aramayacaktım!", "Ne garip, seni dün aradım."], L("Ne tesadüf! = What a coincidence!", "Ne tesadüf! = يا لها من صدفة!", "Ne tesadüf"), "false-friends") },
    { kind: "exercise", ex: translate({ id: "c2l2-t1", skill: "writing", tag: "false-friends", source: G("My grandfather went to an old-style school (mektep).", "ذهب جدّي إلى مدرسة على الطراز القديم (مكتب)."), accept: ["Dedem mektebe gitti", "Dedem mektebe gitmiş", "Benim dedem mektebe gitti", "Dedem mektebe gidiyordu"], vocab: ["mektep"], explain: L("mektep + e → mektebe (p → b before a vowel).", "mektep + e ← mektebe (p ← b قبل الحركة).", "mektebe") }) },
    { kind: "exercise", ex: arrange({ id: "c2l2-a1", skill: "writing", tag: "false-friends", gloss: G("These words were taken as an insult.", "عُدّت هذه الكلمات إهانة."), words: ["Bu", "sözler", "hakaret", "olarak", "algılandı"], distractors: ["ihtiyar"], vocab: ["hakaret"], explain: L("X olarak algılanmak = be perceived as X.", "X olarak algılanmak = يُفهم على أنه X.", "hakaret olarak") }) },
    { kind: "exercise", ex: matchVocab("c2l2-m1", ["sohbet", "ihtiyar", "mektep", "fena"]) },
    { kind: "exercise", ex: typeWord("tesaduf", "c2l2-tw") },
    { kind: "exercise", ex: speak("c2l2-speak", "Bu sefer geç kalmayacağım, söz veriyorum.", G("This time I won't be late, I promise.", "هذه المرّة لن أتأخّر، أعدك."), ["sefer"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 3 · The language of the law ═══════════════════ */

const verdict = {
  tr: "İstanbul 5. Asliye Ceza Mahkemesi, kamuoyunda büyük ilgi gören davada kararını açıkladı. Sanık, iki tanığın ifadesi ve bilirkişi raporu doğrultusunda delil yetersizliğinden beraat etti. Savcılık, karara itiraz edeceğini bildirdi. Mahkeme heyeti, gerekçeli kararın otuz gün içinde taraflara tebliğ edileceğini belirtti. Sanığın avukatı ise yaptığı açıklamada, “Adalet yerini bulmuştur,” dedi.",
  gloss: G(
    "Istanbul 5th Criminal Court of First Instance announced its decision in the case, which attracted great public interest. In line with the statements of two witnesses and the expert report, the defendant was acquitted for lack of evidence. The prosecution announced that it would appeal the decision. The court panel stated that the reasoned judgment would be served on the parties within thirty days. The defendant's lawyer said in a statement, “Justice has been done.”",
    "أعلنت محكمة الجزاء الابتدائية الخامسة في إسطنبول قرارها في القضية التي لقيت اهتمامًا كبيرًا لدى الرأي العام. فقد بُرّئ المتّهم لعدم كفاية الأدلّة بناءً على إفادتَي شاهدين وتقرير الخبير. وأعلنت النيابة العامة أنها ستعترض على القرار. وذكرت هيئة المحكمة أن القرار المعلَّل سيُبلَّغ إلى الأطراف خلال ثلاثين يومًا. أما محامي المتّهم فقال في تصريح له: «لقد أخذت العدالة مجراها.»",
  ),
};

export const legalLesson: Lesson = {
  id: "c2-legal",
  unit: "c2-u1",
  order: 3,
  emoji: "⚖️",
  title: L("The Language of the Law", "لغة القانون", "Hukuk dili"),
  subtitle: L("dava · sanık · beraat · -mAk suretiyle · -DIğI takdirde · işbu", "dava · sanık · beraat · ‎-mAk suretiyle · ‎-DIğI takdirde · işbu", "Mahkeme ve sözleşme dili"),
  objectives: [
    L("Understand court news and the roles in a trial", "فهم أخبار المحاكم وأدوار أطراف المحاكمة", "Mahkeme haberleri"),
    L("Read contract formulas: işbu, mezkûr, -mAk suretiyle, -DIğI takdirde", "قراءة صيغ العقود: işbu وmezkûr و‎-mAk suretiyle و‎-DIğI takdirde", "Sözleşme kalıpları"),
    L("Paraphrase legal Turkish into plain Turkish", "إعادة صياغة التركية القانونية بتركية بسيطة", "Sade dile çevirmek"),
  ],
  vocab: ["mahkeme", "dava", "sanik", "tanik", "savci", "hakim", "beraat", "itiraz", "hukum", "mezkur"],
  grammar: ["legal-language"],
  xp: 80,
  steps: [
    {
      kind: "intro",
      scene: "🏛️",
      title: L("Çağlayan: Europe's largest courthouse", "تشاغلايان: أكبر قصر عدل في أوروبا", "Çağlayan Adliyesi"),
      text: L(
        "Istanbul’s Çağlayan courthouse is one of the largest in Europe. Legal Turkish is the most conservative register of the language: it keeps Ottoman words (işbu, mezkûr, hüküm), long noun chains and fixed formulas. You may never write it — but leases, work contracts, residence permits and court news all use it, so at C2 you must read it with confidence.",
        "قصر عدل تشاغلايان في إسطنبول من أكبر قصور العدل في أوروبا. والتركية القانونية أكثر مستويات اللغة محافظة: فهي تحتفظ بالكلمات العثمانية (işbu وmezkûr وhüküm) وسلاسل الأسماء الطويلة والصيغ الثابتة. قد لا تكتبها أبدًا، لكن عقود الإيجار والعمل وتصاريح الإقامة وأخبار المحاكم كلّها تستعملها، فعليك في C2 أن تقرأها بثقة.",
        "Hukuk dili: en tutucu üslup; okumayı bilmek şart.",
      ),
    },
    { kind: "vocab", title: L("In court", "في المحكمة", "Mahkemede"), items: ["mahkeme", "dava", "sanik", "tanik", "savci", "hakim", "beraat", "itiraz", "hukum", "mezkur"] },
    {
      kind: "explain",
      title: L("Roles and verbs of a trial", "أدوار المحاكمة وأفعالها", "Yargılama rolleri ve fiilleri"),
      body: L(
        "**People:** **davacı** (plaintiff) · **davalı** (defendant in a civil case) · **sanık** (accused, criminal) · **tanık / şahit** (witness) · **savcı** (prosecutor) · **hâkim / yargıç** (judge) · **avukat** (lawyer) · **bilirkişi** (expert)\n**Verbs:** **dava açmak** (file a lawsuit) · **ifade vermek** (give a statement) · **tutuklanmak** (be arrested/detained) · **yargılanmak** (be tried) · **beraat etmek** (be acquitted) · **mahkûm olmak** (be convicted) · **karara itiraz etmek** (appeal) · **hüküm vermek** (rule)\nNews style: passive + -mIştIr: **Sanık tutuklanmıştır.** · **Dava ertelendi.** (The hearing was postponed.)",
        "**الأشخاص:** **davacı** (المدّعي) · **davalı** (المدّعى عليه في القضايا المدنية) · **sanık** (المتّهم جنائيًّا) · **tanık / şahit** (الشاهد) · **savcı** (المدّعي العام) · **hâkim / yargıç** (القاضي) · **avukat** (المحامي) · **bilirkişi** (الخبير)\n**الأفعال:** **dava açmak** (يرفع دعوى) · **ifade vermek** (يُدلي بإفادة) · **tutuklanmak** (يُوقَف / يُعتقل) · **yargılanmak** (يُحاكَم) · **beraat etmek** (يُبرَّأ) · **mahkûm olmak** (يُدان) · **karara itiraz etmek** (يطعن في القرار) · **hüküm vermek** (يُصدر حكمًا)\nأسلوب الأخبار: مجهول + ‎-mIştIr: **Sanık tutuklanmıştır.** (أُوقف المتّهم.) · **Dava ertelendi.** (أُجّلت الجلسة.)",
        "Davacı, davalı, sanık, tanık, savcı, hâkim; dava açmak, beraat etmek.",
      ),
      compare: {
        ar: L("Many terms are transparent for Arabic speakers: mahkeme (محكمة), dava (دعوى), hüküm (حكم), beraat (براءة), itiraz (اعتراض), şahit (شاهد), mahkûm (محكوم). But hâkim = judge (حاكم = ruler in Arabic).", "كثير من المصطلحات شفّافة للناطق بالعربية: mahkeme (محكمة) وdava (دعوى) وhüküm (حكم) وberaat (براءة) وitiraz (اعتراض) وşahit (شاهد) وmahkûm (محكوم). لكن hâkim = القاضي (وفي العربية «حاكم» = الحاكم).", "Arapçaya çok yakın terimler."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c2l3-f1", skill: "vocabulary", tag: "legal-language", sentence: "Sanık, delil yetersizliğinden ___ etti.", gloss: G("The defendant was acquitted for lack of evidence.", "بُرّئ المتّهم لعدم كفاية الأدلّة."), options: ["beraat", "itiraz", "dava"], answer: 0, vocab: ["beraat", "sanik"], explain: L("beraat etmek = be acquitted.", "beraat etmek = يُبرَّأ.", "beraat etti") }) },
    { kind: "exercise", ex: choice({ id: "c2l3-c1", skill: "vocabulary", tag: "legal-language", prompt: L("Who asks the court to punish the accused?", "مَن يطلب من المحكمة معاقبة المتّهم؟", "Cezayı kim ister?"), options: [{ tr: "savcı" }, { tr: "tanık" }, { tr: "bilirkişi" }], answer: 0, vocab: ["savci"], explain: L("savcı = prosecutor.", "savcı = المدّعي العام.", "savcı") }) },
    {
      kind: "explain",
      title: L("Contract formulas", "صيغ العقود", "Sözleşme kalıpları"),
      body: L(
        "Contracts use fixed, archaic formulas. Learn to **read** them:\n• **işbu sözleşme** = this (present) contract\n• **mezkûr / söz konusu / anılan** = the aforementioned\n• **-mAk suretiyle** = by (means of) doing: **Kira, banka hesabına yatırılmak suretiyle ödenir.** (Rent is paid by depositing it into the bank account.)\n• **-DIğI takdirde** = in the event that: **Kira ödenmediği takdirde sözleşme feshedilir.**\n• **-mAk kaydıyla / şartıyla** = provided that\n• **aksi hâlde** = otherwise · **-mAklA yükümlüdür** = is obliged to\n• **feshetmek** (terminate) · **tebliğ etmek** (serve notice) · **hükümsüz** (null and void)",
        "تستعمل العقود صيغًا ثابتة قديمة، فتعلّم **قراءتها**:\n• **işbu sözleşme** = هذا العقد (الحاضر)\n• **mezkûr / söz konusu / anılan** = المذكور\n• **-mAk suretiyle** = عن طريق / بـ: **Kira, banka hesabına yatırılmak suretiyle ödenir.** (يُدفع الإيجار بإيداعه في الحساب المصرفي.)\n• **-DIğI takdirde** = في حال: **Kira ödenmediği takdirde sözleşme feshedilir.** (في حال عدم دفع الإيجار يُفسخ العقد.)\n• **-mAk kaydıyla / şartıyla** = بشرط أن\n• **aksi hâlde** = وإلّا · **-mAklA yükümlüdür** = مُلزَم بـ\n• **feshetmek** (يفسخ) · **tebliğ etmek** (يُبلِّغ رسميًّا) · **hükümsüz** (باطل ولاغٍ)",
        "işbu, mezkûr, -mAk suretiyle, -DIğI takdirde, -mAk kaydıyla.",
      ),
      table: {
        head: [L("Legal", "قانوني", "Hukuk dili"), L("Plain Turkish", "تركية بسيطة", "Sade Türkçe")],
        rows: [
          ["işbu sözleşme", "bu sözleşme"],
          ["mezkûr daire", "söz konusu daire"],
          ["ödenmediği takdirde", "ödenmezse"],
          ["yatırılmak suretiyle", "yatırarak"],
          ["feshedilir", "iptal edilir / sona erer"],
        ],
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l3-c2", skill: "reading", tag: "legal-language", prompt: L("Plain-Turkish version of “Kira zamanında ödenmediği takdirde sözleşme feshedilir.”", "الصيغة البسيطة لـ «Kira zamanında ödenmediği takdirde sözleşme feshedilir.»", "Sade Türkçesi:"), options: [{ tr: "Kira zamanında ödenmezse sözleşme iptal edilir." }, { tr: "Kira zamanında ödenirse sözleşme uzar." }, { tr: "Kira ödenmeden sözleşme imzalanır." }], answer: 0, vocab: ["mezkur"], explain: L("-DIğI takdirde = -sA; feshedilir = is terminated.", "‎-DIğI takdirde = ‎-sA؛ feshedilir = يُفسخ.", "ödenmezse") }) },
    { kind: "exercise", ex: fill({ id: "c2l3-f2", skill: "grammar", tag: "legal-language", sentence: "Ödeme, banka havalesi yapılmak ___ gerçekleştirilir.", gloss: G("Payment is made by means of a bank transfer.", "يتمّ الدفع عن طريق حوالة مصرفية."), options: ["suretiyle", "takdirde", "rağmen"], answer: 0, explain: L("-mAk suretiyle = by means of.", "‎-mAk suretiyle = عن طريق.", "yapılmak suretiyle") }) },
    { kind: "exercise", ex: fill({ id: "c2l3-f3", skill: "grammar", tag: "legal-language", sentence: "Kiracı, daireyi temiz teslim etmekle ___ .", gloss: G("The tenant is obliged to hand over the flat clean.", "المستأجر مُلزَم بتسليم الشقّة نظيفة."), options: ["yükümlüdür", "yüklenir", "yükselir"], answer: 0, explain: L("-mAklA yükümlüdür = is obliged to.", "‎-mAklA yükümlüdür = مُلزَم بـ.", "yükümlüdür") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l3-d1",
        skill: "speaking",
        tag: "legal-language",
        lines: [
          { speaker: "Avukat", tr: "Sözleşmenin yedinci maddesini okudunuz mu?", gloss: G("Have you read article seven of the contract?", "هل قرأت المادة السابعة من العقد؟") },
          { speaker: "Sen", tr: "Okudum ama tam anlamadım. “Mezkûr taşınmaz” derken hangi daireden söz ediliyor?", gloss: G("I read it but didn't fully understand. When it says “the aforementioned property”, which flat is meant?", "قرأتها لكنني لم أفهمها تمامًا. حين يقول «العقار المذكور» فعن أيّ شقّة يتحدّث؟") },
          { speaker: "Avukat", tr: "Birinci maddede adresi yazılı olan daireden.", gloss: G("The flat whose address is written in article one.", "عن الشقّة المكتوب عنوانها في المادة الأولى.") },
        ],
        gap: 1,
        options: ["Okudum ama tam anlamadım. “Mezkûr taşınmaz” derken hangi daireden söz ediliyor?", "Mezkûr bir avukattır.", "Sözleşmeyi beraat ettim."],
        answer: 0,
        vocab: ["mezkur"],
        explain: L("Ask for clarification of a legal term.", "استيضاح مصطلح قانوني.", "mezkûr"),
      }),
    },
    {
      kind: "culture",
      emoji: "📑",
      title: L("Sade dil: the plain-language movement", "حركة اللغة الواضحة", "Sade dil hareketi"),
      body: L(
        "Turkish judges and bar associations have campaigned for decades to simplify legal language, and many courts now publish “sade dil” (plain-language) summaries of important rulings. Even so, notaries, banks and landlords still use the old formulas. Tip for residents: always ask for a copy of a contract before signing and read it with a dictionary — or ask a lawyer to “sade Türkçeyle” explain it.",
        "يسعى القضاة والنقابات في تركيا منذ عقود إلى تبسيط اللغة القانونية، وتنشر محاكم كثيرة اليوم ملخّصات «باللغة الواضحة» للأحكام المهمّة. ومع ذلك ما زال كتّاب العدل والمصارف والمالكون يستعملون الصيغ القديمة. نصيحة للمقيمين: اطلب دائمًا نسخة من العقد قبل التوقيع واقرأها بالقاموس، أو اطلب من محامٍ أن يشرحها لك «بتركية بسيطة».",
        "Sade dil; sözleşmeyi imzalamadan önce oku.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l3-r1", skill: "reading", tag: "legal-language", prompt: P.read, passage: verdict, stimulus: { tr: "Sanık neden beraat etti?" }, options: [{ gloss: G("For lack of evidence", "لعدم كفاية الأدلّة") }, { gloss: G("Because the prosecutor withdrew", "لأن المدّعي العام انسحب") }, { gloss: G("Because he confessed", "لأنه اعترف") }], answer: 0, vocab: ["beraat"], explain: L("“…delil yetersizliğinden beraat etti.”", "«…delil yetersizliğinden beraat etti.»", "delil yetersizliği") }) },
    { kind: "exercise", ex: choice({ id: "c2l3-r2", skill: "reading", tag: "legal-language", prompt: P.read, passage: verdict, stimulus: { tr: "Savcılık ne yapacak?" }, options: [{ gloss: G("Appeal the decision", "الطعن في القرار") }, { gloss: G("Accept the decision", "قبول القرار") }, { gloss: G("Arrest the lawyer", "توقيف المحامي") }], answer: 0, vocab: ["itiraz", "savci"], explain: L("“Savcılık, karara itiraz edeceğini bildirdi.”", "«Savcılık, karara itiraz edeceğini bildirdi.»", "itiraz edecek") }) },
    { kind: "exercise", ex: listenText("c2l3-l1", "Hâkim, tanığın ifadesini yeniden dinlemek istedi.", ["Hâkim, tanığın ifadesini yeniden dinlemek istedi.", "Savcı, sanığı serbest bıraktı.", "Avukat, davayı geri çekti."], L("hâkim = judge; tanığın ifadesi = the witness's statement.", "hâkim = القاضي؛ tanığın ifadesi = إفادة الشاهد.", "tanığın ifadesi"), "legal-language") },
    { kind: "exercise", ex: translate({ id: "c2l3-t1", skill: "writing", tag: "legal-language", source: G("The lawyer appealed against the decision.", "طعن المحامي في القرار."), accept: ["Avukat karara itiraz etti", "Avukat karara itiraz etmiştir", "Avukat karara itiraz etmiş"], vocab: ["itiraz"], explain: L("-A itiraz etmek (dative!).", "‎-A itiraz etmek (حالة الاتجاه!).", "karara itiraz") }) },
    { kind: "exercise", ex: arrange({ id: "c2l3-a1", skill: "writing", tag: "legal-language", gloss: G("The court gave its ruling yesterday.", "أصدرت المحكمة حكمها أمس."), words: ["Mahkeme", "dün", "hükmünü", "verdi"], distractors: ["hüküm"], vocab: ["mahkeme", "hukum"], explain: L("hüküm + ü → hükmü (vowel drop).", "hüküm + ü ← hükmü (سقوط الحركة).", "hükmünü") }) },
    { kind: "exercise", ex: matchVocab("c2l3-m1", ["sanik", "tanik", "savci", "hakim"]) },
    { kind: "exercise", ex: pictureChoice("mahkeme", ["beraat", "itiraz", "tanik"], "c2l3-pc") },
    { kind: "exercise", ex: speak("c2l3-speak", "Karara itiraz etmek istiyorum.", G("I want to appeal the decision.", "أريد أن أطعن في القرار."), ["itiraz"]) },
  ],
};
