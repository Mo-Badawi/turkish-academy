/**
 * C1 · Unit 2 · Mardin — Academic Turkish.
 * Academic register (-DIğI görülmektedir, söz konusu, açısından, ele almak),
 * describing data and trends, and nominalization (-mA, -Iş, -mAk, -DIk as
 * nouns; heavy noun phrases).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  pass: L("passive", "المبني للمجهول", "edilgen"),
  makta: L("ongoing -mAktA", "الاستمرار ‎-mAktA", "-mAktA"),
  dir: L("formal -DIr", "‎-DIr الرسمية", "-DIr"),
  nom: L("verbal noun", "المصدر", "isim-fiil"),
  poss: L("possessive", "الملكية", "iyelik"),
  gen: L("genitive", "حالة الإضافة", "tamlayan"),
  acc: L("accusative", "حالة المفعول به", "belirtme"),
  iş: L("action noun -Iş", "اسم الفعل ‎-Iş", "-Iş"),
};

/* ═══════════════════ C1 · Lesson 4 · Writing like a scholar ═══════════════════ */

const abstract = {
  tr: "Bu çalışmada Mardin'in tarihî kent dokusunun korunması ele alınmaktadır. Araştırmanın temel varsayımı, turizmin kentin mimari mirası açısından hem bir fırsat hem de bir tehdit oluşturduğudur. Veriler 2015-2024 yılları arasında yapılan saha gözlemleri ve 120 kişiyle gerçekleştirilen görüşmelerden elde edilmiştir. Bulgular, restorasyon çalışmalarının yerel halkın katılımı olmadan sürdürülemeyeceğini göstermektedir. Söz konusu sonuçlar benzer tarihî kentler için de önemli dersler içermektedir.",
  gloss: G(
    "This study deals with the conservation of Mardin’s historic urban fabric. The research’s main hypothesis is that tourism constitutes both an opportunity and a threat in terms of the city’s architectural heritage. The data were obtained from field observations made between 2015 and 2024 and from interviews conducted with 120 people. The findings show that restoration work cannot be sustained without the participation of the local population. The results in question also contain important lessons for similar historic cities.",
    "تتناول هذه الدراسة الحفاظ على النسيج العمراني التاريخي لمدينة ماردين. والفرضية الأساسية للبحث هي أن السياحة تشكّل فرصة وتهديدًا في آنٍ من حيث التراث المعماري للمدينة. وقد جُمعت البيانات من ملاحظات ميدانية أُجريت بين عامي 2015 و2024 ومن مقابلات أُجريت مع 120 شخصًا. وتُظهر النتائج أن أعمال الترميم لا يمكن أن تستمرّ دون مشاركة السكّان المحلّيين. كما تتضمّن النتائج المذكورة دروسًا مهمّة للمدن التاريخية المماثلة.",
  ),
};

