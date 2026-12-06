/**
 * C1 · Unit 4 · Çanakkale — Literature & style.
 * Literary narrative (historical present, -(y)ArAk, -cAsInA / -mIşçAsInA,
 * -DI mI, -(y)IncA), register shifts (slang ↔ neutral ↔ formal ↔ honorific)
 * and essay structure (giriş–gelişme–sonuç, tez cümlesi, karşı görüş).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  casina: L("as if -cAsInA", "كأنّ ‎-cAsInA", "-cAsInA"),
  mis: L("-mIş", "‎-mIş", "-mIş"),
  arak: L("by / while -(y)ArAk", "‎-(y)ArAk", "-(y)ArAk"),
};

/* ═══════════════════ C1 · Lesson 10 · Telling it like a novelist ═══════════════════ */

const story = {
  tr: "Nisan 1915. Mehmet siperde, elinde annesinden gelen mektupla oturuyor. Mektubu üçüncü kez okuyor; sanki her okuyuşta annesinin sesini duyarcasına gözlerini kapatıyor. Birden top sesleri başlıyor. Mehmet mektubu katlayarak cebine koyuyor. Gece oldu mu siperlerde derin bir sessizlik çökerdi; askerler o saatlerde memleketlerini düşünürdü. Yıllar sonra torununa bu geceyi anlatırken, “O mektup beni hayatta tuttu,” diyecekti.",
  gloss: G(
    "April 1915. Mehmet is sitting in the trench with the letter from his mother in his hand. He reads the letter for the third time; he closes his eyes as if he could hear his mother’s voice with every reading. Suddenly the sound of cannon begins. Mehmet folds the letter and puts it in his pocket. Whenever night fell, a deep silence would settle over the trenches; at those hours the soldiers would think of their homeland. Years later, telling his grandson about this night, he would say, “That letter kept me alive.”",
    "نيسان 1915. يجلس محمد في الخندق وفي يده الرسالة التي وصلته من أمّه. يقرأ الرسالة للمرّة الثالثة، ويغمض عينيه كأنه يسمع صوت أمّه مع كل قراءة. وفجأة تبدأ أصوات المدافع. فيطوي محمد الرسالة ويضعها في جيبه. وكان كلّما حلّ الليل يخيّم على الخنادق صمت عميق، وكان الجنود يفكّرون في تلك الساعات في ديارهم. وبعد سنوات، وهو يحكي لحفيده عن تلك الليلة، سيقول: «تلك الرسالة أبقتني على قيد الحياة.»",
  ),
};

