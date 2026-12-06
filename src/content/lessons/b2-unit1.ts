/**
 * B2 · Unit 1 · Gaziantep — Processes, news & services.
 * The passive -Il / -In / -n, formal news register (-mAktAdIr, -mIştIr,
 * -DIğI bildirildi) and the causative -DIr / -t / -Ir / -Ar.
 */
import { L, G, P, arrange, choice, dialogue, fill, listenText, matchVocab, pictureChoice, speak, suffix, translate, typeWord } from "../builders";
import type { Lesson } from "../types";

const R = {
  pass: L("passive", "المبني للمجهول", "edilgen"),
  caus: L("causative (make / have done)", "التعدية (جعله يفعل)", "ettirgen"),
  aorist: L("aorist", "المضارع العام", "geniş zaman"),
  past: L("past", "الماضي", "geçmiş"),
  person: L("person", "الضمير", "kişi eki"),
  dir: L("formal -DIr", "‎-DIr الرسمية", "-DIr"),
  makta: L("ongoing (-mAktA)", "الاستمرار (‎-mAktA)", "-mAktA"),
};

/* ═══════════════════ B2 · Lesson 1 · How baklava is made: the passive ═══════════════════ */

const recipe = {
  tr: "Gaziantep baklavası nasıl yapılır? Önce un, su ve tuzla hamur yoğrulur. Hamur kırk kat ince yufka hâline getirilir. Her yufkanın arasına tereyağı sürülür ve Antep fıstığı serpilir. Baklava odun ateşinde pişirilir, sonra üzerine şerbet dökülür. Bu yöntem yüzyıllardır ustadan çırağa öğretilmektedir. Gaziantep baklavası 2013'te Avrupa Birliği tarafından coğrafi işaretle tescil edilmiştir.",
  gloss: G(
    "How is Gaziantep baklava made? First, dough is kneaded with flour, water and salt. The dough is made into forty thin sheets. Butter is spread between every sheet and Antep pistachios are sprinkled on. The baklava is baked over a wood fire, then syrup is poured over it. This method has been taught from master to apprentice for centuries. Gaziantep baklava was registered with a geographical indication by the European Union in 2013.",
    "كيف تُصنع بقلاوة غازي عنتاب؟ أولًا يُعجن العجين بالطحين والماء والملح، ثم يُحوَّل إلى أربعين رقاقة رقيقة. ويُدهن الزبد بين كل رقاقة وأخرى ويُرشّ فستق عنتاب. وتُخبز البقلاوة على نار الحطب ثم يُسكب فوقها القطر. وتُعلَّم هذه الطريقة من المعلّم إلى الصانع منذ قرون. وقد سُجّلت بقلاوة غازي عنتاب عام 2013 بعلامة جغرافية من قِبل الاتحاد الأوروبي.",
  ),
};