export const academicLesson: Lesson = {
  id: "c1-academic",
  unit: "c1-u2",
  order: 1,
  emoji: "🎓",
  title: L("Writing Like a Scholar", "الكتابة بأسلوب الباحث", "Akademik Türkçe"),
  subtitle: L("ele alınmaktadır · söz konusu · açısından · göstermektedir", "ele alınmaktadır · söz konusu · açısından · göstermektedir", "Akademik üslup"),
  objectives: [
    L("Recognise academic style: impersonal passive + -mAktAdIr / -mIştIr", "التعرّف على الأسلوب الأكاديمي: المجهول غير الشخصي + ‎-mAktAdIr / ‎-mIştIr", "Akademik üslubun özellikleri"),
    L("Use key academic phrases: ele almak, söz konusu, açısından, -A göre", "استخدام عبارات أكاديمية أساسية: ele almak وsöz konusu وaçısından و‎-A göre", "Akademik kalıplar"),
    L("Read and write a short abstract", "قراءة ملخّص بحثي قصير وكتابته", "Özet okumak ve yazmak"),
  ],
  vocab: ["arastirma", "bulgu", "varsayim", "veri", "kaynakca", "makale", "tez", "ele-almak", "soz-konusu", "acisindan"],
  grammar: ["academic"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🏰",
      title: L("Mardin: a city of stone", "ماردين: مدينة الحجر", "Taş şehir Mardin"),
      text: L(
        "Mardin rises in honey-coloured stone above the Mesopotamian plain. Arabic, Kurdish, Syriac and Turkish are all spoken here, and Mardin Artuklu University teaches all of them. If you want to study at a Turkish university, you need academic Turkish: impersonal, precise and full of fixed phrases. It is very learnable — like academic Arabic, it is a set of formulas.",
        "ترتفع ماردين بحجرها العسليّ فوق سهل ما بين النهرين. يُتكلَّم فيها العربية والكردية والسريانية والتركية، وتُدرّسها جميعًا جامعة ماردين أرتوقلو. وإن أردت الدراسة في جامعة تركية فأنت تحتاج إلى التركية الأكاديمية: غير شخصية ودقيقة ومليئة بالعبارات الثابتة. وهي سهلة التعلّم — فهي كالعربية الأكاديمية مجموعة من القوالب.",
        "Mardin: dört dilin şehri; akademik Türkçe kalıplardan oluşur.",
      ),
    },
    { kind: "vocab", title: L("Academic words", "مفردات أكاديمية", "Akademik kelimeler"), items: ["arastirma", "bulgu", "varsayim", "veri", "kaynakca", "makale", "tez", "ele-almak", "soz-konusu", "acisindan"] },
    {
      kind: "explain",
      title: L("The academic voice", "الصوت الأكاديمي", "Akademik ses"),
      body: L(
        "Academic Turkish avoids “I”. Instead it uses:\n• **impersonal passive + -mAktAdIr**: **Bu çalışmada göç konusu ele alınmaktadır.** (This study deals with migration.)\n• **-mIştIr** for completed research steps: **Veriler anket yoluyla toplanmıştır.** (The data were collected by survey.)\n• **the study as subject**: **Bulgular … göstermektedir.** (The findings show …) · **Araştırma … ortaya koymaktadır.** (The research reveals …)\n• **-DIğI görülmektedir / anlaşılmaktadır** (it is seen / understood that …)\n• **first person plural** when unavoidable: **…sonucuna vardık** (we concluded …)",
        "تتجنّب التركية الأكاديمية ضمير «أنا»، وتستخدم بدلًا منه:\n• **المجهول غير الشخصي + ‎-mAktAdIr**: **Bu çalışmada göç konusu ele alınmaktadır.** (تتناول هذه الدراسة موضوع الهجرة.)\n• **-mIştIr** لخطوات البحث المنجزة: **Veriler anket yoluyla toplanmıştır.** (جُمعت البيانات عن طريق استبيان.)\n• **الدراسة فاعلًا**: **Bulgular … göstermektedir.** (تُظهر النتائج …) · **Araştırma … ortaya koymaktadır.** (يكشف البحث …)\n• **-DIğI görülmektedir / anlaşılmaktadır** (يُلاحَظ / يُفهَم أنّ …)\n• **ضمير المتكلّمين** عند الضرورة: **…sonucuna vardık** (توصّلنا إلى …)",
        "Edilgen + -mAktAdIr; -mIştIr; “bulgular göstermektedir”.",
      ),
      table: {
        head: [L("Everyday", "يومي", "Günlük"), L("Academic", "أكاديمي", "Akademik"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["Bu yazıda göçü anlatıyorum.", "Bu çalışmada göç ele alınmaktadır.", "This study deals with migration."],
          ["Anket yaptık.", "Anket uygulanmıştır.", "A survey was conducted."],
          ["Sonuçlara bakınca…", "Bulgular … göstermektedir.", "The findings show…"],
          ["Bence…", "…olduğu düşünülmektedir.", "It is thought that…"],
        ],
      },
      compare: {
        ar: L("Very close to academic Arabic: «تتناول هذه الدراسة…» = Bu çalışmada … ele alınmaktadır; «تُظهر النتائج أنّ…» = Bulgular … göstermektedir; «يُلاحَظ أنّ…» = …-DIğI görülmektedir.", "قريبة جدًّا من العربية الأكاديمية: «تتناول هذه الدراسة…» = Bu çalışmada … ele alınmaktadır؛ و«تُظهر النتائج أنّ…» = Bulgular … göstermektedir؛ و«يُلاحَظ أنّ…» = ‎…-DIğI görülmektedir.", "Akademik Arapçaya çok yakın."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "c1l4-s1", skill: "grammar", tag: "academic", root: "göster", rootGloss: G("show", "يُظهر"), target: G("(the findings) show (academic)", "(تُظهر النتائج) — أكاديمي"), slots: [{ options: ["mekte", "makta", "iyor"], answer: "mekte", role: R.makta }, { options: ["dir", "dır", "tir"], answer: "dir", role: R.dir }], explain: L("göster + mekte + dir = göstermektedir.", "göster + mekte + dir = göstermektedir.", "göstermektedir") }) },
    { kind: "exercise", ex: choice({ id: "c1l4-c1", skill: "grammar", tag: "academic", prompt: L("Most academic way to say “In this article I talk about migration.”", "الصيغة الأكثر أكاديمية لـ «في هذه المقالة أتحدّث عن الهجرة.»", "En akademik hâli:"), options: [{ tr: "Bu makalede göç konusu ele alınmaktadır." }, { tr: "Bu makalede göçü anlatıyorum işte." }, { tr: "Makalemde göç hakkında konuşuyorum." }], answer: 0, vocab: ["ele-almak", "makale"], explain: L("Impersonal passive + -mAktAdIr.", "مجهول غير شخصي + ‎-mAktAdIr.", "ele alınmaktadır") }) },
    { kind: "exercise", ex: fill({ id: "c1l4-f1", skill: "grammar", tag: "academic", sentence: "Veriler 300 öğrenciye uygulanan bir anketle ___ .", gloss: G("The data were collected with a survey given to 300 students.", "جُمعت البيانات باستبيان طُبّق على 300 طالب."), options: ["toplanmıştır", "topladım", "toplayacağız"], answer: 0, vocab: ["veri"], explain: L("Completed research step → passive + -mIştIr.", "خطوة بحثية منجزة ← مجهول + ‎-mIştIr.", "toplanmıştır") }) },
    {
      kind: "explain",
      title: L("Key academic phrases", "عبارات أكاديمية أساسية", "Akademik kalıplar"),
      body: L(
        "**söz konusu** = the … in question / at issue: **söz konusu bina** · **Bu, söz konusu bile değil.** (That’s out of the question.)\n**X açısından** = in terms of X: **ekonomik açıdan** · **sağlık açısından**\n**X bakımından** = with respect to X (≈ açısından)\n**X'e göre / X'e bakılırsa** = according to X\n**X ile ilgili / X'e ilişkin** = concerning X (ilişkin is more formal)\n**X'i ele almak** = to deal with X · **X'e değinmek** = to touch on X · **X'i ortaya koymak** = to reveal / set out X\n**bir yandan … öte yandan** · **başka bir deyişle** (in other words) · **örneğin** (for example)",
        "**söz konusu** = المذكور / المعنيّ: **söz konusu bina** · **Bu, söz konusu bile değil.** (هذا غير وارد أصلًا.)\n**X açısından** = من حيث X: **ekonomik açıdan** (اقتصاديًّا) · **sağlık açısından** (صحيًّا)\n**X bakımından** = من ناحية X (≈ açısından)\n**X'e göre / X'e bakılırsa** = وفقًا لـ X\n**X ile ilgili / X'e ilişkin** = المتعلّق بـ X (‏ilişkin أكثر رسمية)\n**X'i ele almak** = يتناول X · **X'e değinmek** = يتطرّق إلى X · **X'i ortaya koymak** = يكشف / يعرض X\n**bir yandan … öte yandan** · **başka bir deyişle** (بعبارة أخرى) · **örneğin** (مثلًا)",
        "söz konusu, açısından, -A ilişkin, ele almak, ortaya koymak.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l4-f2", skill: "vocabulary", tag: "academic", sentence: "Proje ekonomik ___ başarılı, ancak çevre için riskli.", gloss: G("The project is successful in economic terms, but risky for the environment.", "المشروع ناجح من الناحية الاقتصادية لكنه خطر على البيئة."), options: ["açıdan", "rağmen", "kadar"], answer: 0, vocab: ["acisindan"], explain: L("ekonomik açıdan = economically, in economic terms.", "ekonomik açıdan = من الناحية الاقتصادية.", "açıdan") }) },
    { kind: "exercise", ex: fill({ id: "c1l4-f3", skill: "vocabulary", tag: "academic", sentence: "___ bina 12. yüzyılda Artuklular tarafından yaptırılmıştır.", gloss: G("The building in question was commissioned by the Artuqids in the 12th century.", "أمر الأرتقيون ببناء المبنى المذكور في القرن الثاني عشر."), options: ["Söz konusu", "Başka bir deyişle", "Örneğin"], answer: 0, vocab: ["soz-konusu"], explain: L("söz konusu = the … in question.", "söz konusu = المذكور.", "Söz konusu") }) },
    { kind: "exercise", ex: choice({ id: "c1l4-c2", skill: "vocabulary", tag: "academic", prompt: L("“The findings” in academic Turkish:", "«النتائج» بالتركية الأكاديمية:", "Akademik “sonuçlar”:"), options: [{ tr: "bulgular" }, { tr: "buluşlar" }, { tr: "bulmacalar" }], answer: 0, vocab: ["bulgu"], explain: L("bulgu = research finding; buluş = invention; bulmaca = puzzle.", "bulgu = نتيجة بحثية؛ buluş = اختراع؛ bulmaca = لغز.", "bulgular") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l4-d1",
        skill: "speaking",
        tag: "academic",
        lines: [
          { speaker: "Hoca", tr: "Tezinizin konusu nedir?", gloss: G("What is the topic of your thesis?", "ما موضوع أطروحتك؟") },
          { speaker: "Öğrenci", tr: "Tezimde Mardin'deki çok dilliliği sosyolojik açıdan ele alıyorum.", gloss: G("In my thesis I deal with multilingualism in Mardin from a sociological point of view.", "أتناول في أطروحتي التعدّد اللغوي في ماردين من منظور اجتماعي.") },
          { speaker: "Hoca", tr: "Güzel. Kaynakçanızı da bir an önce gönderin.", gloss: G("Good. Send your bibliography as soon as possible too.", "جيد. أرسل قائمة مراجعك أيضًا في أسرع وقت.") },
        ],
        gap: 1,
        options: ["Tezimde Mardin'deki çok dilliliği sosyolojik açıdan ele alıyorum.", "Tez Mardin söz konusu açısından ele.", "Mardin güzel bir şehir, tezim de güzel."],
        answer: 0,
        vocab: ["tez", "kaynakca"],
        explain: L("X-i … açısından ele almak = to deal with X from … point of view.", "X-i … açısından ele almak = يتناول X من منظور …", "ele alıyorum"),
      }),
    },
    {
      kind: "culture",
      emoji: "🏛️",
      title: L("Studying in Türkiye", "الدراسة في تركيا", "Türkiye'de okumak"),
      body: L(
        "Turkish universities accept international students through their own exams (YÖS) or SAT scores, and many programmes require a TÖMER certificate at C1 for Turkish-taught degrees. Theses follow APA style; a thesis has an “Özet” (Turkish abstract) and an “Abstract” (English). Professors are addressed as “Hocam”.",
        "تقبل الجامعات التركية الطلاب الدوليين عبر امتحاناتها الخاصة (YÖS) أو درجات SAT، وتشترط برامج كثيرة شهادة TÖMER بمستوى C1 للبرامج التي تُدرَّس بالتركية. وتتبع الأطروحات نظام APA، وفيها «Özet» (ملخّص بالتركية) و«Abstract» (ملخّص بالإنجليزية). ويُخاطَب الأساتذة بـ «Hocam».",
        "YÖS, TÖMER C1, Özet / Abstract, “Hocam”.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l4-r1", skill: "reading", tag: "academic", prompt: P.read, passage: abstract, stimulus: { tr: "Araştırmanın temel varsayımı nedir?" }, options: [{ gloss: G("Tourism is both an opportunity and a threat for the heritage.", "السياحة فرصة وتهديد للتراث معًا.") }, { gloss: G("Tourism has no effect.", "السياحة لا أثر لها.") }, { gloss: G("The city should close to tourists.", "يجب إغلاق المدينة أمام السيّاح.") }], answer: 0, vocab: ["varsayim"], explain: L("“…turizmin … hem bir fırsat hem de bir tehdit oluşturduğudur.”", "«…turizmin … hem bir fırsat hem de bir tehdit oluşturduğudur.»", "fırsat ve tehdit") }) },
    { kind: "exercise", ex: choice({ id: "c1l4-r2", skill: "reading", tag: "academic", prompt: P.read, passage: abstract, stimulus: { tr: "Bulgular neyi göstermektedir?" }, options: [{ gloss: G("Restoration can’t continue without local participation.", "لا يمكن أن يستمرّ الترميم دون مشاركة المحلّيين.") }, { gloss: G("Tourism must stop.", "يجب وقف السياحة.") }, { gloss: G("The data are unreliable.", "البيانات غير موثوقة.") }], answer: 0, vocab: ["bulgu"], explain: L("“…yerel halkın katılımı olmadan sürdürülemeyeceğini göstermektedir.”", "«…yerel halkın katılımı olmadan sürdürülemeyeceğini göstermektedir.»", "katılım") }) },
    { kind: "exercise", ex: listenText("c1l4-l1", "Bu çalışmada iki dilli çocukların okul başarısı ele alınmaktadır.", ["Bu çalışmada iki dilli çocukların okul başarısı ele alınmaktadır.", "Bu çalışmada iki dilli çocuklar okula alınmamaktadır.", "Çocuklar bu çalışmayı ele almıştır."], L("ele alınmaktadır = is dealt with.", "ele alınmaktadır = يُتناوَل.", "ele alınmaktadır"), "academic") },
    { kind: "exercise", ex: translate({ id: "c1l4-t1", skill: "writing", tag: "academic", source: G("The findings show that tourism is growing. (academic)", "تُظهر النتائج أن السياحة تنمو. (أكاديمي)"), accept: ["Bulgular turizmin büyüdüğünü göstermektedir", "Bulgular turizmin arttığını göstermektedir", "Bulgular turizmin geliştiğini göstermektedir", "Bulgular turizmin büyümekte olduğunu göstermektedir"], vocab: ["bulgu"], explain: L("Bulgular + noun clause (-DIğInI) + göstermektedir.", "Bulgular + جملة مصدرية (‎-DIğInI) + göstermektedir.", "büyüdüğünü göstermektedir") }) },
    { kind: "exercise", ex: arrange({ id: "c1l4-a1", skill: "writing", tag: "academic", gloss: G("The data were obtained from 120 interviews.", "جُمعت البيانات من 120 مقابلة."), words: ["Veriler", "120", "görüşmeden", "elde", "edilmiştir"], distractors: ["ettim"], vocab: ["veri"], explain: L("elde etmek (obtain) → passive elde edilmiştir.", "elde etmek (يحصل) ← المجهول elde edilmiştir.", "elde edilmiştir") }) },
    { kind: "exercise", ex: matchVocab("c1l4-m1", ["arastirma", "bulgu", "varsayim", "kaynakca"]) },
    { kind: "exercise", ex: pictureChoice("tez", ["veri", "makale", "kaynakca"], "c1l4-pc") },
    { kind: "exercise", ex: speak("c1l4-speak", "Bu konu ekonomik açıdan çok önemlidir.", G("This topic is very important in economic terms.", "هذا الموضوع مهمّ جدًّا من الناحية الاقتصادية."), ["acisindan"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 5 · Numbers that talk: describing data ═══════════════════ */

const report = {
  tr: "Grafikte Mardin'e gelen turist sayısının 2014-2024 yılları arasındaki değişimi görülmektedir. 2014'te yaklaşık 300 bin olan ziyaretçi sayısı 2019'da 900 bine ulaşarak zirve yapmıştır. 2020'de salgın nedeniyle belirgin bir düşüş yaşanmış, sayı 250 bine gerilemiştir. Ancak sonraki yıllarda hızlı bir toparlanma görülmüş ve 2024'te ziyaretçi sayısı 2014'e oranla üç katına çıkmıştır. Yabancı turistlerin oranı ise ortalama yüzde on beş civarında kalmıştır. Genel eğilim, iç turizmin büyümeye devam edeceğini göstermektedir.",
  gloss: G(
    "The graph shows the change in the number of tourists coming to Mardin between 2014 and 2024. The number of visitors, which was about 300,000 in 2014, peaked in 2019, reaching 900,000. In 2020 there was a marked fall due to the pandemic, and the number dropped to 250,000. However, in the following years a rapid recovery was seen, and in 2024 the number of visitors tripled compared with 2014. The proportion of foreign tourists, on the other hand, stayed at around fifteen percent on average. The general trend indicates that domestic tourism will continue to grow.",
    "يُظهر الرسم البياني تغيّر عدد السيّاح القادمين إلى ماردين بين عامي 2014 و2024. فعدد الزوّار الذي كان نحو 300 ألف عام 2014 بلغ ذروته عام 2019 بوصوله إلى 900 ألف. وفي عام 2020 حدث انخفاض ملحوظ بسبب الجائحة، فتراجع العدد إلى 250 ألفًا. لكن السنوات التالية شهدت تعافيًا سريعًا، وفي عام 2024 تضاعف عدد الزوّار ثلاث مرات مقارنة بعام 2014. أما نسبة السيّاح الأجانب فبقيت في المتوسّط حول خمسة عشر في المئة. ويشير الاتجاه العام إلى أن السياحة الداخلية ستواصل النموّ.",
  ),
};

export const dataLesson: Lesson = {
  id: "c1-data",
  unit: "c1-u2",
  order: 2,
  emoji: "📈",
  title: L("Numbers That Talk: Describing Data", "أرقام تتكلّم: وصف البيانات", "Veri betimleme"),
  subtitle: L("yüzde · iki katına çıktı · zirve yaptı · -A oranla · eğilim", "yüzde · iki katına çıktı · zirve yaptı · ‎-A oranla · eğilim", "Grafik ve istatistik dili"),
  objectives: [
    L("Describe rises, falls, peaks and stability", "وصف الارتفاع والانخفاض والذروة والثبات", "Artış, düşüş, zirve"),
    L("Compare figures: -A oranla, iki katı, yarısı, -DAn fazla", "مقارنة الأرقام: ‎-A oranla وiki katı وyarısı و‎-DAn fazla", "Karşılaştırma"),
    L("Read percentages, fractions and approximate numbers", "قراءة النسب المئوية والكسور والأرقام التقريبية", "Yüzde, kesir, yaklaşık sayılar"),
  ],
  vocab: ["oran", "grafik", "ortalama", "iki-kati", "nufus", "istatistik", "zirve", "belirgin", "karsilastirmak", "egilim"],
  grammar: ["describing-data"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "📊",
      title: L("Mardin by the numbers", "ماردين بالأرقام", "Rakamlarla Mardin"),
      text: L(
        "The municipality of Mardin has prepared a report on tourism, and you have to present it. Describing a graph is a classic task in Turkish exams (TÖMER, YDS) and in business. You need verbs of change, comparison words and the right way to read numbers aloud.",
        "أعدّت بلدية ماردين تقريرًا عن السياحة وعليك أن تعرضه. ووصف الرسم البياني مهمّة كلاسيكية في امتحانات التركية (TÖMER وYDS) وفي العمل. وتحتاج إلى أفعال التغيّر وكلمات المقارنة والطريقة الصحيحة لقراءة الأرقام بصوت عالٍ.",
        "Grafik betimlemek: sınavlarda ve iş hayatında.",
      ),
    },
    { kind: "vocab", title: L("Data words", "مفردات البيانات", "Veri kelimeleri"), items: ["oran", "grafik", "ortalama", "iki-kati", "nufus", "istatistik", "zirve", "belirgin", "karsilastirmak", "egilim"] },
    {
      kind: "explain",
      title: L("Verbs of change", "أفعال التغيّر", "Değişim fiilleri"),
      body: L(
        "**Up:** **artmak** (increase) · **yükselmek** (rise) · **X'e çıkmak / ulaşmak** (reach X) · **iki katına çıkmak** (double) · **zirve yapmak** (peak)\n**Down:** **azalmak** (decrease) · **düşmek** (fall) · **X'e gerilemek** (drop back to X) · **yarı yarıya azalmak** (halve)\n**Stable:** **sabit kalmak** (stay stable) · **X civarında seyretmek** (hover around X)\n**How much:** **belirgin / hızlı / hafif bir artış** (a marked / rapid / slight increase)\nNumbers: **yüzde on beş** (%15 — the % comes first!) · **dörtte bir** (a quarter) · **üçte iki** (two thirds) · **yaklaşık / civarında** (about) · **…-DAn fazla / az** (more / less than)",
        "**الارتفاع:** **artmak** (يزداد) · **yükselmek** (يرتفع) · **X'e çıkmak / ulaşmak** (يبلغ X) · **iki katına çıkmak** (يتضاعف) · **zirve yapmak** (يبلغ الذروة)\n**الانخفاض:** **azalmak** (يقلّ) · **düşmek** (ينخفض) · **X'e gerilemek** (يتراجع إلى X) · **yarı yarıya azalmak** (ينخفض إلى النصف)\n**الثبات:** **sabit kalmak** (يبقى ثابتًا) · **X civarında seyretmek** (يتأرجح حول X)\n**المقدار:** **belirgin / hızlı / hafif bir artış** (ارتفاع ملحوظ / سريع / طفيف)\nالأرقام: **yüzde on beş** (%15 — كلمة yüzde تأتي أولًا!) · **dörtte bir** (الربع) · **üçte iki** (الثلثان) · **yaklaşık / civarında** (نحو) · **…-DAn fazla / az** (أكثر / أقلّ من)",
        "artmak, azalmak, zirve yapmak, sabit kalmak; yüzde, dörtte bir.",
      ),
      table: {
        head: [L("Written", "مكتوب", "Yazılı"), L("Read aloud", "يُقرأ", "Okunuşu"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["%15", "yüzde on beş", "15 percent"],
          ["1/4", "dörtte bir", "a quarter"],
          ["2/3", "üçte iki", "two thirds"],
          ["3,5", "üç virgül beş", "3.5"],
          ["1.200.000", "bir milyon iki yüz bin", "1,200,000"],
        ],
      },
      compare: {
        ar: L("Fractions work backwards from Arabic: «ربع» = dörtte bir (one in four); «ثلثان» = üçte iki (two in three). Turkish uses a comma for decimals and dots for thousands.", "الكسور معكوسة مقارنة بالعربية: «الربع» = dörtte bir (واحد من أربعة)، و«الثلثان» = üçte iki (اثنان من ثلاثة). وتستخدم التركية الفاصلة للكسور العشرية والنقطة للآلاف.", "Kesirler: dörtte bir; ondalık virgül."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l5-c1", skill: "vocabulary", tag: "describing-data", prompt: L("How do you read “%40”?", "كيف تقرأ «%40»؟", "“%40” nasıl okunur?"), options: [{ tr: "yüzde kırk" }, { tr: "kırk yüzde" }, { tr: "kırkta yüz" }], answer: 0, explain: L("yüzde comes first: yüzde kırk.", "‏yüzde تأتي أولًا: yüzde kırk.", "yüzde kırk") }) },
    { kind: "exercise", ex: fill({ id: "c1l5-f1", skill: "vocabulary", tag: "describing-data", sentence: "Turist sayısı on yılda iki ___ çıktı.", gloss: G("The number of tourists doubled in ten years.", "تضاعف عدد السيّاح خلال عشر سنوات."), options: ["katına", "kata", "kez"], answer: 0, vocab: ["iki-kati"], explain: L("iki katına çıkmak = to double.", "iki katına çıkmak = يتضاعف.", "iki katına") }) },
    { kind: "exercise", ex: fill({ id: "c1l5-f2", skill: "vocabulary", tag: "describing-data", sentence: "Satışlar ağustosta ___ yaptı, eylülde düşmeye başladı.", gloss: G("Sales peaked in August and began to fall in September.", "بلغت المبيعات ذروتها في آب وبدأت تنخفض في أيلول."), options: ["zirve", "dip", "ortalama"], answer: 0, vocab: ["zirve"], explain: L("zirve yapmak = to peak.", "zirve yapmak = يبلغ الذروة.", "zirve yaptı") }) },
    {
      kind: "explain",
      title: L("Comparing figures", "مقارنة الأرقام", "Rakamları karşılaştırmak"),
      body: L(
        "**X'e oranla / X'e göre / X ile karşılaştırıldığında** = compared with X:\n**2024'te ziyaretçi sayısı 2014'e oranla üç katına çıktı.**\n**X'in iki katı** (twice X) · **X'in yarısı** (half of X) · **X'ten yüzde 20 fazla** (20% more than X)\n**en yüksek / en düşük seviyeye ulaşmak** (reach the highest / lowest level)\n**ise** contrasts two groups: **Erkeklerin oranı %60, kadınların oranı ise %40.** (… while that of women is 40%.)\nVerbal noun for “the rise of …”: **fiyatların artması** · **nüfusun azalması**.",
        "**X'e oranla / X'e göre / X ile karşılaştırıldığında** = مقارنة بـ X:\n**2024'te ziyaretçi sayısı 2014'e oranla üç katına çıktı.** (في 2024 تضاعف عدد الزوّار ثلاث مرات مقارنة بـ 2014.)\n**X'in iki katı** (ضعف X) · **X'in yarısı** (نصف X) · **X'ten yüzde 20 fazla** (أكثر من X بـ 20%)\n**en yüksek / en düşük seviyeye ulaşmak** (يبلغ أعلى / أدنى مستوى)\nوتقابل **ise** بين مجموعتين: **Erkeklerin oranı %60, kadınların oranı ise %40.** (… أما نسبة النساء فـ 40%.)\nوالمصدر لـ «ارتفاع …»: **fiyatların artması** · **nüfusun azalması**.",
        "-A oranla, iki katı, yarısı, ise ile karşıtlık.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l5-f3", skill: "grammar", tag: "describing-data", sentence: "Erkek öğrencilerin oranı %55, kız öğrencilerin oranı ___ %45.", gloss: G("The proportion of male students is 55%, while that of female students is 45%.", "نسبة الطلاب الذكور 55%، أما نسبة الطالبات فـ 45%."), options: ["ise", "ki", "de"], answer: 0, vocab: ["oran"], explain: L("ise contrasts two groups.", "‏ise تقابل بين مجموعتين.", "ise") }) },
    { kind: "exercise", ex: choice({ id: "c1l5-c2", skill: "grammar", tag: "describing-data", prompt: L("“Compared with last year, unemployment fell slightly.”", "«مقارنة بالعام الماضي انخفضت البطالة قليلًا.»", "Çevir:"), options: [{ tr: "Geçen yıla oranla işsizlikte hafif bir düşüş oldu." }, { tr: "Geçen yıl işsizlik hafif arttı oranla." }, { tr: "Geçen yıla rağmen işsizlik iki katına çıktı." }], answer: 0, explain: L("-A oranla + hafif bir düşüş.", "‎-A oranla + hafif bir düşüş.", "geçen yıla oranla") }) },
    { kind: "exercise", ex: suffix({ id: "c1l5-s1", skill: "grammar", tag: "describing-data", root: "art", rootGloss: G("increase", "يزداد"), target: G("the increase of (prices)", "ازدياد (الأسعار)"), slots: [{ options: ["ma", "me", "ış"], answer: "ma", role: R.nom }, { options: ["sı", "si", "ı"], answer: "sı", role: R.poss }], explain: L("fiyatların art + ma + sı = the rising of prices.", "fiyatların art + ma + sı = ارتفاع الأسعار.", "artması") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l5-d1",
        skill: "speaking",
        tag: "describing-data",
        lines: [
          { speaker: "Müdür", tr: "Grafiği kısaca özetler misiniz?", gloss: G("Could you briefly summarise the graph?", "هل تلخّص الرسم البياني باختصار؟") },
          { speaker: "Uzman", tr: "Tabii. Ziyaretçi sayısı 2019'da zirve yaptı, 2020'de belirgin bir düşüş yaşandı, sonra hızla toparlandı.", gloss: G("Of course. Visitor numbers peaked in 2019, there was a marked fall in 2020, then they recovered quickly.", "بالطبع. بلغ عدد الزوّار ذروته عام 2019، وحدث انخفاض ملحوظ عام 2020، ثم تعافى بسرعة.") },
          { speaker: "Müdür", tr: "Peki genel eğilim nedir?", gloss: G("And what is the general trend?", "وما الاتجاه العام؟") },
        ],
        gap: 1,
        options: ["Tabii. Ziyaretçi sayısı 2019'da zirve yaptı, 2020'de belirgin bir düşüş yaşandı, sonra hızla toparlandı.", "Tabii. Grafik yüzde zirve düştü kat.", "Ziyaretçiler grafiği çok sevdi."],
        answer: 0,
        vocab: ["zirve", "belirgin"],
        explain: L("A clear summary: peak, fall, recovery.", "تلخيص واضح: ذروة، انخفاض، تعافٍ.", "zirve, düşüş, toparlanma"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "c1l5-r1", skill: "reading", tag: "describing-data", prompt: P.read, passage: report, stimulus: { tr: "Ziyaretçi sayısı hangi yıl zirve yapmıştır?" }, options: [{ tr: "2019" }, { tr: "2020" }, { tr: "2024" }], answer: 0, vocab: ["zirve"], explain: L("“…2019'da 900 bine ulaşarak zirve yapmıştır.”", "«…2019'da 900 bine ulaşarak zirve yapmıştır.»", "2019") }) },
    { kind: "exercise", ex: choice({ id: "c1l5-r2", skill: "reading", tag: "describing-data", prompt: P.read, passage: report, stimulus: { tr: "2024'teki ziyaretçi sayısı 2014'e oranla nasıldır?" }, options: [{ gloss: G("Three times as many", "ثلاثة أضعاف") }, { gloss: G("Half", "النصف") }, { gloss: G("The same", "نفسه") }], answer: 0, vocab: ["iki-kati"], explain: L("“…2014'e oranla üç katına çıkmıştır.”", "«…2014'e oranla üç katına çıkmıştır.»", "üç katı") }) },
    { kind: "exercise", ex: listenText("c1l5-l1", "Kadın çalışanların oranı yüzde otuzdan yüzde kırk beşe yükseldi.", ["Kadın çalışanların oranı yüzde otuzdan yüzde kırk beşe yükseldi.", "Kadın çalışanların oranı yüzde kırk beşten yüzde otuza düştü.", "Kadın çalışanların sayısı sabit kaldı."], L("-DAn … -A yükselmek = to rise from … to …", "‎-DAn … ‎-A yükselmek = يرتفع من … إلى …", "otuzdan kırk beşe"), "describing-data") },
    { kind: "exercise", ex: translate({ id: "c1l5-t1", skill: "writing", tag: "describing-data", source: G("a quarter of the population", "ربع السكّان"), accept: ["nüfusun dörtte biri", "Nüfusun dörtte biri"], vocab: ["nufus"], explain: L("X'in dörtte biri = a quarter of X.", "X'in dörtte biri = ربع X.", "nüfusun dörtte biri") }) },
    { kind: "exercise", ex: arrange({ id: "c1l5-a1", skill: "writing", tag: "describing-data", gloss: G("The average temperature has risen by two degrees.", "ارتفع متوسّط الحرارة درجتين."), words: ["Ortalama", "sıcaklık", "iki", "derece", "yükselmiştir"], distractors: ["zirve"], vocab: ["ortalama"], explain: L("ortalama = average; -mIştIr for a confirmed change.", "ortalama = متوسّط؛ و‎-mIştIr لتغيّر مؤكَّد.", "yükselmiştir") }) },
    { kind: "exercise", ex: matchVocab("c1l5-m1", ["oran", "grafik", "istatistik", "egilim"]) },
    { kind: "exercise", ex: typeWord("ortalama", "c1l5-tw") },
    { kind: "exercise", ex: speak("c1l5-speak", "Grafikte belirgin bir artış görülmektedir.", G("A marked increase can be seen in the graph.", "يُلاحَظ في الرسم البياني ارتفاع ملحوظ."), ["grafik", "belirgin"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 6 · Heavy nouns: nominalization ═══════════════════ */

const essay = {
  tr: "Mardin'de birden fazla dilin bir arada yaşaması, kentin en önemli özelliklerinden biridir. Çocukların evde Arapça ya da Süryanice, okulda Türkçe konuşması onlara erken yaşta güçlü bir dil farkındalığı kazandırmaktadır. Ancak azınlık dillerinin korunması kolay bir süreç değildir; gençlerin büyük şehirlere göç etmesi bu dillerin geleceğini tehdit etmektedir. Uzmanlara göre çözüm, ana dilde eğitimin desteklenmesinden ve yerel kültürün değerinin anlaşılmasından geçmektedir.",
  gloss: G(
    "The coexistence of more than one language in Mardin is one of the city’s most important features. Children speaking Arabic or Syriac at home and Turkish at school gives them strong language awareness at an early age. However, protecting minority languages is not an easy process; young people’s migration to big cities threatens the future of these languages. According to experts, the solution lies in supporting mother-tongue education and in understanding the value of local culture.",
    "إن تعايش أكثر من لغة في ماردين من أهمّ سمات المدينة. فتكلّم الأطفال العربية أو السريانية في البيت والتركية في المدرسة يكسبهم وعيًا لغويًّا قويًّا في سنّ مبكرة. لكن الحفاظ على لغات الأقليات ليس عملية سهلة؛ فهجرة الشباب إلى المدن الكبرى تهدّد مستقبل هذه اللغات. ويرى الخبراء أن الحلّ يمرّ عبر دعم التعليم باللغة الأمّ وفهم قيمة الثقافة المحلية.",
  ),
};

export const nominalizationLesson: Lesson = {
  id: "c1-nominalization",
  unit: "c1-u2",
  order: 3,
  emoji: "🧱",
  title: L("Heavy Nouns: Nominalization", "الأسماء الثقيلة: التحويل إلى المصدر", "Adlaştırma"),
  subtitle: L("dillerin korunması · göç etmesi · anlayış · gelişim", "dillerin korunması · göç etmesi · anlayış · gelişim", "-mA, -Iş, -mAk, -DIk"),
  objectives: [
    L("Turn whole sentences into nouns with -mA and -DIk", "تحويل جمل كاملة إلى أسماء بـ ‎-mA و‎-DIk", "Cümleyi adlaştırmak"),
    L("Choose between -mA, -mAk, -Iş and -DIk", "الاختيار بين ‎-mA و‎-mAk و‎-Iş و‎-DIk", "-mA / -mAk / -Iş / -DIk"),
    L("Read and build dense, written noun phrases", "قراءة عبارات اسمية كثيفة مكتوبة وبناؤها", "Yoğun isim öbekleri"),
  ],
  vocab: ["kavram", "surec", "gelisim", "anlayis", "yaklasim", "farkindalik", "onem", "gereklilik", "telkari", "suryani"],
  grammar: ["nominalization"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🪡",
      title: L("Mardin’s silver threads", "خيوط ماردين الفضّية", "Mardin'in gümüş telleri"),
      text: L(
        "In Mardin’s bazaar, telkari masters twist silver into lace-like jewellery — one thin thread at a time. Written Turkish does something similar: it twists whole sentences into nouns and weaves them into one long phrase. “Children speak two languages” becomes “children’s speaking of two languages”. This is the key to reading newspapers and books.",
        "في سوق ماردين يلفّ صنّاع التلكاري الفضّة حُليًّا كالدانتيل خيطًا رفيعًا بعد خيط. والتركية المكتوبة تفعل شيئًا مشابهًا: تحوّل الجمل الكاملة إلى أسماء وتنسجها في عبارة واحدة طويلة. فـ«الأطفال يتكلّمون لغتين» تصبح «تكلُّم الأطفال لغتين». وهذا مفتاح قراءة الصحف والكتب.",
        "Telkari gibi: cümleler isimlere dönüşür.",
      ),
    },
    { kind: "vocab", title: L("Abstract nouns", "أسماء مجرّدة", "Soyut isimler"), items: ["kavram", "surec", "gelisim", "anlayis", "yaklasim", "farkindalik", "onem", "gereklilik", "telkari", "suryani"] },
    {
      kind: "explain",
      title: L("From sentence to noun: -mA and -DIk", "من الجملة إلى الاسم: ‎-mA و‎-DIk", "Cümleden isme"),
      body: L(
        "Any sentence can become a noun. The subject goes into the **genitive**, the verb takes **-mA** (action) or **-DIk / -(y)AcAk** (fact) + **possessive**, and then any case:\n**Çocuklar iki dil konuşuyor.** → **çocukların iki dil konuşması** (children’s speaking two languages)\n**Gençler göç ediyor.** → **gençlerin göç etmesi** · as subject: **Gençlerin göç etmesi dilleri tehdit ediyor.**\n**Diller korunmalı.** → **dillerin korunması** (the protection of languages)\nUse **-mA** for actions, wishes, necessity (**istemek, gerek, önemli**); use **-DIk** for facts you know, say or see (**bilmek, söylemek, görmek**):\n**Gelmesi önemli.** (It’s important that he comes.) · **Geldiğini biliyorum.** (I know that he came.)",
        "يمكن تحويل أيّ جملة إلى اسم: يأخذ الفاعل **حالة الإضافة**، ويأخذ الفعل **-mA** (للفعل) أو **-DIk / -(y)AcAk** (للحقيقة) + **الملكية**، ثم أيّ حالة:\n**Çocuklar iki dil konuşuyor.** ← **çocukların iki dil konuşması** (تكلُّم الأطفال لغتين)\n**Gençler göç ediyor.** ← **gençlerin göç etmesi** · وفاعلًا: **Gençlerin göç etmesi dilleri tehdit ediyor.** (هجرة الشباب تهدّد اللغات.)\n**Diller korunmalı.** ← **dillerin korunması** (حماية اللغات)\nاستخدم **-mA** للأفعال والرغبات والوجوب (**istemek وgerek وönemli**)، و**-DIk** للحقائق التي تعرفها أو تقولها أو تراها (**bilmek وsöylemek وgörmek**):\n**Gelmesi önemli.** (من المهمّ أن يأتي.) · **Geldiğini biliyorum.** (أعلم أنه جاء.)",
        "Özne tamlayan, fiil -mA / -DIk + iyelik.",
      ),
      compare: {
        ar: L("This is exactly the Arabic مصدر + إضافة: «حمايةُ اللغاتِ» = dillerin korunması; «هجرةُ الشبابِ» = gençlerin göç etmesi. Arabic academic prose loves it too.", "هذا تمامًا المصدر المضاف في العربية: «حمايةُ اللغاتِ» = dillerin korunması، و«هجرةُ الشبابِ» = gençlerin göç etmesi. والنثر الأكاديمي العربي يحبّه أيضًا.", "Arapça mastar + izafet."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "c1l6-s1", skill: "grammar", tag: "nominalization", root: "konuş", rootGloss: G("speak", "يتكلّم"), target: G("(children’s) speaking", "تكلُّم (الأطفال)"), slots: [{ options: ["ma", "mak", "tuk"], answer: "ma", role: R.nom }, { options: ["sı", "ı", "si"], answer: "sı", role: R.poss }], explain: L("çocukların konuş + ma + sı = konuşması.", "çocukların konuş + ma + sı = konuşması.", "konuşması") }) },
    { kind: "exercise", ex: fill({ id: "c1l6-f1", skill: "grammar", tag: "nominalization", sentence: "Gençlerin büyük şehirlere göç ___ köyleri boşaltıyor.", gloss: G("Young people’s migrating to big cities is emptying the villages.", "هجرة الشباب إلى المدن الكبرى تُفرغ القرى."), options: ["etmesi", "ediyor", "etmek"], answer: 0, explain: L("Genitive subject (gençlerin) → -mAsI.", "فاعل بالإضافة (gençlerin) ← ‎-mAsI.", "göç etmesi") }) },
    { kind: "exercise", ex: choice({ id: "c1l6-c1", skill: "grammar", tag: "nominalization", prompt: L("“I know that she studied in Mardin.” (a fact)", "«أعلم أنها درست في ماردين.» (حقيقة)", "Bir bilgi:"), options: [{ tr: "Mardin'de okuduğunu biliyorum." }, { tr: "Mardin'de okumasını biliyorum." }, { tr: "Mardin'de okumak biliyorum." }], answer: 0, explain: L("A known fact → -DIk: okuduğunu.", "حقيقة معروفة ← ‎-DIk: okuduğunu.", "okuduğunu") }) },
    {
      kind: "explain",
      title: L("-mAk, -Iş and noun stacks", "‎-mAk و‎-Iş وتكديس الأسماء", "-mAk, -Iş ve isim öbekleri"),
      body: L(
        "**-mAk** = the infinitive, no owner: **Dil öğrenmek zordur.** (Learning a language is hard.) — no possessive, general statement.\n**-Iş** = the way / manner of an action, often lexicalised: **anla → anlayış** (understanding) · **yaklaş → yaklaşım** (approach) · **bak → bakış** (view) · **giriş, çıkış**\n**-(I)m / -It / -Im**: **gelişim** (development) · **süreç** (process) · **seçim** (election)\nWritten Turkish stacks nouns: **ana dilde eğitimin desteklenmesi** (the supporting of education in the mother tongue) · **yerel kültürün değerinin anlaşılması** (the understanding of the value of local culture). Read them backwards from the last word!",
        "**-mAk** = المصدر بلا مالك: **Dil öğrenmek zordur.** (تعلّم اللغة صعب.) — بلا ملكية، حكم عامّ.\n**-Iş** = طريقة الفعل وكيفيّته، وغالبًا صار اسمًا مستقلًّا: **anla ← anlayış** (فهم) · **yaklaş ← yaklaşım** (مقاربة) · **bak ← bakış** (نظرة) · **giriş وçıkış**\n**-(I)m / -It / -Im**: **gelişim** (نموّ) · **süreç** (عملية) · **seçim** (انتخابات)\nوالتركية المكتوبة تكدّس الأسماء: **ana dilde eğitimin desteklenmesi** (دعم التعليم باللغة الأمّ) · **yerel kültürün değerinin anlaşılması** (فهم قيمة الثقافة المحلية). اقرأها بالعكس بدءًا من الكلمة الأخيرة!",
        "-mAk (genel), -Iş (biçim), isim öbekleri sondan okunur.",
      ),
      table: {
        head: [L("Form", "الصيغة", "Biçim"), L("Use", "الاستعمال", "Kullanım"), L("Example", "مثال", "Örnek")],
        rows: [
          ["-mAk", "general, no owner", "Okumak güzeldir."],
          ["-mA + poss.", "someone’s action / wish", "Onun okuması önemli."],
          ["-DIk + poss.", "known fact", "Okuduğunu biliyorum."],
          ["-Iş", "manner / lexical noun", "okuyuş, anlayış"],
        ],
      },
    },
    { kind: "exercise", ex: fill({ id: "c1l6-f2", skill: "grammar", tag: "nominalization", sentence: "Yabancı dil ___ her yaşta mümkündür.", gloss: G("Learning a foreign language is possible at any age.", "تعلّم لغة أجنبية ممكن في أيّ سنّ."), options: ["öğrenmek", "öğrendiği", "öğrenmesini"], answer: 0, explain: L("General statement, no owner → -mAk.", "حكم عامّ بلا مالك ← ‎-mAk.", "öğrenmek") }) },
    { kind: "exercise", ex: choice({ id: "c1l6-c2", skill: "vocabulary", tag: "nominalization", prompt: L("Noun from yaklaşmak (approach) meaning “an approach (method)”:", "اسم من yaklaşmak بمعنى «مقاربة (منهج)»:", "yaklaşmak → ?"), options: [{ tr: "yaklaşım" }, { tr: "yaklaşma" }, { tr: "yaklaşık" }], answer: 0, vocab: ["yaklasim"], explain: L("yaklaşım = approach (method); yaklaşık = approximately.", "yaklaşım = مقاربة؛ yaklaşık = تقريبًا.", "yaklaşım") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l6-d1",
        skill: "speaking",
        tag: "nominalization",
        lines: [
          { speaker: "Gazeteci", tr: "Sizce bu dillerin yaşaması için ne gerekiyor?", gloss: G("In your view, what is needed for these languages to survive?", "برأيك ما الذي يلزم لبقاء هذه اللغات حيّة؟") },
          { speaker: "Dilbilimci", tr: "Ailelerin evde ana dili konuşmaya devam etmesi ve okulların bunu desteklemesi gerekiyor.", gloss: G("Families need to keep speaking the mother tongue at home and schools need to support it.", "يجب أن تواصل العائلات التكلّم باللغة الأمّ في البيت وأن تدعم المدارس ذلك.") },
          { speaker: "Gazeteci", tr: "Çok teşekkürler.", gloss: G("Many thanks.", "شكرًا جزيلًا.") },
        ],
        gap: 1,
        options: ["Ailelerin evde ana dili konuşmaya devam etmesi ve okulların bunu desteklemesi gerekiyor.", "Aileler evde konuşmak devam okullar destekler gerekiyor.", "Ailelerin konuştuğu gerek."],
        answer: 0,
        vocab: ["gereklilik"],
        explain: L("Necessity → genitive subject + -mAsI + gerekiyor.", "وجوب ← فاعل بالإضافة + ‎-mAsI + gerekiyor.", "devam etmesi … desteklemesi"),
      }),
    },
    {
      kind: "culture",
      emoji: "⛪",
      title: L("Four languages, one city", "أربع لغات ومدينة واحدة", "Dört dil, bir şehir"),
      body: L(
        "In Mardin you may hear Mesopotamian Arabic in the bazaar, Kurdish in the villages, Syriac (Aramaic, the language of Jesus) at the Deyrulzafaran Monastery and Turkish everywhere. Many families switch languages several times in one conversation. Mardin Artuklu University has departments of Arabic, Kurdish and Syriac.",
        "في ماردين قد تسمع العربية الماردلية في السوق، والكردية في القرى، والسريانية (الآرامية، لغة المسيح) في دير الزعفران، والتركية في كل مكان. وكثير من العائلات تنتقل بين اللغات عدّة مرات في المحادثة الواحدة. وفي جامعة ماردين أرتوقلو أقسام للعربية والكردية والسريانية.",
        "Arapça, Kürtçe, Süryanice, Türkçe.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l6-r1", skill: "reading", tag: "nominalization", prompt: P.read, passage: essay, stimulus: { tr: "Metne göre bu dillerin geleceğini ne tehdit ediyor?" }, options: [{ gloss: G("Young people migrating to big cities", "هجرة الشباب إلى المدن الكبرى") }, { gloss: G("Tourism", "السياحة") }, { gloss: G("Schools teaching too many languages", "تدريس المدارس لغات كثيرة") }], answer: 0, explain: L("“…gençlerin büyük şehirlere göç etmesi bu dillerin geleceğini tehdit etmektedir.”", "«…gençlerin büyük şehirlere göç etmesi bu dillerin geleceğini tehdit etmektedir.»", "göç etmesi") }) },
    { kind: "exercise", ex: choice({ id: "c1l6-r2", skill: "reading", tag: "nominalization", prompt: P.read, passage: essay, stimulus: { tr: "İki dilli büyümek çocuklara ne kazandırıyor?" }, options: [{ gloss: G("Strong language awareness", "وعيًا لغويًّا قويًّا") }, { gloss: G("Higher grades in maths", "درجات أعلى في الرياضيات") }, { gloss: G("Nothing", "لا شيء") }], answer: 0, vocab: ["farkindalik"], explain: L("“…güçlü bir dil farkındalığı kazandırmaktadır.”", "«…güçlü bir dil farkındalığı kazandırmaktadır.»", "dil farkındalığı") }) },
    { kind: "exercise", ex: listenText("c1l6-l1", "Dil öğrenmek uzun bir süreçtir.", ["Dil öğrenmek uzun bir süreçtir.", "Dil öğrendiği uzun bir süreç.", "Dilin öğrenmesi kısa sürdü."], L("-mAk as subject: Dil öğrenmek …", "‎-mAk فاعلًا: Dil öğrenmek …", "öğrenmek"), "nominalization") },
    { kind: "exercise", ex: translate({ id: "c1l6-t1", skill: "writing", tag: "nominalization", source: G("the protection of languages", "حماية اللغات"), accept: ["dillerin korunması", "Dillerin korunması"], explain: L("dil + ler + in (gen.) + koru + n + ma + sı.", "dil + ler + in (إضافة) + koru + n + ma + sı.", "dillerin korunması") }) },
    { kind: "exercise", ex: arrange({ id: "c1l6-a1", skill: "writing", tag: "nominalization", gloss: G("Understanding the importance of this topic takes time.", "فهم أهمية هذا الموضوع يستغرق وقتًا."), words: ["Bu", "konunun", "öneminin", "anlaşılması", "zaman", "alır"], distractors: ["anladığı"], vocab: ["onem"], explain: L("A noun stack: konunun öneminin anlaşılması.", "تكديس أسماء: konunun öneminin anlaşılması.", "anlaşılması") }) },
    { kind: "exercise", ex: matchVocab("c1l6-m1", ["kavram", "surec", "anlayis", "yaklasim"]) },
    { kind: "exercise", ex: pictureChoice("telkari", ["suryani", "kavram", "surec"], "c1l6-pc") },
    { kind: "exercise", ex: speak("c1l6-speak", "Ana dilin korunması büyük önem taşır.", G("The protection of the mother tongue is of great importance.", "حماية اللغة الأمّ ذات أهمية كبيرة."), ["onem"]) },
  ],
};
