/**
 * A2 · Unit 2 · Safranbolu — Shopping, eating out, comparing.
 * The definite object (accusative -(y)I), istemek and polite requests,
 * and comparison with -DAn daha / en / gibi / kadar.
 */
import { L, G, P, ROLE, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

/* ═══════════════════ A2 · Lesson 4 · At the bazaar: the definite object ═══════════════════ */

const bazaar = {
  tr: "Selin Safranbolu'da Arasta Çarşısı'na gidiyor. Bir dükkânda güzel bir kazak görüyor. Kırmızı kazağı beğeniyor ama biraz pahalı. Satıcı “Size indirim yaparım, üç yüz lira olsun” diyor. Selin kazağı deniyor. Beden tam! Selin kazağı alıyor ve kartla ödüyor. Sonra annesi için bir kutu lokum alıyor.",
  gloss: G(
    "Selin goes to the Arasta Bazaar in Safranbolu. In a shop she sees a beautiful sweater. She likes the red sweater but it is a bit expensive. The seller says, “I’ll give you a discount — let’s say three hundred lira.” Selin tries the sweater on. The size is perfect! Selin buys the sweater and pays by card. Then she buys a box of Turkish delight for her mother.",
    "تذهب سيلين إلى سوق أراستا في سافرانبولو. ترى في أحد المحلات كنزة جميلة. تعجبها الكنزة الحمراء لكنها غالية قليلًا. يقول البائع: «سأعطيك خصمًا، لتكن بثلاثمئة ليرة». تجرّب سيلين الكنزة. المقاس مناسب تمامًا! تشتري سيلين الكنزة وتدفع بالبطاقة. ثم تشتري علبة حلقوم لأمها.",
  ),
};

export const shoppingLesson: Lesson = {
  id: "a2-shopping",
  unit: "a2-u2",
  order: 1,
  emoji: "🛍️",
  title: L("At the Bazaar: The Definite Object", "في السوق: المفعول به المعرّف", "Çarşıda: Belirtme Hâli"),
  subtitle: L("bir kazak vs. bu kazağı — colours, sizes, prices", "bir kazak مقابل bu kazağı — الألوان والمقاسات والأسعار", "bir kazak / bu kazağı"),
  objectives: [
    L("Mark a specific object with -(y)I: Bu gömleği alıyorum", "تعليم المفعول المعيّن بـ ‎-(y)I: Bu gömleği alıyorum", "Belirtme hâli -(y)I"),
    L("Name colours and clothes, ask for a size and a price", "تسمية الألوان والملابس، والسؤال عن المقاس والسعر", "Renkler, giysiler, beden, fiyat"),
    L("Bargain politely in a Turkish bazaar", "المساومة بأدب في السوق التركي", "Çarşıda pazarlık"),
  ],
  vocab: ["almak", "satmak", "denemek", "dukkan", "gomlek", "elbise", "pantolon", "ayakkabi", "kazak", "beden", "pahali", "ucuz", "indirim", "nakit", "kart", "lokum", "renk", "kirmizi", "mavi", "yesil", "sari", "siyah", "beyaz", "kahverengi"],
  grammar: ["accusative"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🏘️",
      title: L("The Arasta Bazaar of Safranbolu", "سوق أراستا في سافرانبولو", "Safranbolu Arasta Çarşısı"),
      text: L(
        "Safranbolu is a UNESCO town of white-and-wood Ottoman houses, named after the saffron once grown here. In its old bazaar, blacksmiths, cobblers and Turkish delight makers still work in tiny shops. Today you’ll shop: colours, clothes, sizes — and the suffix that tells Turks exactly which thing you want.",
        "سافرانبولو مدينة مدرجة في قائمة اليونسكو تضمّ بيوتًا عثمانية بيضاء وخشبية، وسُمّيت بالزعفران الذي كان يُزرع فيها. وفي سوقها القديم لا يزال الحدّادون والإسكافيون وصانعو الحلقوم يعملون في دكاكين صغيرة. اليوم ستتسوّق: الألوان والملابس والمقاسات، واللاحقة التي تخبر الأتراك بالضبط أيّ شيء تريد.",
        "Safranbolu bir UNESCO şehri. Bugün çarşıda alışveriş yapıyoruz.",
      ),
    },
    { kind: "vocab", title: L("Clothes & shopping", "الملابس والتسوّق", "Giysiler ve alışveriş"), items: ["gomlek", "elbise", "pantolon", "ayakkabi", "kazak", "beden", "pahali", "ucuz"] },
    { kind: "vocab", title: L("Colours", "الألوان", "Renkler"), items: ["kirmizi", "mavi", "yesil", "sari", "siyah", "beyaz", "kahverengi"] },
    { kind: "exercise", ex: matchVocab("a2l4-m1", ["kirmizi", "mavi", "yesil", "sari"], "emoji") },
    {
      kind: "explain",
      title: L("A sweater vs. THE sweater", "كنزة مقابل الكنزة", "Bir kazak / kazağı"),
      body: L(
        "When the object is **specific** (this one, that one, the one we know), Turkish marks it with **-(y)I** (4-way harmony):\n**Bir kazak alıyorum.** = I’m buying a sweater (any). · **Bu kazağı alıyorum.** = I’m buying this sweater.\n**Kitap okuyorum.** = I’m reading (a book / books). · **Kitabı okuyorum.** = I’m reading the book.\nAfter a vowel add **y**: araba → **arabayı**, çanta → **çantayı**. Names and pronouns are always specific: **Ali'yi**, **beni**, **seni**, **onu**, **bizi**, **sizi**, **onları**.",
        "عندما يكون المفعول **معيّنًا** (هذا، ذاك، الذي نعرفه) تعلّمه التركية بـ **-(y)I** (توافق رباعي):\n**Bir kazak alıyorum.** = أشتري كنزةً (أيّ كنزة). · **Bu kazağı alıyorum.** = أشتري هذه الكنزة.\n**Kitap okuyorum.** = أقرأ (كتابًا/كتبًا). · **Kitabı okuyorum.** = أقرأ الكتاب.\nوبعد الحركة أضف **y**: araba ← **arabayı** وçanta ← **çantayı**. والأسماء والضمائر معرّفة دائمًا: **Ali'yi** و**beni** و**seni** و**onu** و**bizi** و**sizi** و**onları**.",
        "Belirli nesne -(y)I alır: bu kazağı, arabayı, beni, Ali'yi.",
      ),
      examples: [
        { tr: "Bu gömleği deniyorum.", gloss: G("I'm trying on this shirt.", "أجرّب هذا القميص."), parts: [{ t: "Bu ", role: "object" }, { t: "gömleğ", role: "root" }, { t: "i ", role: "suffix" }, { t: "deniyorum.", role: "verb" }] },
        { tr: "Arabayı görüyorum.", gloss: G("I see the car.", "أرى السيارة."), parts: [{ t: "Araba", role: "root" }, { t: "yı ", role: "suffix" }, { t: "görüyorum.", role: "verb" }] },
      ],
      compare: {
        ar: L(
          "Like the Arabic definite article ال on an object: «أشتري كنزةً» vs «أشتري الكنزةَ». Turkish puts the “the” at the END of the word: kazak → kazağı.",
          "يشبه «ال» التعريف على المفعول به في العربية: «أشتري كنزةً» مقابل «أشتري الكنزةَ». لكن التركية تضع علامة التعريف في **آخر** الكلمة: kazak ← kazağı.",
          "Arapçadaki «ال» gibi, ama sonda.",
        ),
        en: L("It’s the difference between “a” and “the” — but only for direct objects. A subject never takes -(y)I.", "الفرق بين a وthe، لكن للمفعول به فقط.", "a / the farkı"),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l4-s1", skill: "grammar", tag: "accusative", root: "çanta", rootGloss: G("bag", "حقيبة"), target: G("the bag (as object)", "الحقيبةَ (مفعولًا به)"), slots: [{ options: ["y", "—"], answer: "y", role: ROLE.buffer }, { options: ["ı", "i", "u"], answer: "ı", role: ROLE.acc }], explain: L("Vowel ending → buffer y; last vowel a → ı: çantayı.", "تنتهي بحركة ← حرف الوصل y، وآخر حركة a ← ı: çantayı.", "çantayı") }) },
    { kind: "exercise", ex: suffix({ id: "a2l4-s2", skill: "grammar", tag: "accusative", root: "film", rootGloss: G("film", "فيلم"), target: G("the film (as object)", "الفيلمَ (مفعولًا به)"), slots: [{ options: ["i", "ı", "yi"], answer: "i", role: ROLE.acc }], explain: L("Consonant ending, last vowel i → -i: filmi.", "تنتهي بساكن وآخر حركة i ← ‎-i: filmi.", "filmi") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l4-c1",
        skill: "grammar",
        tag: "accusative",
        prompt: L("Which sentence means “I'm buying THIS shirt”?", "أيّ جملة تعني «أشتري هذا القميص»؟", "“Bu gömleği alıyorum” hangisi?"),
        options: [{ tr: "Bu gömleği alıyorum." }, { tr: "Bu gömlek alıyorum." }, { tr: "Bir gömleği alıyorum." }],
        answer: 0,
        explain: L("“this” makes it specific → -(y)I; k softens to ğ: gömleği.", "«هذا» تجعله معيّنًا ← ‎-(y)I، وتلين k فتصبح ğ: gömleği.", "gömleği"),
      }),
    },
    { kind: "exercise", ex: fill({ id: "a2l4-f1", skill: "grammar", tag: "accusative", sentence: "Ben seni çok seviyorum, sen de ___ seviyor musun?", gloss: G("I love you very much — do you love me too?", "أنا أحبك كثيرًا، هل تحبني أنت أيضًا؟"), options: ["beni", "ben", "bana"], answer: 0, explain: L("Pronoun as a direct object → accusative: beni (me).", "الضمير مفعولًا به ← حالة النصب: beni (إيّاي).", "beni") }) },
    {
      kind: "explain",
      title: L("Asking in a shop", "السؤال في المحلّ", "Dükkânda sormak"),
      body: L(
        "**Bunu deneyebilir miyim?** = Can I try this on? · **Kaç beden?** = What size? (S, M, L or 38, 40…)\n**Başka rengi var mı?** = Do you have it in another colour? · **Bu ne kadar?** = How much is this?\n**Çok pahalı! Biraz indirim yapar mısınız?** = Too expensive! Could you give a small discount?\n**Kartla mı, nakit mi?** = By card or cash?",
        "**Bunu deneyebilir miyim?** = هل يمكنني تجربة هذا؟ · **Kaç beden?** = ما المقاس؟ (S أو M أو L أو 38 أو 40…)\n**Başka rengi var mı?** = هل يوجد لون آخر؟ · **Bu ne kadar?** = بكم هذا؟\n**Çok pahalı! Biraz indirim yapar mısınız?** = غالٍ جدًّا! هل تعطيني خصمًا بسيطًا؟\n**Kartla mı, nakit mi?** = بالبطاقة أم نقدًا؟",
        "Bunu deneyebilir miyim? Başka rengi var mı? İndirim yapar mısınız?",
      ),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l4-d1",
        skill: "speaking",
        tag: "accusative",
        lines: [
          { speaker: "Satıcı", tr: "Hoş geldiniz! Ne istiyorsunuz?", gloss: G("Welcome! What would you like?", "أهلًا وسهلًا! ماذا تريد؟") },
          { speaker: "Sen", tr: "Şu mavi gömleği deneyebilir miyim?", gloss: G("Can I try on that blue shirt?", "هل يمكنني تجربة ذلك القميص الأزرق؟") },
          { speaker: "Satıcı", tr: "Tabii. Kaç beden?", gloss: G("Of course. What size?", "طبعًا. ما المقاس؟") },
        ],
        gap: 1,
        options: ["Şu mavi gömleği deneyebilir miyim?", "Şu mavi gömlek deneyebilir miyim?", "Mavi gömleğim var."],
        answer: 0,
        explain: L("“that blue shirt” is specific → gömleği.", "«ذلك القميص الأزرق» معيّن ← gömleği.", "gömleği"),
      }),
    },
    {
      kind: "culture",
      emoji: "🤝",
      title: L("Pazarlık — the art of bargaining", "Pazarlık — فنّ المساومة", "Pazarlık"),
      body: L(
        "In bazaars and markets bargaining is normal and friendly; in malls and chain stores prices are fixed (“sabit fiyat”). Smile, ask “Son fiyat ne?” (What’s the final price?), and don’t be surprised if the shopkeeper offers you tea first. Safranbolu’s saffron Turkish delight (safranlı lokum) is the classic gift to take home.",
        "المساومة في الأسواق الشعبية أمر طبيعي وودّي، أما في المراكز التجارية ومتاجر السلاسل فالأسعار ثابتة («sabit fiyat»). ابتسم واسأل «Son fiyat ne?» (ما السعر النهائي؟)، ولا تتفاجأ إن قدّم لك البائع الشاي أولًا. والحلقوم بالزعفران (safranlı lokum) هو الهدية التقليدية من سافرانبولو.",
        "Çarşıda pazarlık normaldir; mağazalarda fiyat sabittir.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "a2l4-r1", skill: "reading", tag: "accusative", prompt: P.read, passage: bazaar, stimulus: { tr: "Selin ne alıyor?" }, options: [{ gloss: G("a red sweater and Turkish delight", "كنزة حمراء وحلقومًا") }, { gloss: G("a blue shirt", "قميصًا أزرق") }, { gloss: G("shoes", "حذاء") }], answer: 0, explain: L("“Kırmızı kazağı… alıyor” and “bir kutu lokum alıyor”.", "«Kırmızı kazağı… alıyor» و«bir kutu lokum alıyor».", "kazak ve lokum") }) },
    { kind: "exercise", ex: choice({ id: "a2l4-r2", skill: "reading", tag: "accusative", prompt: P.read, passage: bazaar, stimulus: { tr: "Selin nasıl ödüyor?" }, options: [{ tr: "kartla" }, { tr: "nakit" }, { tr: "ödemiyor" }], answer: 0, explain: L("“…kartla ödüyor.” = she pays by card.", "«…kartla ödüyor» = تدفع بالبطاقة.", "kartla") }) },
    { kind: "exercise", ex: listenText("a2l4-l1", "Başka rengi var mı?", ["Başka rengi var mı?", "Başka bedeni var mı?", "Bu renk ne kadar?"], L("“Başka rengi var mı?” = Is there another colour of it? (renk → rengi)", "«Başka rengi var mı?» = هل يوجد لون آخر منه؟ (renk ← rengi)", "rengi"), "possessive") },
    { kind: "exercise", ex: translate({ id: "a2l4-t1", skill: "writing", tag: "accusative", source: G("I'm buying this bag.", "أشتري هذه الحقيبة."), accept: ["Bu çantayı alıyorum", "Ben bu çantayı alıyorum"], vocab: ["canta", "almak"], explain: L("bu (this) → specific → çantayı; alıyorum = I'm buying.", "bu (هذه) ← معيّنة ← çantayı؛ alıyorum = أشتري.", "Bu çantayı alıyorum.") }) },
    { kind: "exercise", ex: arrange({ id: "a2l4-a1", skill: "writing", tag: "accusative", gloss: G("Could you give a discount?", "هل تعطيني خصمًا؟"), words: ["İndirim", "yapar", "mısınız?"], distractors: ["yapıyor"], explain: L("Aorist question = polite request: İndirim yapar mısınız?", "سؤال المضارع العام = طلب مهذّب: İndirim yapar mısınız?", "İndirim yapar mısınız?") }) },
    { kind: "exercise", ex: pictureChoice("ayakkabi", ["gomlek", "pantolon", "elbise"], "a2l4-pc") },
    { kind: "exercise", ex: typeWord("ucuz", "a2l4-tw") },
    { kind: "exercise", ex: speak("a2l4-speak", "Bunu deneyebilir miyim?", G("Can I try this on?", "هل يمكنني تجربة هذا؟"), ["denemek"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 5 · At the restaurant ═══════════════════ */

const menuText = {
  tr: "Kerem ve Defne akşam bir lokantaya gidiyorlar. Garson menüyü getiriyor. Kerem çok aç. O kuyu kebabı ve pilav istiyor. Defne et yemiyor, o yüzden mercimek çorbası ve salata istiyor. İçecek olarak iki ayran istiyorlar. Yemekten sonra Kerem tatlı yemek istiyor ama Defne istemiyor. Sonunda Kerem “Hesabı alabilir miyiz?” diyor.",
  gloss: G(
    "Kerem and Defne go to a restaurant in the evening. The waiter brings the menu. Kerem is very hungry. He wants kuyu kebab and rice. Defne doesn't eat meat, so she wants lentil soup and a salad. As a drink they want two ayrans. After the meal Kerem wants to eat a dessert, but Defne doesn't want to. In the end Kerem says, “Can we have the bill?”",
    "يذهب كرم ودفنة مساءً إلى مطعم. يحضر النادل قائمة الطعام. كرم جائع جدًّا. يريد كباب البئر والأرز. دفنة لا تأكل اللحم، لذلك تريد شوربة العدس والسلطة. ويريدان كأسَي عيران مشروبًا. بعد الطعام يريد كرم أن يأكل حلوى، لكن دفنة لا تريد. وفي النهاية يقول كرم: «هل يمكننا أخذ الحساب؟»",
  ),
};

export const restaurantLesson: Lesson = {
  id: "a2-restaurant",
  unit: "a2-u2",
  order: 2,
  emoji: "🍽️",
  title: L("At the Restaurant: I'd Like…", "في المطعم: أريد…", "Lokantada: … İstiyorum"),
  subtitle: L("istemek, polite requests and table phrases", "istemek والطلبات المهذّبة وعبارات المائدة", "istemek ve rica cümleleri"),
  objectives: [
    L("Say what you want: Çorba istiyorum · Yemek yemek istiyorum", "التعبير عمّا تريد: Çorba istiyorum · Yemek yemek istiyorum", "İstemek + isim / -mAk"),
    L("Make polite requests: …alabilir miyim? · …getirir misiniz?", "الطلبات المهذّبة: ‎…alabilir miyim? و‎…getirir misiniz?", "Kibar rica"),
    L("Use the table phrases: Afiyet olsun · Ellerinize sağlık", "عبارات المائدة: Afiyet olsun · Ellerinize sağlık", "Sofra sözleri"),
  ],
  vocab: ["istemek", "menu", "garson", "tatli", "salata", "kebap", "kofte", "ayran", "ac", "aci", "tuz", "catal", "kasik", "bardak", "tabak", "afiyet-olsun", "ellerinize-saglik", "hesap"],
  grammar: ["want"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🍖",
      title: L("Kuyu kebabı in Safranbolu", "كباب البئر في سافرانبولو", "Safranbolu'da kuyu kebabı"),
      text: L(
        "Safranbolu is famous for kuyu kebabı — lamb slow-cooked for hours in a deep stone pit. A family lokanta is full of steam and voices. Today you’ll order food, ask for things politely and learn what Turks say before and after a meal.",
        "تشتهر سافرانبولو بـ«كباب البئر»: لحم ضأن يُطهى ببطء لساعات في حفرة حجرية عميقة. والمطعم العائلي (lokanta) مليء بالبخار والأصوات. اليوم ستطلب الطعام، وتطلب الأشياء بأدب، وتتعلم ما يقوله الأتراك قبل الطعام وبعده.",
        "Bugün lokantada yemek ısmarlıyoruz.",
      ),
    },
    { kind: "vocab", title: L("On the menu", "في قائمة الطعام", "Menüde"), items: ["menu", "garson", "kebap", "kofte", "salata", "tatli", "ayran", "hesap"] },
    { kind: "vocab", title: L("On the table", "على المائدة", "Masada"), items: ["catal", "kasik", "bardak", "tabak", "tuz", "aci"] },
    {
      kind: "explain",
      title: L("I want…: istemek", "أريد…: istemek", "İstemek"),
      body: L(
        "**istemek** = to want. With a **thing**: **Çay istiyorum.** = I want tea. · **Su istiyor musunuz?**\nWith an **action**, use the infinitive **-mAk**: **Yemek yemek istiyorum.** = I want to eat. · **Gitmek istemiyorum.** = I don’t want to go.\nA specific thing takes -(y)I: **Bu tatlıyı istiyorum.**",
        "**istemek** = يريد. مع **شيء**: **Çay istiyorum.** = أريد شايًا. · **Su istiyor musunuz?**\nومع **فعل** استخدم المصدر **-mAk**: **Yemek yemek istiyorum.** = أريد أن آكل. · **Gitmek istemiyorum.** = لا أريد أن أذهب.\nوالشيء المعيّن يأخذ ‎-(y)I: **Bu tatlıyı istiyorum.**",
        "İstemek + isim; istemek + -mAk.",
      ),
      examples: [
        { tr: "Türkçe öğrenmek istiyorum.", gloss: G("I want to learn Turkish.", "أريد أن أتعلّم التركية."), parts: [{ t: "Türkçe ", role: "object" }, { t: "öğren", role: "root" }, { t: "mek ", role: "suffix" }, { t: "istiyorum.", role: "verb" }] },
      ],
      compare: {
        ar: L("Arabic: أريد أن آكل (want + that + verb). Turkish: yemek yemek istiyorum (eating + want) — the infinitive comes BEFORE istemek, like every object.", "العربية: «أريد أن آكل» (أريد + أن + فعل). والتركية: yemek yemek istiyorum (الأكل + أريد) — المصدر يأتي **قبل** istemek مثل أيّ مفعول به.", "Mastar önce gelir."),
      },
    },
    { kind: "exercise", ex: fill({ id: "a2l5-f1", skill: "grammar", tag: "want", sentence: "Bu akşam sinemaya git___ istiyorum.", gloss: G("I want to go to the cinema this evening.", "أريد أن أذهب إلى السينما هذا المساء."), options: ["mek", "mak", "iyorum"], answer: 0, vocab: ["istemek", "gitmek"], explain: L("Action + istemek → infinitive; git (e) → gitmek.", "فعل + istemek ← المصدر؛ git (e) ← gitmek.", "gitmek istiyorum") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l5-c1",
        skill: "grammar",
        tag: "want",
        prompt: L("“I don't want to drink coffee.”", "«لا أريد أن أشرب القهوة.»", "“I don't want to drink coffee.”"),
        options: [{ tr: "Kahve içmek istemiyorum." }, { tr: "Kahve içmiyorum istemek." }, { tr: "Kahve istemek içmiyorum." }],
        answer: 0,
        explain: L("Object + infinitive + negative istemek: içmek istemiyorum.", "المفعول + المصدر + istemek المنفي: içmek istemiyorum.", "içmek istemiyorum"),
      }),
    },
    {
      kind: "explain",
      title: L("Polite requests", "الطلبات المهذّبة", "Kibar ricalar"),
      body: L(
        "Two very useful patterns:\n• **…alabilir miyim?** = Can I have…? → **Bir çay alabilir miyim?** · **Hesabı alabilir miyiz?** (the bill)\n• **…getirir misiniz?** = Could you bring…? → **Bir su getirir misiniz?** · **Menüyü getirir misiniz?**\nAdd **lütfen** for extra politeness. To call the waiter: **Bakar mısınız?** (literally “Would you look?”).",
        "نمطان مفيدان جدًّا:\n• **…alabilir miyim?** = هل يمكنني أخذ…؟ ← **Bir çay alabilir miyim?** · **Hesabı alabilir miyiz?** (الحساب)\n• **…getirir misiniz?** = هل تحضر لي…؟ ← **Bir su getirir misiniz?** · **Menüyü getirir misiniz?**\nأضف **lütfen** لمزيد من الأدب. ولمناداة النادل قل: **Bakar mısınız?** (حرفيًّا «هلّا نظرت؟»).",
        "…alabilir miyim? …getirir misiniz? Bakar mısınız?",
      ),
    },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l5-d1",
        skill: "speaking",
        tag: "want",
        lines: [
          { speaker: "Garson", tr: "Buyurun, ne alırsınız?", gloss: G("Here you are — what will you have?", "تفضّل، ماذا تطلب؟") },
          { speaker: "Sen", tr: "Bir mercimek çorbası alabilir miyim?", gloss: G("Can I have a lentil soup?", "هل يمكنني أخذ شوربة عدس؟") },
          { speaker: "Garson", tr: "Tabii, hemen getiriyorum.", gloss: G("Of course, I'll bring it right away.", "طبعًا، أحضرها فورًا.") },
        ],
        gap: 1,
        options: ["Bir mercimek çorbası alabilir miyim?", "Bir mercimek çorbası alıyor musun?", "Mercimek çorbası var mıyım?"],
        answer: 0,
        explain: L("Polite order: … alabilir miyim? (Can I have…?)", "الطلب المهذّب: ‎… alabilir miyim? (هل يمكنني أخذ…؟)", "alabilir miyim"),
      }),
    },
    { kind: "exercise", ex: arrange({ id: "a2l5-a1", skill: "writing", tag: "want", gloss: G("Could you bring the menu, please?", "هل تحضر قائمة الطعام من فضلك؟"), words: ["Menüyü", "getirir", "misiniz", "lütfen?"], distractors: ["Menü"], explain: L("The menu (specific) → menüyü; polite request getirir misiniz.", "قائمة الطعام (معيّنة) ← menüyü؛ والطلب المهذّب getirir misiniz.", "Menüyü getirir misiniz lütfen?") }) },
    {
      kind: "culture",
      emoji: "🫖",
      title: L("Afiyet olsun & Ellerinize sağlık", "Afiyet olsun وEllerinize sağlık", "Sofra kültürü"),
      body: L(
        "Before or during a meal people say **Afiyet olsun** (“may it bring you health” — like بالهناء والشفاء). After a home-cooked meal, guests thank the cook with **Ellerinize sağlık** or **Elinize sağlık** (“health to your hands” — like تسلم إيديك; both are correct), and the cook replies **Afiyet olsun**. In a lokanta, bread is free and unlimited, and tea often comes at the end on the house.",
        "قبل الطعام أو أثناءه يقول الناس **Afiyet olsun** (مثل «بالهناء والشفاء»). وبعد وجبة منزلية يشكر الضيوفُ الطاهيَ بقولهم **Ellerinize sağlık** أو **Elinize sağlık** («الصحة ليديك» — مثل «تسلم إيديك»، والصيغتان صحيحتان)، فيردّ الطاهي **Afiyet olsun**. وفي المطعم الشعبي (lokanta) يكون الخبز مجانيًّا وبلا حدود، وغالبًا ما يأتي الشاي في النهاية على حساب المحل.",
        "Afiyet olsun; Ellerinize sağlık.",
      ),
    },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l5-c2",
        skill: "vocabulary",
        tag: "want",
        prompt: L("Your friend’s mother cooked dinner for you. After the meal you say…", "طبخت أمّ صديقك العشاء لك. بعد الطعام تقول…", "Yemekten sonra ev sahibine ne dersin?"),
        options: [{ tr: "Ellerinize sağlık!" }, { tr: "Afiyet olsun!" }, { tr: "Kolay gelsin!" }],
        answer: 0,
        vocab: ["ellerinize-saglik"],
        explain: L("Guests thank the cook: Ellerinize sağlık. (The cook says Afiyet olsun.)", "الضيوف يشكرون الطاهي: Ellerinize sağlık. (والطاهي يقول Afiyet olsun).", "Ellerinize sağlık"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "a2l5-r1", skill: "reading", tag: "want", prompt: P.read, passage: menuText, stimulus: { tr: "Defne neden kebap istemiyor?" }, options: [{ gloss: G("She doesn't eat meat.", "لأنها لا تأكل اللحم.") }, { gloss: G("She isn't hungry.", "لأنها ليست جائعة.") }, { gloss: G("It's too expensive.", "لأنه غالٍ جدًّا.") }], answer: 0, explain: L("“Defne et yemiyor” = Defne doesn't eat meat.", "«Defne et yemiyor» = دفنة لا تأكل اللحم.", "et yemiyor") }) },
    { kind: "exercise", ex: choice({ id: "a2l5-r2", skill: "reading", tag: "want", prompt: P.read, passage: menuText, stimulus: { tr: "Kim tatlı yemek istiyor?" }, options: [{ tr: "Kerem" }, { tr: "Defne" }, { tr: "ikisi de" }], answer: 0, explain: L("“Kerem tatlı yemek istiyor ama Defne istemiyor.”", "«Kerem tatlı yemek istiyor ama Defne istemiyor».", "Kerem") }) },
    { kind: "exercise", ex: listenText("a2l5-l1", "Bakar mısınız? Hesabı alabilir miyiz?", ["Bakar mısınız? Hesabı alabilir miyiz?", "Bakar mısınız? Menüyü alabilir miyiz?", "Bakar mısınız? Suyu getirir misiniz?"], L("Calling the waiter and asking for the bill (hesap → hesabı).", "مناداة النادل وطلب الحساب (hesap ← hesabı).", "Hesabı alabilir miyiz?"), "accusative") },
    { kind: "exercise", ex: translate({ id: "a2l5-t1", skill: "writing", tag: "want", source: G("I want to eat kebab.", "أريد أن آكل الكباب."), accept: ["Kebap yemek istiyorum", "Ben kebap yemek istiyorum"], vocab: ["kebap", "istemek"], explain: L("Object + yemek + istiyorum.", "المفعول + yemek + istiyorum.", "Kebap yemek istiyorum.") }) },
    { kind: "exercise", ex: matchVocab("a2l5-m1", ["catal", "kasik", "bardak", "tabak"], "emoji") },
    { kind: "exercise", ex: pictureChoice("kofte", ["salata", "tatli", "ayran"], "a2l5-pc") },
    { kind: "exercise", ex: speak("a2l5-speak", "Bir çay alabilir miyim, lütfen?", G("Can I have a tea, please?", "هل يمكنني أخذ شاي من فضلك؟"), ["cay", "lutfen"]) },
  ],
};

/* ═══════════════════ A2 · Lesson 6 · Comparing ═══════════════════ */

const twoTowns = {
  tr: "Safranbolu küçük ve sakin bir şehir. İstanbul Safranbolu'dan çok daha büyük ve daha kalabalık. İstanbul'da hayat hızlı, Safranbolu'da daha yavaş. Bence Safranbolu'nun evleri Türkiye'nin en güzel evleri. Ama İstanbul'un deniz manzarası da Safranbolu'nun evleri kadar güzel. İki şehir çok farklı ama ikisi de harika.",
  gloss: G(
    "Safranbolu is a small and quiet town. Istanbul is much bigger and more crowded than Safranbolu. In Istanbul life is fast; in Safranbolu it is slower. In my opinion, Safranbolu's houses are the most beautiful houses in Turkey. But Istanbul's sea view is as beautiful as Safranbolu's houses. The two cities are very different, but both are wonderful.",
    "سافرانبولو مدينة صغيرة وهادئة. إسطنبول أكبر بكثير وأكثر ازدحامًا من سافرانبولو. الحياة في إسطنبول سريعة، وفي سافرانبولو أبطأ. برأيي بيوت سافرانبولو أجمل بيوت في تركيا. لكن منظر البحر في إسطنبول جميل بقدر بيوت سافرانبولو. المدينتان مختلفتان جدًّا، لكن كلتيهما رائعة.",
  ),
};

export const comparisonLesson: Lesson = {
  id: "a2-comparison",
  unit: "a2-u2",
  order: 3,
  emoji: "⚖️",
  title: L("Comparing: Bigger, the Biggest", "المقارنة: أكبر، الأكبر", "Karşılaştırma: Daha, En"),
  subtitle: L("-DAn daha · en · gibi · kadar · aynı / farklı", "‎-DAn daha · en · gibi · kadar · aynı / farklı", "-DAn daha, en, gibi, kadar"),
  objectives: [
    L("Compare two things: İstanbul Bursa'dan daha büyük", "المقارنة بين شيئين: İstanbul Bursa'dan daha büyük", "İki şeyi karşılaştırmak"),
    L("Say “the most”: en güzel, en büyük", "التعبير عن التفضيل المطلق: en güzel وen büyük", "En üstünlük"),
    L("Say “like” and “as … as”: senin gibi, benim kadar", "التعبير عن «مثل» و«بقدر»: senin gibi وbenim kadar", "gibi, kadar"),
  ],
  vocab: ["daha", "en", "gibi", "ayni", "farkli", "uzun", "kisa", "hizli", "yavas", "kolay", "zor", "genc", "yasli", "kalabalik", "sakin"],
  grammar: ["comparison"],
  xp: 40,
  steps: [
    {
      kind: "intro",
      scene: "🌼",
      title: L("Which town is more beautiful?", "أيّ المدينتين أجمل؟", "Hangisi daha güzel?"),
      text: L(
        "Selin’s cousin is visiting from Istanbul. Over tea on a wooden balcony they argue: big city or small town? Faster or calmer? Today you learn to compare — and Turkish makes it easy: no “-er”, no irregular forms.",
        "ابن عمّ سيلين يزورها قادمًا من إسطنبول. وعلى شرفة خشبية مع الشاي يتجادلان: المدينة الكبيرة أم البلدة الصغيرة؟ الأسرع أم الأهدأ؟ اليوم تتعلم المقارنة، والتركية تجعلها سهلة: لا أوزان خاصة ولا صيغ شاذة.",
        "Bugün karşılaştırma öğreniyoruz.",
      ),
    },
    { kind: "vocab", title: L("Describing words", "كلمات وصفية", "Sıfatlar"), items: ["uzun", "kisa", "hizli", "yavas", "kolay", "zor", "genc", "yasli", "kalabalik", "sakin"] },
    {
      kind: "explain",
      title: L("Comparative: -DAn daha", "اسم التفضيل: ‎-DAn daha", "-DAn daha"),
      body: L(
        "Put the thing you compare **with** in the ablative **-DAn** (“from”), then **daha** (more) + adjective:\n**İstanbul Bursa'dan daha büyük.** = Istanbul is bigger than Bursa.\n**Ali benden daha uzun.** = Ali is taller than me. · **Çay kahveden daha ucuz.**\nWhen the comparison is clear, **daha** alone is enough: **Bu daha güzel.** = This one is nicer.\n“Much more” = **çok daha**: **çok daha kolay**.",
        "ضع الشيء الذي تقارن **به** في حالة الابتداء **-DAn** («من»)، ثم **daha** (أكثر) + الصفة:\n**İstanbul Bursa'dan daha büyük.** = إسطنبول أكبر من بورصة.\n**Ali benden daha uzun.** = علي أطول مني. · **Çay kahveden daha ucuz.**\nوعندما تكون المقارنة واضحة تكفي **daha** وحدها: **Bu daha güzel.** = هذا أجمل.\nو«أكثر بكثير» = **çok daha**: **çok daha kolay**.",
        "X Y'den daha …: İstanbul Bursa'dan daha büyük.",
      ),
      examples: [
        { tr: "Tren otobüsten daha hızlı.", gloss: G("The train is faster than the bus.", "القطار أسرع من الحافلة."), parts: [{ t: "Tren ", role: "subject" }, { t: "otobüs", role: "root" }, { t: "ten ", role: "suffix" }, { t: "daha ", role: "q" }, { t: "hızlı.", role: "verb" }] },
      ],
      compare: {
        ar: L(
          "Arabic changes the adjective’s pattern: كبير ← أكبر من. Turkish keeps the adjective and adds daha, with “from” as a suffix: büyük ← -den daha büyük. Note the order: “Bursa-from more big”.",
          "العربية تغيّر وزن الصفة: كبير ← أكبر من. أما التركية فتُبقي الصفة كما هي وتضيف daha، و«مِن» لاحقة: büyük ← ‎-den daha büyük. لاحظ الترتيب: «بورصة-من أكثر كبير».",
          "Arapça «أفعل من» kalıbı.",
        ),
      },
    },
    { kind: "exercise", ex: suffix({ id: "a2l6-s1", skill: "grammar", tag: "comparison", root: "kahve", rootGloss: G("coffee", "قهوة"), target: G("than coffee", "من القهوة"), slots: [{ options: ["den", "dan", "ten"], answer: "den", role: ROLE.abl }], explain: L("Vowel ending (soft) → d; last vowel e → -den: kahveden.", "تنتهي بحركة ← d، وآخر حركة e ← ‎-den: kahveden.", "kahveden") }) },
    { kind: "exercise", ex: fill({ id: "a2l6-f1", skill: "grammar", tag: "comparison", sentence: "Uçak trenden ___ hızlı.", gloss: G("The plane is faster than the train.", "الطائرة أسرع من القطار."), options: ["daha", "en", "gibi"], answer: 0, explain: L("X Y-den daha + adjective.", "X ‏Y-den daha + الصفة.", "daha hızlı") }) },
    {
      kind: "exercise",
      ex: choice({
        id: "a2l6-c1",
        skill: "grammar",
        tag: "comparison",
        prompt: L("“My brother is younger than me.”", "«أخي أصغر مني.»", "“My brother is younger than me.”"),
        options: [{ tr: "Kardeşim benden daha genç." }, { tr: "Kardeşim ben daha genç." }, { tr: "Kardeşimden ben daha genç." }],
        answer: 0,
        explain: L("than me = benden (ben + den).", "مني = benden (ben + den).", "benden daha genç"),
      }),
    },
    {
      kind: "explain",
      title: L("The most: en", "الأكثر: en", "En"),
      body: L(
        "**en** + adjective = the most: **en büyük** (the biggest), **en güzel** (the most beautiful).\n**Türkiye'nin en büyük şehri İstanbul.** = Turkey’s biggest city is Istanbul. (Note the genitive + possessive!)\n**Sınıfın en uzun öğrencisi** = the tallest student in the class.",
        "**en** + الصفة = الأكثر: **en büyük** (الأكبر)، **en güzel** (الأجمل).\n**Türkiye'nin en büyük şehri İstanbul.** = أكبر مدينة في تركيا هي إسطنبول. (لاحظ الإضافة + الملكية!)\n**Sınıfın en uzun öğrencisi** = أطول طالب في الصف.",
        "En + sıfat: en büyük, en güzel.",
      ),
      compare: {
        ar: L("Arabic uses the same أفعل for both: أكبر من / الأكبر. Turkish has two words: daha (more) and en (most).", "العربية تستخدم «أفعل» للحالتين: أكبر من / الأكبر. والتركية لها كلمتان: daha (أكثر) وen (الأكثر).", "daha / en"),
      },
    },
    { kind: "exercise", ex: translate({ id: "a2l6-t1", skill: "writing", tag: "comparison", source: G("This is the cheapest shirt.", "هذا أرخص قميص."), accept: ["Bu en ucuz gömlek", "Bu, en ucuz gömlek"], vocab: ["en", "ucuz", "gomlek"], explain: L("en + ucuz + noun.", "en + ucuz + الاسم.", "Bu en ucuz gömlek.") }) },
    {
      kind: "explain",
      title: L("Like, as … as, same, different", "مثل، بقدر، نفس، مختلف", "gibi, kadar, aynı, farklı"),
      body: L(
        "**gibi** = like: **Senin gibi** konuşuyorum. = I speak like you. · **bir saray gibi** = like a palace\n**kadar** = as … as: **Ali benim kadar uzun.** = Ali is as tall as me.\nWith pronouns, **gibi** and **kadar** take the genitive form: **benim gibi, senin kadar, onun gibi** (but nouns stay plain: **Ali gibi**).\n**aynı** = the same · **farklı** = different: **Biz aynı okuldayız.** · **Bu iki renk farklı.**",
        "**gibi** = مثل: **Senin gibi** konuşuyorum. = أتكلم مثلك. · **bir saray gibi** = مثل قصر\n**kadar** = بقدر: **Ali benim kadar uzun.** = علي طويل بقدري.\nومع الضمائر تأخذ **gibi** و**kadar** صيغة الإضافة: **benim gibi وsenin kadar وonun gibi** (أما الأسماء فتبقى كما هي: **Ali gibi**).\n**aynı** = نفس · **farklı** = مختلف: **Biz aynı okuldayız.** · **Bu iki renk farklı.**",
        "gibi = benzerlik, kadar = eşitlik.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "a2l6-f2", skill: "grammar", tag: "comparison", sentence: "Sen de ___ gibi çay seviyorsun!", gloss: G("You love tea, like me!", "أنت أيضًا تحب الشاي مثلي!"), options: ["benim", "ben", "beni"], answer: 0, explain: L("Pronoun + gibi → genitive form: benim gibi.", "الضمير + gibi ← صيغة الإضافة: benim gibi.", "benim gibi") }) },
    { kind: "exercise", ex: choice({ id: "a2l6-r1", skill: "reading", tag: "comparison", prompt: P.read, passage: twoTowns, stimulus: { tr: "Hangi şehir daha kalabalık?" }, options: [{ tr: "İstanbul" }, { tr: "Safranbolu" }, { tr: "ikisi aynı" }], answer: 0, explain: L("“İstanbul Safranbolu'dan çok daha büyük ve daha kalabalık.”", "«İstanbul Safranbolu'dan çok daha büyük ve daha kalabalık».", "İstanbul") }) },
    { kind: "exercise", ex: choice({ id: "a2l6-r2", skill: "reading", tag: "comparison", prompt: P.read, passage: twoTowns, stimulus: { tr: "Yazara göre Türkiye'nin en güzel evleri nerede?" }, options: [{ tr: "Safranbolu'da" }, { tr: "İstanbul'da" }, { tr: "Bursa'da" }], answer: 0, explain: L("“Bence Safranbolu'nun evleri Türkiye'nin en güzel evleri.”", "«Bence Safranbolu'nun evleri Türkiye'nin en güzel evleri».", "Safranbolu") }) },
    { kind: "exercise", ex: listenText("a2l6-l1", "Türkçe Arapçadan daha kolay mı?", ["Türkçe Arapçadan daha kolay mı?", "Türkçe Arapça kadar kolay mı?", "Türkçe en kolay mı?"], L("“Arapçadan daha kolay” = easier than Arabic.", "«Arapçadan daha kolay» = أسهل من العربية.", "daha kolay"), "comparison") },
    { kind: "exercise", ex: arrange({ id: "a2l6-a1", skill: "writing", tag: "comparison", gloss: G("My sister is as tall as me.", "أختي طويلة بقدري."), words: ["Ablam", "benim", "kadar", "uzun"], distractors: ["ben"], explain: L("pronoun (genitive) + kadar + adjective.", "الضمير (بصيغة الإضافة) + kadar + الصفة.", "Ablam benim kadar uzun.") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "a2l6-d1",
        skill: "speaking",
        tag: "comparison",
        lines: [
          { speaker: "Kuzen", tr: "Hangisi daha güzel: İstanbul mu, Safranbolu mu?", gloss: G("Which is nicer: Istanbul or Safranbolu?", "أيّهما أجمل: إسطنبول أم سافرانبولو؟") },
          { speaker: "Sen", tr: "Bence Safranbolu daha sakin ve daha güzel.", gloss: G("I think Safranbolu is calmer and nicer.", "أظن أن سافرانبولو أهدأ وأجمل.") },
        ],
        gap: 1,
        options: ["Bence Safranbolu daha sakin ve daha güzel.", "Bence Safranbolu en sakinden güzel.", "Safranbolu'dan güzel."],
        answer: 0,
        explain: L("Both are already named → daha alone: daha sakin, daha güzel.", "كلاهما مذكور ← تكفي daha وحدها: daha sakin وdaha güzel.", "daha sakin"),
      }),
    },
    { kind: "exercise", ex: matchVocab("a2l6-m1", ["hizli", "yavas", "kolay", "zor"]) },
    { kind: "exercise", ex: typeWord("farkli", "a2l6-tw") },
    { kind: "exercise", ex: speak("a2l6-speak", "Türkiye'nin en güzel şehri hangisi?", G("Which is Turkey's most beautiful city?", "ما أجمل مدينة في تركيا؟"), ["en", "guzel", "sehir"]) },
  ],
};