export const passiveLesson: Lesson = {
  id: "b2-passive",
  unit: "b2-u1",
  order: 1,
  emoji: "🍯",
  title: L("How It’s Made: the Passive", "كيف يُصنع: المبني للمجهول", "Edilgen çatı"),
  subtitle: L("yapılır · pişirilir · tarafından · kurulmuş", "yapılır · pişirilir · tarafından · kurulmuş", "-Il, -In, -n"),
  objectives: [
    L("Form the passive: -Il, -In, -n (yapılır, yenir, okunur)", "صياغة المبني للمجهول: ‎-Il و‎-In و‎-n ‏(yapılır وyenir وokunur)", "-Il / -In / -n"),
    L("Describe recipes and processes", "وصف الوصفات والعمليات", "Süreç anlatmak"),
    L("Name the doer with tarafından", "ذكر الفاعل بـ tarafından", "tarafından"),
  ],
  vocab: ["uretmek", "fistik", "baklava", "yontem", "malzeme", "ihracat", "sanayi", "bakir", "elde", "kurulmak"],
  grammar: ["passive"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🥜",
      title: L("Gaziantep: the city of taste", "غازي عنتاب: مدينة الذوق", "Gaziantep: lezzet şehri"),
      text: L(
        "Gaziantep — just 60 km from Aleppo — is a UNESCO City of Gastronomy, famous for pistachios, baklava and copper work. In the baklava workshop the master doesn’t say “I knead the dough” but “the dough is kneaded”: processes, recipes, news and rules all love the passive.",
        "غازي عنتاب — على بُعد 60 كم فقط من حلب — مدينة الطعام لدى اليونسكو، ومشهورة بالفستق والبقلاوة والنحاسيات. في ورشة البقلاوة لا يقول المعلّم «أعجن العجين» بل «يُعجن العجين»: فالعمليات والوصفات والأخبار والقواعد كلها تحبّ المبني للمجهول.",
        "Gaziantep: UNESCO gastronomi şehri. Tarifler edilgen çatıyla anlatılır.",
      ),
    },
    { kind: "vocab", title: L("Production words", "كلمات الإنتاج", "Üretim kelimeleri"), items: ["uretmek", "fistik", "baklava", "yontem", "malzeme", "ihracat", "sanayi", "bakir", "elde", "kurulmak"] },
    {
      kind: "explain",
      title: L("The passive: -Il, -In, -n", "المبني للمجهول: ‎-Il و‎-In و‎-n", "Edilgen: -Il, -In, -n"),
      body: L(
        "Add the passive suffix to the stem, then any tense:\n• after most consonants: **-Il** (ıl/il/ul/ül): **yap → yapıl** (be made) · **iç → içil** (be drunk) · **pişir → pişiril**\n• after **l**: **-In**: **bil → bilin** (be known) · **al → alın** · **bul → bulun**\n• after a vowel: **-n**: **oku → okun** (be read) · **ye → yen** · **iste → isten**\nThen: **yapılır** (is made) · **yapıldı** (was made) · **yapılacak** · **yapılıyor** · **yapılmış**\nNegative: **yapılmaz, yapılmadı**.",
        "أضف لاحقة المجهول إلى الجذر ثم أيّ زمن:\n• بعد أغلب الحروف الساكنة: **-Il** ‏(ıl/il/ul/ül): **yap ← yapıl** (يُصنع) · **iç ← içil** (يُشرب) · **pişir ← pişiril**\n• بعد **l**: **-In**: **bil ← bilin** (يُعرف) · **al ← alın** · **bul ← bulun**\n• بعد الحركة: **-n**: **oku ← okun** (يُقرأ) · **ye ← yen** · **iste ← isten**\nثم: **yapılır** (يُصنع) · **yapıldı** (صُنع) · **yapılacak** · **yapılıyor** · **yapılmış**\nوالنفي: **yapılmaz وyapılmadı**.",
        "Edilgen: -Il (çoğu ünsüz), -In (l'den sonra), -n (ünlüden sonra).",
      ),
      table: {
        head: [L("Stem ends in…", "ينتهي الجذر بـ…", "Gövde sonu"), L("suffix", "اللاحقة", "ek"), L("examples", "أمثلة", "örnekler")],
        rows: [
          ["consonant", "-Il", "yapılır · içilir · görülür · pişirilir"],
          ["l", "-In", "bilinir · alınır · bulunur · silinir"],
          ["vowel", "-n", "okunur · yenir · istenir · beklenir"],
        ],
      },
      compare: {
        ar: L("Arabic changes the vowels: صَنَعَ → صُنِعَ، يَصنَعُ → يُصنَعُ. Turkish adds a suffix: yaptı → yapıldı. Like Arabic, the doer is usually left out.", "العربية تغيّر الحركات: صَنَعَ ← صُنِعَ، ويَصنَعُ ← يُصنَعُ، أما التركية فتضيف لاحقة: yaptı ← yapıldı. وكما في العربية، يُحذف الفاعل عادةً.", "Arapçada ünlü değişir; Türkçede ek eklenir."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l1-s1", skill: "grammar", tag: "passive", root: "pişir", rootGloss: G("cook, bake", "يطبخ / يخبز"), target: G("is baked", "يُخبَز"), slots: [{ options: ["il", "in", "n"], answer: "il", role: R.pass }, { options: ["ir", "er", "ır"], answer: "ir", role: R.aorist }], explain: L("Consonant r → -il; then aorist -ir: pişirilir.", "الحرف r ساكن ← ‎-il، ثم المضارع العام ‎-ir: pişirilir.", "pişirilir") }) },
    { kind: "exercise", ex: suffix({ id: "b2l1-s2", skill: "grammar", tag: "passive", root: "bil", rootGloss: G("know", "يعرف"), target: G("is known", "يُعرَف"), slots: [{ options: ["in", "il", "n"], answer: "in", role: R.pass }, { options: ["ir", "ür", "er"], answer: "ir", role: R.aorist }], explain: L("Stem ends in l → -In: bilinir.", "ينتهي الجذر بـ l ← ‎-In: bilinir.", "bilinir") }) },
    { kind: "exercise", ex: suffix({ id: "b2l1-s3", skill: "grammar", tag: "passive", root: "oku", rootGloss: G("read", "يقرأ"), target: G("was read", "قُرئ"), slots: [{ options: ["n", "nul", "ul"], answer: "n", role: R.pass }, { options: ["du", "dı", "tu"], answer: "du", role: R.past }], explain: L("Vowel stem → -n: okun + du = okundu.", "جذر ينتهي بحركة ← ‎-n: okun + du = okundu.", "okundu") }) },
    { kind: "exercise", ex: fill({ id: "b2l1-f1", skill: "grammar", tag: "passive", sentence: "Baklava odun ateşinde ___ .", gloss: G("Baklava is baked over a wood fire.", "تُخبز البقلاوة على نار الحطب."), options: ["pişirilir", "pişirir", "pişiriyor"], answer: 0, vocab: ["baklava"], explain: L("The baklava doesn’t bake anything — it IS baked → passive.", "البقلاوة لا تَخبز شيئًا بل تُخبَز ← مجهول.", "pişirilir") }) },
    {
      kind: "explain",
      title: L("By whom? tarafından", "مِن قِبَل مَن؟ tarafından", "tarafından"),
      body: L(
        "To name the doer (formal, mostly in writing), use **genitive + tarafından** (by):\n**Köprü Romalılar tarafından yapılmış.** (The bridge was built by the Romans.)\n**Kitap bir Suriyeli yazar tarafından yazıldı.**\nIn speech people usually just use the active: Köprüyü Romalılar yapmış.\nPassive of “there is no …”: **Burada sigara içilmez.** (Smoking is not allowed here.) · **Fotoğraf çekilmez.**",
        "لذكر الفاعل (بأسلوب رسمي، غالبًا في الكتابة) استخدم **الإضافة + tarafından** (من قِبَل):\n**Köprü Romalılar tarafından yapılmış.** (بُني الجسر من قِبَل الرومان.)\n**Kitap bir Suriyeli yazar tarafından yazıldı.**\nوفي الكلام يستخدم الناس المعلوم عادةً: Köprüyü Romalılar yapmış.\nوالمجهول في اللافتات: **Burada sigara içilmez.** (يُمنع التدخين هنا.) · **Fotoğraf çekilmez.** (يُمنع التصوير.)",
        "X tarafından; tabelalarda: sigara içilmez.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l1-c1", skill: "grammar", tag: "passive", prompt: L("A sign in a mosque: “No photography.”", "لافتة في مسجد: «يُمنع التصوير.»", "Camide bir tabela:"), options: [{ tr: "Fotoğraf çekilmez." }, { tr: "Fotoğraf çekmez." }, { tr: "Fotoğraf çektirmez." }], answer: 0, explain: L("Rules on signs use the negative passive aorist: çekilmez.", "قواعد اللافتات تستخدم المضارع العام المجهول المنفي: çekilmez.", "çekilmez") }) },
    { kind: "exercise", ex: fill({ id: "b2l1-f2", skill: "grammar", tag: "passive", sentence: "Bu cami 1556'da Mimar Sinan ___ yapılmış.", gloss: G("This mosque was built by Mimar Sinan in 1556.", "بُني هذا المسجد عام 1556 على يد المعمار سنان."), options: ["tarafından", "için", "gibi"], answer: 0, explain: L("by (the doer) → tarafından.", "من قِبَل (الفاعل) ← tarafından.", "tarafından") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l1-d1",
        skill: "speaking",
        tag: "passive",
        lines: [
          { speaker: "Turist", tr: "Bu bakır tepsiler fabrikada mı yapılıyor?", gloss: G("Are these copper trays made in a factory?", "هل تُصنع هذه الصواني النحاسية في مصنع؟") },
          { speaker: "Usta", tr: "Hayır, hepsi elde yapılıyor. Biri bir haftada bitiriliyor.", gloss: G("No, they're all made by hand. One is finished in a week.", "لا، كلها تُصنع يدويًّا، والواحدة تُنجز في أسبوع.") },
          { speaker: "Turist", tr: "Maşallah, çok güzel!", gloss: G("Wonderful, they're beautiful!", "ما شاء الله، جميلة جدًّا!") },
        ],
        gap: 1,
        options: ["Hayır, hepsi elde yapılıyor. Biri bir haftada bitiriliyor.", "Hayır, ben elde yapıyorum fabrika.", "Evet, fabrika yapılıyor beni."],
        answer: 0,
        vocab: ["bakir", "elde"],
        explain: L("The trays are made (passive): yapılıyor, bitiriliyor.", "الصواني تُصنع (مجهول): yapılıyor وbitiriliyor.", "yapılıyor"),
      }),
    },
    {
      kind: "culture",
      emoji: "🫕",
      title: L("Antep: kitchen of the Silk Road", "عنتاب: مطبخ طريق الحرير", "Antep mutfağı"),
      body: L(
        "Gaziantep shares much of its kitchen with Aleppo: kebabs, lahmacun, yuvalama and of course baklava. In 2023 an earthquake damaged the city’s castle, but the workshops of the Coppersmiths’ Bazaar (Bakırcılar Çarşısı) are working again. Many Syrians have opened restaurants and businesses here since 2011 — you will hear Arabic on many streets.",
        "تتقاسم غازي عنتاب مع حلب كثيرًا من مطبخها: الكباب واللحم بعجين و«اليوفالاما» والبقلاوة طبعًا. وفي عام 2023 ألحق زلزال أضرارًا بقلعة المدينة، لكن ورشات سوق النحّاسين (Bakırcılar Çarşısı) عادت إلى العمل. وقد افتتح كثير من السوريين مطاعم ومشاريع هنا منذ 2011، وستسمع العربية في شوارع كثيرة.",
        "Halep'le ortak mutfak, Bakırcılar Çarşısı.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l1-r1", skill: "reading", tag: "passive", prompt: P.read, passage: recipe, stimulus: { tr: "Yufkaların arasına ne sürülür?" }, options: [{ gloss: G("butter", "الزبد") }, { gloss: G("syrup", "القطر") }, { gloss: G("salt", "الملح") }], answer: 0, vocab: ["malzeme"], explain: L("“Her yufkanın arasına tereyağı sürülür…”", "«Her yufkanın arasına tereyağı sürülür…»", "tereyağı") }) },
    { kind: "exercise", ex: choice({ id: "b2l1-r2", skill: "reading", tag: "passive", prompt: P.read, passage: recipe, stimulus: { tr: "Baklava 2013'te ne yapılmıştır?" }, options: [{ gloss: G("It was registered with a geographical indication by the EU.", "سُجّلت بعلامة جغرافية من الاتحاد الأوروبي.") }, { gloss: G("It was first made.", "صُنعت لأول مرة.") }, { gloss: G("It was banned.", "مُنعت.") }], answer: 0, explain: L("“…Avrupa Birliği tarafından coğrafi işaretle tescil edilmiştir.”", "«…Avrupa Birliği tarafından coğrafi işaretle tescil edilmiştir.»", "tescil edilmiştir") }) },
    { kind: "exercise", ex: listenText("b2l1-l1", "Türkiye'de en çok çay içilir.", ["Türkiye'de en çok çay içilir.", "Türkiye'de en çok çay içer.", "Türkiye'de en çok çay içilmez."], L("içilir = is drunk (passive aorist).", "içilir = يُشرب (مضارع عام مجهول).", "içilir"), "passive") },
    { kind: "exercise", ex: translate({ id: "b2l1-t1", skill: "writing", tag: "passive", source: G("Turkish is spoken in this shop.", "تُتكلَّم التركية في هذا المحل."), accept: ["Bu dükkânda Türkçe konuşulur", "Bu dükkanda Türkçe konuşulur", "Bu dükkânda Türkçe konuşuluyor", "Bu dükkanda Türkçe konuşuluyor"], explain: L("konuş + ul + ur = is spoken.", "konuş + ul + ur = يُتكلَّم.", "konuşulur") }) },
    { kind: "exercise", ex: arrange({ id: "b2l1-a1", skill: "writing", tag: "passive", gloss: G("A lot of pistachios are produced in Gaziantep.", "يُنتَج الكثير من الفستق في غازي عنتاب."), words: ["Gaziantep'te", "çok", "fıstık", "üretilir"], distractors: ["üretir"], vocab: ["uretmek", "fistik"], explain: L("üret + il + ir = is produced.", "üret + il + ir = يُنتَج.", "üretilir") }) },
    { kind: "exercise", ex: matchVocab("b2l1-m1", ["ihracat", "sanayi", "yontem", "malzeme"]) },
    { kind: "exercise", ex: pictureChoice("fistik", ["bakir", "baklava", "malzeme"], "b2l1-pc") },
    { kind: "exercise", ex: speak("b2l1-speak", "Bu halı elde dokunmuş.", G("This carpet was woven by hand.", "نُسجت هذه السجادة يدويًّا."), ["elde"]) },
  ],
};

