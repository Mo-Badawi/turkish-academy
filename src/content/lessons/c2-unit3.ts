/**
 * C2 · Unit 3 · Kars — Variation and form.
 * Regional dialects vs. the standard language, advanced morphology (long
 * suffix chains, -DIkçA, -mAksIzIn, -(y)AsIyA, -mAzlIk), and the rhetoric
 * of the media (headline grammar, euphemism, bias, attribution).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ C2 · Lesson 7 · Dialects of Türkiye ═══════════════════ */

const asik = {
  tr: "Kars'ın bir kahvehanesinde akşam olunca âşıklar sazlarını alıp atışmaya başlar. Dinleyiciler arasında hem yerel halk hem de Azerbaycan'dan gelen misafirler vardır; çünkü Kars ağzı, Azerbaycan Türkçesine oldukça yakındır. Örneğin buralarda “gidiyorum” yerine “gedirem”, “ne yapıyorsun” yerine “neynirsen” dendiğini duyabilirsiniz. Âşık Şenlik gibi büyük ustaların türküleri hâlâ bu ağızla söylenir. Dil uzmanlarına göre yöresel ağızlar ölçünlü dilin düşmanı değil, zenginliğidir; ne var ki televizyon nedeniyle gençler arasında hızla kaybolmaktadır.",
  gloss: G(
    "In a Kars teahouse, when evening comes, the minstrels take up their saz and begin their verse duels. Among the listeners are both locals and guests from Azerbaijan, because the Kars dialect is quite close to Azerbaijani. For example, around here you may hear “gedirem” instead of “gidiyorum” (I'm going) and “neynirsen” instead of “ne yapıyorsun” (what are you doing). The songs of great masters like Âşık Şenlik are still sung in this dialect. According to linguists, regional dialects are not the enemy of the standard language but its wealth; however, because of television they are rapidly disappearing among the young.",
    "في أحد مقاهي قارص، حين يحلّ المساء، يأخذ الشعراء الشعبيون (العشّاق) سازاتهم ويبدؤون المساجلة. وبين السامعين أهل البلد وضيوف من أذربيجان، لأن لهجة قارص قريبة جدًّا من التركية الأذربيجانية. فقد تسمع هنا مثلًا «gedirem» بدل «gidiyorum» (أنا ذاهب)، و«neynirsen» بدل «ne yapıyorsun» (ماذا تفعل). وما زالت أغاني كبار الأساتذة مثل العاشق شنليك تُغنّى بهذه اللهجة. ويرى اللغويون أن اللهجات المحلّية ليست عدوّة اللغة المعيارية بل ثروتها، غير أنها تختفي بسرعة بين الشباب بسبب التلفزيون.",
  ),
};

