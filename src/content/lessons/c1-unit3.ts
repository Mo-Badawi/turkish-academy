/**
 * C1 · Unit 3 · Edirne — Professional Turkish.
 * Formal business correspondence (Sayın, ekte, bilgilerinize, saygılarımla),
 * emphasis (intensive reduplication masmavi, ta kendisi, da/de, hem de nasıl,
 * word order) and modality (-AbIlir, -mAyAbilir, -mAk üzere, -mAsI muhtemel,
 * -mAsI gerekirdi).
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  abil: L("possibility -(y)AbIl", "الإمكان ‎-(y)AbIl", "-(y)AbIl"),
  neg: L("negative -mA", "النفي ‎-mA", "olumsuz"),
  aorist: L("aorist", "المضارع العام", "geniş zaman"),
  person: L("person", "الضمير", "kişi eki"),
};

/* ═══════════════════ C1 · Lesson 7 · The formal e-mail ═══════════════════ */

const email = {
  tr: "Sayın Kaya,\n12 Mart tarihli e-postanız için teşekkür ederiz. Firmamızın Edirne'deki fabrikasında üretilen tekstil ürünleri için talep ettiğiniz fiyat teklifi ekte sunulmuştur. Teklif, siparişin 30 gün içinde onaylanması koşuluyla geçerlidir. Teslimat süresi, onay tarihinden itibaren yaklaşık üç haftadır. Sözleşme taslağını da incelemeniz için ekte bulabilirsiniz. Herhangi bir sorunuz olması hâlinde benimle iletişime geçmekten çekinmeyiniz.\nBilgilerinize sunar, iyi çalışmalar dilerim.\nSaygılarımla,\nElif Demir\nSatış Müdürü",
  gloss: G(
    "Dear Mr/Ms Kaya,\nThank you for your e-mail of 12 March. The price quote you requested for the textile products manufactured at our company’s factory in Edirne is attached. The offer is valid on condition that the order is confirmed within 30 days. The delivery time is approximately three weeks from the date of confirmation. You can also find the draft contract attached for your review. Should you have any questions, please do not hesitate to contact me.\nSubmitted for your information; I wish you a productive day.\nKind regards,\nElif Demir\nSales Manager",
    "حضرة السيد/السيدة كايا المحترم/ة،\nنشكركم على رسالتكم المؤرّخة في 12 آذار. مرفق عرض السعر الذي طلبتموه لمنتجات النسيج المصنوعة في مصنع شركتنا في أدرنة. والعرض ساري المفعول بشرط تأكيد الطلب خلال 30 يومًا. ومدّة التسليم نحو ثلاثة أسابيع من تاريخ التأكيد. ويمكنكم أيضًا الاطّلاع على مسودّة العقد في المرفق. وإن كانت لديكم أيّ أسئلة فلا تتردّدوا في التواصل معي.\nأعرض ذلك لعلمكم، وأتمنّى لكم يوم عمل موفّقًا.\nمع خالص الاحترام،\nإليف دمير\nمديرة المبيعات",
  ),
};