/* ═══════════════════ B2 · Lesson 2 · The language of the news ═══════════════════ */

const newsItem = {
  tr: "GAZİANTEP — Belediye tarafından yapılan açıklamaya göre, şehrin tarihî çarşılarında restorasyon çalışmaları sürmektedir. Yetkililer, depremde zarar gören hanların büyük bölümünün yıl sonuna kadar yeniden açılacağını bildirdi. Açıklamada ayrıca turist sayısında geçen yıla göre yüzde on beşlik bir artış yaşandığı belirtildi. Çarşıdaki esnaf ise gelişmelerden memnun olduğunu ifade etti.",
  gloss: G(
    "GAZIANTEP — According to a statement made by the municipality, restoration work is continuing in the city's historic bazaars. Officials announced that most of the inns damaged in the earthquake will reopen by the end of the year. The statement also noted that there has been a fifteen percent increase in the number of tourists compared to last year. The shopkeepers in the bazaar, for their part, said they were pleased with the developments.",
    "غازي عنتاب — وفقًا لبيان صادر عن البلدية، تتواصل أعمال الترميم في الأسواق التاريخية للمدينة. وأعلن المسؤولون أن معظم الخانات التي تضرّرت في الزلزال ستُعاد افتتاحها بحلول نهاية العام. وأشار البيان أيضًا إلى ارتفاع عدد السيّاح بنسبة خمسة عشر في المئة مقارنة بالعام الماضي. أما تجّار السوق فقد أعربوا عن رضاهم عن هذه التطوّرات.",
  ),
};