export const dialectsLesson: Lesson = {
  id: "c2-dialects",
  unit: "c2-u3",
  order: 1,
  emoji: "🗺️",
  title: L("Dialects of Türkiye", "لهجات تركيا", "Türkiye'nin ağızları"),
  subtitle: L("ağız · şive · lehçe · Black Sea, East, Aegean · Azerbaijani", "ağız · şive · lehçe · البحر الأسود والشرق وإيجه · الأذربيجانية", "Yöresel ağızlar ve lehçeler"),
  objectives: [
    L("Distinguish ağız (local dialect), şive (accent) and lehçe (Turkic language)", "التمييز بين ağız (لهجة محلّية) وşive (لكنة) وlehçe (لغة تركية شقيقة)", "Ağız, şive, lehçe"),
    L("Recognise typical features of three regional dialects", "التعرّف على السمات المميّزة لثلاث لهجات إقليمية", "Bölgesel özellikler"),
    L("Convert dialect forms into standard Turkish", "تحويل صيغ اللهجات إلى التركية المعيارية", "Ölçünlü dile çevirmek"),
  ],
  vocab: ["yoresel-agiz", "sive", "lehce", "yore", "olcunlu-dil", "asik", "saz", "kaz", "kasar", "harabe"],
  grammar: ["dialects"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "🏔️",
      title: L("Kars: at the edge of the Turkic world", "قارص: على حافّة العالم التركي", "Türk dünyasının kapısı Kars"),
      text: L(
        "Kars sits near the Georgian and Armenian borders, with snowy winters, Russian-era stone buildings, the medieval ruins of Ani and a rich minstrel tradition. Its speech sounds different from Istanbul — and much closer to Azerbaijani. Every Turkish region has such a dialect; at C2 you should understand the main features and switch smoothly to the standard.",
        "تقع قارص قرب حدود جورجيا وأرمينيا، بشتائها المثلج ومبانيها الحجرية من العهد الروسي وأطلال آني الوسيطة وتقاليد الشعراء الشعبيين الغنية. ولكلامها جرس يختلف عن إسطنبول، وهو أقرب كثيرًا إلى الأذربيجانية. ولكل منطقة تركية لهجة كهذه، وفي C2 ينبغي أن تفهم سماتها الرئيسية وأن تنتقل بسلاسة إلى المعيار.",
        "Kars: Ani, âşıklar, Azerbaycan Türkçesine yakın ağız.",
      ),
    },
    { kind: "vocab", title: L("Language and region", "اللغة والمنطقة", "Dil ve yöre"), items: ["yoresel-agiz", "sive", "lehce", "yore", "olcunlu-dil", "asik", "saz", "kaz", "kasar", "harabe"] },
    {
      kind: "explain",
      title: L("Three regions, three sounds", "ثلاث مناطق وثلاثة أجراس", "Üç bölge, üç ses"),
      body: L(
        "**Black Sea (Karadeniz):** vowel shifts and short forms: **geliyrum** (geliyorum) · **ha uşağum** (hey kid) · mixing up **ö/o** and **ü/u**: **köpek → kopek** · famous for speed and humour.\n**East (Kars, Erzurum):** close to Azerbaijani: **-(I)rAm** for -iyorum: **gedirem** (gidiyorum) · **men** (ben) · **neynirsen** (ne yapıyorsun) · **gız** (kız) with k → g.\n**Aegean (Ege):** **-(y)Iyon / -cAz:** **gelecez** (geleceğiz) · the address **gari** (well then) · drawn-out vowels.\n**Common to many dialects:** dropped **ğ** (dağ → daa), k → g at word start (gız, gardaş = kardeş), the old **ñ** sound (nasal n) in the East.\nThe standard (**ölçünlü dil**) is based on educated Istanbul speech — and that is what you write.",
        "**البحر الأسود (Karadeniz):** تبدّل الحركات والصيغ القصيرة: **geliyrum** (geliyorum) · **ha uşağum** (يا ولد) · الخلط بين **ö/o** و**ü/u**: **köpek ← kopek** · مشهورة بالسرعة والفكاهة.\n**الشرق (قارص وأرضروم):** قريبة من الأذربيجانية: **-(I)rAm** بدل ‎-iyorum: **gedirem** (gidiyorum) · **men** (ben) · **neynirsen** (ne yapıyorsun) · **gız** (kız) بتحوّل k إلى g.\n**إيجه (Ege):** **-(y)Iyon / -cAz:** **gelecez** (geleceğiz) · كلمة النداء **gari** (طيّب إذن) · مدّ الحركات.\n**سمات مشتركة بين لهجات كثيرة:** سقوط **ğ** (dağ ← daa)، وتحوّل k إلى g في أوّل الكلمة (gız وgardaş = kardeş)، وصوت **ñ** الأنفي القديم في الشرق.\nأما المعيار (**ölçünlü dil**) فيقوم على كلام المتعلّمين في إسطنبول، وهو ما تكتب به.",
        "Karadeniz: geliyrum; Doğu: gedirem, men; Ege: gelecez, gari.",
      ),
      table: {
        head: [L("Standard", "المعيار", "Ölçünlü"), L("Black Sea", "البحر الأسود", "Karadeniz"), L("East / Kars", "الشرق / قارص", "Doğu / Kars"), L("Aegean", "إيجه", "Ege")],
        rows: [
          ["geliyorum", "geliyrum", "gelirem", "geliyom"],
          ["kardeş", "kardaş", "gardaş", "gardaş"],
          ["ben", "ben", "men", "ben"],
          ["geleceğiz", "gelecegiz", "geleceyik", "gelecez"],
        ],
      },
      compare: {
        ar: L("Like Arabic dialects around the fuṣḥā, Turkish dialects live beside the standard: a speaker from Kars on TV switches to İstanbul Türkçesi just as a Moroccan presenter switches to MSA.", "كما تعيش اللهجات العربية إلى جانب الفصحى، تعيش اللهجات التركية إلى جانب المعيار: فالمتكلّم القارصي في التلفزيون ينتقل إلى تركية إسطنبول كما ينتقل المذيع المغربي إلى الفصحى.", "Arapça lehçeler gibi."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l7-c1", skill: "listening", tag: "dialects", prompt: L("In Kars you hear “Men bazara gedirem.” In standard Turkish:", "تسمع في قارص «Men bazara gedirem.» بالتركية المعيارية:", "Ölçünlü Türkçesi:"), options: [{ tr: "Ben pazara gidiyorum." }, { tr: "Ben pazardan geldim." }, { tr: "Biz pazara gideceğiz." }], answer: 0, vocab: ["yoresel-agiz"], explain: L("men = ben; gedirem = gidiyorum.", "men = ben؛ gedirem = gidiyorum.", "gidiyorum") }) },
    { kind: "exercise", ex: fill({ id: "c2l7-f1", skill: "vocabulary", tag: "dialects", sentence: "Kazakça ve Özbekçe, Türkiye Türkçesinin akrabası olan Türk ___ .", gloss: G("Kazakh and Uzbek are Turkic languages related to Turkish of Türkiye.", "القازاقية والأوزبكية لغتان تركيّتان شقيقتان لتركية تركيا."), options: ["lehçeleridir", "şiveleridir", "ağızlarıdır"], answer: 0, vocab: ["lehce"], explain: L("Related Turkic languages = lehçe.", "اللغات التركية الشقيقة = lehçe.", "lehçe") }) },
    { kind: "exercise", ex: choice({ id: "c2l7-c2", skill: "vocabulary", tag: "dialects", prompt: L("Someone from Izmir speaks standard Turkish with a slightly Aegean melody. This melody is his…", "شخص من إزمير يتكلّم التركية المعيارية بنغمة إيجية خفيفة. هذه النغمة هي…", "Bu ezgi onun…"), options: [{ tr: "şivesi" }, { tr: "lehçesi" }, { tr: "harabesi" }], answer: 0, vocab: ["sive"], explain: L("şive = accent.", "şive = اللكنة.", "şive") }) },
    {
      kind: "explain",
      title: L("Turkish among the Turkic languages", "التركية بين اللغات التركية", "Türk lehçeleri arasında Türkçe"),
      body: L(
        "Turkish of Türkiye is one of about 40 **Turkic languages** (Türk lehçeleri), spoken from the Balkans to Siberia by 200 million people:\n• **Oghuz** group (closest): **Azerbaijani, Turkmen, Gagauz** — Turks understand much of Azerbaijani\n• **Kipchak:** Kazakh, Kyrgyz, Tatar · **Karluk:** Uzbek, Uyghur · **Siberian:** Yakut (Sakha)\nCompare **“I am coming”**: Türkiye **Geliyorum** · Azerbaijani **Gəlirəm** · Turkmen **Gelýärin** · Uzbek **Kelyapman** · Kazakh **Kele jatırmın**\nShared core: vowel harmony, agglutination, SOV order — so your Turkish is a key to a whole family.",
        "تركية تركيا واحدة من نحو 40 **لغة تركية** (Türk lehçeleri) يتحدّثها 200 مليون إنسان من البلقان إلى سيبيريا:\n• مجموعة **الأوغوز** (الأقرب): **الأذربيجانية والتركمانية والغاغاوزية** — يفهم الأتراك كثيرًا من الأذربيجانية\n• **القبجاق:** القازاقية والقيرغيزية والتتارية · **القارلوق:** الأوزبكية والأويغورية · **السيبيرية:** الياقوتية (ساخا)\nقارن **«أنا آتٍ»**: تركيا **Geliyorum** · الأذربيجانية **Gəlirəm** · التركمانية **Gelýärin** · الأوزبكية **Kelyapman** · القازاقية **Kele jatırmın**\nالنواة المشتركة: التوافق الصوتي والإلصاق وترتيب الفاعل–المفعول–الفعل، فتركيتك مفتاح لعائلة كاملة.",
        "Oğuz grubu: Azerbaycan, Türkmen, Gagavuz; diğer Türk lehçeleri.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l7-c3", skill: "reading", tag: "dialects", prompt: L("Which Turkic language is closest to Turkish of Türkiye?", "أيّ لغة تركية أقرب إلى تركية تركيا؟", "Türkiye Türkçesine en yakın:"), options: [{ tr: "Azerbaycan Türkçesi" }, { tr: "Yakutça" }, { tr: "Kazakça" }], answer: 0, explain: L("Both belong to the Oghuz group.", "كلتاهما من مجموعة الأوغوز.", "Oğuz grubu") }) },
    { kind: "exercise", ex: fill({ id: "c2l7-f2", skill: "listening", tag: "dialects", sentence: "Egeli dedem “Yarın size ___ ,” dedi; yani “geleceğiz”.", gloss: G("My Aegean grandfather said, “We'll come to you tomorrow” — i.e. “geleceğiz”.", "قال جدّي الإيجي: «سنأتي إليكم غدًا» أي «geleceğiz»."), options: ["gelecez", "gedirem", "geliyrum"], answer: 0, explain: L("Aegean: -AcAğIz → -AcAz.", "إيجه: ‎-AcAğIz ← ‎-AcAz.", "gelecez") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l7-d1",
        skill: "speaking",
        tag: "dialects",
        lines: [
          { speaker: "Amca", tr: "A gardaş, haradan gelirsen?", gloss: G("Hey brother, where are you coming from? (Kars dialect)", "يا أخي، من أين أنت آتٍ؟ (لهجة قارص)") },
          { speaker: "Sen", tr: "Halep'ten geliyorum amca. Kars'ın ağzı çok hoşuma gitti, Azerbaycan Türkçesine benziyor.", gloss: G("I'm coming from Aleppo, uncle. I really like the Kars dialect; it resembles Azerbaijani.", "أنا آتٍ من حلب يا عمّ. أعجبتني لهجة قارص كثيرًا، فهي تشبه الأذربيجانية.") },
          { speaker: "Amca", tr: "Doğrudur, biz bir milletik, iki devletik!", gloss: G("That's right — we're one nation, two states!", "صحيح، نحن أمّة واحدة ودولتان!") },
        ],
        gap: 1,
        options: ["Halep'ten geliyorum amca. Kars'ın ağzı çok hoşuma gitti, Azerbaycan Türkçesine benziyor.", "Gardaş bir harabedir.", "Haradan geliyorum bilmirem."],
        answer: 0,
        vocab: ["yoresel-agiz"],
        explain: L("Understand haradan gelirsen = nereden geliyorsun; answer in standard Turkish.", "افهم haradan gelirsen = nereden geliyorsun، وأجب بالتركية المعيارية.", "nereden geliyorsun"),
      }),
    },
    {
      kind: "culture",
      emoji: "🪕",
      title: L("The âşık tradition", "تقليد العشّاق (الشعراء الشعبيين)", "Âşıklık geleneği"),
      body: L(
        "Âşıks are wandering poet-musicians who improvise verses on the saz. In an “atışma” two âşıks challenge each other in rhyme until one runs out of answers. Kars and Erzurum are famous centres; masters such as Âşık Şenlik, Murat Çobanoğlu and the blind Âşık Veysel became legends. UNESCO lists the âşıklık tradition as Intangible Cultural Heritage.",
        "العشّاق (âşık) شعراء موسيقيون جوّالون يرتجلون الأبيات على الساز. وفي «المساجلة» (atışma) يتحدّى عاشقان أحدهما الآخر بالقافية حتى ينفد ما عند أحدهما من أجوبة. وقارص وأرضروم مركزان شهيران، وقد صار أساتذة مثل العاشق شنليك ومراد جوبان أوغلو والعاشق ويسل الكفيف أساطير. وتُدرج اليونسكو تقليد العشّاق في التراث الثقافي غير المادّي.",
        "Âşık, saz, atışma; UNESCO somut olmayan miras.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l7-r1", skill: "reading", tag: "dialects", prompt: P.read, passage: asik, stimulus: { tr: "Kars ağzı neden Azerbaycanlı misafirlere tanıdık gelir?" }, options: [{ gloss: G("Because it is very close to Azerbaijani", "لأنها قريبة جدًّا من الأذربيجانية") }, { gloss: G("Because everyone speaks Russian", "لأن الجميع يتكلّم الروسية") }, { gloss: G("Because of television", "بسبب التلفزيون") }], answer: 0, vocab: ["yoresel-agiz"], explain: L("“…Kars ağzı, Azerbaycan Türkçesine oldukça yakındır.”", "«…Kars ağzı, Azerbaycan Türkçesine oldukça yakındır.»", "oldukça yakın") }) },
    { kind: "exercise", ex: choice({ id: "c2l7-r2", skill: "reading", tag: "dialects", prompt: P.read, passage: asik, stimulus: { tr: "Uzmanlara göre yöresel ağızlar nedir?" }, options: [{ gloss: G("A wealth of the standard language that is disappearing", "ثروة للّغة المعيارية آخذة في الاختفاء") }, { gloss: G("Mistakes to be corrected", "أخطاء يجب تصحيحها") }, { gloss: G("Spreading thanks to television", "تنتشر بفضل التلفزيون") }], answer: 0, vocab: ["olcunlu-dil"], explain: L("“…düşmanı değil, zenginliğidir; ne var ki … hızla kaybolmaktadır.”", "«…düşmanı değil, zenginliğidir; ne var ki … hızla kaybolmaktadır.»", "zenginlik") }) },
    { kind: "exercise", ex: listenText("c2l7-l1", "Haberlerde ölçünlü dil kullanılır, sokakta ise yöresel ağızlar duyulur.", ["Haberlerde ölçünlü dil kullanılır, sokakta ise yöresel ağızlar duyulur.", "Haberlerde yöresel ağız kullanılır, sokakta ise kimse konuşmaz.", "Sokakta yalnızca ölçünlü dil duyulur."], L("ölçünlü dil = standard language.", "ölçünlü dil = اللغة المعيارية.", "ölçünlü dil"), "dialects") },
    { kind: "exercise", ex: translate({ id: "c2l7-t1", skill: "writing", tag: "dialects", source: G("Standard Turkish for the Kars greeting “Neynirsen, gardaş?” (What are you doing, brother?)", "التركية المعيارية لتحيّة قارص «Neynirsen, gardaş?» (ماذا تفعل يا أخي؟)"), accept: ["Ne yapıyorsun kardeş", "Ne yapıyorsun kardeşim", "Ne yapıyorsun, kardeş", "Ne yapıyorsun, kardeşim", "Napıyorsun kardeşim"], explain: L("neynirsen = ne yapıyorsun; gardaş = kardeş.", "neynirsen = ne yapıyorsun؛ gardaş = kardeş.", "Ne yapıyorsun kardeş") }) },
    { kind: "exercise", ex: arrange({ id: "c2l7-a1", skill: "writing", tag: "dialects", gloss: G("The ruins of Ani are near Kars.", "أطلال آني قريبة من قارص."), words: ["Ani", "harabeleri", "Kars'a", "yakındır"], distractors: ["sazı"], vocab: ["harabe"], explain: L("-A yakın = near to.", "‎-A yakın = قريب من.", "Kars'a yakın") }) },
    { kind: "exercise", ex: matchVocab("c2l7-m1", ["asik", "saz", "kaz", "kasar"]) },
    { kind: "exercise", ex: pictureChoice("kaz", ["kasar", "saz", "harabe"], "c2l7-pc") },
    { kind: "exercise", ex: speak("c2l7-speak", "Kars ağzı Azerbaycan Türkçesine çok benziyor.", G("The Kars dialect is very similar to Azerbaijani.", "لهجة قارص تشبه الأذربيجانية كثيرًا."), ["yoresel-agiz"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 8 · Advanced morphology ═══════════════════ */

const morphText = {
  tr: "Türkçenin en dikkat çekici özelliği, eklerin birbiri ardına sıralanarak uzun ve anlamlı kelimeler oluşturmasıdır. Örneğin “sürdürülebilirlik” kelimesi, bir kökle beş ekin birleşmesinden doğar. Dil öğrenenler bu kelimeleri ilk gördüklerinde korkmaksızın onları parçalara ayırmalıdır; çünkü her ek tek bir görev üstlenir. Okudukça bu yapıları daha kolay çözdüğünüzü fark edeceksiniz. Hatta zamanla, Türklerin bile şaka yollu kullandığı “Çekoslovakyalılaştıramadıklarımızdanmışsınız” gibi kelimeleri de gülümseyerek okuyabileceksiniz.",
  gloss: G(
    "The most striking feature of Turkish is that suffixes line up one after another to form long, meaningful words. For example, the word “sürdürülebilirlik” (sustainability) is born from the union of a root with five suffixes. When learners first see such words they should break them into pieces without fear, because each suffix has a single job. The more you read, the more easily you will notice yourself decoding these structures. With time you will even be able to read with a smile words like “Çekoslovakyalılaştıramadıklarımızdanmışsınız”, which even Turks use jokingly.",
    "أبرز ما يميّز التركية أن اللواحق تصطفّ واحدة بعد أخرى فتكوّن كلمات طويلة ذات معنى. فكلمة «sürdürülebilirlik» (الاستدامة) مثلًا تولد من اتّحاد جذر بخمس لواحق. وينبغي للمتعلّمين حين يرون هذه الكلمات أوّل مرّة أن يفكّكوها دون خوف، لأن لكل لاحقة وظيفة واحدة. وكلّما قرأت أكثر لاحظت أنك تحلّ هذه البنى بسهولة أكبر. بل ستتمكّن مع الوقت من قراءة كلمات مثل «Çekoslovakyalılaştıramadıklarımızdanmışsınız» — التي يستعملها الأتراك أنفسهم مازحين — وأنت تبتسم.",
  ),
};

export const morphologyLesson: Lesson = {
  id: "c2-morphology",
  unit: "c2-u3",
  order: 2,
  emoji: "🧬",
  title: L("Words Built Like Trains", "كلمات مبنيّة كالقطارات", "Ek ek kurulan kelimeler"),
  subtitle: L("suffix chains · -DIkçA · -mAksIzIn · -(y)AsIyA · -mAzlIk", "سلاسل اللواحق · ‎-DIkçA · ‎-mAksIzIn · ‎-(y)AsIyA · ‎-mAzlIk", "Ek zincirleri ve ileri zarf-fiiller"),
  objectives: [
    L("Parse long suffix chains (root + voice + mood + tense + person)", "تحليل سلاسل اللواحق الطويلة (جذر + بناء + صيغة + زمن + ضمير)", "Ek zincirini çözmek"),
    L("Use -DIkçA (the more…), -mAksIzIn (without), -(y)AsIyA (to the point of)", "استعمال ‎-DIkçA (كلّما) و‎-mAksIzIn (دون) و‎-(y)AsIyA (حتى درجة)", "İleri zarf-fiiller"),
    L("Recognise the order of suffixes and build complex words", "معرفة ترتيب اللواحق وبناء كلمات مركّبة", "Ek sırası"),
  ],
  vocab: ["kacinilmaz", "vazgecilmez", "dayanilmaz", "anlasilmazlik", "surdurulebilir", "kisisellestirmek", "olaganustu", "bilirkisi", "uyusmazlik", "yeniden-yapilandirmak"],
  grammar: ["advanced-morphology"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "🚂",
      title: L("The Kars–Tbilisi railway", "سكّة حديد قارص–تبليسي", "Kars–Tiflis demiryolu"),
      text: L(
        "From Kars, the Baku–Tbilisi–Kars railway links Türkiye to the Caspian. Turkish words work like trains: a root is the locomotive and each suffix a carriage, coupled in a strict order. At C2 you can read any chain, however long — and build your own.",
        "من قارص تربط سكّة حديد باكو–تبليسي–قارص تركيا ببحر قزوين. والكلمات التركية تعمل كالقطارات: الجذر هو القاطرة وكل لاحقة عربة، تُوصَل بترتيب صارم. وفي C2 تستطيع قراءة أيّ سلسلة مهما طالت، وبناء سلاسلك الخاصّة.",
        "Kök = lokomotif, ekler = vagonlar.",
      ),
    },
    { kind: "vocab", title: L("Long words", "كلمات طويلة", "Uzun kelimeler"), items: ["kacinilmaz", "vazgecilmez", "dayanilmaz", "anlasilmazlik", "surdurulebilir", "kisisellestirmek", "olaganustu", "bilirkisi", "uyusmazlik", "yeniden-yapilandirmak"] },
    {
      kind: "explain",
      title: L("The order of suffixes", "ترتيب اللواحق", "Eklerin sırası"),
      body: L(
        "Verb chains follow a fixed order:\n**root → derivation → reflexive/reciprocal → causative → passive → negative → ability → tense/mood → person → question**\n**sür-dür-ül-ebil-ir** = can be sustained (continue + causative + passive + ability + aorist) → **sürdürülebilir** (sustainable) → **+lik** = sustainability\n**kaç-ın-ıl-maz** = cannot be avoided (escape + reflexive + passive + neg. aorist) → **kaçınılmaz** (inevitable)\n**anla-ş-ıl-maz-lık** = understand + reciprocal + passive + neg. aorist + noun → incomprehensibility\nThe famous joke word: **Çekoslovakya-lı-laş-tır-ama-dık-lar-ımız-dan-mış-sınız** = “you are apparently one of those we could not make Czechoslovakian”.",
        "تسير سلاسل الأفعال بترتيب ثابت:\n**الجذر ← الاشتقاق ← الانعكاس/المشاركة ← التعدية ← المجهول ← النفي ← القدرة ← الزمن/الصيغة ← الضمير ← الاستفهام**\n**sür-dür-ül-ebil-ir** = يمكن أن يُدام (يستمرّ + تعدية + مجهول + قدرة + مضارع عام) ← **sürdürülebilir** (مستدام) ← **+lik** = الاستدامة\n**kaç-ın-ıl-maz** = لا يمكن تجنّبه (يهرب + انعكاس + مجهول + مضارع عام منفي) ← **kaçınılmaz** (حتمي)\n**anla-ş-ıl-maz-lık** = يفهم + مشاركة + مجهول + مضارع عام منفي + اسم ← الغموض\nوالكلمة المازحة الشهيرة: **Çekoslovakya-lı-laş-tır-ama-dık-lar-ımız-dan-mış-sınız** = «يبدو أنكم من أولئك الذين لم نستطع جعلهم تشيكوسلوفاكيين».",
        "Kök + yapım + çatı + olumsuzluk + yeterlilik + zaman + kişi.",
      ),
      table: {
        head: [L("Word", "الكلمة", "Kelime"), L("Parts", "الأجزاء", "Parçalar"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["vazgeçilmez", "vazgeç-il-mez", "indispensable"],
          ["dayanılmaz", "dayan-ıl-maz", "unbearable"],
          ["kişiselleştirmek", "kişi-sel-leş-tir-mek", "to personalise"],
          ["sürdürülebilirlik", "sür-dür-ül-ebil-ir-lik", "sustainability"],
        ],
      },
      compare: {
        ar: L("Arabic builds meaning inside the root (كَتَبَ، مَكتوب، استكتب); Turkish builds it outside, suffix by suffix. One Turkish word can equal a whole Arabic clause: kaçınılmaz = «لا مفرّ منه».", "تبني العربية المعنى داخل الجذر (كَتَبَ، مَكتوب، استكتب)، وتبنيه التركية خارجه لاحقةً بعد لاحقة. وقد تساوي كلمة تركية واحدة جملة عربية كاملة: kaçınılmaz = «لا مفرّ منه».", "Arapça içten, Türkçe dıştan kurar."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "c2l8-s1", skill: "grammar", tag: "advanced-morphology", root: "kaç", rootGloss: G("escape", "يهرب"), target: G("inevitable (cannot be avoided)", "حتمي (لا يمكن تجنّبه)"), slots: [{ options: ["ın", "ış", "ıl"], answer: "ın", role: L("reflexive -In", "الانعكاس ‎-In", "dönüşlü") }, { options: ["ıl", "ın", "n"], answer: "ıl", role: L("passive -Il", "المجهول ‎-Il", "edilgen") }, { options: ["maz", "mez", "mam"], answer: "maz", role: L("negative aorist", "المضارع العام المنفي", "olumsuz geniş zaman") }], explain: L("kaç + ın + ıl + maz = kaçınılmaz.", "kaç + ın + ıl + maz = kaçınılmaz.", "kaçınılmaz") }) },
    { kind: "exercise", ex: suffix({ id: "c2l8-s2", skill: "grammar", tag: "advanced-morphology", root: "sür", rootGloss: G("continue, last", "يستمرّ"), target: G("sustainable", "مستدام"), slots: [{ options: ["dür", "tür", "dir"], answer: "dür", role: L("causative", "التعدية", "ettirgen") }, { options: ["ül", "ün", "il"], answer: "ül", role: L("passive", "المجهول", "edilgen") }, { options: ["ebil", "abil", "yebil"], answer: "ebil", role: L("ability", "القدرة", "yeterlilik") }, { options: ["ir", "ır", "er"], answer: "ir", role: L("aorist", "المضارع العام", "geniş zaman") }], explain: L("sür + dür + ül + ebil + ir = sürdürülebilir.", "sür + dür + ül + ebil + ir = sürdürülebilir.", "sürdürülebilir") }) },
    { kind: "exercise", ex: choice({ id: "c2l8-c1", skill: "vocabulary", tag: "advanced-morphology", prompt: L("“Çay, Türk kahvaltısının vazgeçilmezidir.” means tea is…", "«Çay, Türk kahvaltısının vazgeçilmezidir.» تعني أن الشاي…", "Çay…"), options: [{ gloss: G("indispensable to a Turkish breakfast", "لا غنى عنه في الفطور التركي") }, { gloss: G("forbidden at a Turkish breakfast", "ممنوع في الفطور التركي") }, { gloss: G("rarely drunk at breakfast", "نادرًا ما يُشرب في الفطور") }], answer: 0, vocab: ["vazgecilmez"], explain: L("vazgeç-il-mez = cannot be given up.", "vazgeç-il-mez = لا يمكن التخلّي عنه.", "vazgeçilmez") }) },
    {
      kind: "explain",
      title: L("Advanced converbs", "الأحوال المتقدّمة", "İleri zarf-fiiller"),
      body: L(
        "**-DIkçA** = the more… / whenever: **Okudukça öğrenirsin.** (The more you read, the more you learn.) · **Zaman geçtikçe** (as time passes)\n**-mAksIzIn** = without (formal; = -mAdAn): **Düşünmeksizin cevap verdi.** (He answered without thinking.)\n**-(y)AsIyA** = to the point of (literary): **Ölesiye yoruldum.** (I'm dead tired.) · **Doyasıya güldük.** (We laughed our fill.)\n**-mAzlIk** = the not-doing / lack of: **anlaşmazlık** (disagreement) · **aldırmazlık** (indifference)\n**-(y)IcI** = -er/-ing: **yorucu** (tiring) · **ikna edici** (convincing)\n**-GIn / -GAn** = adjective from verb: **yorgun** (tired) · **çalışkan** (hard-working)\n**-mAcA** = game/activity: **bilmece** (riddle) · **saklambaç** is irregular!",
        "**-DIkçA** = كلّما: **Okudukça öğrenirsin.** (كلّما قرأت تعلّمت.) · **Zaman geçtikçe** (مع مرور الوقت)\n**-mAksIzIn** = دون (رسمي؛ = ‎-mAdAn): **Düşünmeksizin cevap verdi.** (أجاب دون تفكير.)\n**-(y)AsIyA** = حتى درجة (أدبي): **Ölesiye yoruldum.** (تعبت حتى الموت.) · **Doyasıya güldük.** (ضحكنا حتى شبعنا.)\n**-mAzlIk** = عدم الفعل / الافتقار: **anlaşmazlık** (خلاف) · **aldırmazlık** (لامبالاة)\n**-(y)IcI** = الفاعلية: **yorucu** (مُتعِب) · **ikna edici** (مُقنِع)\n**-GIn / -GAn** = صفة من فعل: **yorgun** (متعب) · **çalışkan** (مجتهد)\n**-mAcA** = لعبة / نشاط: **bilmece** (أحجية) · و**saklambaç** شاذّة!",
        "-DIkçA, -mAksIzIn, -(y)AsIyA, -mAzlIk, -(y)IcI, -GAn.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c2l8-f1", skill: "grammar", tag: "advanced-morphology", sentence: "Türkçe ___ daha çok seviyorum.", gloss: G("The more I learn Turkish, the more I love it.", "كلّما تعلّمت التركية أحببتها أكثر."), options: ["öğrendikçe", "öğrenmeksizin", "öğrenesiye"], answer: 0, explain: L("-DIkçA = the more…", "‎-DIkçA = كلّما…", "öğrendikçe") }) },
    { kind: "exercise", ex: fill({ id: "c2l8-f2", skill: "grammar", tag: "advanced-morphology", sentence: "Sözleşmeyi okumaksızın ___ .", gloss: G("He signed the contract without reading it.", "وقّع العقد دون أن يقرأه."), options: ["imzaladı", "imzalayasıya", "imzaladıkça"], answer: 0, explain: L("-mAksIzIn = without (formal).", "‎-mAksIzIn = دون (رسمي).", "okumaksızın") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l8-d1",
        skill: "speaking",
        tag: "advanced-morphology",
        lines: [
          { speaker: "Öğrenci", tr: "Hocam, “anlaşılmazlık” kelimesini anlayamadım.", gloss: G("Professor, I couldn't understand the word “anlaşılmazlık”.", "أستاذ، لم أفهم كلمة «anlaşılmazlık».") },
          { speaker: "Sen", tr: "Parçalara ayıralım: anla-ş-ıl-maz-lık. Yani anlaşılamayan bir şeyin durumu, kısaca “belirsizlik” gibi.", gloss: G("Let's break it into parts: anla-ş-ıl-maz-lık. So, the state of something that can't be understood — roughly like “obscurity”.", "لنفكّكها: anla-ş-ıl-maz-lık. أي حالة شيء لا يمكن فهمه، أي «الغموض» تقريبًا.") },
          { speaker: "Öğrenci", tr: "Ah, şimdi anladım, teşekkürler!", gloss: G("Ah, now I get it, thanks!", "آه، فهمت الآن، شكرًا!") },
        ],
        gap: 1,
        options: ["Parçalara ayıralım: anla-ş-ıl-maz-lık. Yani anlaşılamayan bir şeyin durumu, kısaca “belirsizlik” gibi.", "Bu kelime Türkçe değil.", "Anlaşılmazlık bir şehir adıdır."],
        answer: 0,
        vocab: ["anlasilmazlik"],
        explain: L("Parse the chain, then paraphrase.", "حلّل السلسلة ثم أعد الصياغة.", "parçalara ayırmak"),
      }),
    },
    {
      kind: "culture",
      emoji: "🧮",
      title: L("The longest Turkish word", "أطول كلمة تركية", "En uzun Türkçe kelime"),
      body: L(
        "Turks enjoy their own “longest words”: Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine (70 letters) is a famous playful construction meaning roughly “as if you were one of those whom we might not be able to quickly turn into makers of unsuccessful ones”. No one says it seriously — but every part is grammatical, which shows how productive Turkish morphology is.",
        "يستمتع الأتراك بـ «أطول كلماتهم»: فكلمة Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine (70 حرفًا) تركيب مازح شهير معناه تقريبًا «كأنكم من أولئك الذين قد لا نستطيع أن نجعلهم بسرعة صُنّاعًا للفاشلين». لا أحد يقولها جادًّا، لكن كل جزء منها صحيح نحويًّا، وهذا يبيّن مدى إنتاجية الصرف التركي.",
        "Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l8-r1", skill: "reading", tag: "advanced-morphology", prompt: P.read, passage: morphText, stimulus: { tr: "Yazara göre uzun kelimeleri görünce ne yapmalıyız?" }, options: [{ gloss: G("Break them into parts without fear", "تفكيكها إلى أجزاء دون خوف") }, { gloss: G("Skip them", "تجاوزها") }, { gloss: G("Memorise them whole", "حفظها كاملة") }], answer: 0, explain: L("“…korkmaksızın onları parçalara ayırmalıdır.”", "«…korkmaksızın onları parçalara ayırmalıdır.»", "parçalara ayırmak") }) },
    { kind: "exercise", ex: choice({ id: "c2l8-r2", skill: "reading", tag: "advanced-morphology", prompt: P.read, passage: morphText, stimulus: { tr: "“Okudukça” metinde ne anlama geliyor?" }, options: [{ gloss: G("The more you read", "كلّما قرأت") }, { gloss: G("Without reading", "دون قراءة") }, { gloss: G("Before reading", "قبل القراءة") }], answer: 0, explain: L("-DIkçA = the more…", "‎-DIkçA = كلّما…", "okudukça") }) },
    { kind: "exercise", ex: listenText("c2l8-l1", "Sıcak dayanılmaz hâle geldi, ölesiye yorulduk.", ["Sıcak dayanılmaz hâle geldi, ölesiye yorulduk.", "Hava serin ve hoştu, hiç yorulmadık.", "Sıcaktan kaçınılmaz olarak eve döndük."], L("dayanılmaz = unbearable; ölesiye = to death (intensifier).", "dayanılmaz = لا يُطاق؛ ölesiye = حتى الموت (للتكثيف).", "ölesiye"), "advanced-morphology") },
    { kind: "exercise", ex: translate({ id: "c2l8-t1", skill: "writing", tag: "advanced-morphology", source: G("Change is inevitable.", "التغيير حتمي."), accept: ["Değişim kaçınılmazdır", "Değişim kaçınılmaz", "Değişiklik kaçınılmazdır", "Değişiklik kaçınılmaz"], vocab: ["kacinilmaz"], explain: L("kaçınılmaz + -DIr (general truth).", "kaçınılmaz + ‎-DIr (حقيقة عامّة).", "kaçınılmazdır") }) },
    { kind: "exercise", ex: arrange({ id: "c2l8-a1", skill: "writing", tag: "advanced-morphology", gloss: G("As time passes, the dispute grows.", "مع مرور الوقت يكبر النزاع."), words: ["Zaman", "geçtikçe", "uyuşmazlık", "büyüyor"], distractors: ["geçmeksizin"], vocab: ["uyusmazlik"], explain: L("-DIkçA = as / the more.", "‎-DIkçA = مع / كلّما.", "geçtikçe") }) },
    { kind: "exercise", ex: matchVocab("c2l8-m1", ["kacinilmaz", "vazgecilmez", "dayanilmaz", "olaganustu"]) },
    { kind: "exercise", ex: typeWord("bilirkisi", "c2l8-tw") },
    { kind: "exercise", ex: speak("c2l8-speak", "Sürdürülebilir bir gelecek için birlikte çalışmalıyız.", G("We must work together for a sustainable future.", "يجب أن نعمل معًا من أجل مستقبل مستدام."), ["surdurulebilir"]) },
  ],
};

/* ═══════════════════ C2 · Lesson 9 · Reading the media critically ═══════════════════ */

const twoNews = {
  tr: "Aynı olay, iki gazetede iki farklı manşetle verildi. Birinci gazete şöyle yazdı: “Belediyeden tarihî karar: Kars'a yeni park!” İkinci gazetenin manşeti ise şuydu: “Yüzlerce ağaç kesildi, yerine beton park yapılacak.” Birinci haberde belediye başkanının açıklamalarına geniş yer verilirken, ikincisinde yalnızca çevrecilerin görüşleri aktarıldı. Üstelik ikinci gazete “iddiaya göre” ve “kulislerde konuşulduğuna göre” gibi ifadelerle doğrulanmamış bilgilere yer verdi. Medya okuryazarlığı, okura bu iki metin arasındaki farkı görebilmeyi ve kaynakları karşılaştırmayı öğretir.",
  gloss: G(
    "The same event was reported in two papers with two different headlines. The first paper wrote: “Historic decision from the municipality: a new park for Kars!” The second paper's headline was: “Hundreds of trees cut down, a concrete park will be built in their place.” While the first report gave wide space to the mayor's statements, the second quoted only the environmentalists' views. Moreover, the second paper included unverified information with expressions such as “allegedly” and “according to talk behind the scenes”. Media literacy teaches the reader to see the difference between these two texts and to compare sources.",
    "نُقل الحدث نفسه في صحيفتين بعنوانين مختلفين. كتبت الصحيفة الأولى: «قرار تاريخي من البلدية: حديقة جديدة لقارص!» أما عنوان الصحيفة الثانية فكان: «قُطعت مئات الأشجار، وستُبنى مكانها حديقة إسمنتية.» وبينما أفسح الخبر الأول مجالًا واسعًا لتصريحات رئيس البلدية، لم يَنقل الثاني إلا آراء أنصار البيئة. فضلًا عن ذلك أوردت الصحيفة الثانية معلومات غير مؤكّدة بعبارات مثل «بحسب الادّعاء» و«بحسب ما يُتداول في الكواليس». والتربية الإعلامية تعلّم القارئ أن يرى الفرق بين هذين النصّين وأن يقارن بين المصادر.",
  ),
};

export const mediaLesson: Lesson = {
  id: "c2-media",
  unit: "c2-u3",
  order: 3,
  emoji: "📰",
  title: L("Reading the Media Critically", "قراءة الإعلام قراءة نقدية", "Medyayı eleştirel okumak"),
  subtitle: L("headline grammar · iddia edildi · örtmece · bias · algı", "قواعد العناوين · iddia edildi · التلطيف · الانحياز · التصوّر", "Manşet dili, kaynak, taraflılık"),
  objectives: [
    L("Decode headline grammar (dropped verbs, -DI, nominal style)", "فكّ قواعد العناوين (حذف الأفعال و‎-DI والأسلوب الاسمي)", "Manşet dilbilgisi"),
    L("Spot attribution, hedging and euphemism", "رصد الإسناد والتلطيف والتحفّظ", "Kaynak, örtmece, temkin"),
    L("Compare biased and neutral reporting of the same event", "مقارنة التغطية المنحازة والمحايدة للحدث نفسه", "Taraflı ve tarafsız haber"),
  ],
  vocab: ["manset", "kose-yazari", "dezenformasyon", "tarafli", "tarafsiz", "kamuoyu", "algi", "soylem", "ortmece", "abarti"],
  grammar: ["media-rhetoric"],
  xp: 85,
  steps: [
    {
      kind: "intro",
      scene: "📰",
      title: L("Two papers, one park", "صحيفتان وحديقة واحدة", "İki gazete, bir park"),
      text: L(
        "In Kars the municipality has decided to build a new park — on land where hundreds of trees stood. Two newspapers report the same facts in two very different ways. At C2 you read not only what a text says but how and why it says it: who is quoted, what is left out, which words are chosen.",
        "قرّرت بلدية قارص بناء حديقة جديدة على أرض كانت تقف فيها مئات الأشجار. وتنقل صحيفتان الوقائع نفسها بطريقتين مختلفتين جدًّا. وفي C2 لا تقرأ ما يقوله النصّ فحسب، بل كيف يقوله ولماذا: مَن يُستشهد به، وما يُحذف، وأيّ الكلمات تُختار.",
        "Aynı olay, iki farklı anlatım.",
      ),
    },
    { kind: "vocab", title: L("Media words", "مفردات الإعلام", "Medya kelimeleri"), items: ["manset", "kose-yazari", "dezenformasyon", "tarafli", "tarafsiz", "kamuoyu", "algi", "soylem", "ortmece", "abarti"] },
    {
      kind: "explain",
      title: L("The grammar of headlines", "قواعد العناوين", "Manşetin dilbilgisi"),
      body: L(
        "Headlines (**manşet**) compress grammar:\n• **dropped copula/verb:** **Belediyeden tarihî karar** (A historic decision from the municipality)\n• **-DI** for fresh events, **-(y)AcAk** for plans: **Benzine zam geldi** · **Köprü yarın açılacak**\n• **noun + -A + noun:** **Kars'a yeni park** (A new park for Kars)\n• **passive without agent:** **Ağaçlar kesildi** (Trees were cut — by whom?)\n• **colon headlines:** **Bakan: “Kriz yok”**\n• **emotional verbs:** **çılgına döndü** (went mad), **şoke etti** (shocked), **tepki yağdı** (reactions poured in)\nThe choice between **“kesildi”** (were cut) and **“katledildi”** (were massacred) already tells you the paper's stance.",
        "تضغط العناوين (**manşet**) القواعد:\n• **حذف الرابطة / الفعل:** **Belediyeden tarihî karar** (قرار تاريخي من البلدية)\n• ‎**-DI** للأحداث الطازجة و‎**-(y)AcAk** للخطط: **Benzine zam geldi** (رُفع سعر البنزين) · **Köprü yarın açılacak** (يُفتتح الجسر غدًا)\n• **اسم + ‎-A + اسم:** **Kars'a yeni park** (حديقة جديدة لقارص)\n• **مجهول بلا فاعل:** **Ağaçlar kesildi** (قُطعت الأشجار — على يد مَن؟)\n• **عناوين بنقطتين:** **Bakan: “Kriz yok”** (الوزير: «لا أزمة»)\n• **أفعال عاطفية:** **çılgına döndü** (جُنّ جنونه)، **şoke etti** (صدم)، **tepki yağdı** (انهالت ردود الفعل)\nواختيار **«kesildi»** (قُطعت) أو **«katledildi»** (ذُبحت) يكشف موقف الصحيفة مسبقًا.",
        "Fiilsiz manşet, -DI, -AcAk, öznesiz edilgen, iki nokta.",
      ),
      compare: {
        ar: L("Arabic headlines also drop verbs («قرار تاريخي للبلدية») and use the agentless passive («قُتل ثلاثة»). Compare how «استُشهد» / «قُتل» / «لقي حتفه» reveal stance — Turkish has the same game.", "تحذف العناوين العربية الأفعال أيضًا («قرار تاريخي للبلدية») وتستعمل المجهول بلا فاعل («قُتل ثلاثة»). وقارن كيف تكشف «استُشهد» / «قُتل» / «لقي حتفه» الموقف — وللتركية اللعبة نفسها.", "Arapça manşetlerle aynı oyun."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l9-c1", skill: "reading", tag: "media-rhetoric", prompt: L("Headline: “Benzine yine zam!” What happened?", "عنوان: «Benzine yine zam!» ماذا حدث؟", "Ne oldu?"), options: [{ gloss: G("Petrol prices went up again", "ارتفع سعر البنزين مجدّدًا") }, { gloss: G("Petrol became cheaper", "صار البنزين أرخص") }, { gloss: G("Petrol stations closed", "أُغلقت محطّات الوقود") }], answer: 0, vocab: ["manset"], explain: L("zam = price rise; the verb (geldi) is dropped.", "zam = زيادة السعر؛ والفعل (geldi) محذوف.", "zam") }) },
    { kind: "exercise", ex: choice({ id: "c2l9-f1", skill: "reading", tag: "media-rhetoric", prompt: L("Which headline quotes a speaker directly?", "أيّ عنوان يقتبس كلام متحدّث مباشرة؟", "Hangi manşet birinin sözünü aktarıyor?"), options: [{ tr: "Bakan: “Ekonomide kriz yok”" }, { tr: "Kars'a yeni park" }, { tr: "Köprü yarın açılacak" }], answer: 0, explain: L("Colon headline = speaker + quote.", "عنوان بنقطتين = المتكلّم + الاقتباس.", "Bakan:") }) },
    {
      kind: "explain",
      title: L("Attribution, hedging and euphemism", "الإسناد والتحفّظ والتلطيف", "Kaynak, temkin ve örtmece"),
      body: L(
        "**Who says it?** Neutral reports name sources: **…-A göre** · **açıklamasında … dedi** · **resmî kaynaklar**.\nWeak or hidden sources: **iddiaya göre** (allegedly) · **kulislerde konuşulduğuna göre** (rumours behind the scenes) · **edinilen bilgilere göre** (according to information obtained) · **…olduğu öne sürüldü / iddia edildi**\n**Euphemism (örtmece)** softens bad news: **fiyat düzenlemesi** (price “adjustment” = rise) · **ekonomik dalgalanma** (fluctuation = crisis) · **hayatını kaybetti** (lost his life = died) · **küçülmeye gitmek** (downsizing = layoffs)\n**Exaggeration (abartı)** inflates: **tarihî, şok, skandal, yok artık** in a headline.\n**Media literacy (medya okuryazarlığı):** compare at least two sources, check who is quoted and who is silent, separate fact from **köşe yazısı** (opinion column).",
        "**مَن يقول؟** التقارير المحايدة تسمّي مصادرها: **…-A göre** (وفقًا لـ) · **açıklamasında … dedi** (قال في تصريحه) · **resmî kaynaklar** (مصادر رسمية).\nالمصادر الضعيفة أو الخفيّة: **iddiaya göre** (بحسب الادّعاء) · **kulislerde konuşulduğuna göre** (بحسب ما يُتداول في الكواليس) · **edinilen bilgilere göre** (بحسب المعلومات الواردة) · **…olduğu öne sürüldü / iddia edildi** (زُعم أنّ…)\n**التلطيف (örtmece)** يخفّف الأخبار السيّئة: **fiyat düzenlemesi** («تعديل» السعر = رفعه) · **ekonomik dalgalanma** (تقلّب = أزمة) · **hayatını kaybetti** (فقد حياته = مات) · **küçülmeye gitmek** (تقليص = تسريح)\n**المبالغة (abartı)** تضخّم: **tarihî وşok وskandal** في العنوان.\n**التربية الإعلامية:** قارن بين مصدرين على الأقلّ، وانظر مَن يُستشهد به ومَن يُسكَت عنه، وافصل الخبر عن **عمود الرأي**.",
        "-A göre / iddiaya göre; örtmece: fiyat düzenlemesi; abartı.",
      ),
      table: {
        head: [L("Euphemism", "التلطيف", "Örtmece"), L("Plain meaning", "المعنى الصريح", "Açık anlam")],
        rows: [
          ["fiyat düzenlemesi", "zam (price rise)"],
          ["küçülmeye gitmek", "işten çıkarmak (layoffs)"],
          ["hayatını kaybetti", "öldü (died)"],
          ["ekonomik dalgalanma", "kriz (crisis)"],
        ],
      },
    },
    { kind: "exercise", ex: choice({ id: "c2l9-c2", skill: "reading", tag: "media-rhetoric", prompt: L("“Şirket küçülmeye gitti.” is a euphemism for…", "«Şirket küçülmeye gitti.» تلطيف لـ…", "Neyin örtmecesi?"), options: [{ gloss: G("The company laid off staff", "سرّحت الشركة موظّفين") }, { gloss: G("The company moved to a small office", "انتقلت الشركة إلى مكتب صغير") }, { gloss: G("The company grew", "توسّعت الشركة") }], answer: 0, vocab: ["ortmece"], explain: L("küçülmeye gitmek = downsizing = layoffs.", "küçülmeye gitmek = التقليص = التسريح.", "işten çıkarma") }) },
    { kind: "exercise", ex: fill({ id: "c2l9-f2", skill: "reading", tag: "media-rhetoric", sentence: "___ göre, bakan yakında istifa edecek; ancak bu bilgi henüz doğrulanmadı.", gloss: G("Allegedly the minister will resign soon; but this information has not yet been confirmed.", "بحسب الادّعاء سيستقيل الوزير قريبًا، لكن هذه المعلومة لم تتأكّد بعد."), options: ["İddiaya", "Resmen", "Kesin"], answer: 0, explain: L("iddiaya göre = allegedly (unverified).", "iddiaya göre = بحسب الادّعاء (غير مؤكَّد).", "İddiaya göre") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c2l9-d1",
        skill: "speaking",
        tag: "media-rhetoric",
        lines: [
          { speaker: "Arkadaş", tr: "Gördün mü? “Kars'ta skandal: tüm ağaçlar yok edildi!” yazıyor.", gloss: G("Did you see? It says “Scandal in Kars: all the trees destroyed!”", "هل رأيت؟ مكتوب «فضيحة في قارص: إبادة كل الأشجار!»") },
          { speaker: "Sen", tr: "Bence biraz abartılı. Başka bir kaynağa da bakalım; kimin açıklamasına dayandığını görmek lazım.", gloss: G("I think it's a bit exaggerated. Let's check another source too; we need to see whose statement it's based on.", "أظنّ فيه شيئًا من المبالغة. لننظر في مصدر آخر أيضًا؛ يجب أن نرى على تصريح مَن يستند.") },
          { speaker: "Arkadaş", tr: "Haklısın, bu gazete zaten çok taraflı.", gloss: G("You're right, this paper is very biased anyway.", "معك حق، هذه الصحيفة منحازة جدًّا أصلًا.") },
        ],
        gap: 1,
        options: ["Bence biraz abartılı. Başka bir kaynağa da bakalım; kimin açıklamasına dayandığını görmek lazım.", "Yok artık, hemen paylaşalım!", "Manşet her zaman doğrudur."],
        answer: 0,
        vocab: ["abarti", "tarafli"],
        explain: L("Critical reading: spot exaggeration, check sources.", "قراءة نقدية: رصد المبالغة والتحقّق من المصادر.", "abartılı"),
      }),
    },
    {
      kind: "culture",
      emoji: "📡",
      title: L("Fact-checking in Türkiye", "التحقّق من الأخبار في تركيا", "Türkiye'de doğrulama"),
      body: L(
        "Independent fact-checking platforms such as Teyit and Doğruluk Payı check viral claims and politicians’ statements in Turkish. During elections and disasters, disinformation (dezenformasyon) spreads fast on social media, and Türkiye passed a controversial law on it in 2022. A healthy habit: before sharing, ask “Kaynak ne?” (What's the source?) and search the claim on a fact-checking site.",
        "تتحقّق منصّات مستقلّة مثل «Teyit» و«Doğruluk Payı» من الادّعاءات المنتشرة وتصريحات السياسيين بالتركية. وفي الانتخابات والكوارث ينتشر التضليل بسرعة على وسائل التواصل، وقد أصدرت تركيا عام 2022 قانونًا مثيرًا للجدل بشأنه. وعادة صحّية: قبل المشاركة اسأل «Kaynak ne?» (ما المصدر؟) وابحث عن الادّعاء في موقع تحقّق.",
        "Teyit, Doğruluk Payı; “Kaynak ne?”",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c2l9-r1", skill: "reading", tag: "media-rhetoric", prompt: P.read, passage: twoNews, stimulus: { tr: "Birinci gazete kimin görüşlerine geniş yer verdi?" }, options: [{ gloss: G("The mayor's", "رئيس البلدية") }, { gloss: G("The environmentalists'", "أنصار البيئة") }, { gloss: G("The readers'", "القرّاء") }], answer: 0, vocab: ["tarafli"], explain: L("“Birinci haberde belediye başkanının açıklamalarına geniş yer verilirken…”", "«Birinci haberde belediye başkanının açıklamalarına geniş yer verilirken…»", "belediye başkanı") }) },
    { kind: "exercise", ex: choice({ id: "c2l9-r2", skill: "reading", tag: "media-rhetoric", prompt: P.read, passage: twoNews, stimulus: { tr: "İkinci gazetenin habercilik açısından zayıf noktası nedir?" }, options: [{ gloss: G("It used unverified information (“iddiaya göre”)", "استعملت معلومات غير مؤكّدة («iddiaya göre»)") }, { gloss: G("Its headline was too short", "كان عنوانها قصيرًا جدًّا") }, { gloss: G("It quoted the mayor", "استشهدت برئيس البلدية") }], answer: 0, vocab: ["dezenformasyon"], explain: L("“…doğrulanmamış bilgilere yer verdi.”", "«…doğrulanmamış bilgilere yer verdi.»", "doğrulanmamış") }) },
    { kind: "exercise", ex: listenText("c2l9-l1", "Edinilen bilgilere göre, toplantı yarına ertelendi.", ["Edinilen bilgilere göre, toplantı yarına ertelendi.", "Bakan toplantıyı bizzat iptal etti.", "Toplantı bugün sona erdi."], L("Edinilen bilgilere göre = according to information obtained (vague source).", "Edinilen bilgilere göre = بحسب المعلومات الواردة (مصدر مبهم).", "Edinilen bilgilere göre"), "media-rhetoric") },
    { kind: "exercise", ex: translate({ id: "c2l9-t1", skill: "writing", tag: "media-rhetoric", source: G("A journalist should be impartial.", "يجب أن يكون الصحفي محايدًا."), accept: ["Gazeteci tarafsız olmalıdır", "Gazeteci tarafsız olmalı", "Bir gazeteci tarafsız olmalıdır", "Bir gazeteci tarafsız olmalı", "Gazeteciler tarafsız olmalıdır"], vocab: ["tarafsiz"], explain: L("tarafsız + -mAlI(dIr).", "tarafsız + ‎-mAlI(dIr).", "tarafsız olmalıdır") }) },
    { kind: "exercise", ex: arrange({ id: "c2l9-a1", skill: "writing", tag: "media-rhetoric", gloss: G("The media shapes public opinion.", "يشكّل الإعلام الرأي العام."), words: ["Medya", "kamuoyunu", "şekillendirir"], distractors: ["kamuoyu"], vocab: ["kamuoyu"], explain: L("kamuoyu + (n)u → kamuoyunu (accusative).", "kamuoyu + (n)u ← kamuoyunu (المفعول).", "kamuoyunu") }) },
    { kind: "exercise", ex: matchVocab("c2l9-m1", ["manset", "kose-yazari", "tarafli", "abarti"]) },
    { kind: "exercise", ex: pictureChoice("manset", ["kamuoyu", "algi", "soylem"], "c2l9-pc") },
    { kind: "exercise", ex: speak("c2l9-speak", "Paylaşmadan önce her zaman kaynağı kontrol ederim.", G("I always check the source before sharing.", "أتحقّق دائمًا من المصدر قبل المشاركة."), ["dezenformasyon"]) },
  ],
};
