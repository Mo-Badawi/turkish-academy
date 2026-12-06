/**
 * B1 · Unit 1 · Trabzon — Stories & hearsay.
 * The reported past -mIş, narrative tenses (-iyordu, -ken, -DIktAn sonra,
 * -mAdAn önce) and hearsay on nouns -(y)mIş.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  mis: L("reported past (-mIş)", "الماضي المنقول (‎-mIş)", "duyulan geçmiş"),
  person: L("person", "الضمير", "kişi eki"),
  neg: L("negative", "النفي", "olumsuzluk"),
  cont: L("continuous (-iyor)", "الاستمرار (‎-iyor)", "şimdiki zaman"),
  pastBe: L("was (-DI)", "كان (‎-DI)", "hikâye"),
  ymis: L("apparently (-ymIş)", "على ما يبدو (‎-ymIş)", "rivayet"),
  loc: L("in / at", "في", "bulunma"),
};

/* ═══════════════════ B1 · Lesson 1 · Once upon a time: -mIş ═══════════════════ */

const sumela = {
  tr: "Efsaneye göre, dördüncü yüzyılda iki keşiş Trabzon'a gelmiş. Ormanda bir mağara bulmuşlar ve mağarada Meryem Ana'nın bir resmini görmüşler. Manastırı oraya, kayalıkların üstüne yapmışlar. Yüzyıllar boyunca manastıra binlerce insan gelmiş. Meğer dağın içindeki o mağara çok eskiymiş!",
  gloss: G(
    "According to legend, in the fourth century two monks came to Trabzon. They found a cave in the forest and saw a picture of the Virgin Mary in the cave. They built the monastery there, on top of the cliffs. Over the centuries thousands of people came to the monastery. It turns out that cave in the mountain was very old!",
    "تقول الأسطورة إنّ راهبين جاءا إلى طرابزون في القرن الرابع، فوجدا كهفًا في الغابة ورأيا فيه صورة للسيدة مريم، فبنيا الدير هناك فوق المنحدرات الصخرية. وعلى مرّ القرون جاء آلاف الناس إلى الدير. وتبيّن أن ذلك الكهف في الجبل قديم جدًّا!",
  ),
};