export const newsLesson: Lesson = {
  id: "b2-news",
  unit: "b2-u1",
  order: 2,
  emoji: "🗞️",
  title: L("The Language of the News", "لغة الأخبار", "Haber dili"),
  subtitle: L("sürmektedir · açıklandı · bildirildi · belirtildi · -mıştır", "sürmektedir · açıklandı · bildirildi · belirtildi · ‎-mıştır", "Resmî dil: -mAktAdIr, -mIştIr"),
  objectives: [
    L("Recognise formal tenses: -mAktAdIr, -mIştIr, -(y)AcAktIr", "التعرّف على الأزمنة الرسمية: ‎-mAktAdIr و‎-mIştIr و‎-(y)AcAktIr", "Resmî zaman ekleri"),
    L("Understand reporting verbs: bildirdi, açıkladı, belirtti", "فهم أفعال النقل: bildirdi وaçıkladı وbelirtti", "Aktarma fiilleri"),
    L("Read and summarise a short news item", "قراءة خبر قصير وتلخيصه", "Kısa haber okumak"),
  ],
  vocab: ["gazete", "muhabir", "aciklama", "yetkili", "belediye", "vatandas", "artis", "dusus", "rapor", "gundem"],
  grammar: ["formal-register"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "📺",
      title: L("Turning on the evening news", "نشرة أخبار المساء", "Akşam haberleri"),
      text: L(
        "News Turkish sounds different from street Turkish: long sentences, lots of passive, and special endings like -mAktAdIr (“is continuing”) and -mIştIr (“has been done”). Once you know a handful of patterns, the TV news and newspaper headlines suddenly open up.",
        "تركية الأخبار تختلف عن تركية الشارع: جمل طويلة، ومجهول كثير، ولواحق خاصة مثل ‎-mAktAdIr (يتواصل) و‎-mIştIr (قد تمّ). وما إن تعرف بضعة أنماط حتى تنفتح لك نشرات الأخبار وعناوين الصحف.",
        "Haber Türkçesi: uzun cümleler, edilgen, -mAktAdIr.",
      ),
    },
    { kind: "vocab", title: L("News words", "كلمات الأخبار", "Haber kelimeleri"), items: ["gazete", "muhabir", "aciklama", "yetkili", "belediye", "vatandas", "artis", "dusus", "rapor", "gundem"] },
    {
      kind: "explain",
      title: L("Formal tenses: -mAktAdIr, -mIştIr", "الأزمنة الرسمية: ‎-mAktAdIr و‎-mIştIr", "-mAktAdIr, -mIştIr"),
      body: L(
        "Written and official Turkish adds **-DIr** to state facts firmly:\n**-mAktAdIr** = is (continuously) doing — formal -iyor: **Çalışmalar sürmektedir.** (Work is continuing.)\n**-mIştIr** = has been done — a confirmed fact: **Köprü 1890'da yapılmıştır.** (The bridge was built in 1890.)\n**-(y)AcAktIr** = will (definitely): **Toplantı yarın yapılacaktır.**\n**-DIr** on nouns = “is” in definitions: **Ankara Türkiye'nin başkentidir.**\nIn speech these sound stiff — use them for reading, writing and formal talks.",
        "تضيف التركية الكتابية والرسمية **-DIr** لتقرير الحقائق بحزم:\n**-mAktAdIr** = يفعل (باستمرار) — ‎-iyor الرسمية: **Çalışmalar sürmektedir.** (تتواصل الأعمال.)\n**-mIştIr** = قد تمّ — حقيقة مؤكّدة: **Köprü 1890'da yapılmıştır.** (بُني الجسر عام 1890.)\n**-(y)AcAktIr** = سـ (بالتأكيد): **Toplantı yarın yapılacaktır.** (سيُعقد الاجتماع غدًا.)\n**-DIr** مع الأسماء = «هو» في التعريفات: **Ankara Türkiye'nin başkentidir.**\nتبدو هذه الصيغ متكلّفة في الكلام، فاستخدمها في القراءة والكتابة والخطابات الرسمية.",
        "-mAktAdIr (sürüyor), -mIştIr (kesin bilgi), -(y)AcAktIr, isim + -DIr.",
      ),
      table: {
        head: [L("Everyday", "اليومي", "Günlük"), L("Formal / written", "الرسمي / الكتابي", "Resmî"), L("Meaning", "المعنى", "Anlam")],
        rows: [
          ["sürüyor", "sürmektedir", "is continuing"],
          ["yapıldı", "yapılmıştır", "was / has been done"],
          ["yapılacak", "yapılacaktır", "will be done"],
          ["başkenti", "başkentidir", "is the capital"],
        ],
      },
      compare: {
        ar: L("Compare Arabic news style: «تتواصل الأعمال» / «وقد تمّ…» / «ومن المقرّر أن…». Turkish -mAktAdIr ≈ «يتواصل / لا يزال», -mIştIr ≈ «وقد…».", "قارن بأسلوب الأخبار العربي: «تتواصل الأعمال» و«وقد تمّ…» و«ومن المقرّر أن…». ‎-mAktAdIr ≈ «يتواصل / لا يزال»، و‎-mIştIr ≈ «وقد…».", "Arapça haber diline benzer."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l2-s1", skill: "grammar", tag: "formal-register", root: "art", rootGloss: G("increase", "يزداد"), target: G("is increasing (formal)", "آخذ في الازدياد (رسمي)"), slots: [{ options: ["makta", "mekte", "ıyor"], answer: "makta", role: R.makta }, { options: ["dır", "dir", "tır"], answer: "dır", role: R.dir }], explain: L("Back vowel a → -makta + dır: artmaktadır.", "حركة خلفية a ← ‎-makta + dır: artmaktadır.", "artmaktadır") }) },
    { kind: "exercise", ex: choice({ id: "b2l2-c1", skill: "grammar", tag: "formal-register", prompt: L("Formal version of “Fiyatlar artıyor.”", "الصيغة الرسمية لـ «Fiyatlar artıyor.»", "Resmî hâli:"), options: [{ tr: "Fiyatlar artmaktadır." }, { tr: "Fiyatlar artmıştır mı." }, { tr: "Fiyatlar artarmış." }], answer: 0, vocab: ["artis"], explain: L("-iyor → -mAktAdIr in formal style.", "‎-iyor ← ‎-mAktAdIr في الأسلوب الرسمي.", "artmaktadır") }) },
    {
      kind: "explain",
      title: L("Reporting verbs & passive reporting", "أفعال النقل والنقل بالمجهول", "Aktarma fiilleri"),
      body: L(
        "News reports what officials said, with a noun clause (-DIğInI / -(y)AcAğInI):\n**Bakan, vergilerin artmayacağını açıkladı.** (The minister announced that taxes won’t rise.)\nKey verbs: **açıkladı** (announced) · **bildirdi** (reported) · **belirtti** (stated) · **ifade etti** (expressed) · **vurguladı** (emphasised) · **iddia etti** (claimed)\nOften in the passive, with no named source: **…olduğu bildirildi** (it was reported that…) · **…açıklandı** · **…belirtildi**\nSource phrases: **…-A göre** (according to) · **…-DIğI öğrenildi** (it has been learned that…)",
        "تنقل الأخبار ما قاله المسؤولون بجملة اسمية (‎-DIğInI / ‎-(y)AcAğInI):\n**Bakan, vergilerin artmayacağını açıkladı.** (أعلن الوزير أن الضرائب لن ترتفع.)\nأفعال أساسية: **açıkladı** (أعلن) · **bildirdi** (أفاد) · **belirtti** (ذكر) · **ifade etti** (عبّر) · **vurguladı** (أكّد) · **iddia etti** (ادّعى)\nوكثيرًا ما تأتي بالمجهول دون ذكر المصدر: **…olduğu bildirildi** (أُفيد بأنّ…) · **…açıklandı** (أُعلن) · **…belirtildi** (ذُكر)\nعبارات المصدر: **…-A göre** (وفقًا لـ) · **…-DIğI öğrenildi** (عُلم أنّ…)",
        "açıkladı, bildirdi, belirtti; edilgen: bildirildi, açıklandı; -A göre.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "b2l2-f1", skill: "grammar", tag: "formal-register", sentence: "Yetkililer yolun yarın ___ bildirdi.", gloss: G("Officials announced that the road will open tomorrow.", "أعلن المسؤولون أن الطريق سيُفتح غدًا."), options: ["açılacağını", "açılacak", "açıldı"], answer: 0, vocab: ["yetkili"], explain: L("Reported future → -(y)AcAğInI + bildirdi.", "مستقبل منقول ← ‎-(y)AcAğInI + bildirdi.", "açılacağını") }) },
    { kind: "exercise", ex: fill({ id: "b2l2-f2", skill: "grammar", tag: "formal-register", sentence: "Kazada kimsenin yaralanmadığı ___ .", gloss: G("It was reported that no one was injured in the accident.", "أُفيد بأن أحدًا لم يُصَب في الحادث."), options: ["bildirildi", "bildirdim", "bildiriyor musun"], answer: 0, explain: L("Impersonal news style: …-DIğI bildirildi.", "أسلوب الأخبار غير الشخصي: ‎…-DIğI bildirildi.", "bildirildi") }) },
    { kind: "exercise", ex: choice({ id: "b2l2-c2", skill: "vocabulary", tag: "formal-register", prompt: L("Which verb means “emphasised”?", "أيّ فعل يعني «أكّد / شدّد»؟", "“Emphasised” hangisi?"), options: [{ tr: "vurguladı" }, { tr: "iddia etti" }, { tr: "sordu" }], answer: 0, explain: L("vurgulamak = to emphasise; iddia etmek = to claim.", "vurgulamak = يؤكّد؛ iddia etmek = يدّعي.", "vurguladı") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l2-d1",
        skill: "speaking",
        tag: "formal-register",
        lines: [
          { speaker: "Arkadaş", tr: "Haberlerde ne diyorlar? Okullar açılacak mı?", gloss: G("What are they saying on the news? Will schools open?", "ماذا يقولون في الأخبار؟ هل ستفتح المدارس؟") },
          { speaker: "Sen", tr: "Valiliğin açıklamasına göre okullar pazartesi açılacakmış.", gloss: G("According to the governor's statement, schools will open on Monday.", "وفقًا لبيان المحافظة، ستفتح المدارس يوم الاثنين.") },
          { speaker: "Arkadaş", tr: "Oh, çok iyi! Çocuklar çok sıkıldı.", gloss: G("Oh, great! The kids are so bored.", "آه، رائع! الأولاد ملّوا كثيرًا.") },
        ],
        gap: 1,
        options: ["Valiliğin açıklamasına göre okullar pazartesi açılacakmış.", "Okullar açılmaktadır mıdır.", "Ben okulları açacağım."],
        answer: 0,
        vocab: ["aciklama"],
        explain: L("In speech, pass on news with “…-A göre” + -mIş (not -mAktAdIr).", "في الكلام انقل الخبر بـ «‎…-A göre» + ‎-mIş (لا ‎-mAktAdIr).", "-e göre … -mış"),
      }),
    },
    {
      kind: "culture",
      emoji: "📡",
      title: L("Reading the Turkish press", "قراءة الصحافة التركية", "Türk basını"),
      body: L(
        "Turkish newspapers and channels have strong political leanings, so many people compare several sources. TRT is the state broadcaster (it also has an Arabic channel, TRT Arabi). Headlines drop verbs and use the present tense for the past: “Bakan açıkladı” or simply “Okullar açılıyor”. Learn to spot the source: göre, iddiasına göre (according to the claim of), kaynaklara göre.",
        "للصحف والقنوات التركية توجّهات سياسية واضحة، لذا يقارن كثير من الناس بين عدّة مصادر. وTRT هي هيئة البث الرسمية (ولها قناة عربية: TRT عربي). وتحذف العناوين الأفعال أو تستخدم المضارع للماضي: «Bakan açıkladı» أو ببساطة «Okullar açılıyor». تعلّم أن تلاحظ المصدر: göre وiddiasına göre (وفقًا لادّعاء…) وkaynaklara göre (وفقًا للمصادر).",
        "Kaynakları karşılaştır: göre, iddiasına göre.",
      ),
    },
    { kind: "exercise", ex: choice({ id: "b2l2-r1", skill: "reading", tag: "formal-register", prompt: P.read, passage: newsItem, stimulus: { tr: "Hanlar ne zamana kadar açılacak?" }, options: [{ gloss: G("by the end of the year", "بحلول نهاية العام") }, { gloss: G("next month", "الشهر القادم") }, { gloss: G("in five years", "بعد خمس سنوات") }], answer: 0, explain: L("“…yıl sonuna kadar yeniden açılacağını bildirdi.”", "«…yıl sonuna kadar yeniden açılacağını bildirdi.»", "yıl sonuna kadar") }) },
    { kind: "exercise", ex: choice({ id: "b2l2-r2", skill: "reading", tag: "formal-register", prompt: P.read, passage: newsItem, stimulus: { tr: "Turist sayısı hakkında ne belirtildi?" }, options: [{ gloss: G("It rose 15% compared with last year.", "ارتفع بنسبة 15% مقارنة بالعام الماضي.") }, { gloss: G("It fell by half.", "انخفض إلى النصف.") }, { gloss: G("Nothing changed.", "لم يتغيّر شيء.") }], answer: 0, vocab: ["artis"], explain: L("“…yüzde on beşlik bir artış yaşandığı belirtildi.”", "«…yüzde on beşlik bir artış yaşandığı belirtildi.»", "yüzde on beş artış") }) },
    { kind: "exercise", ex: listenText("b2l2-l1", "Çalışmalar hâlâ sürmektedir.", ["Çalışmalar hâlâ sürmektedir.", "Çalışmalar sürmüştür.", "Çalışmalar sürecektir."], L("sürmektedir = is still continuing (formal).", "sürmektedir = لا يزال مستمرًّا (رسمي).", "sürmektedir"), "formal-register") },
    { kind: "exercise", ex: translate({ id: "b2l2-t1", skill: "writing", tag: "formal-register", source: G("Ankara is the capital of Türkiye. (formal)", "أنقرة عاصمة تركيا. (رسمي)"), accept: ["Ankara Türkiye'nin başkentidir", "Türkiye'nin başkenti Ankara'dır"], explain: L("Definition with -DIr: başkenti + dir.", "تعريف بـ ‎-DIr: başkenti + dir.", "Ankara Türkiye'nin başkentidir.") }) },
    { kind: "exercise", ex: arrange({ id: "b2l2-a1", skill: "writing", tag: "formal-register", gloss: G("According to the report, unemployment is decreasing.", "وفقًا للتقرير، البطالة آخذة في الانخفاض."), words: ["Rapora", "göre", "işsizlik", "azalmaktadır"], distractors: ["Rapor"], vocab: ["rapor"], explain: L("X-A göre + formal -mAktAdIr.", "X-A göre + ‎-mAktAdIr الرسمية.", "Rapora göre işsizlik azalmaktadır.") }) },
    { kind: "exercise", ex: matchVocab("b2l2-m1", ["gazete", "muhabir", "belediye", "vatandas"], "emoji") },
    { kind: "exercise", ex: typeWord("gundem", "b2l2-tw") },
    { kind: "exercise", ex: speak("b2l2-speak", "Haberlere göre yarın kar yağacakmış.", G("According to the news, it's going to snow tomorrow.", "بحسب الأخبار، ستثلج غدًا."), ["gazete"]) },
  ],
};

/* ═══════════════════ B2 · Lesson 3 · Getting things done: the causative ═══════════════════ */

const errands = {
  tr: "Bu hafta çok işim vardı. Pazartesi arabamı tamirciye götürüp frenleri değiştirttim. Salı günü kuaföre gidip saçımı kestirdim. Annem için aldığım elbiseyi terziye kısalttırdım. Çarşamba evin boyanması gerekiyordu; ama kendim boyamadım, bir ustaya boyattım. Akşam da kızıma ödevini yaptırdım. Cuma günü bütün faturaları ödedim ve yorgunluktan erkenden uyudum!",
  gloss: G(
    "I had a lot to do this week. On Monday I took my car to the mechanic and had the brakes changed. On Tuesday I went to the hairdresser's and had my hair cut. I had the tailor shorten the dress I bought for my mother. On Wednesday the house needed painting; but I didn't paint it myself, I had a workman paint it. In the evening I made my daughter do her homework. On Friday I paid all the bills and fell asleep early from tiredness!",
    "كان عندي أشغال كثيرة هذا الأسبوع. يوم الاثنين أخذتُ سيارتي إلى الميكانيكي وغيّرتُ الفرامل (عنده). ويوم الثلاثاء ذهبتُ إلى المصفّف وقصصتُ شعري. وقصّرتُ عند الخيّاط الفستانَ الذي اشتريتُه لأمي. ويوم الأربعاء كان البيت بحاجة إلى طلاء، لكنني لم أطلِه بنفسي، بل جعلتُ عاملًا يطليه. وفي المساء جعلتُ ابنتي تكتب واجبها. ويوم الجمعة دفعتُ كل الفواتير ونمتُ باكرًا من التعب!",
  ),
};

export const causativeLesson: Lesson = {
  id: "b2-causative",
  unit: "b2-u1",
  order: 3,
  emoji: "🔧",
  title: L("Getting Things Done: the Causative", "إنجاز الأشغال: صيغة التعدية", "Ettirgen çatı"),
  subtitle: L("yaptırdım · kestirdim · öldürmek · bana bekletti", "yaptırdım · kestirdim · öldürmek · bana bekletti", "-DIr, -t, -Ir, -Ar"),
  objectives: [
    L("Form the causative: -DIr, -t, -Ir, -Ar", "صياغة التعدية: ‎-DIr و‎-t و‎-Ir و‎-Ar", "Ettirgen ekleri"),
    L("Say “I had something done” (saçımı kestirdim)", "التعبير عن «جعلتُ أحدًا يفعل شيئًا لي» (saçımı kestirdim)", "Bir işi yaptırmak"),
    L("Say “I made someone do it” with -(y)A for the person", "التعبير عن «جعلتُ شخصًا يفعل» مع ‎-(y)A للشخص", "Birine yaptırmak"),
  ],
  vocab: ["tamir", "kuafor", "terzi", "temizlemek", "boyamak", "gondermek", "ustasi", "kargo", "fatura", "kira"],
  grammar: ["causative"],
  xp: 60,
  steps: [
    {
      kind: "intro",
      scene: "🧰",
      title: L("A week of errands", "أسبوع من المشاوير", "Bir haftalık işler"),
      text: L(
        "You don’t cut your own hair, repair your own brakes or paint your own house — you have them done. Arabic uses a new verb form (فعّل / أفعل); Turkish adds a causative suffix: kes (cut) → kestir (have cut), yap (do) → yaptır (have done).",
        "لا تقصّ شعرك ولا تصلّح فرامل سيارتك ولا تطلي بيتك بنفسك، بل تجعل غيرك يفعل ذلك. العربية تستخدم وزنًا جديدًا (فعّل / أفعل)، والتركية تضيف لاحقة التعدية: kes (يقصّ) ← kestir (يجعله يقصّ)، وyap (يفعل) ← yaptır (يجعله يفعل).",
        "Ettirgen: kes → kestir, yap → yaptır.",
      ),
    },
    { kind: "vocab", title: L("Services", "الخدمات", "Hizmetler"), items: ["tamir", "kuafor", "terzi", "temizlemek", "boyamak", "gondermek", "ustasi", "kargo", "fatura", "kira"] },
    {
      kind: "explain",
      title: L("The causative suffixes", "لواحق التعدية", "Ettirgen ekleri"),
      body: L(
        "Which suffix? It depends on the stem:\n• **-DIr** (most one-syllable stems): **yap → yaptır** · **kes → kestir** · **öl → öldür** (kill) · **gül → güldür** (make laugh)\n• **-t** (stems ending in a vowel, r or l with 2+ syllables): **bekle → beklet** · **oku → okut** · **otur → oturt** · **boya → boyat**\n• **-Ir / -Ar** (a few short verbs): **piş → pişir** (cook) · **düş → düşür** (drop) · **çık → çıkar** (take out) · **bat → batır**\nThen add any tense: **yaptırdım** (I had it done) · **bekletme!** (don’t keep [me] waiting!)",
        "أيّ لاحقة؟ يتوقّف ذلك على الجذر:\n• **-DIr** (أغلب الجذور ذات المقطع الواحد): **yap ← yaptır** · **kes ← kestir** · **öl ← öldür** (يقتل) · **gül ← güldür** (يُضحك)\n• **-t** (الجذور المنتهية بحركة، أو بـ r أو l مع مقطعين فأكثر): **bekle ← beklet** · **oku ← okut** · **otur ← oturt** · **boya ← boyat**\n• **-Ir / -Ar** (بعض الأفعال القصيرة): **piş ← pişir** (يطبخ) · **düş ← düşür** (يُسقط) · **çık ← çıkar** (يُخرج) · **bat ← batır**\nثم أضف أيّ زمن: **yaptırdım** (جعلتُه يُعمل) · **bekletme!** (لا تجعلني أنتظر!)",
        "-DIr: yaptır; -t: beklet, okut; -Ir/-Ar: pişir, çıkar.",
      ),
      table: {
        head: [L("verb", "الفعل", "fiil"), L("causative", "التعدية", "ettirgen"), L("meaning", "المعنى", "anlam")],
        rows: [
          ["yapmak", "yaptırmak", "have done / make do"],
          ["kesmek", "kestirmek", "have cut"],
          ["beklemek", "bekletmek", "keep waiting"],
          ["okumak", "okutmak", "make read; have read"],
          ["pişmek", "pişirmek", "cook (something)"],
          ["çıkmak", "çıkarmak", "take out"],
        ],
      },
      compare: {
        ar: L("Like Arabic verb forms: دَخَلَ → أدخَلَ (çıkmak → çıkarmak), ضَحِكَ → أضحَكَ (gülmek → güldürmek), دَرَسَ → دَرَّسَ (okumak → okutmak). Turkish can even double it: yaptırttım (I had someone get it done)!", "مثل أوزان الفعل العربية: دَخَلَ ← أدخَلَ (çıkmak ← çıkarmak)، وضَحِكَ ← أضحَكَ (gülmek ← güldürmek)، ودَرَسَ ← دَرَّسَ (okumak ← okutmak). بل يمكن مضاعفتها في التركية: yaptırttım (جعلتُ أحدًا يجعل غيره يعمله)!", "Arapçadaki أفعل / فعّل gibi."),
      },
    },
    { kind: "exercise", ex: suffix({ id: "b2l3-s1", skill: "grammar", tag: "causative", root: "kes", rootGloss: G("cut", "يقصّ"), target: G("I had (it) cut", "قصصتُه (عند أحد)"), slots: [{ options: ["tir", "t", "dir"], answer: "tir", role: R.caus }, { options: ["dim", "tim", "dım"], answer: "dim", role: R.past }], explain: L("kes + tir (s is hard → t) + dim: kestirdim.", "kes + tir (s قاسٍ ← t) + dim: kestirdim.", "kestirdim") }) },
    { kind: "exercise", ex: suffix({ id: "b2l3-s2", skill: "grammar", tag: "causative", root: "bekle", rootGloss: G("wait", "ينتظر"), target: G("you kept (me) waiting", "جعلتني أنتظر"), slots: [{ options: ["t", "dir", "tir"], answer: "t", role: R.caus }, { options: ["tin", "din", "tım"], answer: "tin", role: L("past + you", "الماضي + أنت", "geçmiş + sen") }], explain: L("Vowel stem → -t: beklet; t is hard → -tin: beklettin.", "جذر بحركة ← ‎-t: beklet؛ وt قاسٍ ← ‎-tin: beklettin.", "beklettin") }) },
    { kind: "exercise", ex: fill({ id: "b2l3-f1", skill: "grammar", tag: "causative", sentence: "Arabamı dün tamirciye ___ .", gloss: G("I had my car repaired at the mechanic's yesterday.", "صلّحتُ سيارتي أمس عند الميكانيكي."), options: ["yaptırdım", "yaptım", "yapıldım"], answer: 0, vocab: ["tamir"], explain: L("Someone else did it for you → causative yaptırdım.", "شخص آخر قام به من أجلك ← التعدية yaptırdım.", "yaptırdım") }) },
    {
      kind: "explain",
      title: L("Who did the work? -(y)A or the accusative", "من قام بالعمل؟ ‎-(y)A أو المفعول", "Kime yaptırdın?"),
      body: L(
        "With a causative, the thing done is the object (-I) and the person who does it takes **-(y)A**:\n**Saçımı kuaföre kestirdim.** (I had the hairdresser cut my hair.)\n**Evi bir ustaya boyattık.** (We had a workman paint the house.)\n**Kızıma ödevini yaptırdım.** (I made my daughter do her homework.)\nIf there is no object, the person takes the accusative: **Çocuğu güldürdü.** (He made the child laugh.) · **Beni beklettin!** (You kept me waiting!)",
        "مع التعدية يكون الشيء المعمول مفعولًا (‎-I)، ويأخذ الشخص الذي يقوم بالعمل **-(y)A**:\n**Saçımı kuaföre kestirdim.** (قصصتُ شعري عند المصفّف.)\n**Evi bir ustaya boyattık.** (جعلنا عاملًا يطلي البيت.)\n**Kızıma ödevini yaptırdım.** (جعلتُ ابنتي تكتب واجبها.)\nوإن لم يكن هناك مفعول يأخذ الشخص حالة المفعول: **Çocuğu güldürdü.** (أضحك الطفل.) · **Beni beklettin!** (جعلتني أنتظر!)",
        "Nesne -I, yapan kişi -(y)A: saçımı kuaföre kestirdim.",
      ),
    },
    { kind: "exercise", ex: fill({ id: "b2l3-f2", skill: "grammar", tag: "causative", sentence: "Pantolonumu ___ kısalttırdım.", gloss: G("I had the tailor shorten my trousers.", "قصّرتُ بنطالي عند الخيّاط."), options: ["terziye", "terziyi", "terzinin"], answer: 0, vocab: ["terzi"], explain: L("The person who does the work → -(y)A: terziye.", "الشخص الذي يقوم بالعمل ← ‎-(y)A: terziye.", "terziye") }) },
    { kind: "exercise", ex: choice({ id: "b2l3-c1", skill: "grammar", tag: "causative", prompt: L("“The clown made the children laugh.”", "«أضحك المهرّجُ الأطفالَ.»", "Palyaço çocukları…"), options: [{ tr: "Palyaço çocukları güldürdü." }, { tr: "Palyaço çocuklara güldü." }, { tr: "Palyaço çocukları güldü." }], answer: 0, explain: L("gül → güldür (make laugh); no other object → çocukları (acc.).", "gül ← güldür (يُضحك)؛ لا مفعول آخر ← çocukları (مفعول).", "güldürdü") }) },
    {
      kind: "exercise",
      ex: dialogue({
        id: "b2l3-d1",
        skill: "speaking",
        tag: "causative",
        lines: [
          { speaker: "Komşu", tr: "Evin çok güzel olmuş! Kendin mi boyadın?", gloss: G("Your house looks lovely! Did you paint it yourself?", "صار بيتك جميلًا جدًّا! هل طليتَه بنفسك؟") },
          { speaker: "Sen", tr: "Yok, bir ustaya boyattım. İki günde bitirdi.", gloss: G("No, I had a workman paint it. He finished in two days.", "لا، جعلتُ عاملًا يطليه، وأنهاه في يومين.") },
          { speaker: "Komşu", tr: "Numarasını verir misin? Ben de mutfağı boyatmak istiyorum.", gloss: G("Can you give me his number? I want to have the kitchen painted too.", "هل تعطيني رقمه؟ أريد أن أطلي المطبخ أيضًا.") },
        ],
        gap: 1,
        options: ["Yok, bir ustaya boyattım. İki günde bitirdi.", "Yok, usta beni boyadı.", "Evet, ustaya boyandım."],
        answer: 0,
        vocab: ["boyamak", "ustasi"],
        explain: L("I had someone paint it → boyattım; the worker → ustaya.", "جعلتُ أحدًا يطليه ← boyattım؛ والعامل ← ustaya.", "ustaya boyattım"),
      }),
    },
    { kind: "exercise", ex: choice({ id: "b2l3-r1", skill: "reading", tag: "causative", prompt: P.read, passage: errands, stimulus: { tr: "Yazar evi kendisi mi boyadı?" }, options: [{ gloss: G("No, a workman painted it.", "لا، طلاه عامل.") }, { gloss: G("Yes, by himself.", "نعم، بنفسه.") }, { gloss: G("His daughter painted it.", "طلته ابنته.") }], answer: 0, vocab: ["boyamak"], explain: L("“…kendim boyamadım, bir ustaya boyattım.”", "«…kendim boyamadım, bir ustaya boyattım.»", "ustaya boyattım") }) },
    { kind: "exercise", ex: choice({ id: "b2l3-r2", skill: "reading", tag: "causative", prompt: P.read, passage: errands, stimulus: { tr: "Salı günü ne yaptırdı?" }, options: [{ gloss: G("had a haircut", "قصّ شعره") }, { gloss: G("had the brakes changed", "غيّر الفرامل") }, { gloss: G("had a dress shortened", "قصّر فستانًا") }], answer: 0, vocab: ["kuafor"], explain: L("“Salı günü kuaföre gidip saçımı kestirdim.”", "«Salı günü kuaföre gidip saçımı kestirdim.»", "saçımı kestirdim") }) },
    { kind: "exercise", ex: listenText("b2l3-l1", "Kargoyu yarın gönderteceğim.", ["Kargoyu yarın gönderteceğim.", "Kargoyu yarın göndereceğim.", "Kargo yarın gönderildi."], L("göndert = have (someone) send.", "göndert = يجعل غيره يُرسل.", "gönderteceğim"), "causative") },
    { kind: "exercise", ex: translate({ id: "b2l3-t1", skill: "writing", tag: "causative", source: G("Don't keep me waiting!", "لا تجعلني أنتظر!"), accept: ["Beni bekletme", "Beni bekletmeyin"], explain: L("bekle → beklet; negative imperative: bekletme.", "bekle ← beklet؛ والنهي: bekletme.", "Beni bekletme!") }) },
    { kind: "exercise", ex: arrange({ id: "b2l3-a1", skill: "writing", tag: "causative", gloss: G("We need to have the carpets cleaned.", "يجب أن ننظّف السجّاد (عند مختص)."), words: ["Halıları", "temizletmemiz", "lazım"], distractors: ["temizlememiz"], vocab: ["temizlemek"], explain: L("temizle → temizlet (have cleaned) + -mAmIz lazım.", "temizle ← temizlet (يجعله يُنظَّف) + ‎-mAmIz lazım.", "temizletmemiz lazım") }) },
    { kind: "exercise", ex: matchVocab("b2l3-m1", ["kuafor", "terzi", "ustasi", "kargo"], "emoji") },
    { kind: "exercise", ex: pictureChoice("fatura", ["kira", "kargo", "tamir"], "b2l3-pc") },
    { kind: "exercise", ex: speak("b2l3-speak", "Saçımı biraz kısaltır mısınız?", G("Could you shorten my hair a little?", "هل تقصّرون شعري قليلًا؟"), ["kuafor"]) },
  ],
};
