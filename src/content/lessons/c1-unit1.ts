/**
 * C1 · Unit 1 · Konya — Wisdom & expression.
 * Idioms (deyimler), proverbs and sayings (atasözleri, Mevlana), and the
 * many uses of ki (conjunction, “so … that”, -ki adjective, mademki, sanki).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  ki: L("relative -ki", "اللاحقة ‎-ki", "-ki"),
  loc: L("locative", "حالة الظرفية", "bulunma"),
  gen: L("genitive", "حالة الإضافة", "tamlayan"),
};

/* ═══════════════════ C1 · Lesson 1 · Speaking in pictures: idioms ═══════════════════ */

const letter = {
  tr: "Sevgili Zeynep, Konya'ya geldiğimden beri etekleri zil çalıyor desem yeridir. Ev sahibim öyle eli açık bir kadın ki her akşam kapıma etli ekmek bırakıyor. İlk hafta Türkçe konuşurken çok kafa yordum; insanlar deyimlerle konuşunca hiçbir şey anlamıyordum. Ama artık kulak veriyorum, not alıyorum. Dün komşum “Bu işi kafana takma,” dedi; ben de içim rahat etti. Sana bir sır vereyim: deyimleri öğrenmeden bir dili gerçekten bildiğimizi söyleyemeyiz.",
  gloss: G(
    "Dear Zeynep, since I came to Konya I could fairly say I’ve been overjoyed. My landlady is such a generous woman that she leaves etli ekmek at my door every evening. In the first week I racked my brains while speaking Turkish; when people talked in idioms I understood nothing. But now I listen carefully and take notes. Yesterday my neighbour said, “Don’t let this bother you,” and I felt reassured. Let me tell you a secret: without learning idioms we can’t say we really know a language.",
    "عزيزتي زينب، أستطيع القول إنني أطير من الفرح منذ أن جئت إلى قونية. صاحبة البيت امرأة كريمة لدرجة أنها تترك الخبز باللحم عند بابي كل مساء. في الأسبوع الأول أجهدت ذهني كثيرًا وأنا أتكلّم التركية؛ فحين كان الناس يتكلّمون بالتعابير الاصطلاحية لم أكن أفهم شيئًا. لكنني الآن أُصغي جيدًا وأدوّن الملاحظات. وأمس قال لي جاري: «لا تشغل بالك بهذا الأمر»، فاطمأنّ قلبي. وسأبوح لك بسرّ: لا نستطيع أن نقول إننا نعرف لغة حقًّا قبل أن نتعلّم تعابيرها الاصطلاحية.",
  ),
};