export const misLesson: Lesson = {
  id: "b1-mis",
  unit: "b1-u1",
  order: 1,
  emoji: "🐉",
  title: L("Once Upon a Time: the -mIş Past", "كان يا ما كان: الماضي ‎-mIş", "Bir varmış bir yokmuş: -mIş"),
  subtitle: L("gelmiş · görmüşler · Bir varmış bir yokmuş", "gelmiş · görmüşler · Bir varmış bir yokmuş", "Duyulan geçmiş zaman"),
  objectives: [
    L("Form the reported past: -mIş + person (gelmiş, görmüşler)", "تصريف الماضي المنقول: ‎-mIş + الضمير (gelmiş وgörmüşler)", "-mIş + kişi"),
    L("Choose between -DI (I saw it) and -mIş (I heard / found out)", "التمييز بين ‎-DI (رأيتُه بنفسي) و‎-mIş (سمعتُ / اكتشفتُ)", "-DI ve -mIş farkı"),
    L("Understand legends and fairy tales", "فهم الأساطير والحكايات الشعبية", "Efsane ve masal anlamak"),
  ],
  vocab: ["masal", "efsane", "manastir", "yuzyil", "uyanmak", "meger", "duymak", "hikaye", "tarih", "anlasilan"],
  grammar: ["reported-past"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "⛪",
      title: L("Trabzon: a monastery in the clouds", "طرابزون: دير في الغيوم", "Trabzon: bulutların içinde bir manastır"),
      text: L(
        "Welcome to the Black Sea! Above the green valleys of Trabzon, Sümela Monastery hangs on a cliff in the fog. Your guide starts the story: “Efsaneye göre, iki keşiş buraya gelmiş…” Notice the ending -mış: the guide wasn’t there. Turkish marks how you know what you say.",
        "مرحبًا بك في البحر الأسود! فوق وديان طرابزون الخضراء يتعلّق دير سوميلا بجرف صخري وسط الضباب. يبدأ المرشد الحكاية: «Efsaneye göre, iki keşiş buraya gelmiş…» لاحظ اللاحقة ‎-mış: المرشد لم يكن هناك. التركية تُظهر في الفعل كيف عرفتَ ما تقوله.",
        "Karadeniz'e hoş geldin! Rehber anlatıyor: “İki keşiş buraya gelmiş…”",
      ),
    },
    { kind: "vocab", title: L("Legend words", "كلمات الأساطير", "Efsane kelimeleri"), items: ["masal", "efsane", "manastir", "yuzyil", "uyanmak", "meger", "duymak", "hikaye", "tarih", "anlasilan"] },
    {
      kind: "explain",
      title: L("The reported past: -mIş", "الماضي المنقول: ‎-mIş", "Duyulan geçmiş: -mIş"),
      body: L(
        "Stem + **-mIş** (4-way: mış/miş/muş/müş) + the “to be” endings: **-Im, -sIn, —, -Iz, -sInIz, -lAr**.\n**gelmişim · gelmişsin · gelmiş · gelmişiz · gelmişsiniz · gelmişler**\nNegative: **gelmemiş** (apparently he didn’t come). Question: **gelmiş mi?**\nUse -mIş when you did NOT witness the event: you heard it, read it, or you see only the result.",
        "الجذر + **-mIş** (توافق رباعي: mış/miş/muş/müş) + لواحق الكينونة: **-Im و-sIn و— و-Iz و-sInIz و-lAr**.\n**gelmişim · gelmişsin · gelmiş · gelmişiz · gelmişsiniz · gelmişler**\nالنفي: **gelmemiş** (يبدو أنه لم يأتِ). السؤال: **gelmiş mi?**\nاستخدم ‎-mIş عندما لا تكون قد شهدتَ الحدث بنفسك: سمعتَه أو قرأتَه أو ترى نتيجته فقط.",
        "-mIş: tanık olmadığın olaylar. gelmiş, gelmemiş, gelmiş mi?",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("gelmek", "gelmek", "gelmek"), L("yapmak", "yapmak", "yapmak"), L("okumak", "okumak", "okumak"), L("görmek", "görmek", "görmek")],
        rows: [
          ["ben", "gelmişim", "yapmışım", "okumuşum", "görmüşüm"],
          ["sen", "gelmişsin", "yapmışsın", "okumuşsun", "görmüşsün"],
          ["o", "gelmiş", "yapmış", "okumuş", "görmüş"],
          ["biz", "gelmişiz", "yapmışız", "okumuşuz", "görmüşüz"],
          ["siz", "gelmişsiniz", "yapmışsınız", "okumuşsunuz", "görmüşsünüz"],
          ["onlar", "gelmişler", "yapmışlar", "okumuşlar", "görmüşler"],
        ],
      },
      compare: {
        ar: L(
          "Arabic says this with words: «يُقال إنّ…»، «يبدو أنّ…»، «تبيّن أنّ…». Turkish puts it inside the verb: gelmiş ≈ «يُقال إنه جاء / يبدو أنه جاء». The opening of Arabic tales «كان يا ما كان» is Turkish «Bir varmış, bir yokmuş» — literally “there was, there wasn’t”.",
          "العربية تعبّر عن ذلك بكلمات: «يُقال إنّ…» و«يبدو أنّ…» و«تبيّن أنّ…». أما التركية فتضعه داخل الفعل: gelmiş ≈ «يُقال إنه جاء / يبدو أنه جاء». وافتتاحية الحكايات «كان يا ما كان» تقابلها بالتركية «Bir varmış, bir yokmuş»، وحرفيًّا: «كان ولم يكن».",
          "Arapçada «يُقال إنّ» gibi kelimelerle.",
        ),
        en: L("English uses words like “apparently”, “they say”, “it turns out”. Turkish does it with one suffix.", "الإنجليزية تستخدم كلمات مثل apparently وthey say.", "İngilizcede “apparently”."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l1-s1", skill: "grammar", tag: "reported-past", root: "gör", rootGloss: G("see", "يرى"), target: G("they (apparently) saw", "يُقال إنهم رأوا"), slots: [{ options: ["müş", "miş", "muş"], answer: "müş", role: R.mis }, { options: ["ler", "lar", "ük"], answer: "ler", role: R.person }], explain: L("Last vowel ö → -müş; onlar → -ler: görmüşler.", "آخر حركة ö ← ‎-müş، وonlar ← ‎-ler: görmüşler.", "görmüşler") }) },
    { kind: "exercise", ex: suffix({ id: "b1l1-s2", skill: "grammar", tag: "reported-past", root: "uyu", rootGloss: G("sleep", "ينام"), target: G("apparently I slept (and didn't notice)", "يبدو أنني نمتُ"), slots: [{ options: ["muş", "mış", "müş"], answer: "muş", role: R.mis }, { options: ["um", "im", "sun"], answer: "um", role: R.person }], explain: L("Last vowel u → -muş; ben → -um: uyumuşum.", "آخر حركة u ← ‎-muş، وben ← ‎-um: uyumuşum.", "uyumuşum") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "b1l1-c1",
        skill: "grammar",
        tag: "reported-past",
        prompt: L("Which sentence did the speaker NOT witness?", "أيّ جملة لم يشهدها المتكلّم بنفسه؟", "Konuşan kişi hangisini görmedi?"),
        options: [{ tr: "Ali İstanbul'a taşınmış." }, { tr: "Ali İstanbul'a taşındı." }, { tr: "Ali İstanbul'a taşınıyor." }],
        answer: 0,
        explain: L("taşınmış = (I heard) he moved. taşındı = he moved (I know it directly).", "taşınmış = (سمعتُ أنه) انتقل. أمّا taşındı = انتقل (أعرف ذلك مباشرةً).", "taşınmış = duydum"),
      }),
    },
    {
      kind: "explain",
      title: L("-DI or -mIş?", "‎-DI أم ‎-mIş؟", "-DI mı, -mIş mı?"),
      body: L(
        "**-DI** = I saw it / I’m sure: **Dün yağmur yağdı.** (I was there.)\n**-mIş** = I heard it, read it, or I see only the result: **Gece yağmur yağmış.** (I wake up, the street is wet.)\n**-mIş** also shows surprise when you suddenly realise something: **Meğer saat on bir olmuş!** (Oh, it’s already eleven!)\nThat is why legends, fairy tales and gossip are told with -mIş.",
        "**-DI** = رأيتُه / أنا متأكد: **Dün yağmur yağdı.** (كنتُ هناك.)\n**-mIş** = سمعتُه أو قرأتُه، أو أرى نتيجته فقط: **Gece yağmur yağmış.** (أستيقظ فأجد الشارع مبلّلًا.)\nوتُعبّر **-mIş** أيضًا عن المفاجأة حين تكتشف شيئًا فجأة: **Meğer saat on bir olmuş!** (يا للعجب، صارت الساعة الحادية عشرة!)\nلهذا تُروى الأساطير والحكايات والإشاعات بـ ‎-mIş.",
        "-DI: gördüm. -mIş: duydum, sonucunu görüyorum, şaşırdım.",
      ),
      examples: [
        { tr: "Bir varmış, bir yokmuş…", gloss: G("Once upon a time…", "كان يا ما كان…") },
        { tr: "Meğer o da Suriyeliymiş!", gloss: G("It turns out he’s Syrian too!", "تبيّن أنه سوري أيضًا!") },
      ],
    },
    { kind: "exercise", ex: fill({ id: "b1l1-f1", skill: "grammar", tag: "reported-past", sentence: "Uyandım, pencereden baktım: gece kar ___ !", gloss: G("I woke up and looked out of the window: it had snowed in the night!", "استيقظتُ ونظرتُ من النافذة: لقد تساقط الثلج في الليل!"), options: ["yağmış", "yağdı", "yağıyor"], answer: 0, vocab: ["uyanmak"], explain: L("You were asleep and only see the result → -mış.", "كنتَ نائمًا ولا ترى إلا النتيجة ← ‎-mış.", "yağmış") }) },
    { kind: "exercise", ex: fill({ id: "b1l1-f2", skill: "grammar", tag: "reported-past", sentence: "Dün akşam annemle telefonda ___ .", gloss: G("Last night I talked to my mother on the phone.", "مساء أمس تحدّثتُ مع أمي على الهاتف."), options: ["konuştum", "konuşmuşum", "konuşmuş"], answer: 0, explain: L("You did it yourself and remember it → -DI: konuştum.", "فعلتَه بنفسك وتتذكّره ← ‎-DI: konuştum.", "konuştum") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l1-d1",
        skill: "speaking",
        tag: "reported-past",
        lines: [
          { speaker: "Elif", tr: "Duydun mu? Mehmet işten ayrılmış!", gloss: G("Did you hear? Mehmet has quit his job (apparently)!", "هل سمعت؟ يُقال إن محمد ترك عمله!") },
          { speaker: "Sen", tr: "Gerçekten mi? Kim söyledi?", gloss: G("Really? Who said so?", "حقًّا؟ من قال ذلك؟") },
          { speaker: "Elif", tr: "Ayşe söyledi. Ankara'ya taşınacakmış.", gloss: G("Ayşe told me. Apparently he's going to move to Ankara.", "قالت عائشة. ويبدو أنه سينتقل إلى أنقرة.") },
        ],
        gap: 1,
        options: ["Gerçekten mi? Kim söyledi?", "Evet, ben de ayrıldım.", "Mehmet'i görmüşüm."],
        answer: 0,
        explain: L("Elif reports hearsay (-mış); a natural reaction is surprise and asking for the source.", "إليف تنقل خبرًا سمعته (‎-mış)، والرد الطبيعي هو التعجّب والسؤال عن المصدر.", "Gerçekten mi?"),
      }),
    },
    {
      kind: "culture",
      emoji: "🌫️",
      title: L("Trabzon: fog, football and hamsi", "طرابزون: الضباب وكرة القدم والهامسي", "Trabzon"),
      body: L(
        "Trabzon was a port on the Silk Road and the capital of an empire (the Empire of Trebizond, 1204–1461). Today it is famous for Sümela Monastery, the highland Uzungöl lake, its passionate football club and hamsi — the small Black Sea anchovy, fried, baked with rice or even made into bread. Locals say: “Hamsi olmadan Karadeniz olmaz.”",
        "كانت طرابزون ميناءً على طريق الحرير وعاصمةً لإمبراطورية (إمبراطورية طرابزون، 1204–1461). وتشتهر اليوم بدير سوميلا وبحيرة أوزون غول الجبلية ونادي كرة القدم الذي يعشقه أهلها، وبسمك «الهامسي» — الأنشوفة الصغيرة في البحر الأسود — يُقلى أو يُطبخ مع الأرز بل ويُخبز منه خبز! ويقول الأهالي: «لا بحر أسود بلا هامسي».",
        "İpek Yolu limanı, Sümela, Uzungöl ve hamsi.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l1-r1", skill: "reading", tag: "reported-past", prompt: P.read, passage: sumela, stimulus: { tr: "Keşişler mağarada ne görmüşler?" }, options: [{ gloss: G("a picture of the Virgin Mary", "صورة للسيدة مريم") }, { gloss: G("an old book", "كتابًا قديمًا") }, { gloss: G("a dragon", "تنّينًا") }], answer: 0, explain: L("“…Meryem Ana'nın bir resmini görmüşler.”", "«…Meryem Ana'nın bir resmini görmüşler.»", "resim") }) },
    { kind: "exercise", ex: choice({ id: "b1l1-r2", skill: "reading", tag: "reported-past", prompt: P.read, passage: sumela, stimulus: { tr: "Metin neden -mış ile anlatılıyor?" }, options: [{ gloss: G("It is a legend the writer did not witness.", "لأنها أسطورة لم يشهدها الكاتب.") }, { gloss: G("It is about the future.", "لأنها عن المستقبل.") }, { gloss: G("It is a command.", "لأنها أمر.") }], answer: 0, explain: L("Legends are told with -mIş: “Efsaneye göre…” = according to legend.", "تُروى الأساطير بـ ‎-mIş: «Efsaneye göre…» = تقول الأسطورة.", "Efsaneye göre") }) },
    { kind: "exercise", ex: listenText("b1l1-l1", "Meğer herkes beni bekliyormuş.", ["Meğer herkes beni bekliyormuş.", "Herkes beni bekliyor.", "Herkes beni bekledi."], L("meğer + -mış = it turned out everyone had been waiting for me.", "meğer + ‎-mış = تبيّن أن الجميع كانوا ينتظرونني.", "bekliyormuş"), "reported-past") },
    { kind: "exercise", ex: translate({ id: "b1l1-t1", skill: "writing", tag: "reported-past", source: G("Apparently they built this bridge in the sixteenth century.", "يُقال إنهم بنوا هذا الجسر في القرن السادس عشر."), accept: ["Bu köprüyü on altıncı yüzyılda yapmışlar", "Bu köprüyü 16. yüzyılda yapmışlar", "On altıncı yüzyılda bu köprüyü yapmışlar"], vocab: ["yuzyil"], explain: L("this bridge (object) → bu köprüyü; build → yap + mış + lar.", "هذا الجسر (مفعول) ← bu köprüyü؛ بنوا ← yap + mış + lar.", "Bu köprüyü on altıncı yüzyılda yapmışlar.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l1-a1", skill: "writing", tag: "reported-past", gloss: G("Long ago there was a poor fisherman.", "في قديم الزمان كان هناك صيّاد فقير."), words: ["Evvel", "zaman", "içinde", "fakir", "bir", "balıkçı", "varmış"], distractors: ["vardı"], explain: L("Fairy tales are told in -mış: varmış, not vardı. “Evvel zaman içinde” = long ago.", "تُروى الحكايات بـ ‎-mış: varmış وليس vardı. و«Evvel zaman içinde» = في قديم الزمان.", "Evvel zaman içinde fakir bir balıkçı varmış.") }) },
    { kind: "exercise", ex: matchVocab("b1l1-m1", ["masal", "efsane", "yuzyil", "tarih"]) },
    { kind: "exercise", ex: pictureChoice("manastir", ["efsane", "masal", "hikaye"], "b1l1-pc") },
    { kind: "exercise", ex: typeWord("meger", "b1l1-tw") },
    { kind: "exercise", ex: speak("b1l1-speak", "Bir varmış, bir yokmuş, evvel zaman içinde…", G("Once upon a time, long, long ago…", "كان يا ما كان، في قديم الزمان…"), ["masal"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 2 · Telling a story ═══════════════════ */

const busStory = {
  tr: "Geçen yaz Trabzon'dan Uzungöl'e gidiyordum. Otobüste uyuyordum, birden büyük bir ses duydum. Önümüzdeki araba bir kamyona çarpmıştı. Neyse ki kimse yaralanmadı. Polis gelmeden önce şoförümüz herkese su dağıttı. Polis geldikten sonra yola devam ettik. Yolculuk sırasında herkes bu kazayı konuştu, ama Uzungöl'ü görünce hepimiz kazayı unuttuk.",
  gloss: G(
    "Last summer I was travelling from Trabzon to Uzungöl. I was sleeping on the bus when suddenly I heard a loud noise. The car in front of us had hit a lorry. Luckily nobody was hurt. Before the police came, our driver handed out water to everyone. After the police came we continued on our way. During the journey everybody talked about the accident, but when we saw Uzungöl we all forgot it.",
    "في الصيف الماضي كنتُ مسافرًا من طرابزون إلى أوزون غول. كنتُ نائمًا في الحافلة، وفجأة سمعتُ صوتًا عاليًا: السيارة التي أمامنا اصطدمت بشاحنة. ولحسن الحظ لم يُصَب أحد. وقبل أن تأتي الشرطة وزّع سائقنا الماء على الجميع. وبعد أن جاءت الشرطة تابعنا طريقنا. وطوال الرحلة تحدّث الجميع عن الحادث، لكننا حين رأينا أوزون غول نسينا الحادث كلنا.",
  ),
};

export const storyLesson: Lesson = {
  id: "b1-story",
  unit: "b1-u1",
  order: 2,
  emoji: "📕",
  title: L("Telling a Story: Background & Sequence", "رواية قصة: الخلفية والتسلسل", "Hikâye anlatmak"),
  subtitle: L("gidiyordum · uyurken · geldikten sonra · gelmeden önce", "gidiyordum · uyurken · geldikten sonra · gelmeden önce", "-iyordu, -ken, -DIktAn sonra, -mAdAn önce"),
  objectives: [
    L("Set the scene with the past continuous -iyordu", "رسم خلفية القصة بالماضي المستمر ‎-iyordu", "-iyordu ile arka plan"),
    L("Link events: -ken (while), -DIktAn sonra (after), -mAdAn önce (before)", "ربط الأحداث: ‎-ken (بينما) و‎-DIktAn sonra (بعد أن) و‎-mAdAn önce (قبل أن)", "Olayları bağlamak"),
    L("Tell a short story about something that happened to you", "رواية قصة قصيرة عن شيء حدث لك", "Kısa bir olay anlatmak"),
  ],
  vocab: ["olay", "birden", "sonunda", "sirasinda", "kaza", "polis", "calmak", "korkmak", "sasirmak", "yolculuk"],
  grammar: ["past-continuous"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "🚌",
      title: L("On the road to Uzungöl", "على الطريق إلى أوزون غول", "Uzungöl yolunda"),
      text: L(
        "A good story needs a background (“I was sleeping on the bus…”), a sudden event (“…suddenly I heard a noise”) and a sequence (“after the police came, we continued”). At A2 you learned -iyordu for habits; now you’ll use it as the stage for a story.",
        "القصة الجيدة تحتاج إلى خلفية («كنتُ نائمًا في الحافلة…») وحدث مفاجئ («…وفجأة سمعتُ صوتًا») وتسلسل («بعد أن جاءت الشرطة تابعنا»). في A2 تعلّمتَ ‎-iyordu للعادات، والآن ستستخدمه مسرحًا للقصة.",
        "Hikâye: arka plan, ani olay, sıralama.",
      ),
    },
    { kind: "vocab", title: L("Story words", "كلمات القصة", "Hikâye kelimeleri"), items: ["olay", "birden", "sonunda", "sirasinda", "kaza", "polis", "calmak", "korkmak", "sasirmak", "yolculuk"] },
    {
      kind: "explain",
      title: L("Background vs. event: -iyordu + -DI", "الخلفية والحدث: ‎-iyordu + ‎-DI", "Arka plan ve olay"),
      body: L(
        "**-iyordu** (was doing) paints the background; **-DI** is the event that interrupts it:\n**Kitap okuyordum, birden telefon çaldı.** (I was reading a book; suddenly the phone rang.)\nForm: stem + **-iyor** + **-DU** + person: **okuyordum, okuyordun, okuyordu, okuyorduk, okuyordunuz, okuyorlardı**.\nThe -DU after -iyor is always **du** (iyor has the vowel o).",
        "**-iyordu** (كان يفعل) يرسم الخلفية، و**-DI** هو الحدث الذي يقطعها:\n**Kitap okuyordum, birden telefon çaldı.** (كنتُ أقرأ كتابًا، وفجأة رنّ الهاتف.)\nالتصريف: الجذر + **-iyor** + **-DU** + الضمير: **okuyordum وokuyordun وokuyordu وokuyorduk وokuyordunuz وokuyorlardı**.\nوتكون ‎-DU بعد ‎-iyor دائمًا **du** (لأن حركة iyor هي o).",
        "-iyordu arka plan, -DI olay.",
      ),
      examples: [
        { tr: "Uyuyordum, birden bir ses duydum.", gloss: G("I was sleeping; suddenly I heard a noise.", "كنتُ نائمًا، وفجأة سمعتُ صوتًا."), parts: [{ t: "Uyu", role: "root" }, { t: "yor", role: "suffix" }, { t: "du", role: "suffix" }, { t: "m, ", role: "suffix" }, { t: "birden bir ses ", role: "object" }, { t: "duydum.", role: "verb" }] },
      ],
      compare: {
        ar: L("Exactly like Arabic «كنتُ + المضارع»: كنتُ أقرأ = okuyordum, then the past for the event: فرنّ الهاتف = telefon çaldı.", "مثل «كنتُ + المضارع» في العربية تمامًا: كنتُ أقرأ = okuyordum، ثم الماضي للحدث: فرنّ الهاتف = telefon çaldı.", "Arapçadaki «كنتُ أقرأ» gibi."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l2-s1", skill: "grammar", tag: "past-continuous", root: "bekl", rootGloss: G("wait", "ينتظر"), target: G("we were waiting", "كنّا ننتظر"), slots: [{ options: ["iyor", "ıyor", "uyor"], answer: "iyor", role: R.cont }, { options: ["du", "dı", "di"], answer: "du", role: R.pastBe }, { options: ["k", "m", "nuz"], answer: "k", role: R.person }], explain: L("bekle drops e before -iyor: bekliyor + du + k = bekliyorduk.", "تسقط e من bekle قبل ‎-iyor: bekliyor + du + k = bekliyorduk.", "bekliyorduk") }) },
    { kind: "exercise", ex: fill({ id: "b1l2-f1", skill: "grammar", tag: "past-continuous", sentence: "Ben yemek ___ , birden elektrikler kesildi.", gloss: G("I was cooking when suddenly the power went out.", "كنتُ أطبخ، وفجأةً انقطعت الكهرباء."), options: ["yapıyordum", "yaptım", "yapacağım"], answer: 0, vocab: ["birden"], explain: L("Background action in progress → -iyordu; the interrupting event → -DI.", "حدث مستمر في الخلفية ← ‎-iyordu، والحدث الذي قطعه ← ‎-DI.", "yapıyordum") }) },
    {
      kind: "explain",
      title: L("While, after, before", "بينما، بعد أن، قبل أن", "-ken, -DIktAn sonra, -mAdAn önce"),
      body: L(
        "**-(I)rken / -(y)ken** = while: **Otobüste uyurken** (while sleeping on the bus) · **Çocukken** (as a child). -ken never changes its vowel.\n**-DIktAn sonra** = after doing: **geldikten sonra** (after coming) · **yedikten sonra** · **çalıştıktan sonra**\n**-mAdAn önce** = before doing: **gelmeden önce** (before coming) · **yatmadan önce** (before going to bed)\nAlso: **…sırasında** = during: **yemek sırasında** (during the meal).",
        "**-(I)rken / -(y)ken** = بينما / أثناء: **Otobüste uyurken** (بينما كنتُ نائمًا في الحافلة) · **Çocukken** (عندما كنتُ طفلًا). ولا تتغيّر حركة ‎-ken أبدًا.\n**-DIktAn sonra** = بعد أن: **geldikten sonra** (بعد أن جاء) · **yedikten sonra** · **çalıştıktan sonra**\n**-mAdAn önce** = قبل أن: **gelmeden önce** (قبل أن يأتي) · **yatmadan önce** (قبل النوم)\nوأيضًا: **…sırasında** = أثناء: **yemek sırasında** (أثناء الطعام).",
        "-ken, -DIktAn sonra, -mAdAn önce, sırasında.",
      ),
      table: {
        head: [L("Meaning", "المعنى", "Anlam"), L("gelmek", "gelmek", "gelmek"), L("yemek", "yemek", "yemek"), L("çalışmak", "çalışmak", "çalışmak")],
        rows: [
          ["while", "gelirken", "yerken", "çalışırken"],
          ["after", "geldikten sonra", "yedikten sonra", "çalıştıktan sonra"],
          ["before", "gelmeden önce", "yemeden önce", "çalışmadan önce"],
        ],
      },
      compare: {
        ar: L("Arabic uses a conjunction + a full verb: بعد أن أكلتُ / قبل أن ننام. Turkish turns the verb itself into a time phrase: yedikten sonra / yatmadan önce — and the person is not marked (the main verb shows it).", "العربية تستخدم أداة + فعلًا كاملًا: بعد أن أكلتُ / قبل أن ننام. أما التركية فتحوّل الفعل نفسه إلى عبارة زمنية: yedikten sonra / yatmadan önce، ولا يظهر فيها الضمير (الفعل الرئيسي يُظهره).", "Arapçada بعد أن / قبل أن."),
      },
    },
    { kind: "exercise", ex: fill({ id: "b1l2-f2", skill: "grammar", tag: "past-continuous", sentence: "Yemek ___ önce ellerini yıka!", gloss: G("Wash your hands before eating!", "اغسل يديك قبل الأكل!"), options: ["yemeden", "yedikten", "yerken"], answer: 0, explain: L("before → -mAdAn önce: ye + meden önce.", "قبل أن ← ‎-mAdAn önce: ye + meden önce.", "yemeden önce") }) },
    { kind: "exercise", ex: fill({ id: "b1l2-f3", skill: "grammar", tag: "past-continuous", sentence: "Üniversiteyi ___ sonra Trabzon'a taşındım.", gloss: G("After finishing university I moved to Trabzon.", "بعد أن أنهيتُ الجامعة انتقلتُ إلى طرابزون."), options: ["bitirdikten", "bitirmeden", "bitirirken"], answer: 0, explain: L("after → -DIktAn sonra: bitir + dikten sonra.", "بعد أن ← ‎-DIktAn sonra: bitir + dikten sonra.", "bitirdikten sonra") }) },
    { kind: "exercise", ex: choice({ id: "b1l2-c1", skill: "grammar", tag: "past-continuous", prompt: L("“While I was walking home…”", "«بينما كنتُ أمشي إلى البيت…»", "Eve yürürken…"), options: [{ tr: "Eve yürürken…" }, { tr: "Eve yürüdükten…" }, { tr: "Eve yürümeden…" }], answer: 0, explain: L("while → aorist stem + -ken: yürür + ken.", "بينما ← جذر المضارع العام + ‎-ken: yürür + ken.", "yürürken") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l2-d1",
        skill: "speaking",
        tag: "past-continuous",
        lines: [
          { speaker: "Zeynep", tr: "Neden geç kaldın?", gloss: G("Why were you late?", "لماذا تأخّرت؟") },
          { speaker: "Sen", tr: "Yolda bir kaza olmuş, trafik duruyordu.", gloss: G("There had been an accident on the road; the traffic wasn't moving.", "وقع حادث على الطريق، وكانت حركة المرور متوقّفة.") },
          { speaker: "Zeynep", tr: "Geçmiş olsun! Herkes iyi mi?", gloss: G("Oh dear! Is everyone all right?", "سلامتك! هل الجميع بخير؟") },
        ],
        gap: 1,
        options: ["Yolda bir kaza olmuş, trafik duruyordu.", "Yarın bir kaza olacak.", "Kaza yapmadan önce geldim."],
        answer: 0,
        explain: L("The accident happened before you got there (-mış) and the traffic jam was the background (-iyordu).", "الحادث وقع قبل وصولك (‎-mış)، والزحام كان الخلفية (‎-iyordu).", "olmuş, duruyordu"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b1l2-r1", skill: "reading", tag: "past-continuous", prompt: P.read, passage: busStory, stimulus: { tr: "Kaza olduğunda yazar ne yapıyordu?" }, options: [{ gloss: G("sleeping", "كان نائمًا") }, { gloss: G("eating", "كان يأكل") }, { gloss: G("driving", "كان يقود") }], answer: 0, explain: L("“Otobüste uyuyordum, birden…”", "«Otobüste uyuyordum, birden…»", "uyuyordu") }) },
    { kind: "exercise", ex: choice({ id: "b1l2-r2", skill: "reading", tag: "past-continuous", prompt: P.read, passage: busStory, stimulus: { tr: "Polis gelmeden önce ne oldu?" }, options: [{ gloss: G("The driver gave everyone water.", "وزّع السائق الماء على الجميع.") }, { gloss: G("They reached Uzungöl.", "وصلوا إلى أوزون غول.") }, { gloss: G("Everyone slept.", "نام الجميع.") }], answer: 0, explain: L("“Polis gelmeden önce şoförümüz herkese su dağıttı.”", "«Polis gelmeden önce şoförümüz herkese su dağıttı.»", "su dağıttı") }) },
    { kind: "exercise", ex: listenText("b1l2-l1", "Telefonum çalarken duşta yıkanıyordum.", ["Telefonum çalarken duşta yıkanıyordum.", "Telefonum çaldıktan sonra duşa girdim.", "Telefonum çalmadan önce duştaydım."], L("çalarken = while (it was) ringing; yıkanıyordum = I was having a shower.", "çalarken = بينما كان يرنّ؛ yıkanıyordum = كنتُ أستحمّ.", "çalarken"), "past-continuous") },
    { kind: "exercise", ex: translate({ id: "b1l2-t1", skill: "writing", tag: "past-continuous", source: G("Before going to bed I read a book.", "قبل النوم قرأتُ كتابًا."), accept: ["Yatmadan önce kitap okudum", "Yatmadan önce bir kitap okudum", "Uyumadan önce kitap okudum", "Uyumadan önce bir kitap okudum"], explain: L("before going to bed → yatmadan önce; I read → okudum.", "قبل النوم ← yatmadan önce؛ قرأتُ ← okudum.", "Yatmadan önce kitap okudum.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l2-a1", skill: "writing", tag: "past-continuous", gloss: G("Finally the bus arrived.", "أخيرًا وصلت الحافلة."), words: ["Sonunda", "otobüs", "geldi"], distractors: ["geliyordu"], vocab: ["sonunda"], explain: L("sonunda + a completed event (-DI).", "sonunda + حدث مكتمل (‎-DI).", "Sonunda otobüs geldi.") }) },
    { kind: "exercise", ex: matchVocab("b1l2-m1", ["birden", "sonunda", "sirasinda", "olay"]) },
    { kind: "exercise", ex: pictureChoice("kaza", ["polis", "korkmak", "yolculuk"], "b1l2-pc") },
    { kind: "exercise", ex: speak("b1l2-speak", "Eve dönerken yağmur başladı.", G("While I was coming home, it started raining.", "بينما كنتُ عائدًا إلى البيت بدأ المطر."), ["birden"]) },
  ],
};

/* ═══════════════════ B1 · Lesson 3 · Hearsay & gossip ═══════════════════ */

const gossip = {
  tr: "Komşumuz Fatma Hanım çok konuşkan biridir. Bugün bana bir sürü haber verdi: Üst kattaki genç çift nişanlanmış, düğünleri yazın Rize'deymiş. Karşı apartmandaki doktor hastaymış, bir haftadır çalışmıyormuş. Bakkal Hasan Amca da emekli olacakmış. Galiba bunların hepsi gerçek değil, ama Fatma Hanım'ın hikâyeleri çok eğlenceli!",
  gloss: G(
    "Our neighbour Mrs Fatma is a very talkative person. Today she gave me lots of news: apparently the young couple upstairs got engaged, and their wedding is in Rize in the summer. The doctor in the building opposite is ill, apparently, and hasn't worked for a week. And Uncle Hasan the grocer is going to retire, she says. Probably not all of it is true, but Mrs Fatma's stories are great fun!",
    "جارتنا السيدة فاطمة كثيرة الكلام جدًّا. أخبرتني اليوم بأخبار كثيرة: يُقال إن الزوجين الشابّين في الطابق العلوي قد تخطّبا، وإن عرسهما في الصيف في ريزه. ويُقال إن الطبيب في العمارة المقابلة مريض، ولا يعمل منذ أسبوع. وإن العمّ حسن البقّال سيتقاعد. على الأرجح ليس كل هذا صحيحًا، لكن حكايات السيدة فاطمة ممتعة جدًّا!",
  ),
};

export const hearsayLesson: Lesson = {
  id: "b1-hearsay",
  unit: "b1-u1",
  order: 3,
  emoji: "🗣️",
  title: L("Hearsay & Gossip: -(y)mIş", "سمعتُ أنّ…: ‎-(y)mIş", "Rivayet: -(y)mIş"),
  subtitle: L("hastaymış · evdeymiş · gelecekmiş · galiba · diye duydum", "hastaymış · evdeymiş · gelecekmiş · galiba · diye duydum", "-(y)mIş, galiba, herhalde"),
  objectives: [
    L("Pass on news with -(y)mIş on nouns and other tenses (hastaymış, gelecekmiş)", "نقل الأخبار بـ ‎-(y)mIş مع الأسماء والأزمنة الأخرى (hastaymış وgelecekmiş)", "İsim ve zamanlara -(y)mIş"),
    L("Show how sure you are: galiba, herhalde, -DIr", "التعبير عن درجة يقينك: galiba وherhalde و‎-DIr", "Emin olma dereceleri"),
    L("React to news and gossip naturally", "التفاعل مع الأخبار والإشاعات بشكل طبيعي", "Haberlere tepki vermek"),
  ],
  vocab: ["haber", "dedikodu", "galiba", "herhalde", "dugun", "nisan", "surpriz", "inanmak", "gercek"],
  grammar: ["evidential"],
  xp: 50,
  steps: [
    {
      kind: "intro",
      scene: "🏢",
      title: L("The neighbour knows everything", "الجارة تعرف كل شيء", "Komşu her şeyi biliyor"),
      text: L(
        "Every Turkish apartment building has one: the neighbour who knows all the news. Mrs Fatma doesn’t say “the doctor is ill” — she says “doktor hastaymış”: the doctor is ill, apparently. Today you’ll learn to pass on news without taking responsibility for it!",
        "في كل عمارة تركية جارة كهذه: تعرف كل الأخبار. السيدة فاطمة لا تقول «الطبيب مريض»، بل تقول «doktor hastaymış»: يُقال إن الطبيب مريض. اليوم ستتعلّم أن تنقل الأخبار دون أن تتحمّل مسؤوليتها!",
        "Fatma Hanım: “Doktor hastaymış.”",
      ),
    },
    { kind: "vocab", title: L("News & gossip", "الأخبار والإشاعات", "Haber ve dedikodu"), items: ["haber", "dedikodu", "galiba", "herhalde", "dugun", "nisan", "surpriz", "inanmak", "gercek"] },
    {
      kind: "explain",
      title: L("Apparently: -(y)mIş after nouns and tenses", "يُقال إنّ: ‎-(y)mIş بعد الأسماء والأزمنة", "-(y)mIş"),
      body: L(
        "-(y)mIş also attaches to nouns, adjectives and places, like “to be”:\n**hasta → hastaymış** (he is ill, apparently) · **evde → evdeymiş** · **öğretmen → öğretmenmiş**\nAnd to other tenses, turning them into hearsay:\n**geliyor → geliyormuş** (he’s coming, they say) · **gelecek → gelecekmiş** · **gelir → gelirmiş**\n**var → varmış · yok → yokmuş · değil → değilmiş**\nPerson endings follow: **hastaymışım** (apparently I’m ill!), **zenginmişsin** (so you’re rich!).",
        "تتّصل ‎-(y)mIş أيضًا بالأسماء والصفات والأماكن مثل الكينونة:\n**hasta ← hastaymış** (يُقال إنه مريض) · **evde ← evdeymiş** · **öğretmen ← öğretmenmiş**\nوبالأزمنة الأخرى فتحوّلها إلى خبر منقول:\n**geliyor ← geliyormuş** (يُقال إنه قادم) · **gelecek ← gelecekmiş** · **gelir ← gelirmiş**\n**var ← varmış · yok ← yokmuş · değil ← değilmiş**\nثم تأتي لاحقة الضمير: **hastaymışım** (يبدو أنني مريض!) و**zenginmişsin** (إذن أنت غني!).",
        "hastaymış, evdeymiş, geliyormuş, gelecekmiş, varmış.",
      ),
      examples: [
        { tr: "Doktor hastaymış.", gloss: G("The doctor is ill, apparently.", "يُقال إن الطبيب مريض."), parts: [{ t: "Doktor ", role: "subject" }, { t: "hasta", role: "root" }, { t: "y", role: "buffer" }, { t: "mış.", role: "suffix" }] },
        { tr: "Yarın kar yağacakmış.", gloss: G("They say it will snow tomorrow.", "يقولون إنها ستثلج غدًا."), parts: [{ t: "Yarın kar ", role: "subject" }, { t: "yağ", role: "root" }, { t: "acak", role: "suffix" }, { t: "mış.", role: "suffix" }] },
      ],
      compare: {
        ar: L("In Arabic you add «يُقال إنّ / سمعتُ أنّ / على ما يبدو» in front of the whole sentence. Turkish attaches it to the end: hastaymış = «يُقال إنه مريض».", "في العربية تضيف «يُقال إنّ / سمعتُ أنّ / على ما يبدو» قبل الجملة كلها، أما التركية فتلصقها في آخرها: hastaymış = «يُقال إنه مريض».", "Arapçada cümlenin başında."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b1l3-s1", skill: "grammar", tag: "evidential", root: "evde", rootGloss: G("at home", "في البيت"), target: G("he's at home, apparently", "يُقال إنه في البيت"), slots: [{ options: ["y", "—", "n"], answer: "y", role: L("buffer", "حرف وصل", "kaynaştırma") }, { options: ["miş", "mış", "müş"], answer: "miş", role: R.ymis }], explain: L("Vowel ending → y; last vowel e → -miş: evdeymiş.", "ينتهي بحركة ← y، وآخر حركة e ← ‎-miş: evdeymiş.", "evdeymiş") }) },
    { kind: "exercise", ex: fill({ id: "b1l3-f1", skill: "grammar", tag: "evidential", sentence: "Fatma Hanım'a göre yeni komşular çok ___ .", gloss: G("According to Mrs Fatma, the new neighbours are very rich.", "بحسب السيدة فاطمة، الجيران الجدد أغنياء جدًّا."), options: ["zenginmiş", "zenginiz", "zengindim"], answer: 0, explain: L("“according to Mrs Fatma” = hearsay → zengin + miş.", "«بحسب السيدة فاطمة» = خبر منقول ← zengin + miş.", "zenginmiş") }) },
    { kind: "exercise", ex: fill({ id: "b1l3-f2", skill: "grammar", tag: "evidential", sentence: "Haberlere göre yarın çok soğuk ___ .", gloss: G("According to the news, it will be very cold tomorrow.", "بحسب الأخبار، سيكون الجو باردًا جدًّا غدًا."), options: ["olacakmış", "olacağım", "oldu"], answer: 0, vocab: ["haber"], explain: L("Future + hearsay: ol + acak + mış.", "مستقبل + خبر منقول: ol + acak + mış.", "olacakmış") }) },
    {
      kind: "explain",
      title: L("How sure are you?", "ما درجة يقينك؟", "Ne kadar eminsin?"),
      body: L(
        "From sure to unsure:\n**Kesinlikle** geliyor. (He’s definitely coming.)\n**Herhalde** geliyor. / Geliyor**dur**. (He’s coming, I suppose — logical guess.)\n**Galiba** geliyor. (I think he’s coming — not sure.)\n**…diye duydum.** (I heard that…): **Taşınıyor diye duydum.**\nReactions: **Gerçekten mi?** · **Yok artık!** (No way!) · **İnanmıyorum!** · **Hiç sanmam.** (I doubt it.)",
        "من اليقين إلى الشكّ:\n**Kesinlikle** geliyor. (سيأتي بالتأكيد.)\n**Herhalde** geliyor. / Geliyor**dur**. (أفترض أنه قادم — استنتاج منطقي.)\n**Galiba** geliyor. (أظنه قادمًا — لستُ متأكدًا.)\n**…diye duydum.** (سمعتُ أنّ…): **Taşınıyor diye duydum.**\nردود الفعل: **Gerçekten mi?** (حقًّا؟) · **Yok artık!** (مستحيل!) · **İnanmıyorum!** (لا أصدّق!) · **Hiç sanmam.** (لا أظن ذلك.)",
        "kesinlikle > herhalde / -DIr > galiba. Tepkiler: Gerçekten mi? Yok artık!",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l3-c1", skill: "grammar", tag: "evidential", prompt: L("Ali’s light is off. A logical guess:", "ضوء علي مطفأ. استنتاج منطقي:", "Ali'nin ışığı kapalı. Tahmin:"), options: [{ tr: "Herhalde uyuyordur." }, { tr: "Kesinlikle uyumadı." }, { tr: "Uyuyacağım." }], answer: 0, vocab: ["herhalde"], explain: L("herhalde + -DIr = a logical assumption: he must be sleeping.", "herhalde + ‎-DIr = افتراض منطقي: لا بدّ أنه نائم.", "Herhalde uyuyordur.") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b1l3-d1",
        skill: "speaking",
        tag: "evidential",
        lines: [
          { speaker: "Fatma", tr: "Duydun mu? Zeynep ile Emre nişanlanmış!", gloss: G("Did you hear? Zeynep and Emre got engaged!", "هل سمعتِ؟ يُقال إن زينب وأمره تخطّبا!") },
          { speaker: "Sen", tr: "Yok artık! Ne güzel bir sürpriz!", gloss: G("No way! What a lovely surprise!", "مستحيل! يا لها من مفاجأة جميلة!") },
          { speaker: "Fatma", tr: "Düğün yazın olacakmış.", gloss: G("Apparently the wedding will be in the summer.", "ويُقال إن العرس سيكون في الصيف.") },
        ],
        gap: 1,
        options: ["Yok artık! Ne güzel bir sürpriz!", "Evet, nişanlandım.", "Düğün dün oldu."],
        answer: 0,
        vocab: ["surpriz", "nisan"],
        explain: L("Good news → surprised, happy reaction: Yok artık! Ne güzel bir sürpriz!", "خبر سعيد ← ردّ فعل متفاجئ وسعيد: Yok artık! Ne güzel bir sürpriz!", "Yok artık!"),
      }),
    },
    {
      kind: "culture",
      emoji: "☕",
      title: L("Coffee, gossip and the evil eye", "القهوة والأحاديث والعين", "Kahve, sohbet ve nazar"),
      body: L(
        "Neighbourly visits (komşuluk) are a big part of Turkish life: tea in the afternoon, Turkish coffee, and lots of news. People often avoid boasting about good news “so that no evil eye touches it” — they say “Maşallah” and knock on wood (“tahtaya vur”). If you hear “Nazar değmesin!”, it means “May no evil eye touch it!”",
        "زيارات الجيران (komşuluk) جزء كبير من الحياة التركية: شاي العصر والقهوة التركية والكثير من الأخبار. وكثيرًا ما يتجنّب الناس التفاخر بالأخبار السعيدة «حتى لا تصيبها العين»، فيقولون «ما شاء الله» ويطرقون على الخشب («tahtaya vur»). وإذا سمعت «Nazar değmesin!» فمعناها «لا أصابتها العين!».",
        "Komşuluk, maşallah, nazar değmesin.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b1l3-r1", skill: "reading", tag: "evidential", prompt: P.read, passage: gossip, stimulus: { tr: "Fatma Hanım'a göre doktor neden çalışmıyor?" }, options: [{ gloss: G("He is ill.", "لأنه مريض.") }, { gloss: G("He is on holiday.", "لأنه في إجازة.") }, { gloss: G("He has retired.", "لأنه تقاعد.") }], answer: 0, explain: L("“…doktor hastaymış, bir haftadır çalışmıyormuş.”", "«…doktor hastaymış, bir haftadır çalışmıyormuş.»", "hastaymış") }) },
    { kind: "exercise", ex: choice({ id: "b1l3-r2", skill: "reading", tag: "evidential", prompt: P.read, passage: gossip, stimulus: { tr: "Yazar bu haberlerin hepsine inanıyor mu?" }, options: [{ gloss: G("Not completely — “probably not all true”.", "ليس تمامًا — «على الأرجح ليس كله صحيحًا».") }, { gloss: G("Yes, completely.", "نعم، تمامًا.") }, { gloss: G("He didn't hear them.", "لم يسمعها.") }], answer: 0, vocab: ["galiba", "gercek"], explain: L("“Galiba bunların hepsi gerçek değil.”", "«Galiba bunların hepsi gerçek değil.»", "galiba") }) },
    { kind: "exercise", ex: listenText("b1l3-l1", "Yarın okullar tatilmiş.", ["Yarın okullar tatilmiş.", "Yarın okullar tatil değil.", "Dün okullar tatildi."], L("tatilmiş = (they say) it’s a holiday.", "tatilmiş = (يقولون إنها) عطلة.", "tatilmiş"), "evidential") },
    { kind: "exercise", ex: translate({ id: "b1l3-t1", skill: "writing", tag: "evidential", source: G("Apparently the new teacher is Syrian.", "يُقال إن المعلّم الجديد سوري."), accept: ["Yeni öğretmen Suriyeliymiş", "Yeni öğretmen Suriyeli imiş"], explain: L("Suriyeli + y + miş.", "Suriyeli + y + miş.", "Yeni öğretmen Suriyeliymiş.") }) },
    { kind: "exercise", ex: arrange({ id: "b1l3-a1", skill: "writing", tag: "evidential", gloss: G("I don't believe this gossip.", "لا أصدّق هذه الإشاعة."), words: ["Bu", "dedikoduya", "inanmıyorum"], distractors: ["dedikoduyu"], vocab: ["dedikodu", "inanmak"], explain: L("inanmak takes -(y)A: dedikoduya inanmıyorum.", "inanmak يأخذ ‎-(y)A: dedikoduya inanmıyorum.", "Bu dedikoduya inanmıyorum.") }) },
    { kind: "exercise", ex: matchVocab("b1l3-m1", ["dugun", "nisan", "surpriz", "haber"], "emoji") },
    { kind: "exercise", ex: typeWord("galiba", "b1l3-tw") },
    { kind: "exercise", ex: speak("b1l3-speak", "Yeni bir iş bulmuşsun, tebrikler!", G("I hear you've found a new job — congratulations!", "سمعتُ أنك وجدت عملًا جديدًا، مبارك!"), ["haber"]) },
  ],
};