export const narrativeLesson: Lesson = {
  id: "c1-narrative",
  unit: "c1-u4",
  order: 1,
  emoji: "📖",
  title: L("Telling It Like a Novelist", "السرد بأسلوب الروائي", "Edebî anlatım"),
  subtitle: L("historical present · -(y)ArAk · -cAsInA · -DI mI · -(y)AcAktI", "الحاضر التاريخي · ‎-(y)ArAk · ‎-cAsInA · ‎-DI mI · ‎-(y)AcAktI", "Anlatım teknikleri"),
  objectives: [
    L("Recognise the narrative present and tense shifts in literature", "التعرّف على الحاضر السردي وتحوّلات الأزمنة في الأدب", "Anlatı zamanları"),
    L("Use -(y)ArAk, -cAsInA / -mIşçAsInA (as if) and -DI mI (whenever)", "استخدام ‎-(y)ArAk و‎-cAsInA / ‎-mIşçAsInA (كأنّ) و‎-DI mI (كلّما)", "-ArAk, -cAsInA, -DI mI"),
    L("Read a short literary passage and identify narrator and plot", "قراءة مقطع أدبي قصير وتحديد الراوي والحبكة", "Anlatıcı ve olay örgüsü"),
  ],
  vocab: ["roman", "anlatici", "kahraman", "olay-orgusu", "siper", "destan", "anit", "truva", "sessizlik", "hasret"],
  grammar: ["literary-narrative"],
  xp: 75,
  steps: [
    {
      kind: "intro",
      scene: "🌊",
      title: L("Çanakkale: Troy and Gallipoli", "جناق قلعة: طروادة وغاليبولي", "Truva ve Gelibolu"),
      text: L(
        "On the shores of the Dardanelles lie two of the world’s great stories: the legend of Troy and the Gallipoli campaign of 1915, where hundreds of thousands died. Turkish novels, poems and memoirs tell these stories with special narrative techniques — they jump into the present tense, describe actions “as if” and look forward from the past.",
        "على ضفاف الدردنيل تقع اثنتان من أعظم حكايات العالم: أسطورة طروادة ومعركة غاليبولي عام 1915 التي قُتل فيها مئات الآلاف. والروايات والقصائد والمذكّرات التركية تروي هذه الحكايات بتقنيات سردية خاصّة: تقفز إلى زمن الحاضر، وتصف الأفعال «كأنّ»، وتنظر إلى المستقبل من الماضي.",
        "Çanakkale: Truva efsanesi ve 1915 Gelibolu; edebî anlatım.",
      ),
    },
    { kind: "vocab", title: L("Literature & history", "الأدب والتاريخ", "Edebiyat ve tarih"), items: ["roman", "anlatici", "kahraman", "olay-orgusu", "siper", "destan", "anit", "truva", "sessizlik", "hasret"] },
    {
      kind: "explain",
      title: L("Narrative tenses", "أزمنة السرد", "Anlatı zamanları"),
      body: L(
        "Literary Turkish moves between tenses for effect:\n• **narrative present** (-iyor) makes the past vivid: **Nisan 1915. Mehmet siperde oturuyor.**\n• **-DI** = main events · **-iyordu** = background · **-mIştI** = earlier events\n• **-(I)rdI** = habitual past (would / used to): **Askerler memleketlerini düşünürdü.**\n• **-(y)AcAktI** = future in the past (would later…): **Yıllar sonra torununa anlatacaktı.**\n• **-mIş** = legends and tales: **Truva'nın surları hiç yıkılmazmış.**\nA classic storytelling hook: **Bir de ne göreyim!** (And what do I see!)",
        "تتنقّل التركية الأدبية بين الأزمنة لغرض فنّي:\n• **الحاضر السردي** (‎-iyor) يجعل الماضي حيًّا: **Nisan 1915. Mehmet siperde oturuyor.** (نيسان 1915. يجلس محمد في الخندق.)\n• **-DI** = الأحداث الرئيسية · **-iyordu** = الخلفية · **-mIştI** = الأحداث الأسبق\n• **-(I)rdI** = العادة في الماضي (كان يفعل): **Askerler memleketlerini düşünürdü.**\n• **-(y)AcAktI** = المستقبل في الماضي (سوف … لاحقًا): **Yıllar sonra torununa anlatacaktı.**\n• **-mIş** = الأساطير والحكايات: **Truva'nın surları hiç yıkılmazmış.** (يُقال إن أسوار طروادة لم تكن تُهدم.)\nوخطّاف سردي كلاسيكي: **Bir de ne göreyim!** (وإذا بي أرى!)",
        "Şimdiki zamanla anlatım, -DI, -iyordu, -mIştI, -(I)rdI, -(y)AcAktI.",
      ),
      table: {
        head: [L("Tense", "الزمن", "Zaman"), L("Literary role", "دوره الأدبي", "Edebî işlev"), L("Example", "مثال", "Örnek")],
        rows: [
          ["-iyor", "vivid narration", "Mehmet mektubu okuyor."],
          ["-(I)rdI", "habit in the past", "Her gece yıldızlara bakardı."],
          ["-mIştI", "earlier background", "Annesi mektubu kışın yazmıştı."],
          ["-(y)AcAktI", "foreshadowing", "Bu, son mektubu olacaktı."],
        ],
      },
      compare: {
        ar: L("Arabic narrative also shifts: «كان يفعل» = -(I)rdI / -iyordu; «سيقول بعد سنوات» = diyecekti; and the historical present «يجلس محمد…» is common in Arabic fiction too.", "السرد العربي يتنقّل أيضًا: «كان يفعل» = ‎-(I)rdI / ‎-iyordu؛ و«سيقول بعد سنوات» = diyecekti؛ والحاضر التاريخي «يجلس محمد…» شائع في الرواية العربية أيضًا.", "Arapça anlatıya benzer."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c1l10-f1", skill: "grammar", tag: "literary-narrative", sentence: "Çocukken her yaz dedemin köyüne ___ .", gloss: G("As a child I used to go to my grandfather’s village every summer.", "كنت في طفولتي أذهب إلى قرية جدّي كل صيف."), options: ["giderdim", "gideceğim", "gitmiştim"], answer: 0, explain: L("Past habit → -(I)rdI.", "عادة في الماضي ← ‎-(I)rdI.", "giderdim") }) },
    { kind: "exercise", ex: fill({ id: "c1l10-f2", skill: "grammar", tag: "literary-narrative", sentence: "O gün bilmiyordu ama bu, annesinden gelen son mektup ___ .", gloss: G("He didn’t know it that day, but this would be the last letter from his mother.", "لم يكن يعلم ذلك اليوم، لكنها ستكون آخر رسالة من أمّه."), options: ["olacaktı", "oldu", "olurdu"], answer: 0, vocab: ["hasret"], explain: L("Foreshadowing → -(y)AcAktI.", "استباق ← ‎-(y)AcAktI.", "olacaktı") }) },
    {
      kind: "explain",
      title: L("Literary converbs: -cAsInA, -(y)ArAk, -DI mI", "الأحوال الأدبية: ‎-cAsInA و‎-(y)ArAk و‎-DI mI", "-cAsInA, -(y)ArAk, -DI mI"),
      body: L(
        "**-cAsInA / -mIşçAsInA** = as if (literary, ≈ sanki … gibi):\n**Deli gibi koşuyordu** → **delicesine koşuyordu** (ran like mad)\n**Hiçbir şey olmamışçasına gülümsedi.** (She smiled as if nothing had happened.)\n**-(y)ArAk** = by / while doing (manner): **Mektubu katlayarak cebine koydu.** (Folding the letter, he put it in his pocket.)\n**-DI mI** = whenever, once: **Gece oldu mu sessizlik çökerdi.** (Whenever night fell, silence would settle.)\n**-(y)IncA** = when, as soon as (B1) — also very common in stories.\n**-(y)AlI** = since: **Gideli üç yıl oldu.** (It’s been three years since he left.)",
        "**-cAsInA / -mIşçAsInA** = كأنّ (أدبي، ≈ sanki … gibi):\n**Deli gibi koşuyordu** ← **delicesine koşuyordu** (كان يركض كالمجنون)\n**Hiçbir şey olmamışçasına gülümsedi.** (ابتسمت كأنّ شيئًا لم يحدث.)\n**-(y)ArAk** = بفعل / وهو يفعل (الكيفية): **Mektubu katlayarak cebine koydu.** (طوى الرسالة ووضعها في جيبه.)\n**-DI mI** = كلّما، ما إن: **Gece oldu mu sessizlik çökerdi.** (كلّما حلّ الليل خيّم الصمت.)\n**-(y)IncA** = عندما، ما إن (B1) — شائعة جدًّا في القصص أيضًا.\n**-(y)AlI** = منذ أن: **Gideli üç yıl oldu.** (مرّت ثلاث سنوات منذ رحيله.)",
        "-cAsInA (sanki gibi), -(y)ArAk, -DI mI, -(y)AlI.",
      ),
    },
    { kind: "exercise", ex: suffix({ id: "c1l10-s1", skill: "grammar", tag: "literary-narrative", root: "ol", rootGloss: G("be, happen", "يكون / يحدث"), target: G("as if (nothing) had happened", "كأنّ (شيئًا) لم يحدث"), slots: [{ options: ["mamış", "mamaş", "madı"], answer: "mamış", role: L("negative + -mIş", "النفي + ‎-mIş", "olumsuz -mIş") }, { options: ["çasına", "casına", "çesine"], answer: "çasına", role: R.casina }], explain: L("ol + mamış + çasına = olmamışçasına.", "ol + mamış + çasına = olmamışçasına.", "olmamışçasına") }) },
    { kind: "exercise", ex: choice({ id: "c1l10-c1", skill: "grammar", tag: "literary-narrative", prompt: L("Literary equivalent of “Sanki her şeyi biliyormuş gibi konuştu.”", "المقابل الأدبي لـ «Sanki her şeyi biliyormuş gibi konuştu.»", "Edebî karşılığı:"), options: [{ tr: "Her şeyi biliyormuşçasına konuştu." }, { tr: "Her şeyi bilerek konuştu mu." }, { tr: "Her şeyi bildi mi konuştu." }], answer: 0, explain: L("sanki … -mIş gibi = -mIşçAsInA.", "sanki … ‎-mIş gibi = ‎-mIşçAsInA.", "biliyormuşçasına") }) },
    { kind: "exercise", ex: fill({ id: "c1l10-f3", skill: "grammar", tag: "literary-narrative", sentence: "Bahar geldi ___ köyün bütün ağaçları çiçek açardı.", gloss: G("Whenever spring came, all the village’s trees would blossom.", "كلّما جاء الربيع كانت أشجار القرية كلّها تُزهر."), options: ["mi", "ki", "de"], answer: 0, explain: L("-DI mI = whenever (+ -(I)rdI).", "‎-DI mI = كلّما (+ ‎-(I)rdI).", "geldi mi") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l10-d1",
        skill: "speaking",
        tag: "literary-narrative",
        lines: [
          { speaker: "Öğretmen", tr: "Romanın anlatıcısı kim?", gloss: G("Who is the novel's narrator?", "مَن راوي الرواية؟") },
          { speaker: "Öğrenci", tr: "Yaşlı bir asker; olayları yıllar sonra torununa anlatıyor. Bu yüzden roman geçmişle şimdi arasında gidip geliyor.", gloss: G("An old soldier; he tells the events to his grandson years later. So the novel moves back and forth between past and present.", "جنديّ عجوز يروي الأحداث لحفيده بعد سنوات، ولذلك تتنقّل الرواية بين الماضي والحاضر.") },
          { speaker: "Öğretmen", tr: "Çok güzel bir gözlem.", gloss: G("A very nice observation.", "ملاحظة جميلة جدًّا.") },
        ],
        gap: 1,
        options: ["Yaşlı bir asker; olayları yıllar sonra torununa anlatıyor. Bu yüzden roman geçmişle şimdi arasında gidip geliyor.", "Romanın anlatıcısı olay örgüsüdür.", "Anlatıcı yok, kahraman da yok."],
        answer: 0,
        vocab: ["anlatici", "roman"],
        explain: L("Identify the narrator and explain the time structure.", "تحديد الراوي وشرح البنية الزمنية.", "anlatıcı"),
      }),
    },
    {
      kind: "culture",
      emoji: "🕯️",
      title: L("Gallipoli remembered", "ذكرى غاليبولي", "Çanakkale'yi anmak"),
      body: L(
        "The 1915 campaign is remembered on 18 March in Türkiye and on 25 April (Anzac Day) in Australia and New Zealand; every year visitors from all sides gather on the peninsula. A memorial carries words attributed to Atatürk telling the mothers of fallen foreign soldiers that their sons “are now lying in our bosom”. Many Arab soldiers from Syria, Iraq and Palestine also fought and died here in the Ottoman army.",
        "تُستذكر معركة 1915 في 18 آذار في تركيا، وفي 25 نيسان (يوم أنزاك) في أستراليا ونيوزيلندا، ويجتمع الزوّار من كل الأطراف على شبه الجزيرة كل عام. ويحمل نُصب تذكاري كلمات تُنسب إلى أتاتورك يخاطب فيها أمّهات الجنود الأجانب القتلى بأن أبناءهن «يرقدون الآن في أحضاننا». وقد قاتل كثير من الجنود العرب من سوريا والعراق وفلسطين ضمن الجيش العثماني وقُتلوا هنا أيضًا.",
        "18 Mart, 25 Nisan; Arap askerler de savaştı.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l10-r1", skill: "reading", tag: "literary-narrative", prompt: P.read, passage: story, stimulus: { tr: "Metin neden şimdiki zamanla başlıyor?" }, options: [{ gloss: G("To make the past scene vivid, as if happening now", "لجعل مشهد الماضي حيًّا كأنه يحدث الآن") }, { gloss: G("Because the story happens today", "لأن القصة تحدث اليوم") }, { gloss: G("It’s a grammar mistake", "إنه خطأ نحوي") }], answer: 0, vocab: ["anlatici"], explain: L("Narrative present = vividness.", "الحاضر السردي = الحيوية.", "şimdiki zamanla anlatım") }) },
    { kind: "exercise", ex: choice({ id: "c1l10-r2", skill: "reading", tag: "literary-narrative", prompt: P.read, passage: story, stimulus: { tr: "“diyecekti” ne anlatıyor?" }, options: [{ gloss: G("Something Mehmet would say years later", "شيئًا سيقوله محمد بعد سنوات") }, { gloss: G("Something he said that night", "شيئًا قاله تلك الليلة") }, { gloss: G("Something he never said", "شيئًا لم يقله أبدًا") }], answer: 0, vocab: ["kahraman"], explain: L("-(y)AcAktI = future seen from the past.", "‎-(y)AcAktI = المستقبل من منظور الماضي.", "diyecekti") }) },
    { kind: "exercise", ex: listenText("c1l10-l1", "Gece oldu mu siperlerde derin bir sessizlik çökerdi.", ["Gece oldu mu siperlerde derin bir sessizlik çökerdi.", "Gece olmadı, siperlerde gürültü vardı.", "Gece olunca siperden çıktık."], L("-DI mI … -(I)rdI = whenever … would.", "‎-DI mI … ‎-(I)rdI = كلّما … كان.", "oldu mu"), "literary-narrative") },
    { kind: "exercise", ex: translate({ id: "c1l10-t1", skill: "writing", tag: "literary-narrative", source: G("He ran like mad. (literary, with -cAsInA)", "ركض كالمجنون. (أدبي، بـ ‎-cAsInA)"), accept: ["Delicesine koştu", "O delicesine koştu", "Delicesine koşuyordu"], explain: L("deli + cesine = like mad.", "deli + cesine = كالمجنون.", "delicesine") }) },
    { kind: "exercise", ex: arrange({ id: "c1l10-a1", skill: "writing", tag: "literary-narrative", gloss: G("The plot of the epic is set in Troy.", "تدور حبكة الملحمة في طروادة."), words: ["Destanın", "olay", "örgüsü", "Truva'da", "geçer"], distractors: ["geçerdi"], vocab: ["destan", "olay-orgusu", "truva"], explain: L("X'te geçmek = to take place / be set in X.", "X'te geçmek = تدور أحداثه في X.", "Truva'da geçer") }) },
    { kind: "exercise", ex: matchVocab("c1l10-m1", ["roman", "anlatici", "kahraman", "destan"]) },
    { kind: "exercise", ex: pictureChoice("truva", ["siper", "anit", "roman"], "c1l10-pc") },
    { kind: "exercise", ex: speak("c1l10-speak", "Hiçbir şey olmamışçasına gülümsedi.", G("She smiled as if nothing had happened.", "ابتسمت كأنّ شيئًا لم يحدث."), []) },
  ],
};

/* ═══════════════════ C1 · Lesson 11 · From slang to ceremony: register ═══════════════════ */

const register = {
  tr: "Çanakkale'de bir üniversite öğrencisi olan Can, aynı gün içinde dört farklı Türkçe konuşur. Sabah arkadaşına “Kanka, naber? Derse geliyon mu?” diye mesaj atar. Kafede garsona “Bir çay alabilir miyim, lütfen?” der. Öğleden sonra hocasına e-posta yazarken “Sayın Hocam, ödevimi ekte sunarım. Saygılarımla” ifadelerini kullanır. Akşam ise dedesiyle telefonda “Efendim dedeciğim, buyurun, sizi dinliyorum” diye konuşur. Dil uzmanlarına göre bu üslup geçişleri bir dili gerçekten bildiğimizin en iyi göstergesidir.",
  gloss: G(
    "Can, a university student in Çanakkale, speaks four different Turkishes in a single day. In the morning he texts his friend: “Bro, what’s up? You comin’ to class?” At the café he says to the waiter, “Could I have a tea, please?” In the afternoon, writing an e-mail to his professor, he uses the expressions “Dear Professor, I submit my homework attached. Kind regards.” And in the evening he speaks with his grandfather on the phone: “Yes, my dear grandfather, please go ahead, I’m listening to you.” According to linguists, these style shifts are the best sign that we really know a language.",
    "جان طالب جامعي في جناق قلعة يتكلّم في اليوم الواحد أربعة أنواع من التركية. في الصباح يراسل صديقه: «شو يا صاحبي؟ جاي عالدرس؟» وفي المقهى يقول للنادل: «هل يمكنني الحصول على كوب شاي من فضلك؟» وبعد الظهر حين يكتب رسالة إلى أستاذه يستخدم عبارات مثل: «حضرة الأستاذ المحترم، أقدّم واجبي في المرفق. مع خالص الاحترام.» أما في المساء فيكلّم جدّه على الهاتف قائلًا: «نعم يا جدّي الحبيب، تفضّل، أنا مُصغٍ إليك.» ويرى اللغويون أن هذه التنقّلات في الأسلوب أفضل دليل على أننا نعرف لغة حقًّا.",
  ),
};

export const registerLesson: Lesson = {
  id: "c1-register",
  unit: "c1-u4",
  order: 2,
  emoji: "🎚️",
  title: L("From Slang to Ceremony: Register", "من العامّية إلى الرسمية: المستويات اللغوية", "Üslup ve hitap"),
  subtitle: L("kanka · naber · rica etsem · zahmet olmazsa · buyurun · arz ederim", "kanka · naber · rica etsem · zahmet olmazsa · buyurun · arz ederim", "Argo, günlük, resmî, nezaket"),
  objectives: [
    L("Recognise four registers: slang, everyday, formal, honorific", "التعرّف على أربعة مستويات: العامّية والمتداولة والرسمية والتبجيلية", "Dört üslup"),
    L("Make requests at different politeness levels", "تقديم الطلبات بدرجات مختلفة من اللباقة", "Rica düzeyleri"),
    L("Understand spoken contractions (geliyon, napıyon, bi’)", "فهم الاختصارات المنطوقة (geliyon وnapıyon وbi’)", "Konuşma dilindeki kısaltmalar"),
  ],
  vocab: ["kanka", "zahmet", "arz-etmek", "buyurmak", "hitap", "argo", "uslup", "nezaket", "samimi", "resmiyet"],
  grammar: ["register"],
  xp: 75,
  steps: [
    {
      kind: "intro",
      scene: "🎓",
      title: L("One student, four Turkishes", "طالب واحد وأربع تركيات", "Bir öğrenci, dört Türkçe"),
      text: L(
        "Çanakkale Onsekiz Mart University fills the city with students. Listen to one of them for a day: slang with friends, neutral Turkish at the café, formal Turkish to a professor and old-fashioned honorifics with grandparents. At C1, choosing the right register matters as much as grammar.",
        "تملأ جامعة جناق قلعة «18 آذار» المدينة بالطلاب. استمع إلى أحدهم يومًا كاملًا: عامّية مع الأصدقاء، وتركية محايدة في المقهى، وتركية رسمية مع الأستاذ، وألقاب تبجيل تقليدية مع الأجداد. وفي C1 يصبح اختيار المستوى اللغوي المناسب بأهمية القواعد.",
        "Öğrenci şehri; doğru üslubu seçmek.",
      ),
    },
    { kind: "vocab", title: L("Register words", "مفردات المستويات", "Üslup kelimeleri"), items: ["kanka", "zahmet", "arz-etmek", "buyurmak", "hitap", "argo", "uslup", "nezaket", "samimi", "resmiyet"] },
    {
      kind: "explain",
      title: L("Four registers", "أربعة مستويات", "Dört üslup"),
      body: L(
        "**1. Slang / very informal (argo, among close friends):** **Kanka, naber?** · **Geliyon mu?** (= geliyor musun) · **Napıyon?** (= ne yapıyorsun) · **Aynen!** (Exactly!) · **Bi’ dakka** (= bir dakika)\n**2. Everyday / neutral:** **Merhaba, nasılsın?** · **Bir çay alabilir miyim?**\n**3. Formal (siz, work, strangers, writing):** **Nasılsınız?** · **Rica etsem…** · **Zahmet olmazsa…** · **…-mAnIzI rica ederim**\n**4. Honorific / ceremonial:** **Buyurun** (please, go ahead) · **Ne buyurdunuz?** (What did you say? — very polite) · **Efendim** (Yes? / Sir/Madam) · written: **Gereğini arz ederim.**\nMixing registers sounds odd or rude: never “Kanka” to a professor, never “Gereğini arz ederim” to a friend (unless joking!).",
        "**1. العامّية جدًّا (argo، بين الأصدقاء المقرّبين):** **Kanka, naber?** (شو يا صاحبي؟) · **Geliyon mu?** (= geliyor musun) · **Napıyon?** (= ne yapıyorsun) · **Aynen!** (بالضبط!) · **Bi’ dakka** (= bir dakika)\n**2. المتداولة / المحايدة:** **Merhaba, nasılsın?** · **Bir çay alabilir miyim?**\n**3. الرسمية (siz، العمل، الغرباء، الكتابة):** **Nasılsınız?** · **Rica etsem…** (لو سمحت…) · **Zahmet olmazsa…** (إن لم يكن في ذلك إزعاج…) · **…-mAnIzI rica ederim**\n**4. التبجيلية / الاحتفالية:** **Buyurun** (تفضّل) · **Ne buyurdunuz?** (ماذا تفضّلتم؟ — مؤدّب جدًّا) · **Efendim** (نعم؟ / سيّدي) · كتابةً: **Gereğini arz ederim.** (أعرض ذلك لاتّخاذ اللازم.)\nخلط المستويات يبدو غريبًا أو وقحًا: لا تقل «Kanka» لأستاذ أبدًا، ولا «Gereğini arz ederim» لصديق (إلا مازحًا!).",
        "Argo – günlük – resmî – nezaket dili.",
      ),
      table: {
        head: [L("Register", "المستوى", "Üslup"), L("Asking for water", "طلب الماء", "Su istemek")],
        rows: [
          ["slang", "Kanka, bi’ su atsana."],
          ["everyday", "Bir su verir misin?"],
          ["formal", "Rica etsem bir su alabilir miyim?"],
          ["very polite", "Zahmet olmazsa bir bardak su rica edebilir miyim?"],
        ],
      },
      compare: {
        ar: L("Like Arabic diglossia: «شو يا زلمة؟» / «كيف حالك؟» / «كيف حالكم؟» / «تفضّلوا بقبول فائق الاحترام». Turkish has no separate fuṣḥā, but the gap between slang and official writing is just as wide.", "يشبه ذلك الازدواجية اللغوية في العربية: «شو يا زلمة؟» / «كيف حالك؟» / «كيف حالكم؟» / «تفضّلوا بقبول فائق الاحترام». وليس للتركية فصحى مستقلّة، لكن الفجوة بين العامّية والكتابة الرسمية واسعة بالقدر نفسه.", "Arapçadaki gibi üslup katmanları."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l11-c1", skill: "speaking", tag: "register", prompt: L("You need to ask your professor to extend a deadline. Best choice:", "تريد أن تطلب من أستاذك تمديد موعد التسليم. أفضل خيار:", "Hocandan süre iste:"), options: [{ tr: "Hocam, zahmet olmazsa teslim tarihini iki gün uzatmanız mümkün mü?" }, { tr: "Kanka, ödevi iki gün sonra atsam olur mu?" }, { tr: "Teslim tarihini uzat." }], answer: 0, vocab: ["zahmet"], explain: L("Formal + softener: Hocam, zahmet olmazsa … mümkün mü?", "رسمي + تلطيف: Hocam, zahmet olmazsa … mümkün mü?", "zahmet olmazsa") }) },
    { kind: "exercise", ex: choice({ id: "c1l11-c2", skill: "listening", tag: "register", prompt: L("“Napıyon?” is the spoken form of…", "«Napıyon?» هي الصيغة المنطوقة لـ…", "“Napıyon?” = ?"), options: [{ tr: "Ne yapıyorsun?" }, { tr: "Ne yapıyoruz?" }, { tr: "Nereye gidiyorsun?" }], answer: 0, vocab: ["argo"], explain: L("ne yapıyorsun → napıyorsun → napıyon (colloquial).", "ne yapıyorsun ← napıyorsun ← napıyon (عامّية).", "Ne yapıyorsun?") }) },
    { kind: "exercise", ex: fill({ id: "c1l11-f1", skill: "speaking", tag: "register", sentence: "Kapı çalınca ev sahibi “___, içeri gelin,” dedi.", gloss: G("When the door rang, the host said, “Please, come in.”", "حين رنّ الجرس قال المضيف: «تفضّلوا، ادخلوا.»"), options: ["Buyurun", "Kanka", "Aynen"], answer: 0, vocab: ["buyurmak"], explain: L("Buyurun = please / go ahead (polite).", "Buyurun = تفضّلوا (مهذّب).", "Buyurun") }) },
    {
      kind: "explain",
      title: L("Forms of address", "صيغ المخاطبة", "Hitap şekilleri"),
      body: L(
        "**Hitap** (address) signals respect and closeness:\n• first name + **Bey / Hanım**: **Ahmet Bey, Ayşe Hanım** (polite, standard at work)\n• **Hocam** (my teacher) — to any teacher, academic, sometimes doctors and imams\n• **Abi / Abla** (big brother / sister) — to slightly older strangers in shops, taxis\n• **Amca / Teyze** (uncle / aunt) — to older people\n• **Kardeşim** (my brother) — friendly, between men\n• **Efendim** — “yes?” on the phone; “sir/madam” in service\n• **Sayın + surname / title** — official writing\nSwitching from **siz** to **sen** is a step towards closeness; Turks often say **“Sen diyelim”** (let’s use sen) to break the formality — **resmiyeti bozmak**.",
        "**الـ hitap** (المخاطبة) تدلّ على الاحترام والقرب:\n• الاسم الأول + **Bey / Hanım**: **Ahmet Bey وAyşe Hanım** (مهذّب، معتاد في العمل)\n• **Hocam** (أستاذي) — لأيّ معلّم أو أكاديمي، وأحيانًا للأطباء والأئمّة\n• **Abi / Abla** (أخي الكبير / أختي الكبيرة) — للغرباء الأكبر قليلًا في المحلّات وسيارات الأجرة\n• **Amca / Teyze** (عمّي / خالتي) — لكبار السنّ\n• **Kardeşim** (يا أخي) — ودّي، بين الرجال\n• **Efendim** — «نعم؟» على الهاتف، و«سيّدي / سيّدتي» في الخدمة\n• **Sayın + اسم العائلة / اللقب** — في الكتابة الرسمية\nوالانتقال من **siz** إلى **sen** خطوة نحو القرب، وكثيرًا ما يقول الأتراك **«Sen diyelim»** (لنستخدم sen) لكسر الرسميات — **resmiyeti bozmak**.",
        "Bey/Hanım, Hocam, Abi/Abla, Amca/Teyze, Efendim.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l11-f2", skill: "vocabulary", tag: "register", sentence: "Taksiye binince şoföre “___, Kordon'a gidelim lütfen,” dedim.", gloss: G("When I got in the taxi I said to the driver, “Brother, let’s go to the Kordon please.”", "حين ركبت سيارة الأجرة قلت للسائق: «يا أخي، لنذهب إلى الكوردون من فضلك.»"), options: ["Abi", "Sayın", "Kanka"], answer: 0, vocab: ["hitap"], explain: L("Taxi driver, slightly older stranger → Abi.", "سائق أجرة، غريب أكبر قليلًا ← Abi.", "Abi") }) },
    { kind: "exercise", ex: choice({ id: "c1l11-c3", skill: "vocabulary", tag: "register", prompt: L("“Aramızda resmiyete gerek yok.” means…", "«Aramızda resmiyete gerek yok.» تعني…", "Ne demek?"), options: [{ gloss: G("No need for formality between us.", "لا داعي للرسميات بيننا.") }, { gloss: G("We have an official meeting.", "لدينا اجتماع رسمي.") }, { gloss: G("We don’t know each other.", "لا نعرف بعضنا.") }], answer: 0, vocab: ["resmiyet"], explain: L("resmiyet = formality.", "resmiyet = الرسمية.", "resmiyet") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l11-d1",
        skill: "speaking",
        tag: "register",
        lines: [
          { speaker: "Profesör", tr: "Buyurun, ne istemiştiniz?", gloss: G("Please, what was it you wanted?", "تفضّلوا، ماذا كنتم تريدون؟") },
          { speaker: "Öğrenci", tr: "Hocam, rica etsem tezimle ilgili beş dakikanızı alabilir miyim?", gloss: G("Professor, may I please take five minutes of your time about my thesis?", "أستاذي، لو سمحت هل يمكنني أن آخذ خمس دقائق من وقتك بشأن أطروحتي؟") },
          { speaker: "Profesör", tr: "Tabii, oturun lütfen.", gloss: G("Of course, please sit down.", "بالطبع، تفضّل بالجلوس.") },
        ],
        gap: 1,
        options: ["Hocam, rica etsem tezimle ilgili beş dakikanızı alabilir miyim?", "Kanka bi’ beş dakka konuşalım mı?", "Tezim hakkında konuş benimle."],
        answer: 0,
        vocab: ["nezaket"],
        explain: L("Professor → Hocam + rica etsem + -AbIlir miyim?", "أستاذ ← Hocam + rica etsem + ‎-AbIlir miyim?", "rica etsem"),
      }),
    },
    {
      kind: "culture",
      emoji: "🫖",
      title: L("Politeness rituals", "طقوس اللباقة", "Nezaket ritüelleri"),
      body: L(
        "Turkish has a phrase for almost every social moment: “Kolay gelsin” to someone working, “Ellerinize sağlık” to the cook, “Afiyet olsun” before or after eating, “Geçmiş olsun” to someone sick, “Başınız sağ olsun” at a funeral, “Hayırlı olsun” for a new job or house. Using them correctly is a strong signal of C1-level cultural competence.",
        "للتركية عبارة لكل موقف اجتماعي تقريبًا: «Kolay gelsin» لمن يعمل، و«Ellerinize sağlık» لمن طبخ، و«Afiyet olsun» قبل الأكل أو بعده، و«Geçmiş olsun» للمريض، و«Başınız sağ olsun» في العزاء، و«Hayırlı olsun» لعمل أو بيت جديد. واستخدامها بشكل صحيح علامة قويّة على كفاءة ثقافية بمستوى C1.",
        "Kolay gelsin, Ellerinize sağlık, Geçmiş olsun, Başınız sağ olsun.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l11-r1", skill: "reading", tag: "register", prompt: P.read, passage: register, stimulus: { tr: "Can hocasına yazarken hangi üslubu kullanıyor?" }, options: [{ gloss: G("Formal", "الرسمي") }, { gloss: G("Slang", "العامّي") }, { gloss: G("Childish", "الطفولي") }], answer: 0, vocab: ["uslup"], explain: L("“Sayın Hocam, … Saygılarımla”", "«Sayın Hocam, … Saygılarımla»", "resmî") }) },
    { kind: "exercise", ex: choice({ id: "c1l11-r2", skill: "reading", tag: "register", prompt: P.read, passage: register, stimulus: { tr: "Uzmanlara göre bir dili gerçekten bildiğimizin göstergesi nedir?" }, options: [{ gloss: G("Being able to switch styles", "القدرة على التنقّل بين الأساليب") }, { gloss: G("Knowing a lot of slang", "معرفة الكثير من العامّية") }, { gloss: G("Writing e-mails", "كتابة الرسائل الإلكترونية") }], answer: 0, explain: L("“…bu üslup geçişleri … en iyi göstergesidir.”", "«…bu üslup geçişleri … en iyi göstergesidir.»", "üslup geçişleri") }) },
    { kind: "exercise", ex: listenText("c1l11-l1", "Zahmet olmazsa pencereyi açar mısınız?", ["Zahmet olmazsa pencereyi açar mısınız?", "Kanka pencereyi açsana.", "Pencereyi açmayın lütfen."], L("A very polite request: zahmet olmazsa + -Ar mIsInIz?", "طلب مهذّب جدًّا: zahmet olmazsa + ‎-Ar mIsInIz?", "zahmet olmazsa"), "register") },
    { kind: "exercise", ex: translate({ id: "c1l11-t1", skill: "writing", tag: "register", source: G("Let’s drop the formality — let’s say sen.", "لنترك الرسميات — لنستخدم sen."), accept: ["Resmiyeti bırakalım, sen diyelim", "Resmiyeti bırakalım sen diyelim", "Resmiyete gerek yok, sen diyelim", "Resmiyeti bozalım, sen diyelim"], vocab: ["resmiyet"], explain: L("resmiyeti bırakmak / bozmak + sen demek.", "resmiyeti bırakmak / bozmak + sen demek.", "sen diyelim") }) },
    { kind: "exercise", ex: arrange({ id: "c1l11-a1", skill: "writing", tag: "register", gloss: G("Forms of address are very important in Turkish.", "صيغ المخاطبة مهمّة جدًّا في التركية."), words: ["Türkçede", "hitap", "şekilleri", "çok", "önemlidir"], distractors: ["kanka"], vocab: ["hitap"], explain: L("hitap şekli = form of address.", "hitap şekli = صيغة المخاطبة.", "hitap şekilleri") }) },
    { kind: "exercise", ex: matchVocab("c1l11-m1", ["argo", "uslup", "nezaket", "samimi"]) },
    { kind: "exercise", ex: typeWord("nezaket", "c1l11-tw") },
    { kind: "exercise", ex: speak("c1l11-speak", "Hocam, rica etsem bir dakikanızı alabilir miyim?", G("Professor, may I please have a minute of your time?", "أستاذي، لو سمحت هل يمكنني أن آخذ دقيقة من وقتك؟"), ["nezaket"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 12 · Writing an argumentative essay ═══════════════════ */

const essayText = {
  tr: "Savaş anıtları geçmişi mi yüceltir, yoksa barışı mı öğretir? Bu yazıda, anıtların doğru yorumlandığında barışa hizmet edebileceğini savunacağım. Her şeyden önce, Çanakkale'deki anıtlar yalnızca bir tarafın kahramanlığını değil, iki tarafın da acısını anlatır. Örneğin, burada farklı ülkelerden askerlerin mezarları yan yana durur. Öte yandan, bazı eleştirmenler anıtların milliyetçi duyguları körüklediğini öne sürer. Bu görüş tamamen haksız değildir; ancak sorun anıtların kendisinde değil, nasıl anlatıldıklarındadır. Sonuç olarak, anıtlar ziyaretçilere savaşın bedelini hatırlattığı sürece barışın en güçlü öğretmenlerinden biri olabilir.",
  gloss: G(
    "Do war memorials glorify the past, or do they teach peace? In this essay I will argue that memorials, when interpreted correctly, can serve peace. First of all, the memorials at Çanakkale tell not only of one side’s heroism but of both sides’ suffering. For example, here the graves of soldiers from different countries stand side by side. On the other hand, some critics claim that memorials stoke nationalist feelings. This view is not entirely unjustified; however, the problem lies not in the memorials themselves but in how they are presented. In conclusion, as long as memorials remind visitors of the price of war, they can be one of peace’s strongest teachers.",
    "هل تمجّد النُّصب التذكارية للحروب الماضي أم تعلّم السلام؟ سأدافع في هذه المقالة عن أن النُّصب يمكن أن تخدم السلام إذا فُسّرت تفسيرًا صحيحًا. فأولًا، لا تروي النُّصب في جناق قلعة بطولة طرف واحد فحسب، بل معاناة الطرفين معًا؛ فمثلًا تقف هنا قبور جنود من بلدان مختلفة جنبًا إلى جنب. ومن جهة أخرى يزعم بعض النقّاد أن النُّصب تؤجّج المشاعر القومية. وهذا الرأي ليس ظالمًا تمامًا، غير أن المشكلة ليست في النُّصب نفسها بل في طريقة تقديمها. وفي الختام، يمكن للنُّصب أن تكون من أقوى معلّمي السلام ما دامت تذكّر الزوّار بثمن الحرب.",
  ),
};

export const essayLesson: Lesson = {
  id: "c1-essay",
  unit: "c1-u4",
  order: 3,
  emoji: "✍️",
  title: L("Writing an Argumentative Essay", "كتابة مقالة حِجاجية", "Tartışmacı deneme yazmak"),
  subtitle: L("giriş · tez cümlesi · gelişme · karşı görüş · sonuç", "المقدّمة · جملة الأطروحة · العرض · الرأي المخالف · الخاتمة", "Deneme yapısı"),
  objectives: [
    L("Structure an essay: giriş – gelişme – sonuç", "بناء المقالة: المقدّمة – العرض – الخاتمة", "Giriş, gelişme, sonuç"),
    L("Write a thesis statement and handle a counter-argument", "كتابة جملة الأطروحة والتعامل مع الرأي المخالف", "Tez ve karşı görüş"),
    L("Use essay phrases: öne sürmek, savunmak, değinmek, sonuç olarak", "استخدام عبارات المقالة: öne sürmek وsavunmak وdeğinmek وsonuç olarak", "Deneme kalıpları"),
  ],
  vocab: ["deneme", "paragraf", "tez-cumlesi", "karsi-gorus", "deginmek", "vurgulamak", "tartismali", "ikna-etmek", "ozgun", "elestiri"],
  grammar: ["essay"],
  xp: 80,
  steps: [
    {
      kind: "intro",
      scene: "🏛️",
      title: L("The final C1 skill", "المهارة الأخيرة في C1", "C1'in son becerisi"),
      text: L(
        "The C1 writing exam asks for an argumentative essay of 250–300 words. On the Gallipoli peninsula, a controversial question fits perfectly: do war memorials glorify war or teach peace? You will learn the structure, the key phrases and how to answer the other side fairly — the mark of a mature writer.",
        "يطلب امتحان الكتابة في C1 مقالة حِجاجية من 250 إلى 300 كلمة. وعلى شبه جزيرة غاليبولي يناسبنا سؤال مثير للجدل: هل تمجّد النُّصب التذكارية الحرب أم تعلّم السلام؟ ستتعلّم البنية والعبارات الأساسية وكيف تردّ على الطرف الآخر بإنصاف — علامة الكاتب الناضج.",
        "C1 yazma sınavı: 250–300 kelimelik tartışmacı deneme.",
      ),
    },
    { kind: "vocab", title: L("Essay words", "مفردات المقالة", "Deneme kelimeleri"), items: ["deneme", "paragraf", "tez-cumlesi", "karsi-gorus", "deginmek", "vurgulamak", "tartismali", "ikna-etmek", "ozgun", "elestiri"] },
    {
      kind: "explain",
      title: L("Essay structure", "بنية المقالة", "Deneme yapısı"),
      body: L(
        "**Giriş** (introduction): a hook (a question, a fact) + background + **tez cümlesi** (thesis):\n**Bu yazıda … savunacağım / tartışacağım.** (In this essay I will argue / discuss …)\n**Gelişme** (body): 2–3 paragraphs, each with ONE idea + an example:\n**Her şeyden önce / İlk olarak** · **Örneğin / Söz gelimi** · **Bunun yanı sıra**\n**Karşı görüş** (counter-argument) + answer:\n**Bazıları … öne sürer / iddia eder.** · **Bu görüş tamamen haksız değildir; ancak …**\n**Sonuç** (conclusion): restate the thesis in new words, no new arguments:\n**Sonuç olarak / Kısacası / Tüm bu nedenlerle …**",
        "**المقدّمة (Giriş):** مدخل جاذب (سؤال أو حقيقة) + خلفية + **جملة الأطروحة**:\n**Bu yazıda … savunacağım / tartışacağım.** (سأدافع / سأناقش في هذه المقالة …)\n**العرض (Gelişme):** 2–3 فقرات، لكل منها فكرة واحدة + مثال:\n**Her şeyden önce / İlk olarak** (أولًا) · **Örneğin / Söz gelimi** (مثلًا) · **Bunun yanı sıra** (إلى جانب ذلك)\n**الرأي المخالف (Karşı görüş)** + الردّ عليه:\n**Bazıları … öne sürer / iddia eder.** (يزعم بعضهم …) · **Bu görüş tamamen haksız değildir; ancak …** (هذا الرأي ليس ظالمًا تمامًا، غير أنّ …)\n**الخاتمة (Sonuç):** أعد صياغة الأطروحة بكلمات جديدة، بلا حجج جديدة:\n**Sonuç olarak / Kısacası / Tüm bu nedenlerle …**",
        "Giriş (tez) – gelişme (örnek) – karşı görüş – sonuç.",
      ),
      table: {
        head: [L("Part", "الجزء", "Bölüm"), L("Useful phrase", "عبارة مفيدة", "Kalıp")],
        rows: [
          ["thesis", "Bu yazıda … olduğunu savunacağım."],
          ["first point", "Her şeyden önce, …"],
          ["example", "Örneğin, …"],
          ["counter-argument", "Bazı eleştirmenler … öne sürer."],
          ["answer", "Bu görüş haklı görünse de …"],
          ["conclusion", "Sonuç olarak, …"],
        ],
      },
      compare: {
        ar: L("The same skeleton as an Arabic مقال: مقدّمة – عرض – خاتمة. «يرى بعضهم أنّ… غير أنّ…» = Bazıları … öne sürer; ancak …", "الهيكل نفسه في المقال العربي: مقدّمة – عرض – خاتمة. و«يرى بعضهم أنّ… غير أنّ…» = Bazıları … öne sürer; ancak …", "Arapça makale yapısıyla aynı."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l12-c1", skill: "writing", tag: "essay", prompt: L("Which sentence is a good thesis statement?", "أيّ جملة تصلح أن تكون جملة أطروحة؟", "İyi bir tez cümlesi hangisi?"), options: [{ tr: "Bu yazıda, uzaktan eğitimin yüz yüze eğitimin yerini tutamayacağını savunacağım." }, { tr: "Eğitim çok önemli bir konudur." }, { tr: "Ben de öğrenciyim." }], answer: 0, vocab: ["tez-cumlesi"], explain: L("A thesis takes a clear, arguable position.", "الأطروحة تتّخذ موقفًا واضحًا قابلًا للنقاش.", "savunacağım") }) },
    { kind: "exercise", ex: fill({ id: "c1l12-f1", skill: "writing", tag: "essay", sentence: "Bazı eleştirmenler sosyal medyanın gençleri yalnızlaştırdığını öne ___ .", gloss: G("Some critics claim that social media isolates young people.", "يزعم بعض النقّاد أن وسائل التواصل تعزل الشباب."), options: ["sürer", "atar", "koyar"], answer: 0, vocab: ["elestiri"], explain: L("öne sürmek = to put forward, claim.", "öne sürmek = يطرح / يزعم.", "öne sürer") }) },
    { kind: "exercise", ex: fill({ id: "c1l12-f2", skill: "writing", tag: "essay", sentence: "Bu görüş tamamen haksız değildir; ___ önemli bir noktayı gözden kaçırır.", gloss: G("This view is not entirely unjustified; however, it overlooks an important point.", "هذا الرأي ليس ظالمًا تمامًا، غير أنه يغفل نقطة مهمّة."), options: ["ancak", "üstelik", "örneğin"], answer: 0, vocab: ["karsi-gorus"], explain: L("Concede, then counter: … ; ancak …", "تنازل ثم ردّ: … ; ancak …", "ancak") }) },
    {
      kind: "explain",
      title: L("Cohesion and style", "التماسك والأسلوب", "Bağdaşıklık ve üslup"),
      body: L(
        "**Avoid repetition** with pronouns and synonyms: **bu durum** (this situation) · **söz konusu sorun** · **bu görüş**\n**Signal your moves:** **değinmek** (touch on) · **vurgulamak** (emphasise) · **ele almak** (address) · **örneklendirmek** (illustrate)\n**Hedge** claims you can’t prove: **…-DIğI söylenebilir** (it can be said that…) · **…-mAsI muhtemeldir** · **büyük ölçüde** (to a large extent)\n**Avoid** in essays: slang, **ben** in every sentence, exaggerations (**herkes, asla, kesinlikle**) without proof.\nLength: Turkish essays prefer medium sentences joined with connectors, not one-page noun stacks.",
        "**تجنّب التكرار** بالضمائر والمرادفات: **bu durum** (هذا الوضع) · **söz konusu sorun** (المشكلة المذكورة) · **bu görüş** (هذا الرأي)\n**أعلن عن خطواتك:** **değinmek** (يتطرّق) · **vurgulamak** (يؤكّد) · **ele almak** (يتناول) · **örneklendirmek** (يمثّل له)\n**لطّف** الادّعاءات التي لا تستطيع إثباتها: **…-DIğI söylenebilir** (يمكن القول إنّ…) · **…-mAsI muhtemeldir** · **büyük ölçüde** (إلى حدّ كبير)\n**تجنّب** في المقالة: العامّية، و**ben** في كل جملة، والمبالغات (**herkes وasla وkesinlikle**) دون دليل.\nالطول: تفضّل المقالة التركية جملًا متوسّطة مربوطة بأدوات الربط، لا تكديسات اسمية بطول صفحة.",
        "Tekrardan kaçın; değinmek, vurgulamak; temkinli ifadeler.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l12-c2", skill: "writing", tag: "essay", prompt: L("Which is the best hedged (cautious) claim for an essay?", "أيّها أفضل ادّعاء ملطَّف (حذر) لمقالة؟", "En temkinli ifade:"), options: [{ tr: "Sosyal medyanın gençleri büyük ölçüde etkilediği söylenebilir." }, { tr: "Sosyal medya herkesi kesinlikle mahvediyor." }, { tr: "Sosyal medya asla iyi değil kanka." }], answer: 0, explain: L("büyük ölçüde + -DIğI söylenebilir = careful academic claim.", "büyük ölçüde + ‎-DIğI söylenebilir = ادّعاء أكاديمي حذر.", "söylenebilir") }) },
    { kind: "exercise", ex: fill({ id: "c1l12-f3", skill: "writing", tag: "essay", sentence: "Yazar, ikinci paragrafta eğitimin önemini ___ .", gloss: G("In the second paragraph the author emphasises the importance of education.", "يؤكّد الكاتب في الفقرة الثانية أهمية التعليم."), options: ["vurguluyor", "vuruyor", "vazgeçiyor"], answer: 0, vocab: ["vurgulamak", "paragraf"], explain: L("vurgulamak = emphasise (≠ vurmak = hit).", "vurgulamak = يؤكّد (≠ vurmak = يضرب).", "vurguluyor") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l12-d1",
        skill: "speaking",
        tag: "essay",
        lines: [
          { speaker: "Hoca", tr: "Denemenizde karşı görüşe yer vermemişsiniz.", gloss: G("I see you haven't included the counter-argument in your essay.", "يبدو أنك لم تُفسح مجالًا للرأي المخالف في مقالتك.") },
          { speaker: "Öğrenci", tr: "Haklısınız hocam. Üçüncü paragrafta eleştirmenlerin görüşüne değinip neden ikna edici olmadığını açıklayacağım.", gloss: G("You're right, professor. In the third paragraph I'll touch on the critics' view and explain why it isn't convincing.", "معك حق يا أستاذ. سأتطرّق في الفقرة الثالثة إلى رأي النقّاد وأشرح لماذا هو غير مقنع.") },
          { speaker: "Hoca", tr: "Güzel, o zaman deneme çok daha güçlü olur.", gloss: G("Good, then the essay will be much stronger.", "جيد، عندها ستكون المقالة أقوى بكثير.") },
        ],
        gap: 1,
        options: ["Haklısınız hocam. Üçüncü paragrafta eleştirmenlerin görüşüne değinip neden ikna edici olmadığını açıklayacağım.", "Karşı görüş gereksiz, ben haklıyım kanka.", "Tamam, sonucu sileceğim."],
        answer: 0,
        vocab: ["deginmek", "ikna-etmek"],
        explain: L("Formal register + değinmek + ikna edici.", "مستوى رسمي + değinmek + ikna edici.", "değinip"),
      }),
    },
    {
      kind: "culture",
      emoji: "🖋️",
      title: L("The Turkish essay tradition", "تقليد المقالة التركية", "Türk deneme geleneği"),
      body: L(
        "The Turkish word “deneme” (attempt) translates Montaigne’s “essai”. Great essayists include Nurullah Ataç, who campaigned for pure Turkish, and Ahmet Haşim, whose “Frankfurt Seyahatnamesi” is a classic. In Turkish schools, essays follow the “giriş–gelişme–sonuç” model from primary school onwards — the same structure you just learned.",
        "كلمة «deneme» التركية (محاولة) ترجمة لـ «essai» عند مونتين. ومن كبار كتّاب المقالة نور الله أتاج الذي دعا إلى التركية الخالصة، وأحمد هاشم الذي تُعدّ «رحلة فرانكفورت» له من الكلاسيكيات. وفي المدارس التركية تتبع المقالات نموذج «المقدّمة–العرض–الخاتمة» منذ المرحلة الابتدائية، وهي البنية نفسها التي تعلّمتها للتوّ.",
        "Deneme = essai; Nurullah Ataç, Ahmet Haşim.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l12-r1", skill: "reading", tag: "essay", prompt: P.read, passage: essayText, stimulus: { tr: "Yazarın tezi nedir?" }, options: [{ gloss: G("Memorials, interpreted correctly, can serve peace.", "النُّصب يمكن أن تخدم السلام إذا فُسّرت تفسيرًا صحيحًا.") }, { gloss: G("All memorials should be removed.", "يجب إزالة كل النُّصب.") }, { gloss: G("Memorials only glorify war.", "النُّصب تمجّد الحرب فقط.") }], answer: 0, vocab: ["tez-cumlesi"], explain: L("“Bu yazıda, anıtların doğru yorumlandığında barışa hizmet edebileceğini savunacağım.”", "«Bu yazıda, anıtların doğru yorumlandığında barışa hizmet edebileceğini savunacağım.»", "savunacağım") }) },
    { kind: "exercise", ex: choice({ id: "c1l12-r2", skill: "reading", tag: "essay", prompt: P.read, passage: essayText, stimulus: { tr: "Yazar karşı görüşe nasıl cevap veriyor?" }, options: [{ gloss: G("The problem is how memorials are presented, not the memorials themselves.", "المشكلة في طريقة تقديم النُّصب لا في النُّصب نفسها.") }, { gloss: G("He ignores it.", "يتجاهله.") }, { gloss: G("He fully agrees.", "يوافق عليه تمامًا.") }], answer: 0, vocab: ["karsi-gorus"], explain: L("“…sorun anıtların kendisinde değil, nasıl anlatıldıklarındadır.”", "«…sorun anıtların kendisinde değil, nasıl anlatıldıklarındadır.»", "nasıl anlatıldıkları") }) },
    { kind: "exercise", ex: listenText("c1l12-l1", "Sonuç olarak, bu konu hâlâ tartışmalıdır.", ["Sonuç olarak, bu konu hâlâ tartışmalıdır.", "Giriş olarak, bu konu kolaydır.", "Örneğin, bu konu bitti."], L("Sonuç olarak = in conclusion; tartışmalı = controversial.", "Sonuç olarak = في الختام؛ tartışmalı = مثير للجدل.", "Sonuç olarak"), "essay") },
    { kind: "exercise", ex: translate({ id: "c1l12-t1", skill: "writing", tag: "essay", source: G("In this essay I will discuss the advantages of online education.", "سأناقش في هذه المقالة مزايا التعليم عن بُعد."), accept: ["Bu yazıda uzaktan eğitimin avantajlarını tartışacağım", "Bu denemede uzaktan eğitimin avantajlarını tartışacağım", "Bu yazıda çevrim içi eğitimin avantajlarını tartışacağım", "Bu yazıda online eğitimin avantajlarını tartışacağım", "Bu yazıda uzaktan eğitimin faydalarını tartışacağım"], vocab: ["deneme"], explain: L("Bu yazıda / denemede … tartışacağım.", "Bu yazıda / denemede … tartışacağım.", "tartışacağım") }) },
    { kind: "exercise", ex: arrange({ id: "c1l12-a1", skill: "writing", tag: "essay", gloss: G("Constructive criticism makes the essay more original.", "النقد البنّاء يجعل المقالة أكثر أصالة."), words: ["Yapıcı", "eleştiri", "denemeyi", "daha", "özgün", "kılar"], distractors: ["tartışmalı"], vocab: ["elestiri", "ozgun"], explain: L("X-i Y kılmak = to make X Y (literary).", "X-i Y kılmak = يجعل X Y (أدبي).", "özgün kılar") }) },
    { kind: "exercise", ex: matchVocab("c1l12-m1", ["deneme", "paragraf", "elestiri", "tartismali"]) },
    { kind: "exercise", ex: pictureChoice("deneme", ["paragraf", "elestiri", "ozgun"], "c1l12-pc") },
    { kind: "exercise", ex: speak("c1l12-speak", "Bu görüş tamamen haksız değildir; ancak eksiktir.", G("This view is not entirely unjustified; however, it is incomplete.", "هذا الرأي ليس ظالمًا تمامًا، لكنه ناقص."), ["karsi-gorus"]) },
  ],
};