export const idiomsLesson: Lesson = {
  id: "c1-idioms",
  unit: "c1-u1",
  order: 1,
  emoji: "💬",
  title: L("Speaking in Pictures: Idioms", "الكلام بالصور: التعابير الاصطلاحية", "Deyimler"),
  subtitle: L("göz atmak · kulak vermek · eli açık · kafa yormak", "göz atmak · kulak vermek · eli açık · kafa yormak", "Vücut deyimleri"),
  objectives: [
    L("Understand and use 20 common body-part idioms", "فهم 20 تعبيرًا اصطلاحيًّا شائعًا بأعضاء الجسم واستخدامها", "Vücutla ilgili deyimler"),
    L("Conjugate idioms correctly (case and possessive inside the idiom)", "تصريف التعابير بشكل صحيح (الحالة والملكية داخل التعبير)", "Deyimleri çekimlemek"),
    L("Tell literal from figurative meaning", "التمييز بين المعنى الحرفي والمجازي", "Gerçek / mecaz anlam"),
  ],
  vocab: ["deyim", "goz-atmak", "kulak-vermek", "agzi-kulaklarinda", "etekleri-zil", "burnu-havada", "eli-acik", "kafa-yormak", "ici-rahat", "pabucu-dama"],
  grammar: ["idioms"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🌀",
      title: L("Konya: heart of Anatolia", "قونية: قلب الأناضول", "Anadolu'nun kalbi"),
      text: L(
        "Konya was the Seljuk capital and the city of Mevlana (Rumi). Its people are known for being eli açık — “open-handed”, generous. Turkish is full of such pictures: an “open hand”, a “nose in the air”, “skirts ringing bells”. At C1 you need them to understand real conversations, TV and literature.",
        "كانت قونية عاصمة السلاجقة ومدينة مولانا جلال الدين الرومي. ويُعرف أهلها بأنهم «eli açık» أي «مبسوطو اليد» كرماء. والتركية مليئة بمثل هذه الصور: «اليد المفتوحة» و«الأنف في الهواء» و«التنانير التي تقرع الأجراس». وفي C1 تحتاج إليها لفهم المحادثات الحقيقية والتلفزيون والأدب.",
        "Konya: Selçuklu başkenti, Mevlana'nın şehri; deyimler.",
      ),
    },
    { kind: "vocab", title: L("Idioms of the body", "تعابير الجسد", "Vücut deyimleri"), items: ["deyim", "goz-atmak", "kulak-vermek", "agzi-kulaklarinda", "etekleri-zil", "burnu-havada", "eli-acik", "kafa-yormak", "ici-rahat", "pabucu-dama"] },
    {
      kind: "explain",
      title: L("Idioms are fixed — but they conjugate", "التعابير ثابتة — لكنها تُصرَّف", "Deyim çekimi"),
      body: L(
        "A **deyim** is a fixed phrase with a figurative meaning. Its words can’t be swapped, but the verb conjugates and possessives change with the person:\n**göz atmak** (glance) → **Rapora göz attım.** (the thing looked at takes the dative)\n**kafa yormak** (rack one’s brains) → **Bu soruya çok kafa yordum.**\n**içi rahat etmek** (feel reassured) → **içim rahat etti** · **için rahat etsin** (possessive changes!)\n**ağzı kulaklarında** (grinning) → **Ağzım kulaklarımda.** · **Ağzı kulaklarına vardı.**\nLearn each idiom with its case: **X-e kulak vermek**, **X-i kafaya takmak**, **X-e göz yummak** (turn a blind eye).",
        "**الـ deyim** عبارة ثابتة ذات معنى مجازي. لا يمكن تبديل كلماتها، لكن الفعل يُصرَّف ولواحق الملكية تتغيّر حسب الشخص:\n**göz atmak** (يلقي نظرة) ← **Rapora göz attım.** (الشيء المنظور إليه يأخذ حالة الاتجاه)\n**kafa yormak** (يُجهد ذهنه) ← **Bu soruya çok kafa yordum.**\n**içi rahat etmek** (يطمئن) ← **içim rahat etti** · **için rahat etsin** (الملكية تتغيّر!)\n**ağzı kulaklarında** (فرحان جدًّا) ← **Ağzım kulaklarımda.** · **Ağzı kulaklarına vardı.**\nتعلّم كل تعبير مع حالته: **X-e kulak vermek** و**X-i kafaya takmak** (يشغل باله بـ) و**X-e göz yummak** (يغضّ الطرف).",
        "Deyimler sabittir ama fiil ve iyelik çekimlenir.",
      ),
      table: {
        head: [L("Idiom", "التعبير", "Deyim"), L("Literal", "حرفيًّا", "Gerçek anlam"), L("Meaning", "المعنى", "Mecaz anlam")],
        rows: [
          ["eli açık", "his hand is open", "generous"],
          ["burnu havada", "his nose is in the air", "arrogant"],
          ["göz yummak", "to close an eye", "to turn a blind eye"],
          ["kulak asmamak", "not to hang an ear", "to ignore advice"],
          ["dili tutulmak", "one’s tongue is held", "to be speechless"],
          ["kafaya takmak", "to attach to the head", "to let something bother you"],
        ],
      },
      compare: {
        ar: L("Arabic shares many body idioms: يده مبسوطة = eli açık, أنفه في السماء = burnu havada, غضّ الطرف = göz yummak, أصغى بأذنه = kulak vermek. But careful: not all match — ağzı kulaklarında has no exact Arabic twin.", "تشترك العربية في تعابير جسدية كثيرة: يده مبسوطة = eli açık، أنفه في السماء = burnu havada، غضّ الطرف = göz yummak، أصغى = kulak vermek. لكن انتبه: ليست كلها متطابقة، فـ ağzı kulaklarında لا مقابل حرفيًّا لها بالعربية.", "Arapçayla ortak deyimler."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c1l1-f1", skill: "vocabulary", tag: "idioms", sentence: "Toplantıdan önce rapora bir göz ___ misin?", gloss: G("Could you have a quick look at the report before the meeting?", "هل تلقي نظرة على التقرير قبل الاجتماع؟"), options: ["atar", "verir", "yorar"], answer: 0, vocab: ["goz-atmak"], explain: L("göz atmak = glance at (fixed verb: atmak).", "göz atmak = يلقي نظرة (الفعل ثابت: atmak).", "göz atar mısın") }) },
    { kind: "exercise", ex: choice({ id: "c1l1-c1", skill: "vocabulary", tag: "idioms", prompt: L("“Onun eli çok açık.” What does it mean?", "«Onun eli çok açık.» ماذا تعني؟", "Ne demek?"), options: [{ gloss: G("He is very generous.", "إنه كريم جدًّا.") }, { gloss: G("His hand is injured.", "يده مصابة.") }, { gloss: G("He is very honest.", "إنه صادق جدًّا.") }], answer: 0, vocab: ["eli-acik"], explain: L("eli açık = open-handed = generous.", "eli açık = مبسوط اليد = كريم.", "cömert") }) },
    { kind: "exercise", ex: fill({ id: "c1l1-f2", skill: "grammar", tag: "idioms", sentence: "Doktor “Bir şeyin yok” deyince ___ rahat etti.", gloss: G("When the doctor said “There’s nothing wrong with you,” I felt reassured.", "حين قال الطبيب «ليس بك شيء» اطمأنّ قلبي."), options: ["içim", "içi", "için"], answer: 0, vocab: ["ici-rahat"], explain: L("The possessive follows the person: içim (my inside).", "الملكية تتبع الشخص: içim (داخلي).", "içim rahat etti") }) },
    {
      kind: "explain",
      title: L("Literal or figurative?", "حرفيّ أم مجازيّ؟", "Gerçek mi, mecaz mı?"),
      body: L(
        "Many idioms also have a literal meaning — context decides:\n**Kapıyı çaldı.** = knocked on the door · **Arabamı çaldı.** = stole my car · **Etekleri zil çalıyor.** = (s)he’s overjoyed\n**Göz attı.** = glanced · **Gözünü dikti.** = fixed his eyes on (wanted badly)\nSome idioms are humorous exaggerations: **Pabucu dama atıldı.** (his shoe was thrown on the roof = he lost his place / became old news) — from an old custom of tossing the shoes of a cheating shoemaker onto the roof.\n**Register:** idioms are informal–neutral; in academic writing prefer plain words (**cömert** instead of **eli açık**).",
        "كثير من التعابير لها معنى حرفي أيضًا، والسياق هو الذي يحدّد:\n**Kapıyı çaldı.** = طرق الباب · **Arabamı çaldı.** = سرق سيارتي · **Etekleri zil çalıyor.** = يطير من الفرح\n**Göz attı.** = ألقى نظرة · **Gözünü dikti.** = ثبّت عينه على (اشتهاه بشدّة)\nوبعض التعابير مبالغات طريفة: **Pabucu dama atıldı.** (رُمي حذاؤه على السطح = فقد مكانته / صار منسيًّا) — من عادة قديمة برمي أحذية الإسكافي الغشّاش على السطح.\n**المستوى اللغوي:** التعابير غير رسمية أو محايدة؛ وفي الكتابة الأكاديمية فضّل الكلمات الصريحة (**cömert** بدل **eli açık**).",
        "Gerçek / mecaz; akademik metinde deyim yerine düz kelime.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l1-c2", skill: "reading", tag: "idioms", prompt: L("Which sentence uses çalmak FIGURATIVELY?", "أيّ جملة تستخدم çalmak مجازيًّا؟", "Hangisi mecaz?"), options: [{ tr: "Kızım üniversiteyi kazanınca eteklerim zil çaldı." }, { tr: "Biri kapıyı çaldı." }, { tr: "Hırsız cüzdanımı çaldı." }], answer: 0, vocab: ["etekleri-zil"], explain: L("etekleri zil çalmak = be overjoyed (figurative).", "etekleri zil çalmak = يطير من الفرح (مجاز).", "eteklerim zil çaldı") }) },
    { kind: "exercise", ex: fill({ id: "c1l1-f3", skill: "vocabulary", tag: "idioms", sentence: "Akıllı saatler çıkınca klasik saatlerin ___ dama atıldı.", gloss: G("When smartwatches came out, classic watches fell out of favour.", "حين ظهرت الساعات الذكية صارت الساعات الكلاسيكية منسيّة."), options: ["pabucu", "burnu", "eli"], answer: 0, vocab: ["pabucu-dama"], explain: L("pabucu dama atılmak = to fall out of favour.", "pabucu dama atılmak = يفقد مكانته.", "pabucu dama atıldı") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l1-d1",
        skill: "speaking",
        tag: "idioms",
        lines: [
          { speaker: "Selim", tr: "Yeni müdür nasıl biri?", gloss: G("What's the new manager like?", "كيف هو المدير الجديد؟") },
          { speaker: "Ece", tr: "Çok bilgili ama biraz burnu havada; kimsenin fikrine kulak asmıyor.", gloss: G("Very knowledgeable but a bit stuck-up; he ignores everyone's ideas.", "واسع المعرفة لكنه متكبّر بعض الشيء؛ لا يُعير رأي أحد اهتمامًا.") },
          { speaker: "Selim", tr: "Eyvah, zor günler bizi bekliyor.", gloss: G("Oh no, hard days await us.", "يا للمصيبة، أيام صعبة بانتظارنا.") },
        ],
        gap: 1,
        options: ["Çok bilgili ama biraz burnu havada; kimsenin fikrine kulak asmıyor.", "Çok bilgili ama burnu kulaklarında; eli göze atıyor.", "Burnu açık, kulağı havada."],
        answer: 0,
        vocab: ["burnu-havada"],
        explain: L("burnu havada = arrogant; kulak asmamak = ignore.", "burnu havada = متكبّر؛ kulak asmamak = لا يُبالي.", "burnu havada"),
      }),
    },
    {
      kind: "culture",
      emoji: "🫓",
      title: L("Konya’s hospitality", "كرم الضيافة في قونية", "Konya misafirperverliği"),
      body: L(
        "Konya is conservative and proud of its hospitality. Guests are served etli ekmek — a metre-long flatbread with minced meat — and sweet “Mevlana şekeri”. Locals joke about their own city’s reputation for thrift, but the classic idiom you’ll hear about a host is still “Eli açık, kapısı açık” — open hand, open door.",
        "قونية مدينة محافظة تفخر بكرم ضيافتها. يُقدَّم للضيوف «الخبز باللحم» — رغيف طوله متر محشوّ باللحم المفروم — و«سكّر مولانا». ويمزح أهلها حول سمعة مدينتهم في الاقتصاد، لكن التعبير الذي ستسمعه عن المضيف يبقى: «Eli açık, kapısı açık» — يد مبسوطة وباب مفتوح.",
        "Etli ekmek, Mevlana şekeri, “eli açık, kapısı açık”.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l1-r1", skill: "reading", tag: "idioms", prompt: P.read, passage: letter, stimulus: { tr: "Ev sahibi nasıl bir kadın?" }, options: [{ gloss: G("Very generous", "كريمة جدًّا") }, { gloss: G("Arrogant", "متكبّرة") }, { gloss: G("Strict", "صارمة") }], answer: 0, vocab: ["eli-acik"], explain: L("“…öyle eli açık bir kadın ki…”", "«…öyle eli açık bir kadın ki…»", "eli açık") }) },
    { kind: "exercise", ex: choice({ id: "c1l1-r2", skill: "reading", tag: "idioms", prompt: P.read, passage: letter, stimulus: { tr: "Yazara göre bir dili gerçekten bilmek için ne gerekir?" }, options: [{ gloss: G("Learning its idioms", "تعلّم تعابيرها الاصطلاحية") }, { gloss: G("Living there ten years", "العيش هناك عشر سنوات") }, { gloss: G("Reading newspapers", "قراءة الصحف") }], answer: 0, vocab: ["deyim"], explain: L("“…deyimleri öğrenmeden bir dili gerçekten bildiğimizi söyleyemeyiz.”", "«…deyimleri öğrenmeden bir dili gerçekten bildiğimizi söyleyemeyiz.»", "deyimler") }) },
    { kind: "exercise", ex: listenText("c1l1-l1", "Sınav sonucunu görünce ağzı kulaklarına vardı.", ["Sınav sonucunu görünce ağzı kulaklarına vardı.", "Sınav sonucunu görünce kulakları ağrıdı.", "Sınav sonucunu görünce ağzını kapattı."], L("ağzı kulaklarına varmak = to grin from ear to ear.", "ağzı kulaklarına varmak = يبتسم من الأذن إلى الأذن.", "ağzı kulaklarına vardı"), "idioms") },
    { kind: "exercise", ex: translate({ id: "c1l1-t1", skill: "writing", tag: "idioms", source: G("Don’t let it bother you. (idiom with kafa)", "لا تشغل بالك بهذا. (تعبير بـ kafa)"), accept: ["Kafana takma", "Bunu kafana takma", "Onu kafana takma", "Kafaya takma"], explain: L("kafaya takmak = to let something bother you; negative imperative: takma.", "kafaya takmak = يشغل باله؛ والنهي: takma.", "Kafana takma") }) },
    { kind: "exercise", ex: arrange({ id: "c1l1-a1", skill: "writing", tag: "idioms", gloss: G("I racked my brains over this problem for days.", "أجهدت ذهني في هذه المشكلة أيامًا."), words: ["Bu", "soruna", "günlerce", "kafa", "yordum"], distractors: ["göz"], vocab: ["kafa-yormak"], explain: L("X-e kafa yormak.", "X-e kafa yormak.", "kafa yordum") }) },
    { kind: "exercise", ex: matchVocab("c1l1-m1", ["eli-acik", "burnu-havada", "kulak-vermek", "kafa-yormak"]) },
    { kind: "exercise", ex: pictureChoice("kulak-vermek", ["goz-atmak", "eli-acik", "burnu-havada"], "c1l1-pc") },
    { kind: "exercise", ex: speak("c1l1-speak", "Büyüklerin sözüne kulak vermek lazım.", G("One should heed the words of one’s elders.", "ينبغي الإصغاء إلى كلام الكبار."), ["kulak-vermek"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 2 · The wisdom of the ages: proverbs ═══════════════════ */

const rumi = {
  tr: "Mevlana Celaleddin Rumi 1207'de Belh'te doğdu, ailesiyle birlikte uzun bir yolculuktan sonra Konya'ya yerleşti. Eserlerini çoğunlukla Farsça yazdı; ancak sözleri bugün Türkçede atasözü gibi kullanılır. “Ne olursan ol, yine gel” sözü onun hoşgörüsünü özetler. Mevlana'ya göre insan olgunlaşmak için sabretmeli ve gönlünü temiz tutmalıdır. Bir sözünde şöyle der: “Ham idim, piştim, yandım.” Bu üç kelime, bir ömrün hikâyesidir.",
  gloss: G(
    "Mevlana Jalaluddin Rumi was born in Balkh in 1207 and, after a long journey with his family, settled in Konya. He wrote his works mostly in Persian; however, today his sayings are used in Turkish like proverbs. The saying “Whoever you are, come again” sums up his tolerance. According to Mevlana, to mature a person must be patient and keep their heart pure. In one saying he says: “I was raw, I was cooked, I burned.” These three words are the story of a lifetime.",
    "وُلد مولانا جلال الدين الرومي في بلخ عام 1207، واستقرّ في قونية بعد رحلة طويلة مع عائلته. كتب أعماله في الغالب بالفارسية، لكن أقواله تُستخدم اليوم في التركية كالأمثال. وعبارة «تعالَ أيًّا كنت» تلخّص تسامحه. ويرى مولانا أن على الإنسان كي ينضج أن يصبر وأن يحفظ قلبه نقيًّا. ويقول في إحدى عباراته: «كنت نيئًا، فنضجت، فاحترقت.» وهذه الكلمات الثلاث حكاية عمر كامل.",
  ),
};

export const proverbsLesson: Lesson = {
  id: "c1-proverbs",
  unit: "c1-u1",
  order: 2,
  emoji: "📜",
  title: L("The Wisdom of the Ages: Proverbs", "حكمة الأجيال: الأمثال", "Atasözleri ve özdeyişler"),
  subtitle: L("Damlaya damlaya göl olur · Tatlı dil … · Ne olursan ol, yine gel", "Damlaya damlaya göl olur · Tatlı dil … · Ne olursan ol, yine gel", "Atasözü yapısı"),
  objectives: [
    L("Understand 15 common proverbs and when to use them", "فهم 15 مثلًا شائعًا ومتى تُستخدم", "Yaygın atasözleri"),
    L("Recognise proverb grammar: aorist, -An relative, -sA conditional", "التعرّف على قواعد الأمثال: المضارع العام وصلة ‎-An والشرط ‎-sA", "Atasözlerinde geniş zaman"),
    L("Quote a proverb naturally in conversation", "الاستشهاد بمثل بشكل طبيعي في الحديث", "Konuşmada atasözü kullanmak"),
  ],
  vocab: ["atasozu", "hikmet", "dervis", "sema", "ogut", "ders-almak", "damlaya-damlaya", "tatli-dil", "yine-gel", "gonul"],
  grammar: ["proverbs"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🕺",
      title: L("The whirling dervishes", "الدراويش الدوّارون", "Semazenler"),
      text: L(
        "Every December, Konya hosts the Şeb-i Arus — the night Mevlana died, which his followers call his “wedding night” with God. The dervishes whirl in white robes. Mevlana’s sayings, together with thousands of folk proverbs, are part of everyday Turkish: a well-placed proverb shows you’ve reached a high level.",
        "تستضيف قونية كل كانون الأول «شب عروس» — ليلة وفاة مولانا التي يسمّيها مريدوه «ليلة عرسه» مع الله. ويدور الدراويش بأرديتهم البيضاء. وأقوال مولانا، مع آلاف الأمثال الشعبية، جزء من التركية اليومية: والمثل في مكانه يدلّ على أنك بلغت مستوى عاليًا.",
        "Şeb-i Arus; atasözleri günlük dilde.",
      ),
    },
    { kind: "vocab", title: L("Wisdom words", "كلمات الحكمة", "Hikmet kelimeleri"), items: ["atasozu", "hikmet", "dervis", "sema", "ogut", "ders-almak", "damlaya-damlaya", "tatli-dil", "yine-gel", "gonul"] },
    {
      kind: "explain",
      title: L("The grammar of proverbs", "قواعد الأمثال", "Atasözü dilbilgisi"),
      body: L(
        "Proverbs state timeless truths, so they love these forms:\n• **aorist** (general truth): **Damlaya damlaya göl olur.** (Drop by drop a lake forms.) · **Ağaç yaşken eğilir.** (A tree is bent while it’s young.)\n• **-(y)An** (the one who): **Sabreden derviş muradına ermiş.** (The patient dervish reached his wish.) · **Gülme komşuna, gelir başına.**\n• **-sA** (if): **Bin bilsen de bir bilene danış.** (Even if you know a thousand, consult one who knows.)\n• **imperative** (advice): **Aç gözünü, aç ağzını.**\n• **-mIş** (old story): **…muradına ermiş** — told like a legend.",
        "الأمثال تقرّر حقائق خالدة، لذلك تحبّ هذه الصيغ:\n• **المضارع العام** (حقيقة عامّة): **Damlaya damlaya göl olur.** (قطرة قطرة يمتلئ الغدير.) · **Ağaç yaşken eğilir.** (الشجرة تُثنى وهي غضّة.)\n• **-(y)An** (الذي يفعل): **Sabreden derviş muradına ermiş.** (الدرويش الصابر بلغ مراده.) · **Gülme komşuna, gelir başına.** (لا تشمت بجارك فيأتيك ما أتاه.)\n• **-sA** (لو / إن): **Bin bilsen de bir bilene danış.** (ولو عرفت ألفًا فاستشر من يعرف.)\n• **الأمر** (النصيحة): **Aç gözünü, aç ağzını.**\n• **-mIş** (حكاية قديمة): **…muradına ermiş** — تُروى كالأسطورة.",
        "Geniş zaman, -(y)An, -sA, emir, -mIş.",
      ),
      table: {
        head: [L("Proverb", "المثل", "Atasözü"), L("Literal", "حرفيًّا", "Gerçek anlam"), L("Arabic equivalent", "المقابل العربي", "Arapça karşılığı")],
        rows: [
          ["Damlaya damlaya göl olur.", "Drop by drop a lake forms.", "قطرة قطرة يمتلئ الغدير / الكثير من القليل"],
          ["Sabreden derviş muradına ermiş.", "The patient dervish got his wish.", "من صبر ظفر"],
          ["Tatlı dil yılanı deliğinden çıkarır.", "A sweet tongue draws the snake out.", "الكلمة الطيبة صدقة"],
          ["Komşu komşunun külüne muhtaçtır.", "A neighbour needs even his neighbour’s ashes.", "الجار قبل الدار"],
          ["Ağaç yaşken eğilir.", "A tree bends while young.", "التعلّم في الصغر كالنقش على الحجر"],
        ],
      },
      compare: {
        ar: L("Arabic and Turkish proverbs often share wisdom but not words. Some Turkish proverbs even contain Arabic: “Sabreden derviş muradına ermiş” — sabır (صبر), murat (مراد).", "تتشارك الأمثال العربية والتركية الحكمة كثيرًا لا الألفاظ. بل إن بعض الأمثال التركية تحوي كلمات عربية: «Sabreden derviş muradına ermiş» — sabır (صبر) وmurat (مراد).", "Ortak hikmet, farklı kelimeler."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l2-c1", skill: "vocabulary", tag: "proverbs", prompt: L("A friend wants to quit saving money because it grows slowly. Which proverb fits?", "صديق يريد التوقّف عن الادّخار لأن المال يزداد ببطء. أيّ مثل يناسب؟", "Hangi atasözü uygun?"), options: [{ tr: "Damlaya damlaya göl olur." }, { tr: "Ağaç yaşken eğilir." }, { tr: "Gülme komşuna, gelir başına." }], answer: 0, vocab: ["damlaya-damlaya"], explain: L("Small amounts add up → Damlaya damlaya göl olur.", "القليل يتراكم ← Damlaya damlaya göl olur.", "Damlaya damlaya göl olur") }) },
    { kind: "exercise", ex: fill({ id: "c1l2-f1", skill: "grammar", tag: "proverbs", sentence: "Sabreden derviş muradına ___ .", gloss: G("The patient dervish reached his wish.", "الدرويش الصابر بلغ مراده."), options: ["ermiş", "erdi", "erecek"], answer: 0, vocab: ["dervis"], explain: L("Proverbs told like legends use -mIş: ermiş.", "الأمثال التي تُروى كالحكايات تستخدم ‎-mIş: ermiş.", "ermiş") }) },
    { kind: "exercise", ex: suffix({ id: "c1l2-s1", skill: "grammar", tag: "proverbs", root: "bil", rootGloss: G("know", "يعرف"), target: G("to the one who knows (Bin bilsen de bir ___ danış.)", "إلى من يعرف (Bin bilsen de bir ___ danış.)"), slots: [{ options: ["en", "an", "ir"], answer: "en", role: L("relative -(y)An", "الصلة ‎-(y)An", "-(y)An") }, { options: ["e", "a", "i"], answer: "e", role: L("dative", "حالة الاتجاه", "yönelme") }], explain: L("bil + en (the one who) + e (to) = bilene: “Even if you know a thousand, consult one who knows.”", "bil + en (الذي) + e (إلى) = bilene: «ولو عرفت ألفًا فاستشر من يعرف.»", "bilene") }) },
    {
      kind: "explain",
      title: L("Using proverbs in conversation", "استخدام الأمثال في الحديث", "Konuşmada atasözü"),
      body: L(
        "Turks often introduce a proverb with a framing phrase:\n**Atalarımız ne demiş: …** (What did our ancestors say: …)\n**Ne demişler: …** (As they say: …)\n**Boşuna dememişler: …** (Not for nothing do they say: …)\nOr they say only the first half and let the listener finish: **“Tatlı dil…”** — **“…yılanı deliğinden çıkarır!”**\nMevlana’s famous lines are quoted the same way: **Mevlana’nın dediği gibi, “Ne olursan ol, yine gel.”**",
        "يقدّم الأتراك المثل غالبًا بعبارة تمهيدية:\n**Atalarımız ne demiş: …** (ماذا قال أجدادنا: …)\n**Ne demişler: …** (كما يقولون: …)\n**Boşuna dememişler: …** (لم يقولوا عبثًا: …)\nأو يقولون النصف الأول فقط ويتركون المستمع يُكمل: **«Tatlı dil…»** — **«…yılanı deliğinden çıkarır!»**\nوتُقتبس أبيات مولانا الشهيرة بالطريقة نفسها: **Mevlana’nın dediği gibi, «Ne olursan ol, yine gel.»** (كما قال مولانا: «تعالَ أيًّا كنت.»)",
        "Atalarımız ne demiş; boşuna dememişler.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l2-f2", skill: "speaking", tag: "proverbs", sentence: "Boşuna ___ : “Komşu komşunun külüne muhtaçtır.”", gloss: G("Not for nothing do they say: “A neighbour needs even his neighbour’s ashes.”", "لم يقولوا عبثًا: «الجار يحتاج حتى إلى رماد جاره.»"), options: ["dememişler", "demedim", "diyorlar mı"], answer: 0, explain: L("Fixed framing phrase: Boşuna dememişler.", "عبارة تمهيدية ثابتة: Boşuna dememişler.", "Boşuna dememişler") }) },
    { kind: "exercise", ex: choice({ id: "c1l2-c2", skill: "vocabulary", tag: "proverbs", prompt: L("Your colleague is shouting at a client. Advise calm with a proverb:", "زميلك يصرخ في وجه عميل. انصحه بالهدوء بمثل:", "Sakin olmasını öğütle:"), options: [{ tr: "Tatlı dil yılanı deliğinden çıkarır." }, { tr: "Damlaya damlaya göl olur." }, { tr: "Sabreden derviş muradına ermiş." }], answer: 0, vocab: ["tatli-dil"], explain: L("Kind words get results → Tatlı dil…", "الكلمة الطيبة تحقّق النتيجة ← Tatlı dil…", "Tatlı dil") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l2-d1",
        skill: "speaking",
        tag: "proverbs",
        lines: [
          { speaker: "Hasan", tr: "Üç yıldır Türkçe çalışıyorum ama hâlâ hata yapıyorum.", gloss: G("I've been studying Turkish for three years but I still make mistakes.", "أدرس التركية منذ ثلاث سنوات لكنني ما زلت أخطئ.") },
          { speaker: "Nur", tr: "Pes etme! Atalarımız ne demiş: Sabreden derviş muradına ermiş.", gloss: G("Don't give up! What did our ancestors say: the patient dervish reached his wish.", "لا تستسلم! ماذا قال أجدادنا: الدرويش الصابر بلغ مراده.") },
          { speaker: "Hasan", tr: "Haklısın, devam edeceğim.", gloss: G("You're right, I'll keep going.", "معك حق، سأستمرّ.") },
        ],
        gap: 1,
        options: ["Pes etme! Atalarımız ne demiş: Sabreden derviş muradına ermiş.", "Pes et! Damlaya damlaya göl kurur.", "Atalarımız sabretmemiş, sen de etme."],
        answer: 0,
        explain: L("Encouragement + framing phrase + proverb about patience.", "تشجيع + عبارة تمهيدية + مثل عن الصبر.", "Sabreden derviş"),
      }),
    },
    {
      kind: "culture",
      emoji: "🌀",
      title: L("Sema: more than a dance", "السماع: أكثر من رقصة", "Sema: danstan öte"),
      body: L(
        "The sema is a prayer in movement: the right palm faces the sky to receive, the left faces the earth to give. The tall felt hat (sikke) symbolises the tombstone of the ego, the white robe its shroud. It is on UNESCO’s list of intangible heritage. In Konya you can watch it free on Saturday evenings at the Mevlana Cultural Centre.",
        "السماع صلاة بالحركة: باطن الكفّ اليمنى نحو السماء للأخذ، واليسرى نحو الأرض للعطاء. والقلنسوة الطويلة من اللبّاد (sikke) ترمز إلى شاهد قبر الأنا، والرداء الأبيض إلى كفنها. وهو مدرج في قائمة اليونسكو للتراث غير المادي. ويمكنك مشاهدته مجانًا في قونية مساء السبت في مركز مولانا الثقافي.",
        "Sema: sağ el göğe, sol el yere; UNESCO mirası.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l2-r1", skill: "reading", tag: "proverbs", prompt: P.read, passage: rumi, stimulus: { tr: "Mevlana eserlerini çoğunlukla hangi dilde yazdı?" }, options: [{ gloss: G("Persian", "الفارسية") }, { gloss: G("Turkish", "التركية") }, { gloss: G("Arabic", "العربية") }], answer: 0, explain: L("“Eserlerini çoğunlukla Farsça yazdı.”", "«Eserlerini çoğunlukla Farsça yazdı.»", "Farsça") }) },
    { kind: "exercise", ex: choice({ id: "c1l2-r2", skill: "reading", tag: "proverbs", prompt: P.read, passage: rumi, stimulus: { tr: "“Ham idim, piştim, yandım” neyi anlatıyor?" }, options: [{ gloss: G("A person’s journey to maturity over a lifetime", "رحلة الإنسان نحو النضج على مدى العمر") }, { gloss: G("A recipe", "وصفة طبخ") }, { gloss: G("A house fire", "حريق منزل") }], answer: 0, vocab: ["hikmet"], explain: L("“Bu üç kelime, bir ömrün hikâyesidir.”", "«Bu üç kelime, bir ömrün hikâyesidir.»", "bir ömrün hikâyesi") }) },
    { kind: "exercise", ex: listenText("c1l2-l1", "Ağaç yaşken eğilir.", ["Ağaç yaşken eğilir.", "Ağaç yaşlanınca eğilmez.", "Ağacı yaşken kesin."], L("A tree is bent while it’s young — teach children early.", "الشجرة تُثنى وهي غضّة — علّم الأطفال مبكرًا.", "Ağaç yaşken eğilir"), "proverbs") },
    { kind: "exercise", ex: translate({ id: "c1l2-t1", skill: "writing", tag: "proverbs", source: G("We must learn from our mistakes.", "يجب أن نتّعظ من أخطائنا."), accept: ["Hatalarımızdan ders almalıyız", "Hatalarımızdan ders almamız lazım", "Hatalarımızdan ders almamız gerekiyor", "Yanlışlarımızdan ders almalıyız"], vocab: ["ders-almak"], explain: L("X-den ders almak = to learn from X.", "X-den ders almak = يتّعظ من X.", "ders almalıyız") }) },
    { kind: "exercise", ex: arrange({ id: "c1l2-a1", skill: "writing", tag: "proverbs", gloss: G("My grandmother always gave me good advice.", "كانت جدّتي تعطيني دائمًا نصائح جيدة."), words: ["Babaannem", "bana", "hep", "güzel", "öğütler", "verirdi"], distractors: ["alırdı"], vocab: ["ogut"], explain: L("öğüt vermek = to give advice.", "öğüt vermek = ينصح.", "öğüt verirdi") }) },
    { kind: "exercise", ex: matchVocab("c1l2-m1", ["atasozu", "hikmet", "ogut", "gonul"]) },
    { kind: "exercise", ex: pictureChoice("dervis", ["atasozu", "gonul", "ogut"], "c1l2-pc") },
    { kind: "exercise", ex: speak("c1l2-speak", "Ne olursan ol, yine gel.", G("Whoever you are, come again.", "تعالَ أيًّا كنت."), ["yine-gel"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 3 · The little word ki ═══════════════════ */

const travelNote = {
  tr: "Konya'ya ilk geldiğimde şehrin bu kadar büyük olduğunu bilmiyordum. Öyle geniş caddeleri var ki insan kendini bir başkentte sanıyor. Mevlana Türbesi'ndeki kalabalık o kadar sessizdi ki kendi nefesimi duyabiliyordum. Oradaki görevli, “Bilmelisiniz ki burası bir müze değil, bir gönül evidir,” dedi. Akşam bir lokantaya girdim; garson sanki eski bir dostmuş gibi beni karşıladı. Mademki Konya'dasınız, etli ekmek yemeden dönmeyin; nitekim ben üç gün üst üste yedim!",
  gloss: G(
    "When I first came to Konya I didn’t know the city was so big. It has such wide avenues that you think you’re in a capital. The crowd at the Mevlana Mausoleum was so quiet that I could hear my own breathing. The attendant there said, “You should know that this is not a museum but a house of the heart.” In the evening I went into a restaurant; the waiter welcomed me as if I were an old friend. Since you are in Konya, don’t go back without eating etli ekmek; indeed, I ate it three days in a row!",
    "حين جئت إلى قونية أول مرة لم أكن أعلم أن المدينة بهذا الحجم. فيها شوارع واسعة لدرجة أن المرء يظنّ نفسه في عاصمة. وكان الحشد في ضريح مولانا هادئًا لدرجة أنني كنت أسمع أنفاسي. وقال لي الموظّف هناك: «يجب أن تعلموا أن هذا المكان ليس متحفًا بل بيت للقلوب.» وفي المساء دخلت مطعمًا فاستقبلني النادل كأنني صديق قديم. وما دمتم في قونية فلا تعودوا قبل أن تأكلوا الخبز باللحم؛ وبالفعل أكلته أنا ثلاثة أيام متتالية!",
  ),
};

export const kiLesson: Lesson = {
  id: "c1-ki",
  unit: "c1-u1",
  order: 3,
  emoji: "🔗",
  title: L("The Little Word ki", "الكلمة الصغيرة ki", "ki bağlacı ve -ki eki"),
  subtitle: L("öyle … ki · bilmelisin ki · sanki · mademki · evdeki", "öyle … ki · bilmelisin ki · sanki · mademki · evdeki", "ki ve -ki"),
  objectives: [
    L("Use ki to introduce a clause: Bilmelisin ki…, Öyle … ki…", "استخدام ki لتقديم جملة: Bilmelisin ki… وÖyle … ki…", "Bağlaç ki"),
    L("Tell the conjunction ki from the suffix -ki (evdeki, benimki)", "التمييز بين أداة الربط ki واللاحقة ‎-ki ‏(evdeki وbenimki)", "ki / -ki"),
    L("Use sanki, mademki, nitekim and besbelli", "استخدام sanki وmademki وnitekim وbesbelli", "sanki, mademki, nitekim"),
  ],
  vocab: ["ki", "sanki", "mademki", "nitekim", "besbelli", "turbe", "tekke", "etli-ekmek", "ziyaretci", "huzur"],
  grammar: ["ki"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🕌",
      title: L("A visit to the Green Dome", "زيارة القبّة الخضراء", "Yeşil Kubbe ziyareti"),
      text: L(
        "The green-tiled dome of the Mevlana Mausoleum is Konya’s symbol. Today’s word is tiny but everywhere: ki. It came from Persian, it glues clauses together the way Arabic «أنّ» and «حتى إنّ» do, and as a suffix (-ki) it means “the one in / of”. Mastering ki makes your Turkish sound literary and natural at the same time.",
        "القبّة الخضراء المكسوّة بالبلاط لضريح مولانا رمز قونية. وكلمة اليوم صغيرة لكنها في كل مكان: ki. جاءت من الفارسية، وتربط الجمل كما تفعل «أنّ» و«حتى إنّ» في العربية، وهي كلاحقة (‎-ki) تعني «الذي في / الخاصّ بـ». وإتقانها يجعل تركيتك أدبية وطبيعية في آن.",
        "Yeşil Kubbe; ki bağlacı Farsçadan gelir.",
      ),
    },
    { kind: "vocab", title: L("Linking words & Konya", "كلمات الربط وقونية", "Bağlayıcılar ve Konya"), items: ["ki", "sanki", "mademki", "nitekim", "besbelli", "turbe", "tekke", "etli-ekmek", "ziyaretci", "huzur"] },
    {
      kind: "explain",
      title: L("The conjunction ki", "أداة الربط ki", "Bağlaç ki"),
      body: L(
        "**ki** (written separately) introduces a clause AFTER the main verb — the opposite of the usual Turkish order:\n**Biliyorum ki haklısın.** = **Haklı olduğunu biliyorum.** (I know that you’re right.)\n**Bilmelisin ki…** (You should know that…) · **Görüyorum ki…** (I see that…) · **Umarım ki…** (I hope that…)\n**öyle / o kadar … ki** = so … that:\n**Öyle yorgunum ki ayakta duramıyorum.** · **O kadar sessizdi ki nefesimi duydum.**\n**Bir de baktım ki…** = And then I saw that… (storytelling)\nki-clauses sound more literary or emphatic than -DIğInI clauses.",
        "**ki** (تُكتب منفصلة) تُدخل جملة بعد الفعل الرئيسي — عكس الترتيب التركي المعتاد:\n**Biliyorum ki haklısın.** = **Haklı olduğunu biliyorum.** (أعلم أنك محقّ.)\n**Bilmelisin ki…** (يجب أن تعلم أنّ…) · **Görüyorum ki…** (أرى أنّ…) · **Umarım ki…** (آمل أنّ…)\n**öyle / o kadar … ki** = لدرجة أنّ:\n**Öyle yorgunum ki ayakta duramıyorum.** (أنا متعب لدرجة أنني لا أستطيع الوقوف.) · **O kadar sessizdi ki nefesimi duydum.**\n**Bir de baktım ki…** = وإذا بي أرى أنّ… (في السرد)\nجمل ki أكثر أدبية أو تأكيدًا من جمل ‎-DIğInI.",
        "Ana fiil + ki + yan cümle; öyle … ki.",
      ),
      compare: {
        ar: L("ki works like Arabic «أنّ» placed after the verb: «أعلم أنّك محقّ» = Biliyorum ki haklısın. And «لدرجة أنّ / حتى إنّ» = öyle … ki.", "تعمل ki مثل «أنّ» العربية بعد الفعل: «أعلم أنّك محقّ» = Biliyorum ki haklısın. و«لدرجة أنّ / حتى إنّ» = öyle … ki.", "ki ≈ Arapça أنّ."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c1l3-f1", skill: "grammar", tag: "ki", sentence: "Hava öyle sıcaktı ___ dışarı çıkamadık.", gloss: G("The weather was so hot that we couldn’t go out.", "كان الجو حارًّا لدرجة أننا لم نستطع الخروج."), options: ["ki", "diye", "mi"], answer: 0, vocab: ["ki"], explain: L("öyle … ki = so … that.", "öyle … ki = لدرجة أنّ.", "öyle … ki") }) },
    { kind: "exercise", ex: choice({ id: "c1l3-c1", skill: "grammar", tag: "ki", prompt: L("Same meaning as “Haklı olduğunu biliyorum.”", "نفس معنى «Haklı olduğunu biliyorum.»", "Aynı anlam:"), options: [{ tr: "Biliyorum ki haklısın." }, { tr: "Biliyorum haklı olduğun ki." }, { tr: "Ki haklısın biliyorum." }], answer: 0, explain: L("Main verb first, then ki + full clause.", "الفعل الرئيسي أولًا ثم ki + جملة كاملة.", "Biliyorum ki") }) },
    {
      kind: "explain",
      title: L("The suffix -ki, sanki, mademki", "اللاحقة ‎-ki وsanki وmademki", "-ki eki, sanki, mademki"),
      body: L(
        "**-ki** (attached, no harmony — except **dünkü, bugünkü**) turns a place or time into an adjective:\n**evdeki kitaplar** (the books at home) · **masadaki bardak** · **yarınki toplantı** (tomorrow’s meeting)\nAfter the genitive it means “the one of”: **benimki** (mine) · **seninki** (yours) · **Ali'ninki** (Ali’s)\nSpelling test: if you can remove it and the sentence still makes sense, it’s the conjunction (separate); if it means “the one in/of”, it’s the suffix (attached).\n**sanki** = as if: **Sanki yıllardır tanışıyoruz.** · often with **-mIş gibi**: **Sanki hiçbir şey olmamış gibi davrandı.**\n**mademki** = since (given that): **Mademki geldin, kal.**\n**nitekim** = and indeed (confirms a prediction) · **besbelli (ki)** = obviously.",
        "**-ki** (متّصلة، بلا توافق صوتي — إلا في **dünkü وbugünkü**) تحوّل المكان أو الزمان إلى صفة:\n**evdeki kitaplar** (الكتب التي في البيت) · **masadaki bardak** · **yarınki toplantı** (اجتماع الغد)\nوبعد الإضافة تعني «الخاصّ بـ»: **benimki** (خاصّتي) · **seninki** (خاصّتك) · **Ali'ninki** (خاصّة علي)\nاختبار الإملاء: إن أمكن حذفها وبقي المعنى سليمًا فهي أداة الربط (منفصلة)، وإن عنت «الذي في / الخاصّ بـ» فهي اللاحقة (متّصلة).\n**sanki** = كأنّ: **Sanki yıllardır tanışıyoruz.** · وغالبًا مع **-mIş gibi**: **Sanki hiçbir şey olmamış gibi davrandı.** (تصرّف كأنّ شيئًا لم يحدث.)\n**mademki** = ما دام أنّ: **Mademki geldin, kal.**\n**nitekim** = وبالفعل (يؤكّد توقّعًا) · **besbelli (ki)** = من الواضح أنّ.",
        "-ki: evdeki, benimki; sanki, mademki, nitekim.",
      ),
      table: {
        head: [L("Form", "الصيغة", "Biçim"), L("Type", "النوع", "Tür"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["Biliyorum ki…", "conjunction (separate)", "I know that…"],
          ["evdeki", "locative + -ki", "the one at home"],
          ["benimki", "genitive + -ki", "mine"],
          ["bugünkü", "time + -ki (harmony!)", "today’s"],
          ["mademki", "fixed word", "since, given that"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "c1l3-s1", skill: "grammar", tag: "ki", root: "masa", rootGloss: G("table", "طاولة"), target: G("(the glass) on the table", "(الكأس) التي على الطاولة"), slots: [{ options: ["da", "de", "ta"], answer: "da", role: R.loc }, { options: ["ki", "kı", "ku"], answer: "ki", role: R.ki }], explain: L("masa + da + ki = masadaki (-ki never changes here).", "masa + da + ki = masadaki (‎-ki لا تتغيّر هنا).", "masadaki") }) },
    { kind: "exercise", ex: fill({ id: "c1l3-f2", skill: "grammar", tag: "ki", sentence: "Benim arabam eski; ___ yeni mi?", gloss: G("My car is old; is yours new?", "سيارتي قديمة، فهل سيارتك جديدة؟"), options: ["seninki", "sende ki", "senin ki"], answer: 0, explain: L("“yours” = senin + ki, written together.", "«خاصّتك» = senin + ki، تُكتب متّصلة.", "seninki") }) },
    { kind: "exercise", ex: fill({ id: "c1l3-f3", skill: "grammar", tag: "ki", sentence: "___ buraya kadar geldin, bir çay iç.", gloss: G("Since you’ve come all this way, have a tea.", "ما دمت جئت إلى هنا فاشرب كوب شاي."), options: ["Mademki", "Sanki", "Nitekim"], answer: 0, vocab: ["mademki"], explain: L("since (given that) → mademki.", "ما دام أنّ ← mademki.", "Mademki") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l3-d1",
        skill: "speaking",
        tag: "ki",
        lines: [
          { speaker: "Turist", tr: "Türbenin içi çok kalabalık mıydı?", gloss: G("Was it very crowded inside the mausoleum?", "هل كان الضريح مزدحمًا جدًّا من الداخل؟") },
          { speaker: "Rehber", tr: "Kalabalıktı ama o kadar sessizdi ki sanki kimse yoktu.", gloss: G("It was crowded, but it was so quiet that it was as if nobody was there.", "كان مزدحمًا لكنه كان هادئًا لدرجة أنه كأن لا أحد هناك.") },
          { speaker: "Turist", tr: "Ne kadar huzurlu bir yer!", gloss: G("What a peaceful place!", "يا له من مكان يبعث على السكينة!") },
        ],
        gap: 1,
        options: ["Kalabalıktı ama o kadar sessizdi ki sanki kimse yoktu.", "Kalabalıktı ki ama sessiz kadar.", "Sanki kalabalık mademki yoktu."],
        answer: 0,
        vocab: ["sanki", "huzur"],
        explain: L("o kadar … ki + sanki.", "o kadar … ki + sanki.", "o kadar … ki"),
      }),
    },
    {
      kind: "culture",
      emoji: "🟢",
      title: L("The Mevlana Museum", "متحف مولانا", "Mevlana Müzesi"),
      body: L(
        "The Mevlana Mausoleum, under its turquoise dome, was a dervish lodge (tekke) until 1925, when all lodges in Türkiye were closed; it reopened as a museum in 1927. Visitors still come as pilgrims: they recite al-Fatiha, and many shed tears. Dress modestly, and women cover their hair inside.",
        "كان ضريح مولانا تحت قبّته الفيروزية تكيّة للدراويش حتى عام 1925 حين أُغلقت جميع التكايا في تركيا، ثم أُعيد افتتاحه متحفًا عام 1927. وما زال الزوّار يأتونه حجّاجًا: يقرؤون الفاتحة ويذرف كثيرون الدموع. ارتدِ لباسًا محتشمًا، وتغطّي النساء شعورهنّ في الداخل.",
        "1925'te tekkeler kapandı; 1927'de müze oldu.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l3-r1", skill: "reading", tag: "ki", prompt: P.read, passage: travelNote, stimulus: { tr: "Görevliye göre türbe nedir?" }, options: [{ gloss: G("A house of the heart, not a museum", "بيت للقلوب لا متحف") }, { gloss: G("A restaurant", "مطعم") }, { gloss: G("Only a museum", "متحف فقط") }], answer: 0, vocab: ["turbe"], explain: L("“Bilmelisiniz ki burası bir müze değil, bir gönül evidir.”", "«Bilmelisiniz ki burası bir müze değil, bir gönül evidir.»", "gönül evi") }) },
    { kind: "exercise", ex: choice({ id: "c1l3-r2", skill: "reading", tag: "ki", prompt: P.read, passage: travelNote, stimulus: { tr: "Garson yazarı nasıl karşıladı?" }, options: [{ gloss: G("As if he were an old friend", "كأنه صديق قديم") }, { gloss: G("Very coldly", "ببرود شديد") }, { gloss: G("He didn’t notice him", "لم يلاحظه") }], answer: 0, vocab: ["sanki"], explain: L("“…garson sanki eski bir dostmuş gibi beni karşıladı.”", "«…garson sanki eski bir dostmuş gibi beni karşıladı.»", "sanki … gibi") }) },
    { kind: "exercise", ex: listenText("c1l3-l1", "Öyle güzel bir gündü ki hiç unutmayacağım.", ["Öyle güzel bir gündü ki hiç unutmayacağım.", "Güzel bir gün mü ki unutayım?", "Öyle güzel değildi, unuttum."], L("öyle … ki = so … that.", "öyle … ki = لدرجة أنّ.", "öyle … ki"), "ki") },
    { kind: "exercise", ex: translate({ id: "c1l3-t1", skill: "writing", tag: "ki", source: G("tomorrow’s meeting", "اجتماع الغد"), accept: ["yarınki toplantı", "Yarınki toplantı"], explain: L("yarın + ki = yarınki (no harmony).", "yarın + ki = yarınki (بلا توافق).", "yarınki toplantı") }) },
    { kind: "exercise", ex: arrange({ id: "c1l3-a1", skill: "writing", tag: "ki", gloss: G("It’s obvious that you didn’t sleep.", "من الواضح أنك لم تنم."), words: ["Besbelli", "ki", "uyumadın"], distractors: ["sanki"], vocab: ["besbelli", "ki"], explain: L("besbelli ki = it’s obvious that.", "besbelli ki = من الواضح أنّ.", "Besbelli ki") }) },
    { kind: "exercise", ex: matchVocab("c1l3-m1", ["turbe", "tekke", "ziyaretci", "huzur"]) },
    { kind: "exercise", ex: typeWord("sanki", "c1l3-tw") },
    { kind: "exercise", ex: speak("c1l3-speak", "Öyle yorgunum ki gözlerimi açamıyorum.", G("I’m so tired that I can’t open my eyes.", "أنا متعب لدرجة أنني لا أستطيع فتح عينيّ."), ["ki"]) },
  ],
};
