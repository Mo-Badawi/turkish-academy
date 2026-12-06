/**
 * A2 · Unit 3 · Antalya — Getting around, home, plans.
 * Dative -(y)A and ablative -DAn with movement, the polite imperative,
 * position words (X'in üstünde…), and the future tense -(y)AcAk.
 */
import { L, G, P, ROLE, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ A2 · Lesson 7 · Directions & transport ═══════════════════ */

const toOldTown = {
  tr: "Mehmet havalimanından şehir merkezine gidiyor. Önce otobüse biniyor. Otobüs yaklaşık kırk dakika sürüyor. Mehmet İsmet Paşa durağında otobüsten iniyor. Sonra Kaleiçi'ne yürüyor: düz gidiyor, ikinci sokaktan sağa dönüyor. Otel saat kulesinin karşısında. Mehmet otelden çıkıp plaja gidiyor.",
  gloss: G(
    "Mehmet is going from the airport to the city centre. First he gets on the bus. The bus takes about forty minutes. Mehmet gets off the bus at the İsmet Paşa stop. Then he walks to Kaleiçi: he goes straight and turns right at the second street. The hotel is opposite the clock tower. Mehmet leaves the hotel and goes to the beach.",
    "يذهب محمد من المطار إلى وسط المدينة. أولًا يركب الحافلة. تستغرق الحافلة نحو أربعين دقيقة. ينزل محمد من الحافلة عند موقف عصمت باشا. ثم يمشي إلى قلعة إيتشي (المدينة القديمة): يمضي مستقيمًا ثم ينعطف يمينًا عند الشارع الثاني. الفندق مقابل برج الساعة. يخرج محمد من الفندق ويذهب إلى الشاطئ.",
  ),
};

export const directionsLesson: Lesson = {
  id: "a2-directions",
  unit: "a2-u3",
  order: 1,
  emoji: "🧭",
  title: L("Directions: To and From", "الاتجاهات: إلى ومن", "Yol Tarifi: -e ve -den"),
  subtitle: L("Plaja gidiyorum · Otobüsten iniyorum · Sağa dönün", "Plaja gidiyorum · Otobüsten iniyorum · Sağa dönün", "Yönelme ve ayrılma hâli"),
  objectives: [
    L("Say where to with -(y)A and where from with -DAn", "التعبير عن «إلى» بـ ‎-(y)A وعن «من» بـ ‎-DAn", "-(y)A ve -DAn"),
    L("Use transport: otobüse binmek, otobüsten inmek", "استخدام المواصلات: otobüse binmek وotobüsten inmek", "Ulaşım fiilleri"),
    L("Ask for and give directions with the polite imperative: düz gidin, sağa dönün", "السؤال عن الطريق ووصفه بصيغة الأمر المهذّبة: düz gidin وsağa dönün", "Kibar emir kipi"),
  ],
  vocab: ["sag", "sol", "duz", "donmek", "yakin", "uzak", "kose", "sokak", "cadde", "durak", "otobus", "tramvay", "taksi", "bilet", "havalimani", "istasyon", "karsi", "binmek", "inmek", "muze", "plaj"],
  grammar: ["dative", "ablative", "imperative"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🌊",
      title: L("Arriving in Antalya", "الوصول إلى أنطاليا", "Antalya'ya varış"),
      text: L(
        "Between the Taurus Mountains and the turquoise sea lies Antalya. Its old town, Kaleiçi, is a maze of narrow streets inside Roman and Ottoman walls. You’ve just landed — now you need to get from the airport to your hotel. Two suffixes will take you everywhere: -(y)A (to) and -DAn (from).",
        "بين جبال طوروس والبحر الفيروزي تقع أنطاليا. ومدينتها القديمة «قلعة إيتشي» متاهة من الأزقّة الضيقة داخل أسوار رومانية وعثمانية. لقد هبطت للتو، والآن عليك أن تصل من المطار إلى الفندق. لاحقتان ستأخذانك إلى كل مكان: ‎-(y)A (إلى) و‎-DAn (من).",
        "Antalya'dasın. -(y)A ve -DAn seni her yere götürür.",
      ),
    },
    { kind: "vocab", title: L("Getting around", "التنقّل", "Ulaşım"), items: ["otobus", "tramvay", "taksi", "durak", "bilet", "havalimani", "istasyon", "binmek", "inmek"] },
    {
      kind: "explain",
      title: L("To: the dative -(y)A", "إلى: حالة الاتجاه ‎-(y)A", "Yönelme hâli -(y)A"),
      body: L(
        "**-(y)A** (2-way: a/e) = to, towards: **okula** (to school), **eve** (home), **İstanbul'a**.\nAfter a vowel add **y**: **plaja**, **Antalya'ya**, **müzeye**. Hard consonants soften here too: **sokak → sokağa**.\nPronouns: **bana** (to me), **sana**, **ona**, **bize**, **size**, **onlara**.\nSome verbs always take the dative: **binmek** (get on): **otobüse biniyorum** · **bakmak** (look at): **bana bak**.",
        "**-(y)A** (توافق ثنائي: a/e) = إلى، نحو: **okula** (إلى المدرسة)، **eve** (إلى البيت)، **İstanbul'a**.\nوبعد الحركة أضف **y**: **plaja** و**Antalya'ya** و**müzeye**. وتلين الحروف القاسية هنا أيضًا: **sokak ← sokağa**.\nالضمائر: **bana** (إليّ/لي) و**sana** و**ona** و**bize** و**size** و**onlara**.\nوبعض الأفعال تأخذ حالة الاتجاه دائمًا: **binmek** (يركب): **otobüse biniyorum** · **bakmak** (ينظر إلى): **bana bak**.",
        "-(y)A: okula, eve, plaja, bana. binmek -e.",
      ),
      examples: [
        { tr: "Otobüse biniyorum.", gloss: G("I'm getting on the bus.", "أركب الحافلة."), parts: [{ t: "Otobüs", role: "root" }, { t: "e ", role: "suffix" }, { t: "biniyorum.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic uses prepositions before the noun: إلى البحر / من المطار. Turkish uses suffixes after it: deniz-e / havalimanı-ndan. And “ركب الحافلة” takes a direct object in Arabic, but binmek needs -e: otobüse binmek.", "العربية تستخدم حروف الجرّ قبل الاسم: إلى البحر / من المطار. والتركية تستخدم لواحق بعده: deniz-e / havalimanı-ndan. و«ركب الحافلةَ» يأخذ مفعولًا به في العربية، أما binmek فيحتاج ‎-e: otobüse binmek.", "Arapçada edat önde gelir."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l7-s1", skill: "grammar", tag: "dative", root: "müze", rootGloss: G("museum", "متحف"), target: G("to the museum", "إلى المتحف"), slots: [{ options: ["y", "—"], answer: "y", role: ROLE.buffer }, { options: ["e", "a"], answer: "e", role: ROLE.dat }], explain: L("Vowel ending → y; last vowel e → e: müzeye.", "تنتهي بحركة ← y، وآخر حركة e ← e: müzeye.", "müzeye") }) },
    { kind: "exercise", ex: fill({ id: "a2l7-f1", skill: "grammar", tag: "dative", sentence: "Yarın Antalya'___ gidiyoruz.", gloss: G("We're going to Antalya tomorrow.", "سنذهب إلى أنطاليا غدًا."), options: ["ya", "da", "dan"], answer: 0, explain: L("to → dative; Antalya ends in a vowel → -ya.", "إلى ← حالة الاتجاه؛ Antalya تنتهي بحركة ← ‎-ya.", "Antalya'ya") }) },
    {
      kind: "explain",
      title: L("From: the ablative -DAn", "من: حالة الابتداء ‎-DAn", "Ayrılma hâli -DAn"),
      body: L(
        "**-DAn** (d/t + a/e) = from, out of: **evden** (from home), **havalimanından**, **İstanbul'dan**, **otobüsten**.\nAfter a hard consonant (ç, f, h, k, p, s, ş, t) → **t**: **otobüsten**, **parktan**.\nVerbs of leaving take it: **inmek** (get off): **otobüsten iniyorum** · **çıkmak** (go out): **evden çıkıyorum**.\nIn directions it also means “via / at”: **ikinci sokaktan sağa dönün** = turn right at the second street.\nRemember the three “places”: **-DA** (in), **-(y)A** (to), **-DAn** (from).",
        "**-DAn** ‏(d/t + a/e) = من، خارجًا من: **evden** (من البيت) و**havalimanından** و**İstanbul'dan** و**otobüsten**.\nوبعد الحرف القاسي (ç وf وh وk وp وs وş وt) ← **t**: **otobüsten** و**parktan**.\nوتأخذها أفعال المغادرة: **inmek** (ينزل): **otobüsten iniyorum** · **çıkmak** (يخرج): **evden çıkıyorum**.\nوفي وصف الطريق تعني أيضًا «عبر / عند»: **ikinci sokaktan sağa dönün** = انعطفوا يمينًا عند الشارع الثاني.\nتذكّر «الأماكن» الثلاثة: **-DA** (في) و**-(y)A** (إلى) و**-DAn** (من).",
        "-DAn: evden, otobüsten. -DA / -(y)A / -DAn.",
      ),
      table: {
        head: [L("", "", ""), L("in / at -DA", "في ‎-DA", "-DA"), L("to -(y)A", "إلى ‎-(y)A", "-(y)A"), L("from -DAn", "من ‎-DAn", "-DAn")],
        rows: [
          ["ev", "evde", "eve", "evden"],
          ["okul", "okulda", "okula", "okuldan"],
          ["plaj", "plajda", "plaja", "plajdan"],
          ["otobüs", "otobüste", "otobüse", "otobüsten"],
          ["Antalya", "Antalya'da", "Antalya'ya", "Antalya'dan"],
          ["ben", "bende", "bana", "benden"],
        ],
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l7-s2", skill: "grammar", tag: "ablative", root: "park", rootGloss: G("park", "حديقة عامة"), target: G("from the park", "من الحديقة"), slots: [{ options: ["tan", "dan", "ten"], answer: "tan", role: ROLE.abl }], explain: L("k is hard → t; last vowel a → -tan: parktan.", "k حرف قاسٍ ← t، وآخر حركة a ← ‎-tan: parktan.", "parktan") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l7-c1",
        skill: "grammar",
        tag: "ablative",
        prompt: L("“I'm getting off the tram.”", "«أنزل من الترام.»", "“I'm getting off the tram.”"),
        options: [{ tr: "Tramvaydan iniyorum." }, { tr: "Tramvaya iniyorum." }, { tr: "Tramvayda iniyorum." }],
        answer: 0,
        vocab: ["tramvay", "inmek"],
        explain: L("inmek (get off) takes -DAn: tramvaydan.", "inmek (ينزل) يأخذ ‎-DAn: tramvaydan.", "tramvaydan iniyorum"),
      }),
    },
    {
      kind: "explain",
      title: L("Giving directions: the polite imperative", "وصف الطريق: صيغة الأمر المهذّبة", "Kibar emir: -(y)In"),
      body: L(
        "The bare stem is a friendly command: **gel!** (come!), **bak!** (look!). To a stranger, add **-(y)In** (4-way): **gelin, bakın, gidin, dönün, durun**.\n**Düz gidin.** = Go straight. · **Sağa dönün.** = Turn right. · **Sola dönün.** = Turn left.\n**İkinci sokaktan sağa dönün.** = Turn right at the second street.\nOrdinals: **birinci, ikinci, üçüncü, dördüncü** (first, second, third, fourth).\nTo ask: **Affedersiniz, müze nerede?** · **Plaja nasıl gidebilirim?** (How can I get to the beach?) · **Yakın mı?**",
        "الجذر وحده أمر ودّي: **gel!** (تعال!) و**bak!** (انظر!). ومع الغريب أضف **-(y)In** (توافق رباعي): **gelin وbakın وgidin وdönün وdurun**.\n**Düz gidin.** = امشوا مستقيمًا. · **Sağa dönün.** = انعطفوا يمينًا. · **Sola dönün.** = انعطفوا يسارًا.\n**İkinci sokaktan sağa dönün.** = انعطفوا يمينًا عند الشارع الثاني.\nالأعداد الترتيبية: **birinci وikinci وüçüncü وdördüncü** (الأول والثاني والثالث والرابع).\nوللسؤال: **Affedersiniz, müze nerede?** · **Plaja nasıl gidebilirim?** (كيف أذهب إلى الشاطئ؟) · **Yakın mı?**",
        "Emir: gel / gelin. Düz gidin, sağa dönün.",
      ),
      compare: {
        ar: L("Like the Arabic polite plural «تفضّلوا، اذهبوا»: Turks use the -(y)In form (plural/polite) with strangers, even talking to one person.", "مثل صيغة الجمع المهذّبة في العربية «تفضّلوا»: يستخدم الأتراك صيغة ‎-(y)In (الجمع/الاحترام) مع الغرباء حتى لو كان المخاطَب شخصًا واحدًا.", "Kibar çoğul."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l7-s3", skill: "grammar", tag: "imperative", root: "dön", rootGloss: G("turn", "ينعطف"), target: G("turn! (polite)", "انعطفوا! (بأدب)"), slots: [{ options: ["ün", "in", "un"], answer: "ün", role: ROLE.imperative }], explain: L("Last vowel ö → ü: dönün.", "آخر حركة ö ← ü: dönün.", "dönün") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l7-d1",
        skill: "speaking",
        tag: "imperative",
        lines: [
          { speaker: "Sen", tr: "Affedersiniz, müze nerede?", gloss: G("Excuse me, where is the museum?", "عفوًا، أين المتحف؟") },
          { speaker: "Kadın", tr: "Düz gidin, ikinci sokaktan sola dönün.", gloss: G("Go straight, turn left at the second street.", "امشِ مستقيمًا، ثم انعطف يسارًا عند الشارع الثاني.") },
          { speaker: "Sen", tr: "Yakın mı?", gloss: G("Is it near?", "هل هو قريب؟") },
          { speaker: "Kadın", tr: "Evet, çok yakın. Beş dakika.", gloss: G("Yes, very near. Five minutes.", "نعم، قريب جدًّا. خمس دقائق.") },
        ],
        gap: 1,
        options: ["Düz gidin, ikinci sokaktan sola dönün.", "Düz gidiyorum, ikinci sokakta sola.", "Müze sola dönüyor."],
        answer: 0,
        explain: L("Directions use the polite imperative: gidin, dönün.", "وصف الطريق يستخدم صيغة الأمر المهذّبة: gidin وdönün.", "gidin, dönün"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l7-r1", skill: "reading", tag: "ablative", prompt: P.read, passage: toOldTown, stimulus: { tr: "Mehmet nerede otobüsten iniyor?" }, options: [{ gloss: G("at the İsmet Paşa stop", "عند موقف عصمت باشا") }, { gloss: G("at the airport", "في المطار") }, { gloss: G("at the clock tower", "عند برج الساعة") }], answer: 0, explain: L("“İsmet Paşa durağında otobüsten iniyor.”", "«İsmet Paşa durağında otobüsten iniyor».", "İsmet Paşa durağında") }) },
    { kind: "exercise", ex: choice({ id: "a2l7-r2", skill: "reading", tag: "dative", prompt: P.read, passage: toOldTown, stimulus: { tr: "Otel nerede?" }, options: [{ gloss: G("opposite the clock tower", "مقابل برج الساعة") }, { gloss: G("next to the beach", "بجانب الشاطئ") }, { gloss: G("at the airport", "في المطار") }], answer: 0, explain: L("“Otel saat kulesinin karşısında.”", "«Otel saat kulesinin karşısında».", "karşısında") }) },
    { kind: "exercise", ex: listenText("a2l7-l1", "Üçüncü sokaktan sağa dönün.", ["Üçüncü sokaktan sağa dönün.", "İkinci sokaktan sağa dönün.", "Üçüncü sokaktan sola dönün."], L("üçüncü = third; sağa = to the right.", "üçüncü = الثالث؛ sağa = إلى اليمين.", "Üçüncü sokaktan sağa"), "imperative") },
    { kind: "exercise", ex: translate({ id: "a2l7-t1", skill: "writing", tag: "dative", source: G("How can I get to the beach?", "كيف يمكنني الذهاب إلى الشاطئ؟"), accept: ["Plaja nasıl gidebilirim", "Plaja nasıl giderim"], vocab: ["plaj", "nasil"], explain: L("plaj + a (to) + nasıl + gidebilirim (can I go).", "plaj + a (إلى) + nasıl + gidebilirim (يمكنني الذهاب).", "Plaja nasıl gidebilirim?") }) },
    { kind: "exercise", ex: arrange({ id: "a2l7-a1", skill: "writing", tag: "dative", gloss: G("I'm going from the hotel to the airport.", "أذهب من الفندق إلى المطار."), words: ["Otelden", "havalimanına", "gidiyorum"], distractors: ["havalimanında"], explain: L("from → -DAn (otelden), to → -(y)A (havalimanına).", "من ← ‎-DAn (otelden)، إلى ← ‎-(y)A (havalimanına).", "Otelden havalimanına gidiyorum.") }) },
    { kind: "exercise", ex: matchVocab("a2l7-m1", ["sag", "sol", "yakin", "uzak"]) },
    { kind: "exercise", ex: pictureChoice("tramvay", ["otobus", "taksi", "bilet"], "a2l7-pc") },
    { kind: "exercise", ex: speak("a2l7-speak", "Affedersiniz, otobüs durağı nerede?", G("Excuse me, where is the bus stop?", "عفوًا، أين موقف الحافلة؟"), ["affedersiniz", "durak"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 8 · My home ═══════════════════ */

const flatAd = {
  tr: "Kiralık daire: Lara'da, denize yakın, 2+1. Dairede iki yatak odası, bir salon, bir mutfak ve bir banyo var. Daire üçüncü katta. Salonun büyük bir penceresi ve balkonu var. Mutfakta buzdolabı ve fırın var. Binanın önünde bir park, arkasında bir market var. Kira ayda on beş bin lira.",
  gloss: G(
    "Flat for rent: in Lara, near the sea, 2+1. The flat has two bedrooms, a living room, a kitchen and a bathroom. The flat is on the third floor. The living room has a big window and a balcony. In the kitchen there is a fridge and an oven. In front of the building there is a park, behind it a supermarket. The rent is fifteen thousand lira a month.",
    "شقة للإيجار: في لارا، قريبة من البحر، 2+1. في الشقة غرفتا نوم وصالون ومطبخ وحمّام. الشقة في الطابق الثالث. للصالون نافذة كبيرة وشرفة. في المطبخ ثلاجة وفرن. أمام البناية حديقة وخلفها سوبرماركت. الإيجار خمسة عشر ألف ليرة شهريًّا.",
  ),
};

export const homeLesson: Lesson = {
  id: "a2-home",
  unit: "a2-u3",
  order: 2,
  emoji: "🏠",
  title: L("My Home: Where Is It?", "بيتي: أين هو؟", "Evim: Nerede?"),
  subtitle: L("masanın üstünde · kapının arkasında · 2+1", "masanın üstünde · kapının arkasında · 2+1", "Yer bildiren kelimeler"),
  objectives: [
    L("Name rooms and furniture", "تسمية الغرف والأثاث", "Odalar ve eşyalar"),
    L("Say where things are: masanın üstünde, evin önünde", "التعبير عن أماكن الأشياء: masanın üstünde وevin önünde", "X'in üstünde/altında/yanında"),
    L("Read a flat advert (2+1, kat, kira)", "قراءة إعلان شقة (2+1، الطابق، الإيجار)", "Kiralık ilanı okumak"),
  ],
  vocab: ["ust", "alt", "yan", "ic", "on-front", "arka", "mutfak", "banyo", "yatak", "salon", "dolap", "koltuk", "hali", "pencere", "buzdolabi", "lamba", "bahce", "kira", "kat"],
  grammar: ["position"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🌴",
      title: L("Looking for a flat in Antalya", "البحث عن شقة في أنطاليا", "Antalya'da ev aramak"),
      text: L(
        "Mehmet has found a job in Antalya and is looking for a flat near the sea. The estate agent shows him around. Where is the kitchen? What is next to the window? Today you’ll describe a home — and position words that use the genitive + possessive pattern you learned in Bursa.",
        "وجد محمد عملًا في أنطاليا ويبحث عن شقة قرب البحر. يريه الوكيل العقاري الشقة. أين المطبخ؟ ماذا يوجد بجانب النافذة؟ اليوم ستصف بيتًا وتتعلم كلمات المكان التي تستخدم نمط الإضافة + الملكية الذي تعلمته في بورصة.",
        "Bugün evi anlatıyoruz.",
      ),
    },
    { kind: "vocab", title: L("Rooms", "الغرف", "Odalar"), items: ["mutfak", "banyo", "salon", "yatak", "bahce", "kat", "kira"] },
    { kind: "vocab", title: L("Furniture", "الأثاث", "Eşyalar"), items: ["dolap", "koltuk", "hali", "pencere", "buzdolabi", "lamba"] },
    {
      kind: "explain",
      title: L("On, under, next to, in…", "فوق، تحت، بجانب، في…", "üstünde, altında, yanında…"),
      body: L(
        "Position words are nouns, so they use the pattern **X'in Y-si-nde** (“at X’s top”):\n**masanın üstünde** = on the table · **masanın altında** = under the table\n**kapının yanında** = next to the door · **dolabın içinde** = inside the wardrobe\n**evin önünde** = in front of the house · **evin arkasında** = behind the house\nNote the buffer **n** before the case: **üst-ü-n-de**. Change **-de** to **-e** for movement: **masanın altına koy** = put it under the table.",
        "كلمات المكان أسماء، لذلك تستخدم نمط **X'in Y-si-nde** («في أعلى X»):\n**masanın üstünde** = على الطاولة · **masanın altında** = تحت الطاولة\n**kapının yanında** = بجانب الباب · **dolabın içinde** = داخل الخزانة\n**evin önünde** = أمام البيت · **evin arkasında** = خلف البيت\nلاحظ حرف الوصل **n** قبل لاحقة الحالة: **üst-ü-n-de**. وغيّر **-de** إلى **-e** للحركة: **masanın altına koy** = ضعه تحت الطاولة.",
        "X'in üstünde, altında, yanında, içinde, önünde, arkasında.",
      ),
      table: {
        head: [L("Word", "الكلمة", "Kelime"), L("Meaning", "المعنى", "Anlam"), L("Example", "مثال", "Örnek")],
        rows: [
          ["üst", "on / above · فوق", "masanın üstünde"],
          ["alt", "under · تحت", "masanın altında"],
          ["yan", "next to · بجانب", "kapının yanında"],
          ["iç", "inside · داخل", "dolabın içinde"],
          ["ön", "in front of · أمام", "evin önünde"],
          ["arka", "behind · خلف", "evin arkasında"],
          ["karşı", "opposite · مقابل", "parkın karşısında"],
        ],
      },
      compare: {
        ar: L("Arabic does the same with ظروف المكان in إضافة: فوقَ الطاولة، أمامَ البيت. Turkish reverses the order and adds suffixes: masanın üstünde (“table’s top-its-at”).", "العربية تفعل الشيء نفسه بظروف المكان في الإضافة: فوقَ الطاولة، أمامَ البيت. والتركية تعكس الترتيب وتضيف لواحق: masanın üstünde («الطاولةِ فوقِها-في»).", "Arapçadaki zarf + izafet."),
      },
    },
    { kind: "exercise", ex: fill({ id: "a2l8-f1", skill: "grammar", tag: "position", sentence: "Kedi masanın ___ uyuyor.", gloss: G("The cat is sleeping under the table.", "القطة نائمة تحت الطاولة."), options: ["altında", "altı", "alttan"], answer: 0, vocab: ["alt", "kedi"], explain: L("location → alt + ı + n + da: altında.", "المكان ← alt + ı + n + da: altında.", "altında") }) },
    { kind: "exercise", ex: suffix({ id: "a2l8-s1", skill: "grammar", tag: "position", root: "ön", rootGloss: G("front", "أمام"), target: G("(in) its front → in front of", "أمامه"), slots: [{ options: ["ü", "i", "u"], answer: "ü", role: ROLE.poss }, { options: ["n", "—"], answer: "n", role: ROLE.buffer }, { options: ["de", "da", "te"], answer: "de", role: ROLE.locative }], explain: L("ön + ü (its) + n (buffer) + de (at): önünde.", "ön + ü (ـه) + n (وصل) + de (في): önünde.", "önünde") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l8-c1",
        skill: "grammar",
        tag: "position",
        prompt: L("“The keys are in the bag.”", "«المفاتيح داخل الحقيبة.»", "“The keys are in the bag.”"),
        options: [{ tr: "Anahtarlar çantanın içinde." }, { tr: "Anahtarlar çanta içinde." }, { tr: "Anahtarlar çantanın için." }],
        answer: 0,
        vocab: ["anahtar", "canta", "ic"],
        explain: L("Owner + -(n)In + iç + i + n + de: çantanın içinde. (In speech, çantada is also fine.)", "المالك + ‎-(n)In + iç + i + n + de: çantanın içinde. (وفي الكلام يصحّ أيضًا çantada).", "çantanın içinde"),
      }),
    },
    { kind: "exercise", ex: pictureChoice("buzdolabi", ["dolap", "koltuk", "lamba"], "a2l8-pc") },
    {
      kind: "culture",
      emoji: "🏢",
      title: L("What does “2+1” mean?", "ماذا تعني «2+1»؟", "“2+1” ne demek?"),
      body: L(
        "Turkish flat adverts count rooms like this: **2+1** = two bedrooms + one living room (salon); **3+1** = three bedrooms + a salon. Kitchen and bathroom aren’t counted. You’ll also see **kat** (floor), **aidat** (monthly building fee), **depozito** (deposit) and **eşyalı** (furnished). Most Turks take off their shoes at the door — guests get slippers (terlik).",
        "تحسب إعلانات الشقق التركية الغرف هكذا: **2+1** = غرفتا نوم + صالون واحد؛ **3+1** = ثلاث غرف نوم + صالون. ولا يُحسب المطبخ والحمّام. وسترى أيضًا **kat** (الطابق) و**aidat** (رسوم البناية الشهرية) و**depozito** (التأمين) و**eşyalı** (مفروشة). ومعظم الأتراك يخلعون أحذيتهم عند الباب، ويُعطى الضيوف خُفًّا (terlik).",
        "2+1 = iki oda bir salon.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "a2l8-r1", skill: "reading", tag: "position", prompt: P.read, passage: flatAd, stimulus: { tr: "Dairede kaç yatak odası var?" }, options: [{ tr: "iki" }, { tr: "bir" }, { tr: "üç" }], answer: 0, explain: L("2+1 → “iki yatak odası, bir salon”.", "2+1 ← «iki yatak odası, bir salon».", "iki") }) },
    { kind: "exercise", ex: choice({ id: "a2l8-r2", skill: "reading", tag: "position", prompt: P.read, passage: flatAd, stimulus: { tr: "Binanın arkasında ne var?" }, options: [{ tr: "bir market" }, { tr: "bir park" }, { tr: "deniz" }], answer: 0, explain: L("“…önünde bir park, arkasında bir market var.”", "«…önünde bir park, arkasında bir market var».", "market") }) },
    { kind: "exercise", ex: choice({ id: "a2l8-r3", skill: "reading", tag: "position", prompt: P.read, passage: flatAd, stimulus: { tr: "Daire kaçıncı katta?" }, options: [{ gloss: G("on the third floor", "في الطابق الثالث") }, { gloss: G("on the second floor", "في الطابق الثاني") }, { gloss: G("on the ground floor", "في الطابق الأرضي") }], answer: 0, explain: L("“Daire üçüncü katta.”", "«Daire üçüncü katta».", "üçüncü kat") }) },
    { kind: "exercise", ex: listenText("a2l8-l1", "Lamba koltuğun yanında.", ["Lamba koltuğun yanında.", "Lamba koltuğun üstünde.", "Lamba koltuğun arkasında."], L("yanında = next to it. (koltuk → koltuğun: k softens)", "yanında = بجانبه. (koltuk ← koltuğun: تلين k)", "yanında"), "position") },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l8-d1",
        skill: "speaking",
        tag: "position",
        lines: [
          { speaker: "Annem", tr: "Telefonum nerede?", gloss: G("Where's my phone?", "أين هاتفي؟") },
          { speaker: "Sen", tr: "Masanın üstünde, kitabın yanında.", gloss: G("On the table, next to the book.", "على الطاولة، بجانب الكتاب.") },
        ],
        gap: 1,
        options: ["Masanın üstünde, kitabın yanında.", "Masa üstü, kitap yan.", "Masada üstünde kitapta."],
        answer: 0,
        explain: L("X'in + position + -(n)DA, twice.", "X'in + كلمة المكان + ‎-(n)DA، مرتين.", "masanın üstünde, kitabın yanında"),
      }),
    },
    { kind: "exercise", ex: translate({ id: "a2l8-t1", skill: "writing", tag: "position", source: G("There is a garden behind the house.", "يوجد حديقة خلف البيت."), accept: ["Evin arkasında bir bahçe var", "Evin arkasında bahçe var"], vocab: ["ev", "arka", "bahce"], explain: L("Evin arkasında (behind the house) + bir bahçe var.", "Evin arkasında (خلف البيت) + bir bahçe var.", "Evin arkasında bir bahçe var.") }) },
    { kind: "exercise", ex: arrange({ id: "a2l8-a1", skill: "writing", tag: "position", gloss: G("The carpet is in front of the sofa.", "السجادة أمام الكنبة."), words: ["Halı", "koltuğun", "önünde"], distractors: ["koltuk"], explain: L("Halı + koltuğun önünde.", "Halı + koltuğun önünde.", "Halı koltuğun önünde.") }) },
    { kind: "exercise", ex: matchVocab("a2l8-m1", ["mutfak", "banyo", "pencere", "hali"], "emoji") },
    { kind: "exercise", ex: speak("a2l8-speak", "Evimin önünde büyük bir ağaç var.", G("There is a big tree in front of my house.", "أمام بيتي شجرة كبيرة."), ["ev", "agac", "on-front"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 9 · Plans: the future ═══════════════════ */

const summerPlan = {
  tr: "Gelecek yaz Antalya'ya gideceğiz. Annem ve babam bir hafta otelde kalacaklar. Ben ve kardeşim her gün denizde yüzeceğiz. Bir gün Aspendos'a gideceğiz ve antik tiyatroyu göreceğiz. Babam Düden Şelalesi'ni ziyaret etmek istiyor. Hava çok sıcak olacak, o yüzden öğlen dışarı çıkmayacağız.",
  gloss: G(
    "Next summer we're going to go to Antalya. My mother and father will stay at a hotel for a week. My sibling and I will swim in the sea every day. One day we'll go to Aspendos and see the ancient theatre. My father wants to visit the Düden Waterfall. The weather will be very hot, so we won't go out at noon.",
    "في الصيف القادم سنذهب إلى أنطاليا. سيقيم أبي وأمي في الفندق أسبوعًا. سأسبح أنا وأخي في البحر كل يوم. وفي أحد الأيام سنذهب إلى أسبندوس ونرى المسرح الأثري. أبي يريد زيارة شلال دودن. سيكون الطقس حارًّا جدًّا، لذلك لن نخرج وقت الظهيرة.",
  ),
};

export const futureLesson: Lesson = {
  id: "a2-future",
  unit: "a2-u3",
  order: 3,
  emoji: "🗓️",
  title: L("Plans: The Future Tense", "الخطط: زمن المستقبل", "Planlar: Gelecek Zaman"),
  subtitle: L("gideceğim · yüzeceğiz · çıkmayacağız", "gideceğim · yüzeceğiz · çıkmayacağız", "-(y)AcAk"),
  objectives: [
    L("Form the future: -(y)AcAk + person (gideceğim, okuyacak)", "تصريف المستقبل: ‎-(y)AcAk + الضمير (gideceğim وokuyacak)", "Gelecek zaman çekimi"),
    L("Make negatives and questions: gitmeyeceğim · Gelecek misin?", "النفي والاستفهام: gitmeyeceğim · Gelecek misin?", "Olumsuz ve soru"),
    L("Talk about holidays, seasons and the weather", "الحديث عن العطلات والفصول والطقس", "Tatil, mevsim, hava"),
  ],
  vocab: ["tatil", "gelecek", "yaz", "kis", "ilkbahar", "sonbahar", "hava", "yagmur", "kar", "bavul", "ziyaret-etmek", "dinlenmek", "belki"],
  grammar: ["future"],
  xp: 45,
  steps: [
    {
      kind: "intro",
      scene: "🏛️",
      title: L("Summer plans on the Turquoise Coast", "خطط الصيف على الساحل الفيروزي", "Turkuaz Kıyı'da yaz planları"),
      text: L(
        "Antalya has 300 days of sun a year, a 2,000-year-old Roman theatre at Aspendos and waterfalls that fall straight into the sea. Families are making holiday plans. Today you’ll learn the future tense — the one with the famous -ecek/-acak sound.",
        "في أنطاليا 300 يوم مشمس في السنة، ومسرح روماني عمره ألفا عام في أسبندوس، وشلالات تصبّ مباشرة في البحر. والعائلات تضع خطط العطلة. اليوم ستتعلم زمن المستقبل، صاحب الصوت الشهير ‎-ecek/-acak.",
        "Bugün gelecek zamanı öğreniyoruz.",
      ),
    },
    { kind: "vocab", title: L("Seasons & weather", "الفصول والطقس", "Mevsimler ve hava"), items: ["yaz", "kis", "ilkbahar", "sonbahar", "hava", "yagmur", "kar"] },
    { kind: "vocab", title: L("Holidays", "العطلات", "Tatil"), items: ["tatil", "gelecek", "bavul", "ziyaret-etmek", "dinlenmek", "belki"] },
    {
      kind: "explain",
      title: L("Will: -(y)AcAk", "سـ / سوف: ‎-(y)AcAk", "Gelecek zaman: -(y)AcAk"),
      body: L(
        "Stem + **-(y)AcAk** (2-way: ecek/acak) + person ending:\n**gel → geleceğim** (I will come) · **yap → yapacağım** · **oku → okuyacağım** (buffer y after a vowel)\nBefore a vowel (ben, biz) the final **k softens to ğ**: **geleceğim, geleceğiz** — but **geleceksin, gelecek, gelecekler**.\nTwo verbs change their stem: **git → gideceğim**, **et → edeceğim**. And **ye → yiyeceğim**, **de → diyeceğim**.",
        "الجذر + **-(y)AcAk** (توافق ثنائي: ecek/acak) + لاحقة الضمير:\n**gel ← geleceğim** (سآتي) · **yap ← yapacağım** · **oku ← okuyacağım** (حرف الوصل y بعد الحركة)\nوقبل الحركة (ben وbiz) **تلين k الأخيرة فتصبح ğ**: **geleceğim وgeleceğiz**، لكن **geleceksin وgelecek وgelecekler**.\nوفعلان يتغيّر جذرهما: **git ← gideceğim** و**et ← edeceğim**. وكذلك **ye ← yiyeceğim** و**de ← diyeceğim**.",
        "Gelecek zaman: -(y)AcAk; ben/biz'de k → ğ.",
      ),
      table: {
        head: [L("Person", "الضمير", "Kişi"), L("gelmek", "gelmek", "gelmek"), L("yapmak", "yapmak", "yapmak"), L("okumak", "okumak", "okumak"), L("gitmek", "gitmek", "gitmek")],
        rows: [
          ["ben", "geleceğim", "yapacağım", "okuyacağım", "gideceğim"],
          ["sen", "geleceksin", "yapacaksın", "okuyacaksın", "gideceksin"],
          ["o", "gelecek", "yapacak", "okuyacak", "gidecek"],
          ["biz", "geleceğiz", "yapacağız", "okuyacağız", "gideceğiz"],
          ["siz", "geleceksiniz", "yapacaksınız", "okuyacaksınız", "gideceksiniz"],
          ["onlar", "gelecekler", "yapacaklar", "okuyacaklar", "gidecekler"],
        ],
      },
      compare: {
        ar: L("Arabic adds سـ / سوف before the present: سأذهب. Turkish adds -AcAk inside the verb: gid-eceğ-im. And in Turkish “gelecek” is also an adjective: gelecek yaz = next summer (“the coming summer”).", "العربية تضيف «سـ / سوف» قبل المضارع: سأذهب. والتركية تضيف ‎-AcAk داخل الفعل: gid-eceğ-im. وفي التركية «gelecek» صفة أيضًا: gelecek yaz = الصيف القادم.", "Arapçada سـ / سوف."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l9-s1", skill: "grammar", tag: "future", root: "yap", rootGloss: G("do / make", "يفعل"), target: G("I will do", "سأفعل"), slots: [{ options: ["acağ", "ecek", "acak"], answer: "acağ", role: ROLE.future }, { options: ["ım", "im", "sın"], answer: "ım", role: ROLE.person }], explain: L("a → -acak; before -ım the k softens: yapacağım.", "a ← ‎-acak، وقبل ‎-ım تلين k: yapacağım.", "yapacağım") }) },
    { kind: "exercise", ex: suffix({ id: "a2l9-s2", skill: "grammar", tag: "future", root: "oku", rootGloss: G("read", "يقرأ"), target: G("they will read", "سيقرؤون"), slots: [{ options: ["y", "—"], answer: "y", role: ROLE.buffer }, { options: ["acak", "acağ", "ecek"], answer: "acak", role: ROLE.future }, { options: ["lar", "ler", "ız"], answer: "lar", role: ROLE.person }], explain: L("Vowel stem → y; -acak; onlar → -lar (no softening before a consonant): okuyacaklar.", "جذر بحركة ← y، ثم ‎-acak، ثم onlar ← ‎-lar (لا تليين قبل الساكن): okuyacaklar.", "okuyacaklar") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l9-c1",
        skill: "grammar",
        tag: "future",
        prompt: L("gitmek — “we will go”", "gitmek — «سنذهب»", "gitmek → biz?"),
        options: [{ tr: "gideceğiz" }, { tr: "gitceğiz" }, { tr: "gideceksiz" }],
        answer: 0,
        vocab: ["gitmek"],
        explain: L("git → gid before a vowel; -eceğ + iz: gideceğiz.", "git ← gid قبل الحركة؛ ‎-eceğ + iz: gideceğiz.", "gideceğiz"),
      }),
    },
    {
      kind: "explain",
      title: L("Won't, and questions", "النفي والاستفهام", "Olumsuz ve soru"),
      body: L(
        "Negative: stem + **-mA** + **-yAcAk**: **gelmeyeceğim** (I won’t come), **yapmayacak**, **çıkmayacağız**.\nQuestion: **mi** after the -AcAk form, then the person ending: **Gelecek misin?** (Will you come?) · **Yapacak mıyız?** · **Gelecek mi?**\n**belki** = maybe: **Belki yarın yağmur yağacak.**",
        "النفي: الجذر + **-mA** + **-yAcAk**: **gelmeyeceğim** (لن آتي) و**yapmayacak** و**çıkmayacağız**.\nالاستفهام: **mi** بعد صيغة ‎-AcAk ثم لاحقة الضمير: **Gelecek misin?** (هل ستأتي؟) · **Yapacak mıyız?** · **Gelecek mi?**\n**belki** = ربما: **Belki yarın yağmur yağacak.**",
        "Olumsuz: -mAyAcAk. Soru: gelecek misin?",
      ),
    },
    { kind: "exercise", ex: fill({ id: "a2l9-f1", skill: "grammar", tag: "future", sentence: "Yarın okula ___ , çünkü hastayım.", gloss: G("I won't go to school tomorrow because I'm ill.", "لن أذهب إلى المدرسة غدًا لأنني مريض."), options: ["gitmeyeceğim", "gitmiyorum yarın", "gideceğim"], answer: 0, explain: L("Negative future: git + me + yeceğ + im.", "نفي المستقبل: git + me + yeceğ + im.", "gitmeyeceğim") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l9-d1",
        skill: "speaking",
        tag: "future",
        lines: [
          { speaker: "Deniz", tr: "Bu yaz tatile gidecek misin?", gloss: G("Will you go on holiday this summer?", "هل ستذهب في عطلة هذا الصيف؟") },
          { speaker: "Sen", tr: "Evet, Antalya'ya gideceğim.", gloss: G("Yes, I'll go to Antalya.", "نعم، سأذهب إلى أنطاليا.") },
          { speaker: "Deniz", tr: "Ne kadar kalacaksın?", gloss: G("How long will you stay?", "كم ستبقى؟") },
          { speaker: "Sen", tr: "Belki bir hafta.", gloss: G("Maybe a week.", "ربما أسبوعًا.") },
        ],
        gap: 1,
        options: ["Evet, Antalya'ya gideceğim.", "Evet, Antalya'da gidiyordum.", "Evet, Antalya'ya gidecek misin."],
        answer: 0,
        explain: L("Answer in the future, about yourself: gideceğim; to Antalya → Antalya'ya.", "أجب بالمستقبل عن نفسك: gideceğim؛ إلى أنطاليا ← Antalya'ya.", "Antalya'ya gideceğim"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l9-r1", skill: "reading", tag: "future", prompt: P.read, passage: summerPlan, stimulus: { tr: "Aspendos'ta ne görecekler?" }, options: [{ gloss: G("the ancient theatre", "المسرح الأثري") }, { gloss: G("a waterfall", "شلالًا") }, { gloss: G("the sea", "البحر") }], answer: 0, explain: L("“…Aspendos'a gideceğiz ve antik tiyatroyu göreceğiz.”", "«…Aspendos'a gideceğiz ve antik tiyatroyu göreceğiz».", "antik tiyatro") }) },
    { kind: "exercise", ex: choice({ id: "a2l9-r2", skill: "reading", tag: "future", prompt: P.read, passage: summerPlan, stimulus: { tr: "Neden öğlen dışarı çıkmayacaklar?" }, options: [{ gloss: G("It will be very hot.", "لأن الطقس سيكون حارًّا جدًّا.") }, { gloss: G("It will rain.", "لأنها ستمطر.") }, { gloss: G("They will be tired.", "لأنهم سيكونون متعبين.") }], answer: 0, explain: L("“Hava çok sıcak olacak, o yüzden…”", "«Hava çok sıcak olacak, o yüzden…»", "sıcak") }) },
    { kind: "exercise", ex: listenText("a2l9-l1", "Yarın kar yağacak mı?", ["Yarın kar yağacak mı?", "Yarın yağmur yağacak mı?", "Yarın kar yağıyor mu?"], L("kar = snow; yağacak mı = will it fall?", "kar = ثلج؛ yağacak mı = هل سيتساقط؟", "kar yağacak mı"), "future") },
    { kind: "exercise", ex: translate({ id: "a2l9-t1", skill: "writing", tag: "future", source: G("We will visit my grandfather.", "سنزور جدّي."), accept: ["Dedemi ziyaret edeceğiz", "Biz dedemi ziyaret edeceğiz"], vocab: ["dede", "ziyaret-etmek"], explain: L("dede + m (my) + i (object); ziyaret et → ed-eceğ-iz.", "dede + m (ـي) + i (مفعول به)؛ ziyaret et ← ed-eceğ-iz.", "Dedemi ziyaret edeceğiz.") }) },
    { kind: "exercise", ex: arrange({ id: "a2l9-a1", skill: "writing", tag: "future", gloss: G("Maybe it will rain tomorrow.", "ربما تمطر غدًا."), words: ["Belki", "yarın", "yağmur", "yağacak"], distractors: ["yağıyor"], explain: L("Belki + time + subject + future verb.", "Belki + الزمان + الفاعل + الفعل المستقبل.", "Belki yarın yağmur yağacak.") }) },
    { kind: "exercise", ex: matchVocab("a2l9-m1", ["yaz", "kis", "yagmur", "kar"], "emoji") },
    { kind: "exercise", ex: typeWord("tatil", "a2l9-tw") },
    { kind: "exercise", ex: speak("a2l9-speak", "Gelecek yaz Türkiye'ye geleceğim.", G("I will come to Turkey next summer.", "سآتي إلى تركيا الصيف القادم."), ["gelecek", "yaz", "gelmek"]) },
  ],
};