export const businessLesson: Lesson = {
  id: "c1-business",
  unit: "c1-u3",
  order: 1,
  emoji: "✉️",
  title: L("The Formal E-mail", "الرسالة الرسمية", "Resmî yazışma"),
  subtitle: L("Sayın · ekte · talep ettiğiniz · bilgilerinize sunarım · saygılarımla", "Sayın · ekte · talep ettiğiniz · bilgilerinize sunarım · saygılarımla", "İş e-postası"),
  objectives: [
    L("Open and close a formal e-mail correctly", "افتتاح الرسالة الرسمية واختتامها بشكل صحيح", "Resmî açılış ve kapanış"),
    L("Use formal business formulas: ekte, talep, -mAsI hâlinde, koşuluyla", "استخدام صيغ العمل الرسمية: ekte وtalep و‎-mAsI hâlinde وkoşuluyla", "İş kalıpları"),
    L("Make polite formal requests with -mAnIzI rica ederim", "تقديم طلبات رسمية مهذّبة بـ ‎-mAnIzI rica ederim", "Rica kalıpları"),
  ],
  vocab: ["sayin", "saygilarimla", "ekte", "sozlesme", "teklif", "bilgilerinize", "talep", "onay", "butce", "tedarikci"],
  grammar: ["business"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🏢",
      title: L("Edirne: at the gate of Europe", "أدرنة: على بوابة أوروبا", "Avrupa'nın kapısında"),
      text: L(
        "Edirne, the Ottoman capital before Istanbul, sits on the borders of Greece and Bulgaria. Its factories trade with all of Europe — in formal Turkish. A business e-mail has fixed formulas, much like an Arabic official letter: a fixed opening, the reference, the request, and a fixed closing. Learn the formulas and you will sound like a professional.",
        "أدرنة — عاصمة العثمانيين قبل إسطنبول — تقع على حدود اليونان وبلغاريا، ومصانعها تتاجر مع أوروبا كلها بالتركية الرسمية. ولرسالة العمل الإلكترونية صيغ ثابتة، كالمراسلات الرسمية العربية تمامًا: افتتاح ثابت، ثم المرجع، ثم الطلب، ثم ختام ثابت. تعلّم الصيغ وستبدو محترفًا.",
        "Edirne: eski başkent, Avrupa ile ticaret; resmî kalıplar.",
      ),
    },
    { kind: "vocab", title: L("Business words", "مفردات العمل", "İş kelimeleri"), items: ["sayin", "saygilarimla", "ekte", "sozlesme", "teklif", "bilgilerinize", "talep", "onay", "butce", "tedarikci"] },
    {
      kind: "explain",
      title: L("Opening and closing", "الافتتاح والختام", "Açılış ve kapanış"),
      body: L(
        "**Opening:** **Sayın + surname** (Sayın Kaya) or **Sayın + title** (Sayın Müdürüm) · to a company: **Sayın Yetkili** (Dear Sir/Madam) · semi-formal: **Merhaba Ahmet Bey,**\n**Reference:** **…tarihli e-postanız için teşekkür ederiz.** (Thank you for your e-mail of …) · **…konusunda bilgi almak istiyorum.**\n**Attachments:** **Ekte … sunulmuştur / gönderilmiştir.** · **…ekte bulabilirsiniz.**\n**Closing:** **Bilgilerinize sunarım.** (for your information) · **Gereğini rica ederim.** (I request the necessary action) · **İyi çalışmalar dilerim.** · **Saygılarımla,** + name\nNever use **sen** or **Selam** in a formal e-mail.",
        "**الافتتاح:** **Sayın + اسم العائلة** (Sayın Kaya) أو **Sayın + اللقب** (Sayın Müdürüm) · إلى شركة: **Sayın Yetkili** (السادة المسؤولون) · شبه رسمي: **Merhaba Ahmet Bey,**\n**المرجع:** **…tarihli e-postanız için teşekkür ederiz.** (نشكركم على رسالتكم المؤرّخة في …) · **…konusunda bilgi almak istiyorum.** (أودّ الاستعلام عن …)\n**المرفقات:** **Ekte … sunulmuştur / gönderilmiştir.** (مرفق …) · **…ekte bulabilirsiniz.** (تجدون … في المرفق)\n**الختام:** **Bilgilerinize sunarım.** (أعرض ذلك لعلمكم) · **Gereğini rica ederim.** (أرجو اتّخاذ اللازم) · **İyi çalışmalar dilerim.** · **Saygılarımla,** + الاسم\nلا تستخدم أبدًا **sen** أو **Selam** في رسالة رسمية.",
        "Sayın …; ekte; bilgilerinize sunarım; saygılarımla.",
      ),
      table: {
        head: [L("Part", "الجزء", "Bölüm"), L("Formula", "الصيغة", "Kalıp"), L("Arabic", "العربية", "Arapça")],
        rows: [
          ["opening", "Sayın Kaya,", "حضرة السيد كايا المحترم،"],
          ["reference", "…tarihli e-postanız için teşekkür ederiz.", "نشكركم على رسالتكم المؤرّخة في…"],
          ["attachment", "…ekte sunulmuştur.", "مرفق طيّه…"],
          ["request", "…göndermenizi rica ederim.", "أرجو التكرّم بإرسال…"],
          ["closing", "Bilgilerinize sunarım. Saygılarımla,", "وتفضّلوا بقبول فائق الاحترام،"],
        ],
      },
      compare: {
        ar: L("Turkish official style borrowed much from Ottoman–Arabic chancery language: talep (طلب), rica (رجاء), arz (عرض), teklif (تكليف — but meaning “offer”). «مرفق طيّه» = ekte sunulmuştur.", "استعار الأسلوب الرسمي التركي كثيرًا من لغة الدواوين العثمانية العربية: talep (طلب) وrica (رجاء) وarz (عرض) وteklif (تكليف — لكن بمعنى «عرض»). و«مرفق طيّه» = ekte sunulmuştur.", "Osmanlı kançılarya dili."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l7-c1", skill: "writing", tag: "business", prompt: L("Best opening for an e-mail to a company you don’t know:", "أفضل افتتاح لرسالة إلى شركة لا تعرفها:", "Tanımadığın bir firmaya:"), options: [{ tr: "Sayın Yetkili," }, { tr: "Selam arkadaşlar," }, { tr: "Merhaba kanka," }], answer: 0, vocab: ["sayin"], explain: L("Sayın Yetkili = Dear Sir/Madam.", "Sayın Yetkili = السادة المسؤولون.", "Sayın Yetkili") }) },
    { kind: "exercise", ex: fill({ id: "c1l7-f1", skill: "writing", tag: "business", sentence: "Fatura ___ gönderilmiştir.", gloss: G("The invoice has been sent as an attachment.", "أُرسلت الفاتورة في المرفق."), options: ["ekte", "eksik", "ekmek"], answer: 0, vocab: ["ekte"], explain: L("ek (attachment) + te = ekte.", "ek (مرفق) + te = ekte.", "ekte") }) },
    { kind: "exercise", ex: choice({ id: "c1l7-c2", skill: "writing", tag: "business", prompt: L("Which is a correct formal closing?", "أيّها ختام رسمي صحيح؟", "Doğru resmî kapanış:"), options: [{ tr: "Bilgilerinize sunarım. Saygılarımla," }, { tr: "Görüşürüz, bye!" }, { tr: "Hadi, kendine iyi bak." }], answer: 0, vocab: ["bilgilerinize", "saygilarimla"], explain: L("Bilgilerinize sunarım + Saygılarımla.", "Bilgilerinize sunarım + Saygılarımla.", "Saygılarımla") }) },
    {
      kind: "explain",
      title: L("Formal requests and conditions", "الطلبات والشروط الرسمية", "Rica ve koşul kalıpları"),
      body: L(
        "**Requests** use a noun clause + **rica ederim / rica ederiz**:\n**Teklifi en geç cuma günü göndermenizi rica ederim.** (I kindly ask you to send the offer by Friday at the latest.)\nSofter: **…gönderebilir misiniz?** · **…göndermeniz mümkün mü?**\n**Conditions** (formal):\n**-mAsI koşuluyla / şartıyla** = on condition that: **30 gün içinde onaylanması koşuluyla**\n**-mAsI hâlinde / durumunda** = in case of, should …: **Sorunuz olması hâlinde** (should you have a question)\n**…-DAn itibaren** = as of, from: **1 Ocak'tan itibaren**\n**…-mAktAn çekinmeyiniz** = don’t hesitate to …",
        "**الطلبات** تستخدم جملة مصدرية + **rica ederim / rica ederiz**:\n**Teklifi en geç cuma günü göndermenizi rica ederim.** (أرجو التكرّم بإرسال العرض يوم الجمعة على أبعد تقدير.)\nأكثر لطفًا: **…gönderebilir misiniz?** · **…göndermeniz mümkün mü?**\n**الشروط** (رسميًّا):\n**-mAsI koşuluyla / şartıyla** = بشرط أن: **30 gün içinde onaylanması koşuluyla** (بشرط تأكيده خلال 30 يومًا)\n**-mAsI hâlinde / durumunda** = في حال: **Sorunuz olması hâlinde** (في حال وجود أسئلة لديكم)\n**…-DAn itibaren** = اعتبارًا من: **1 Ocak'tan itibaren**\n**…-mAktAn çekinmeyiniz** = لا تتردّدوا في …",
        "-mAnIzI rica ederim; -mAsI koşuluyla; -mAsI hâlinde; -DAn itibaren.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l7-f2", skill: "grammar", tag: "business", sentence: "Sözleşmeyi imzalayıp bize geri ___ rica ederiz.", gloss: G("We kindly ask you to sign the contract and send it back to us.", "نرجو توقيع العقد وإعادته إلينا."), options: ["göndermenizi", "gönderiyorsunuz", "gönderin"], answer: 0, vocab: ["sozlesme"], explain: L("Formal request: -mAnIzI rica ederiz.", "طلب رسمي: ‎-mAnIzI rica ederiz.", "göndermenizi") }) },
    { kind: "exercise", ex: fill({ id: "c1l7-f3", skill: "grammar", tag: "business", sentence: "Herhangi bir sorun olması ___ lütfen bizi arayınız.", gloss: G("Should there be any problem, please call us.", "في حال وجود أيّ مشكلة يرجى الاتّصال بنا."), options: ["hâlinde", "rağmen", "sayesinde"], answer: 0, explain: L("-mAsI hâlinde = in case of.", "‎-mAsI hâlinde = في حال.", "olması hâlinde") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l7-d1",
        skill: "speaking",
        tag: "business",
        lines: [
          { speaker: "Tedarikçi", tr: "Teklifimizi incelediniz mi?", gloss: G("Have you reviewed our offer?", "هل اطّلعتم على عرضنا؟") },
          { speaker: "Alıcı", tr: "İnceledik. Fiyat bütçemizin biraz üzerinde; yüzde beş indirim yapmanız mümkün mü?", gloss: G("We have. The price is slightly over our budget; would it be possible for you to give a five percent discount?", "اطّلعنا عليه. السعر أعلى قليلًا من ميزانيتنا؛ هل يمكنكم تقديم خصم بنسبة خمسة في المئة؟") },
          { speaker: "Tedarikçi", tr: "Siparişin iki gün içinde onaylanması koşuluyla, evet.", gloss: G("On condition that the order is confirmed within two days, yes.", "نعم، بشرط تأكيد الطلب خلال يومين.") },
        ],
        gap: 1,
        options: ["İnceledik. Fiyat bütçemizin biraz üzerinde; yüzde beş indirim yapmanız mümkün mü?", "Baktık, pahalı, indirim yap kanka.", "İncelemedik ama onaylıyoruz bütçe."],
        answer: 0,
        vocab: ["butce", "teklif"],
        explain: L("Polite negotiation: -mAnIz mümkün mü?", "تفاوض مهذّب: ‎-mAnIz mümkün mü?", "yapmanız mümkün mü"),
      }),
    },
    {
      kind: "culture",
      emoji: "🤝",
      title: L("Business culture in Türkiye", "ثقافة الأعمال في تركيا", "Türk iş kültürü"),
      body: L(
        "Relationships come first: expect tea, questions about family and maybe lunch before the contract. Titles matter — “Ahmet Bey”, “Elif Hanım”, “Müdürüm”. E-mails are formal, but WhatsApp is used widely for quick business messages, in a semi-formal tone. Official documents are often stamped (kaşe) and signed (imza).",
        "العلاقات أولًا: توقّع الشاي والسؤال عن العائلة وربما الغداء قبل العقد. والألقاب مهمّة: «Ahmet Bey» و«Elif Hanım» و«Müdürüm». والرسائل الإلكترونية رسمية، لكن واتساب يُستخدم كثيرًا لرسائل العمل السريعة بنبرة شبه رسمية. وكثيرًا ما تُختم المستندات الرسمية (kaşe) وتُوقَّع (imza).",
        "Önce ilişki; unvanlar; kaşe ve imza.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l7-r1", skill: "reading", tag: "business", prompt: P.read, passage: email, stimulus: { tr: "Teklif hangi koşulla geçerlidir?" }, options: [{ gloss: G("If the order is confirmed within 30 days", "إذا أُكّد الطلب خلال 30 يومًا") }, { gloss: G("If payment is made in cash", "إذا كان الدفع نقدًا") }, { gloss: G("Only in March", "في آذار فقط") }], answer: 0, vocab: ["onay"], explain: L("“…siparişin 30 gün içinde onaylanması koşuluyla geçerlidir.”", "«…siparişin 30 gün içinde onaylanması koşuluyla geçerlidir.»", "30 gün") }) },
    { kind: "exercise", ex: choice({ id: "c1l7-r2", skill: "reading", tag: "business", prompt: P.read, passage: email, stimulus: { tr: "E-postada ekte neler var?" }, options: [{ gloss: G("The price quote and the draft contract", "عرض السعر ومسودّة العقد") }, { gloss: G("Only an invoice", "فاتورة فقط") }, { gloss: G("Photos of the factory", "صور المصنع") }], answer: 0, vocab: ["teklif", "sozlesme"], explain: L("“…fiyat teklifi ekte sunulmuştur … Sözleşme taslağını da … ekte bulabilirsiniz.”", "«…fiyat teklifi ekte sunulmuştur … Sözleşme taslağını da … ekte bulabilirsiniz.»", "teklif + sözleşme") }) },
    { kind: "exercise", ex: listenText("c1l7-l1", "Talebiniz en kısa sürede değerlendirilecektir.", ["Talebiniz en kısa sürede değerlendirilecektir.", "Talebinizi hemen reddediyoruz.", "Talep etmeniz mümkün değil."], L("Your request will be evaluated as soon as possible.", "سيُنظر في طلبكم في أقرب وقت.", "değerlendirilecektir"), "business") },
    { kind: "exercise", ex: translate({ id: "c1l7-t1", skill: "writing", tag: "business", source: G("Please do not hesitate to contact me. (formal)", "لا تتردّدوا في التواصل معي. (رسمي)"), accept: ["Benimle iletişime geçmekten çekinmeyiniz", "Benimle iletişime geçmekten çekinmeyin", "Lütfen benimle iletişime geçmekten çekinmeyiniz"], explain: L("…-mAktAn çekinmeyiniz.", "…‎-mAktAn çekinmeyiniz.", "çekinmeyiniz") }) },
    { kind: "exercise", ex: arrange({ id: "c1l7-a1", skill: "writing", tag: "business", gloss: G("As of 1 January the prices will change.", "اعتبارًا من 1 كانون الثاني ستتغيّر الأسعار."), words: ["1", "Ocak'tan", "itibaren", "fiyatlar", "değişecektir"], distractors: ["rağmen"], explain: L("-DAn itibaren = as of.", "‎-DAn itibaren = اعتبارًا من.", "itibaren") }) },
    { kind: "exercise", ex: matchVocab("c1l7-m1", ["sozlesme", "teklif", "talep", "tedarikci"]) },
    { kind: "exercise", ex: typeWord("butce", "c1l7-tw") },
    { kind: "exercise", ex: speak("c1l7-speak", "Teklifi en geç cuma günü göndermenizi rica ederim.", G("I kindly ask you to send the offer by Friday at the latest.", "أرجو إرسال العرض يوم الجمعة على أبعد تقدير."), ["teklif"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 8 · Saying it strongly: emphasis ═══════════════════ */

const kirkpinar = {
  tr: "Kırkpınar, dünyanın en eski spor organizasyonlarından biridir; tam 1346'dan beri, hem de her yıl yapılır. Pehlivanlar tepeden tırnağa zeytinyağına bulanır ve yemyeşil çimenlerde güreşir. Güreş saatlerce sürebilir. Seyirciler davul zurna eşliğinde coşar. Başpehlivan olmak her pehlivanın rüyasıdır, ama altın kemeri kazanmak kolay mı? Değil tabii! Bu yıl kemeri kazanan, geçen yıl ilk turda elenen pehlivanın ta kendisiydi. Seyirciler bile şaşırdı.",
  gloss: G(
    "Kırkpınar is one of the oldest sporting events in the world; it has been held since 1346 — and every single year at that. The wrestlers are covered in olive oil from head to toe and wrestle on lush green grass. A bout can last for hours. The spectators get carried away to the sound of drum and zurna. Becoming chief wrestler is every wrestler’s dream, but is winning the golden belt easy? Of course not! This year the one who won the belt was the very same wrestler who was knocked out in the first round last year. Even the spectators were surprised.",
    "كيرك بينار من أقدم الفعاليات الرياضية في العالم؛ تُقام منذ عام 1346 بالتمام، بل وكل عام. يُدهن المصارعون بزيت الزيتون من رؤوسهم إلى أخمص أقدامهم ويتصارعون على عشب أخضر يانع. وقد يستمرّ النزال ساعات. ويتحمّس المتفرّجون على إيقاع الطبل والزرنة. ولقب كبير المصارعين حلم كل مصارع، لكن هل الفوز بالحزام الذهبي سهل؟ طبعًا لا! فالفائز بالحزام هذا العام هو المصارع ذاته الذي خرج من الجولة الأولى العام الماضي. حتى المتفرّجون فوجئوا.",
  ),
};

export const emphasisLesson: Lesson = {
  id: "c1-emphasis",
  unit: "c1-u3",
  order: 2,
  emoji: "💥",
  title: L("Saying It Strongly: Emphasis", "القول بقوّة: التوكيد", "Vurgu ve pekiştirme"),
  subtitle: L("masmavi · bembeyaz · ta kendisi · hem de · bile · word order", "masmavi · bembeyaz · ta kendisi · hem de · bile · ترتيب الكلمات", "Pekiştirme yolları"),
  objectives: [
    L("Intensify adjectives with reduplication: masmavi, bembeyaz, tertemiz", "تقوية الصفات بالتكرار: masmavi وbembeyaz وtertemiz", "Pekiştirmeli sıfatlar"),
    L("Emphasise with ta kendisi, hem de, da/de, bile and tam", "التوكيد بـ ta kendisi وhem de وda/de وbile وtam", "Vurgu sözcükleri"),
    L("Use word order to focus: the word before the verb is stressed", "استخدام ترتيب الكلمات للتركيز: الكلمة التي قبل الفعل هي المؤكَّدة", "Vurgu ve sözdizimi"),
  ],
  vocab: ["masmavi", "bembeyaz", "kipkirmizi", "yapayalniz", "tertemiz", "ta-kendisi", "hem-de-nasil", "yagli-gures", "pehlivan", "ciger"],
  grammar: ["emphasis"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🤼",
      title: L("Kırkpınar: oil wrestling", "كيرك بينار: المصارعة الزيتية", "Kırkpınar"),
      text: L(
        "Every summer since 1346, wrestlers covered in olive oil fight on the meadows of Edirne. It is loud, dramatic and emotional — the perfect place to learn how Turkish expresses emphasis: “snow-white”, “the very same man”, “and every year at that”, “even the audience”.",
        "منذ عام 1346 يتصارع كل صيف مصارعون مدهونون بزيت الزيتون في مروج أدرنة. إنها مناسبة صاخبة ومثيرة ومؤثّرة — المكان المثالي لتعلّم كيف تعبّر التركية عن التوكيد: «أبيض ناصع» و«الرجل ذاته» و«بل وكل عام» و«حتى الجمهور».",
        "Kırkpınar: 1346'dan beri; vurgu ve pekiştirme.",
      ),
    },
    { kind: "vocab", title: L("Strong words", "كلمات قويّة", "Güçlü kelimeler"), items: ["masmavi", "bembeyaz", "kipkirmizi", "yapayalniz", "tertemiz", "ta-kendisi", "hem-de-nasil", "yagli-gures", "pehlivan", "ciger"] },
    {
      kind: "explain",
      title: L("Intensive adjectives", "الصفات المؤكَّدة", "Pekiştirmeli sıfatlar"),
      body: L(
        "Take the first syllable up to the first vowel, add **m, p, r** or **s**, then the full word:\n**mavi → ma + s + mavi = masmavi** (deep blue) · **beyaz → be + m + beyaz = bembeyaz** · **temiz → te + r + temiz = tertemiz** · **yeşil → yemyeşil** · **siyah → simsiyah** · **kırmızı → kıpkırmızı** · **yalnız → yapayalnız** (irregular) · **yuvarlak → yusyuvarlak**\nThe consonant isn’t predictable — learn the common ones as words.\nOther intensifiers: **çok, pek, gayet** (quite), **son derece** (extremely, formal), **bir hayli** (considerably).",
        "خذ المقطع الأول حتى الحركة الأولى، وأضف **m أو p أو r أو s**، ثم الكلمة كاملة:\n**mavi ← ma + s + mavi = masmavi** (أزرق تمامًا) · **beyaz ← be + m + beyaz = bembeyaz** · **temiz ← te + r + temiz = tertemiz** · **yeşil ← yemyeşil** · **siyah ← simsiyah** · **kırmızı ← kıpkırmızı** · **yalnız ← yapayalnız** (شاذّة) · **yuvarlak ← yusyuvarlak**\nالحرف الساكن غير قابل للتوقّع، فتعلّم الشائعة منها ككلمات.\nمقوّيات أخرى: **çok وpek وgayet** (جدًّا)، **son derece** (للغاية، رسمي)، **bir hayli** (إلى حدّ كبير).",
        "İlk hece + m/p/r/s + kelime: masmavi, bembeyaz, tertemiz.",
      ),
      table: {
        head: [L("Adjective", "الصفة", "Sıfat"), L("Intensive", "المؤكَّدة", "Pekiştirmeli"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["mavi", "masmavi", "deep blue"],
          ["beyaz", "bembeyaz", "snow-white"],
          ["yeşil", "yemyeşil", "lush green"],
          ["temiz", "tertemiz", "spotless"],
          ["doğru", "dosdoğru", "straight ahead / dead right"],
          ["yalnız", "yapayalnız", "all alone"],
        ],
      },
      compare: {
        ar: L("Arabic intensifies with words: «أبيض ناصع»، «أخضر يانع»، «وحيد تمامًا». Turkish builds it into the word: bembeyaz, yemyeşil, yapayalnız.", "تؤكّد العربية بكلمات مستقلّة: «أبيض ناصع» و«أخضر يانع» و«وحيد تمامًا»، أما التركية فتبنيه داخل الكلمة: bembeyaz وyemyeşil وyapayalnız.", "Arapça ayrı kelimeyle pekiştirir."),
      },
    },
    { kind: "exercise", ex: choice({ id: "c1l8-c1", skill: "vocabulary", tag: "emphasis", prompt: L("Intensive form of “yeşil” (green):", "الصيغة المؤكَّدة لـ «yeşil» (أخضر):", "“yeşil” pekiştirmesi:"), options: [{ tr: "yemyeşil" }, { tr: "yesyeşil" }, { tr: "yeşilyeşil" }], answer: 0, explain: L("ye + m + yeşil = yemyeşil.", "ye + m + yeşil = yemyeşil.", "yemyeşil") }) },
    { kind: "exercise", ex: fill({ id: "c1l8-f1", skill: "vocabulary", tag: "emphasis", sentence: "Kardan sonra bütün şehir ___ oldu.", gloss: G("After the snow, the whole city became snow-white.", "بعد الثلج صارت المدينة كلها بيضاء ناصعة."), options: ["bembeyaz", "kıpkırmızı", "masmavi"], answer: 0, vocab: ["bembeyaz"], explain: L("snow-white → bembeyaz.", "أبيض ناصع ← bembeyaz.", "bembeyaz") }) },
    { kind: "exercise", ex: fill({ id: "c1l8-f2", skill: "vocabulary", tag: "emphasis", sentence: "Bayramda herkes gitti, ben ___ kaldım.", gloss: G("Everyone left for the holiday; I was left all alone.", "ذهب الجميع في العيد وبقيت وحيدًا تمامًا."), options: ["yapayalnız", "yalnızlık", "yalnızca"], answer: 0, vocab: ["yapayalniz"], explain: L("all alone → yapayalnız (irregular intensive).", "وحيد تمامًا ← yapayalnız (صيغة شاذّة).", "yapayalnız") }) },
    {
      kind: "explain",
      title: L("Emphasis words and word order", "كلمات التوكيد وترتيب الكلمات", "Vurgu sözcükleri ve sıra"),
      body: L(
        "**ta kendisi** = the very same, in person: **Kapıyı açan, ünlü şairin ta kendisiydi.**\n**ta** also stresses distance or time: **ta İstanbul'dan geldi** (came all the way from Istanbul) · **ta çocukluğumdan beri** (ever since I was a child)\n**hem de** = and … at that / and how: **Kazandık, hem de 5–0!** · **Beğendin mi? — Hem de nasıl!**\n**bile** (even) · **da / de** (too, even — after the word): **Seyirciler de ağladı.**\n**tam** = exactly, right: **tam ortasında** (right in the middle) · **tam 1346'dan beri**\n**Word order:** the word just before the verb carries the focus:\n**Ali dün Edirne'ye gitti.** (focus: Edirne) · **Edirne'ye dün Ali gitti.** (focus: Ali — it was Ali who went)",
        "**ta kendisi** = بعينه / بشخصه: **Kapıyı açan, ünlü şairin ta kendisiydi.** (الذي فتح الباب كان الشاعر المشهور بعينه.)\nو**ta** تؤكّد أيضًا المسافة أو الزمن: **ta İstanbul'dan geldi** (جاء من إسطنبول بالذات / من بعيد) · **ta çocukluğumdan beri** (منذ طفولتي)\n**hem de** = بل و… / وأيّما…: **Kazandık, hem de 5–0!** (فزنا، بل وبخمسة أهداف!) · **Beğendin mi? — Hem de nasıl!**\n**bile** (حتى) · **da / de** (أيضًا، حتى — بعد الكلمة): **Seyirciler de ağladı.** (حتى المتفرّجون بكوا.)\n**tam** = بالضبط، تمامًا: **tam ortasında** (في الوسط تمامًا) · **tam 1346'dan beri**\n**ترتيب الكلمات:** الكلمة التي تسبق الفعل مباشرة هي محلّ التركيز:\n**Ali dün Edirne'ye gitti.** (التركيز: أدرنة) · **Edirne'ye dün Ali gitti.** (التركيز: علي — عليٌّ هو الذي ذهب)",
        "ta kendisi, hem de, bile, da/de, tam; fiilden önceki öğe vurgulu.",
      ),
      compare: {
        ar: L("Arabic focuses with إنّما, هو الذي, or by fronting: «عليٌّ ذهب» vs. «ذهب عليّ». Turkish moves the focus word just before the verb: Edirne'ye dün ALİ gitti.", "تركّز العربية بـ «إنّما» و«هو الذي» أو بالتقديم: «عليٌّ ذهب» مقابل «ذهب عليّ»، أما التركية فتنقل كلمة التركيز إلى ما قبل الفعل مباشرة: Edirne'ye dün ALİ gitti.", "Vurgu: fiilden önce."),
      },
    },
    { kind: "exercise", ex: fill({ id: "c1l8-f3", skill: "grammar", tag: "emphasis", sentence: "Maçı kazandık, ___ de 5–0!", gloss: G("We won the match — and 5–0 at that!", "فزنا بالمباراة، بل وبنتيجة 5–0!"), options: ["hem", "ta", "tam"], answer: 0, vocab: ["hem-de-nasil"], explain: L("hem de = and … at that.", "hem de = بل و…", "hem de") }) },
    { kind: "exercise", ex: choice({ id: "c1l8-c2", skill: "grammar", tag: "emphasis", prompt: L("Which sentence stresses that it was AYŞE (not someone else) who called?", "أيّ جملة تؤكّد أن «عائشة» (لا غيرها) هي التي اتّصلت؟", "Vurgu Ayşe'de:"), options: [{ tr: "Dün beni Ayşe aradı." }, { tr: "Ayşe dün beni aradı." }, { tr: "Ayşe beni aradı dün." }], answer: 0, explain: L("The word just before the verb carries the focus: …Ayşe aradı.", "الكلمة التي تسبق الفعل محلّ التركيز: …Ayşe aradı.", "Ayşe aradı") }) },
    { kind: "exercise", ex: fill({ id: "c1l8-f4", skill: "grammar", tag: "emphasis", sentence: "Bizi ziyarete ___ Gaziantep'ten geldiler.", gloss: G("They came all the way from Gaziantep to visit us.", "جاؤوا من غازي عنتاب البعيدة ليزورونا."), options: ["ta", "tam", "hem"], answer: 0, explain: L("ta + place = all the way from.", "ta + مكان = من … البعيدة / بالذات.", "ta Gaziantep'ten") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l8-d1",
        skill: "speaking",
        tag: "emphasis",
        lines: [
          { speaker: "Mehmet", tr: "Kırkpınar'ı beğendin mi?", gloss: G("Did you like Kırkpınar?", "هل أعجبتك كيرك بينار؟") },
          { speaker: "Lina", tr: "Hem de nasıl! Çimenler yemyeşildi, seyirciler bile ayaktaydı.", gloss: G("And how! The grass was lush green; even the spectators were on their feet.", "وأيّما إعجاب! كان العشب أخضر يانعًا، وحتى المتفرّجون كانوا وقوفًا.") },
          { speaker: "Mehmet", tr: "Seneye birlikte gidelim o zaman.", gloss: G("Let's go together next year then.", "لنذهب معًا العام القادم إذن.") },
        ],
        gap: 1,
        options: ["Hem de nasıl! Çimenler yemyeşildi, seyirciler bile ayaktaydı.", "Biraz. Çimenler yeşilyeşil bile.", "Ta kendisi beğendim."],
        answer: 0,
        vocab: ["hem-de-nasil"],
        explain: L("Strong enthusiasm: Hem de nasıl! + yemyeşil + bile.", "حماس قويّ: Hem de nasıl! + yemyeşil + bile.", "Hem de nasıl!"),
      }),
    },
    {
      kind: "culture",
      emoji: "🍢",
      title: L("Edirne: liver and wrestlers", "أدرنة: الكبد والمصارعون", "Edirne: ciğer ve pehlivanlar"),
      body: L(
        "Edirne is famous for “tava ciğer” — thin slices of fried calf’s liver served with crispy red peppers — and for its almond-shaped soaps (meyve sabunu). The Kırkpınar champion wins the golden belt and the title “Başpehlivan”; if he wins three years in a row, he keeps the belt forever. The event is on UNESCO’s intangible heritage list.",
        "تشتهر أدرنة بـ «tava ciğer» — شرائح رقيقة من كبد العجل المقلي تُقدَّم مع الفلفل الأحمر المقرمش — وبصابونها على شكل الفاكهة (meyve sabunu). وينال بطل كيرك بينار الحزام الذهبي ولقب «Başpehlivan»، وإن فاز ثلاث سنوات متتالية احتفظ بالحزام إلى الأبد. والمهرجان مُدرج في قائمة اليونسكو للتراث غير المادي.",
        "Tava ciğer, meyve sabunu, altın kemer.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l8-r1", skill: "reading", tag: "emphasis", prompt: P.read, passage: kirkpinar, stimulus: { tr: "Bu yıl altın kemeri kim kazandı?" }, options: [{ gloss: G("The very wrestler knocked out in the first round last year", "المصارع ذاته الذي خرج من الجولة الأولى العام الماضي") }, { gloss: G("Last year’s champion", "بطل العام الماضي") }, { gloss: G("A spectator", "أحد المتفرّجين") }], answer: 0, vocab: ["ta-kendisi"], explain: L("“…geçen yıl ilk turda elenen pehlivanın ta kendisiydi.”", "«…geçen yıl ilk turda elenen pehlivanın ta kendisiydi.»", "ta kendisi") }) },
    { kind: "exercise", ex: choice({ id: "c1l8-r2", skill: "reading", tag: "emphasis", prompt: P.read, passage: kirkpinar, stimulus: { tr: "“tam 1346'dan beri, hem de her yıl” ne vurguluyor?" }, options: [{ gloss: G("How old and regular the event is", "قِدم المهرجان وانتظامه") }, { gloss: G("That it was cancelled", "أنه أُلغي") }, { gloss: G("That it is new", "أنه جديد") }], answer: 0, vocab: ["yagli-gures"], explain: L("tam + hem de emphasise age and regularity.", "‏tam وhem de تؤكّدان القِدم والانتظام.", "tam, hem de") }) },
    { kind: "exercise", ex: listenText("c1l8-l1", "Deniz masmavi, kum bembeyazdı.", ["Deniz masmavi, kum bembeyazdı.", "Deniz mavi değildi, kum siyahtı.", "Deniz kıpkırmızı, kum yemyeşildi."], L("masmavi = deep blue; bembeyaz = snow-white.", "masmavi = أزرق صافٍ؛ bembeyaz = أبيض ناصع.", "masmavi, bembeyaz"), "emphasis") },
    { kind: "exercise", ex: translate({ id: "c1l8-t1", skill: "writing", tag: "emphasis", source: G("The room was spotless.", "كانت الغرفة نظيفة تمامًا."), accept: ["Oda tertemizdi", "Oda tertemiz idi", "Odası tertemizdi"], vocab: ["tertemiz"], explain: L("temiz → tertemiz; + past -di.", "temiz ← tertemiz؛ + الماضي ‎-di.", "tertemizdi") }) },
    { kind: "exercise", ex: arrange({ id: "c1l8-a1", skill: "writing", tag: "emphasis", gloss: G("Her face went bright red with embarrassment.", "احمرّ وجهها خجلًا."), words: ["Utancından", "yüzü", "kıpkırmızı", "oldu"], distractors: ["masmavi"], vocab: ["kipkirmizi"], explain: L("kırmızı → kıpkırmızı.", "kırmızı ← kıpkırmızı.", "kıpkırmızı") }) },
    { kind: "exercise", ex: matchVocab("c1l8-m1", ["masmavi", "bembeyaz", "kipkirmizi", "tertemiz"], "emoji") },
    { kind: "exercise", ex: pictureChoice("pehlivan", ["ciger", "yagli-gures", "masmavi"], "c1l8-pc") },
    { kind: "exercise", ex: speak("c1l8-speak", "Beğendin mi? Hem de nasıl!", G("Did you like it? And how!", "هل أعجبك؟ وأيّما إعجاب!"), ["hem-de-nasil"]) },
  ],
};

/* ═══════════════════ C1 · Lesson 9 · Shades of possibility: modality ═══════════════════ */

const selimiye = {
  tr: "Mimar Sinan, Selimiye Camii'ni seksen yaşındayken tamamlamıştır. Kubbesinin Ayasofya'nınkinden daha geniş olması gerektiğine inanıyordu; nitekim öyle de oldu. Rivayete göre, cami yapılırken bazı ustalar kubbenin çökebileceğinden korkmuş. Sinan ise “Çökmez,” demiş, “hesabını yaptım.” Bugün camiyi ziyaret edenler, kubbenin altında durunca nefeslerinin kesilmek üzere olduğunu hissedebilir. Restorasyon çalışmaları nedeniyle bazı bölümlerin kapalı olması muhtemeldir; ziyaretten önce kontrol etmeniz gerekebilir.",
  gloss: G(
    "Mimar Sinan completed the Selimiye Mosque when he was eighty. He believed that its dome had to be wider than that of Hagia Sophia; and indeed it was. According to legend, while the mosque was being built some craftsmen were afraid the dome might collapse. Sinan, however, said, “It won’t collapse — I’ve done the calculation.” Today those who visit the mosque may feel that their breath is about to stop when they stand beneath the dome. Because of restoration work it is likely that some sections are closed; you may need to check before your visit.",
    "أتمّ المعمار سنان جامع السليمية وهو في الثمانين من عمره. وكان يؤمن بأن قبّته يجب أن تكون أعرض من قبّة آيا صوفيا، وهكذا كان بالفعل. وتروي الحكاية أن بعض البنّائين خافوا أثناء البناء من أن تنهار القبّة، فقال سنان: «لن تنهار، لقد أجريت الحساب.» واليوم قد يشعر زوّار الجامع حين يقفون تحت القبّة أن أنفاسهم على وشك أن تنقطع. ومن المحتمل أن تكون بعض الأقسام مغلقة بسبب أعمال الترميم، فقد تحتاجون إلى التحقّق قبل الزيارة.",
  ),
};

export const modalityLesson: Lesson = {
  id: "c1-modality",
  unit: "c1-u3",
  order: 3,
  emoji: "🕌",
  title: L("Shades of Possibility: Modality", "درجات الإمكان: الجهة", "Kiplik"),
  subtitle: L("-AbIlir · -mAyAbilir · -mAk üzere · -mAsI muhtemel · -mAlIydI", "‎-AbIlir · ‎-mAyAbilir · ‎-mAk üzere · ‎-mAsI muhtemel · ‎-mAlIydI", "Olasılık, zorunluluk, izin"),
  objectives: [
    L("Distinguish “can’t” (-AmAz) from “might not” (-mAyAbilir)", "التمييز بين «لا يستطيع» (‎-AmAz) و«قد لا» (‎-mAyAbilir)", "-AmAz / -mAyAbilir"),
    L("Express likelihood formally: -mAsI muhtemel, olası, ihtimal dahilinde", "التعبير عن الاحتمال رسميًّا: ‎-mAsI muhtemel وolası وihtimal dahilinde", "Olasılık"),
    L("Talk about obligation and missed obligation: -mAlIydI, -mAsI gerekirdi; about to: -mAk üzere", "التحدّث عن الواجب والواجب الفائت: ‎-mAlIydI و‎-mAsI gerekirdi؛ والوشوك: ‎-mAk üzere", "-mAlIydI, -mAk üzere"),
  ],
  vocab: ["olasilik", "muhtemel", "uzere", "zorunlu", "serbest", "yetki", "selimiye", "mimar", "kubbe", "ihtimal-dahilinde"],
  grammar: ["modality"],
  xp: 70,
  steps: [
    {
      kind: "intro",
      scene: "🕌",
      title: L("Sinan’s masterpiece", "تحفة سنان", "Sinan'ın ustalık eseri"),
      text: L(
        "Mimar Sinan called the Selimiye Mosque in Edirne his “masterpiece” — he finished it at about eighty. Building a giant dome is all about possibility and necessity: it could fall, it must not fall, it was about to be finished, it should have been wider. Turkish expresses all these shades with suffixes.",
        "سمّى المعمار سنان جامع السليمية في أدرنة «تحفتي»، وقد أتمّه وهو في نحو الثمانين. وبناء قبّة عملاقة كلّه إمكان وضرورة: قد تسقط، يجب ألّا تسقط، كانت على وشك الاكتمال، كان ينبغي أن تكون أعرض. والتركية تعبّر عن كل هذه الدرجات باللواحق.",
        "Selimiye; olasılık ve zorunluluk.",
      ),
    },
    { kind: "vocab", title: L("Possibility & architecture", "الإمكان والعمارة", "Olasılık ve mimari"), items: ["olasilik", "muhtemel", "uzere", "zorunlu", "serbest", "yetki", "selimiye", "mimar", "kubbe", "ihtimal-dahilinde"] },
    {
      kind: "explain",
      title: L("Can, can’t, might, might not", "يستطيع، لا يستطيع، قد، قد لا", "-AbIl, -AmA, -mAyAbil"),
      body: L(
        "**-(y)AbIlir** = can / may: **Kubbe çökebilir.** (The dome may collapse.) · **Girebilirsiniz.** (You may enter.)\n**-(y)AmAz** = cannot (impossible / not allowed): **Kubbe çökemez.** (The dome can’t collapse.) · **Giremezsiniz.**\n**-mAyAbilir** = might not (possible that not): **Müze bugün açık olmayabilir.** (The museum might not be open today.)\n**-(y)AbIlirdi** = could have / might have: **Daha kötü olabilirdi.** (It could have been worse.)\n**-(y)AmAzdI** = couldn’t have.\nWatch the difference:\n**gelemez** = he can’t come · **gelmeyebilir** = he might not come.",
        "**-(y)AbIlir** = يستطيع / قد: **Kubbe çökebilir.** (قد تنهار القبّة.) · **Girebilirsiniz.** (يمكنكم الدخول.)\n**-(y)AmAz** = لا يستطيع (مستحيل / غير مسموح): **Kubbe çökemez.** (لا يمكن أن تنهار القبّة.) · **Giremezsiniz.** (لا يمكنكم الدخول.)\n**-mAyAbilir** = قد لا (احتمال النفي): **Müze bugün açık olmayabilir.** (قد لا يكون المتحف مفتوحًا اليوم.)\n**-(y)AbIlirdi** = كان يمكن أن: **Daha kötü olabilirdi.** (كان يمكن أن يكون أسوأ.)\n**-(y)AmAzdI** = ما كان يمكن أن.\nانتبه إلى الفرق:\n**gelemez** = لا يستطيع المجيء · **gelmeyebilir** = قد لا يأتي.",
        "-AbIlir, -AmAz, -mAyAbilir, -AbIlirdi.",
      ),
      table: {
        head: [L("Form", "الصيغة", "Biçim"), L("Example", "مثال", "Örnek"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["-(y)AbIlir", "gelebilir", "may come / can come"],
          ["-(y)AmAz", "gelemez", "can’t come"],
          ["-mAyAbilir", "gelmeyebilir", "might not come"],
          ["-(y)AbIlirdi", "gelebilirdi", "could have come"],
          ["-mAlIydI", "gelmeliydi", "should have come"],
        ],
      },
      compare: {
        ar: L("Arabic «قد + المضارع» = -AbIlir; «لا يمكن أن» = -AmAz; «قد لا» = -mAyAbilir; «كان يمكن أن» = -AbIlirdi; «كان ينبغي أن» = -mAlIydI.", "في العربية: «قد + المضارع» = ‎-AbIlir؛ «لا يمكن أن» = ‎-AmAz؛ «قد لا» = ‎-mAyAbilir؛ «كان يمكن أن» = ‎-AbIlirdi؛ «كان ينبغي أن» = ‎-mAlIydI.", "Arapça قد / قد لا."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "c1l9-s1", skill: "grammar", tag: "modality", root: "gel", rootGloss: G("come", "يأتي"), target: G("(s)he might not come", "قد لا يأتي"), slots: [{ options: ["me", "ma", "e"], answer: "me", role: R.neg }, { options: ["yebil", "ebil", "yabil"], answer: "yebil", role: R.abil }, { options: ["ir", "ır", "er"], answer: "ir", role: R.aorist }], explain: L("gel + me + yebil + ir = gelmeyebilir.", "gel + me + yebil + ir = gelmeyebilir.", "gelmeyebilir") }) },
    { kind: "exercise", ex: choice({ id: "c1l9-c1", skill: "grammar", tag: "modality", prompt: L("“He might not come today.” (it’s possible)", "«قد لا يأتي اليوم.» (احتمال)", "Olasılık:"), options: [{ tr: "Bugün gelmeyebilir." }, { tr: "Bugün gelemez." }, { tr: "Bugün gelmemeli." }], answer: 0, explain: L("might not = -mAyAbilir; gelemez = can’t; gelmemeli = shouldn’t.", "قد لا = ‎-mAyAbilir؛ gelemez = لا يستطيع؛ gelmemeli = يجب ألّا.", "gelmeyebilir") }) },
    { kind: "exercise", ex: fill({ id: "c1l9-f1", skill: "grammar", tag: "modality", sentence: "Kaza ciddiydi; çok daha kötü ___ .", gloss: G("The accident was serious; it could have been much worse.", "كان الحادث خطيرًا، وكان يمكن أن يكون أسوأ بكثير."), options: ["olabilirdi", "olabilir", "olamaz"], answer: 0, explain: L("Past possibility that didn’t happen → -AbIlirdi.", "احتمال ماضٍ لم يقع ← ‎-AbIlirdi.", "olabilirdi") }) },
    {
      kind: "explain",
      title: L("Likely, about to, should have", "محتمل، على وشك، كان ينبغي", "Muhtemel, üzere, -mAlIydI"),
      body: L(
        "**Likelihood (formal):** **-mAsI muhtemel / olası** = it is likely that: **Toplantının ertelenmesi muhtemel.** · **ihtimal dahilinde** (within the realm of possibility) · **büyük ihtimalle** (most likely)\n**About to:** **-mAk üzere** = be about to: **Tren kalkmak üzere.** · **-mAk üzere olmak** in the past: **Tam çıkmak üzereydim ki telefon çaldı.**\n(**üzere** also means “on condition / in order to” in formal texts: **iade edilmek üzere** = to be returned)\n**Obligation:** **zorunlu** (compulsory) · **serbest** (allowed) · **-mAk zorunda** · **-mAsI gerekir**\n**Missed obligation:** **-mAlIydI** = should have: **Daha erken gelmeliydin.** · **-mAsI gerekirdi** (formal): **Kubbenin daha geniş olması gerekirdi.**",
        "**الاحتمال (رسميًّا):** **-mAsI muhtemel / olası** = من المحتمل أن: **Toplantının ertelenmesi muhtemel.** (من المحتمل تأجيل الاجتماع.) · **ihtimal dahilinde** (في حدود الممكن) · **büyük ihtimalle** (على الأرجح)\n**على وشك:** **-mAk üzere** = على وشك: **Tren kalkmak üzere.** (القطار على وشك الانطلاق.) · وفي الماضي **-mAk üzere olmak**: **Tam çıkmak üzereydim ki telefon çaldı.** (كنت على وشك الخروج حين رنّ الهاتف.)\n(وتعني **üzere** أيضًا «على أن / لأجل» في النصوص الرسمية: **iade edilmek üzere** = على أن يُعاد)\n**الواجب:** **zorunlu** (إلزامي) · **serbest** (مسموح) · **-mAk zorunda** · **-mAsI gerekir**\n**الواجب الفائت:** **-mAlIydI** = كان ينبغي: **Daha erken gelmeliydin.** (كان ينبغي أن تأتي أبكر.) · **-mAsI gerekirdi** (رسمي): **Kubbenin daha geniş olması gerekirdi.**",
        "-mAsI muhtemel, -mAk üzere, -mAlIydI, -mAsI gerekirdi.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "c1l9-f2", skill: "grammar", tag: "modality", sentence: "Acele et, film başlamak ___ !", gloss: G("Hurry up, the film is about to start!", "أسرع، الفيلم على وشك أن يبدأ!"), options: ["üzere", "rağmen", "kadar"], answer: 0, vocab: ["uzere"], explain: L("-mAk üzere = about to.", "‎-mAk üzere = على وشك.", "başlamak üzere") }) },
    { kind: "exercise", ex: fill({ id: "c1l9-f3", skill: "grammar", tag: "modality", sentence: "Toplantı çok önemliydi; sen de ___ .", gloss: G("The meeting was very important; you should have come too.", "كان الاجتماع مهمًّا جدًّا، وكان ينبغي أن تأتي أنت أيضًا."), options: ["gelmeliydin", "gelebilirsin", "gelemezsin"], answer: 0, explain: L("should have → -mAlIydI.", "كان ينبغي ← ‎-mAlIydI.", "gelmeliydin") }) },
    { kind: "exercise", ex: choice({ id: "c1l9-c2", skill: "grammar", tag: "modality", prompt: L("Formal: “It is likely that prices will rise.”", "رسميًّا: «من المحتمل أن ترتفع الأسعار.»", "Resmî:"), options: [{ tr: "Fiyatların artması muhtemeldir." }, { tr: "Fiyatlar artsın muhtemel." }, { tr: "Fiyatlar muhtemel arttı mı." }], answer: 0, vocab: ["muhtemel"], explain: L("Genitive + -mAsI + muhtemeldir.", "إضافة + ‎-mAsI + muhtemeldir.", "artması muhtemeldir") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "c1l9-d1",
        skill: "speaking",
        tag: "modality",
        lines: [
          { speaker: "Turist", tr: "Selimiye'yi yarın sabah gezebilir miyiz?", gloss: G("Can we visit the Selimiye tomorrow morning?", "هل يمكننا زيارة السليمية صباح الغد؟") },
          { speaker: "Rehber", tr: "Gezebilirsiniz, ama restorasyon yüzünden bazı bölümler kapalı olabilir. Cuma namazı saatinde ise giremezsiniz.", gloss: G("You can, but some sections may be closed because of restoration. During Friday prayer, though, you can't enter.", "يمكنكم ذلك، لكن قد تكون بعض الأقسام مغلقة بسبب الترميم. أما وقت صلاة الجمعة فلا يمكنكم الدخول.") },
          { speaker: "Turist", tr: "Anladım, sabah erkenden gideriz.", gloss: G("I see, we'll go early in the morning.", "فهمت، سنذهب في الصباح الباكر.") },
        ],
        gap: 1,
        options: ["Gezebilirsiniz, ama restorasyon yüzünden bazı bölümler kapalı olabilir. Cuma namazı saatinde ise giremezsiniz.", "Gezemezsiniz olabilir, kapalı gezebilir.", "Gezmeliydiniz, artık çok geç."],
        answer: 0,
        vocab: ["selimiye"],
        explain: L("-AbIlir (permission / possibility) vs. -AmAz (not allowed).", "‎-AbIlir (إذن / احتمال) مقابل ‎-AmAz (غير مسموح).", "gezebilirsiniz / giremezsiniz"),
      }),
    },
    {
      kind: "culture",
      emoji: "📐",
      title: L("Mimar Sinan", "المعمار سنان", "Mimar Sinan"),
      body: L(
        "Sinan (c. 1490–1588) was chief architect for three sultans and is credited with over 300 buildings — mosques, bridges, baths and caravanserais from Damascus to Budapest, including the Süleymaniye in Istanbul and the Tekkiye in Damascus. He called the Süleymaniye his “journeyman work” and the Selimiye his “masterpiece”.",
        "كان سنان (نحو 1490–1588) كبير المعماريين لثلاثة سلاطين، ويُنسب إليه أكثر من 300 مبنى — جوامع وجسور وحمّامات وخانات من دمشق إلى بودابست، منها السليمانية في إسطنبول والتكية السليمانية في دمشق. وقد سمّى السليمانية «عمل الصانع الماهر» والسليمية «تحفتي».",
        "300'den fazla eser; Şam'daki Süleymaniye Tekkesi.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "c1l9-r1", skill: "reading", tag: "modality", prompt: P.read, passage: selimiye, stimulus: { tr: "Bazı ustalar neden korkmuştu?" }, options: [{ gloss: G("They feared the dome might collapse.", "خافوا من أن تنهار القبّة.") }, { gloss: G("They feared Sinan would leave.", "خافوا من أن يرحل سنان.") }, { gloss: G("They had no money.", "لم يكن لديهم مال.") }], answer: 0, vocab: ["kubbe"], explain: L("“…kubbenin çökebileceğinden korkmuş.”", "«…kubbenin çökebileceğinden korkmuş.»", "çökebileceğinden") }) },
    { kind: "exercise", ex: choice({ id: "c1l9-r2", skill: "reading", tag: "modality", prompt: P.read, passage: selimiye, stimulus: { tr: "Ziyaretçilere ne tavsiye ediliyor?" }, options: [{ gloss: G("Check before visiting — some parts may be closed.", "التحقّق قبل الزيارة؛ فقد تكون بعض الأقسام مغلقة.") }, { gloss: G("Visit only at night.", "الزيارة ليلًا فقط.") }, { gloss: G("Don’t visit at all.", "عدم الزيارة أبدًا.") }], answer: 0, vocab: ["muhtemel"], explain: L("“…bazı bölümlerin kapalı olması muhtemeldir; … kontrol etmeniz gerekebilir.”", "«…bazı bölümlerin kapalı olması muhtemeldir; … kontrol etmeniz gerekebilir.»", "kontrol etmeniz gerekebilir") }) },
    { kind: "exercise", ex: listenText("c1l9-l1", "Tam çıkmak üzereydim ki kapı çaldı.", ["Tam çıkmak üzereydim ki kapı çaldı.", "Çıkmalıydım ama kapı çalmadı.", "Çıkamazdım çünkü kapı kapalıydı."], L("-mAk üzereydim = I was about to.", "‎-mAk üzereydim = كنت على وشك.", "çıkmak üzereydim"), "modality") },
    { kind: "exercise", ex: translate({ id: "c1l9-t1", skill: "writing", tag: "modality", source: G("You should have told me.", "كان ينبغي أن تخبرني."), accept: ["Bana söylemeliydin", "Bana söylemen gerekirdi", "Bana haber vermeliydin"], explain: L("söyle + meli + y + di + n.", "söyle + meli + y + di + n.", "söylemeliydin") }) },
    { kind: "exercise", ex: arrange({ id: "c1l9-a1", skill: "writing", tag: "modality", gloss: G("Attendance at the course is compulsory.", "حضور الدورة إلزامي."), words: ["Kursa", "katılım", "zorunludur"], distractors: ["serbest"], vocab: ["zorunlu"], explain: L("zorunlu + dur (formal -DIr).", "zorunlu + dur (‎-DIr الرسمية).", "zorunludur") }) },
    { kind: "exercise", ex: matchVocab("c1l9-m1", ["olasilik", "zorunlu", "serbest", "yetki"]) },
    { kind: "exercise", ex: pictureChoice("kubbe", ["mimar", "selimiye", "olasilik"], "c1l9-pc") },
    { kind: "exercise", ex: speak("c1l9-speak", "Yarın yağmur yağmayabilir.", G("It might not rain tomorrow.", "قد لا تمطر غدًا."), []) },
  ],
};
