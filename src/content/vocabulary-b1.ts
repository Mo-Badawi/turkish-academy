/**
 * B1 vocabulary: stories & hearsay, work & study, health, describing people,
 * the coast, opinions, reporting and linking actions. Every word is taught in
 * at least one B1 lesson (Black Sea units: Trabzon, Rize, Amasra, Sinop).
 */
import type { L10n, TopicId, VocabItem } from "./types";
import { type Ex, v } from "./vocab-helpers";

const b = (id: string, tr: string, en: string, ar: string, emoji: string, topic: TopicId, pos: VocabItem["pos"], ex?: Ex, note?: L10n) =>
  v(id, tr, en, ar, emoji, topic, pos, ex, { level: "B1", note });

const N = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });

export const VOCAB_B1: VocabItem[] = [
  /* ── Legends & the reported past (Trabzon · lesson 1) ── */
  b("masal", "masal", "fairy tale", "حكاية خرافية", "🧚", "stories", "noun", ["Annem bana her gece masal anlatırdı.", "My mother used to tell me a fairy tale every night.", "كانت أمي تحكي لي حكاية كل ليلة."]),
  b("efsane", "efsane", "legend", "أسطورة", "🐉", "stories", "noun", ["Bu kale hakkında bir efsane var.", "There is a legend about this castle.", "هناك أسطورة عن هذه القلعة."]),
  b("manastir", "manastır", "monastery", "دير", "⛪", "places", "noun", ["Sümela Manastırı kayalıklara yapılmış.", "Sümela Monastery was built into the cliffs.", "بُني دير سوميلا في المنحدرات الصخرية."]),
  b("yuzyil", "yüzyıl", "century", "قرن", "⏳", "time", "noun", ["Bu köprü on altıncı yüzyılda yapılmış.", "This bridge was built in the sixteenth century.", "بُني هذا الجسر في القرن السادس عشر."]),
  b("uyanmak", "uyanmak", "to wake up", "يستيقظ", "🥱", "verbs", "verb", ["Uyandım ki herkes gitmiş!", "I woke up and found everyone had gone!", "استيقظتُ فإذا بالجميع قد ذهبوا!"]),
  b("meger", "meğer", "it turns out (that)", "تبيّن أنّ / فإذا بـ", "😮", "stories", "adv", ["Meğer o da Suriyeliymiş!", "It turns out he's Syrian too!", "تبيّن أنه سوري أيضًا!"], N("Almost always used with -mIş: a surprising discovery.", "تأتي غالبًا مع ‎-mIş للتعبير عن اكتشاف مفاجئ.", "Genellikle -mIş ile kullanılır.")),
  b("duymak", "duymak", "to hear", "يسمع", "👂", "verbs", "verb", ["Ali'nin evlendiğini duydum.", "I heard that Ali got married.", "سمعتُ أن عليًّا تزوّج."]),
  b("hikaye", "hikâye", "story", "قصّة", "📕", "stories", "noun", ["Dedemin hikâyeleri çok komikti.", "My grandfather's stories were very funny.", "كانت قصص جدّي مضحكة جدًّا."]),
  b("tarih", "tarih", "history; date", "تاريخ", "🏺", "stories", "noun", ["Trabzon'un tarihi çok eski.", "Trabzon's history is very old.", "تاريخ طرابزون قديم جدًّا."], N("Same word as Arabic تاريخ — both “history” and “date”.", "هي نفسها «تاريخ» العربية، بمعنى التاريخ والتاريخ الزمني معًا.", "Hem geçmiş hem gün/ay/yıl.")),
  b("anlasilan", "anlaşılan", "apparently", "على ما يبدو", "🧐", "stories", "adv", ["Anlaşılan yağmur yağmış.", "Apparently it has rained.", "على ما يبدو أنها أمطرت."]),

  /* ── Telling a story (lesson 2) ── */
  b("olay", "olay", "event, incident", "حادثة / حدث", "❗", "stories", "noun", ["Dün ilginç bir olay oldu.", "An interesting thing happened yesterday.", "حدث أمس شيء مثير للاهتمام."]),
  b("birden", "birden", "suddenly", "فجأة", "⚡", "stories", "adv", ["Birden elektrikler kesildi.", "Suddenly the power went out.", "فجأةً انقطعت الكهرباء."]),
  b("sonunda", "sonunda", "finally, in the end", "أخيرًا / في النهاية", "🏁", "stories", "adv", ["Sonunda otobüs geldi.", "Finally the bus came.", "أخيرًا جاءت الحافلة."]),
  b("sirasinda", "sırasında", "during", "أثناء", "⏯️", "stories", "adv", ["Yemek sırasında telefon çaldı.", "The phone rang during the meal.", "رنّ الهاتف أثناء الطعام."]),
  b("kaza", "kaza", "accident", "حادث", "💥", "stories", "noun", ["Yolda bir kaza olmuş.", "Apparently there was an accident on the road.", "يبدو أنه وقع حادث على الطريق."]),
  b("polis", "polis", "police; police officer", "شرطة / شرطي", "👮", "people", "noun", ["Polis hemen geldi.", "The police came at once.", "جاءت الشرطة فورًا."]),
  b("calmak", "çalmak", "to steal; to ring; to play (an instrument)", "يسرق؛ يرنّ؛ يعزف", "🦹", "verbs", "verb", ["Çantamı çaldılar!", "They stole my bag!", "سرقوا حقيبتي!"], N("Three meanings: çanta çalmak (steal), telefon çaldı (rang), gitar çalmak (play).", "ثلاثة معانٍ: يسرق، ويرنّ (الهاتف)، ويعزف (الغيتار).", "Üç anlam: hırsızlık, zil, enstrüman.")),
  b("korkmak", "korkmak", "to be afraid", "يخاف", "😱", "feelings", "verb", ["Köpeklerden korkarım.", "I'm afraid of dogs.", "أخاف من الكلاب."], N("Takes -DAn: neyden korkuyorsun?", "يأخذ ‎-DAn: ممَّ تخاف؟", "-DAn ile kullanılır.")),
  b("sasirmak", "şaşırmak", "to be surprised; to get confused", "يتفاجأ؛ يرتبك", "😲", "feelings", "verb", ["Fiyatı görünce çok şaşırdım.", "I was very surprised when I saw the price.", "تفاجأت كثيرًا عندما رأيت السعر."]),
  b("yolculuk", "yolculuk", "journey, trip", "رحلة", "🛤️", "travel", "noun", ["Yolculuk on saat sürdü.", "The journey took ten hours.", "استغرقت الرحلة عشر ساعات."]),

  /* ── Hearsay & news (lesson 3) ── */
  b("haber", "haber", "news", "خبر", "📰", "society", "noun", ["Güzel bir haberim var!", "I have some good news!", "عندي خبر جميل!"], N("From Arabic خبر.", "من العربية «خبر».", "Arapça kökenli.")),
  b("dedikodu", "dedikodu", "gossip", "قيل وقال / نميمة", "🗣️", "society", "noun", ["Dedikodu yapmayı sevmem.", "I don't like gossiping.", "لا أحب النميمة."]),
  b("galiba", "galiba", "probably, I think", "على الأرجح / أظن", "🎲", "society", "adv", ["Galiba yağmur yağacak.", "I think it's going to rain.", "على الأرجح ستمطر."], N("From Arabic غالبًا.", "من العربية «غالبًا».", "Arapça “galib”den.")),
  b("herhalde", "herhalde", "presumably, I suppose", "لا بدّ أنّ / أفترض", "🤷", "society", "adv", ["Herhalde yorgunsun.", "You must be tired, I suppose.", "لا بدّ أنك متعب."]),
  b("dugun", "düğün", "wedding", "عرس", "🎊", "family", "noun", ["Kuzenimin düğünü Rize'de olacak.", "My cousin's wedding will be in Rize.", "سيكون عرس ابن عمّي في ريزه."]),
  b("nisan", "nişan", "engagement", "خطوبة", "💎", "family", "noun", ["Geçen hafta nişanları olmuş.", "Apparently they got engaged last week.", "يبدو أنهما تخطّبا الأسبوع الماضي."]),
  b("surpriz", "sürpriz", "surprise", "مفاجأة", "🎉", "feelings", "noun", ["Bu ne güzel bir sürpriz!", "What a lovely surprise!", "يا لها من مفاجأة جميلة!"]),
  b("inanmak", "inanmak", "to believe", "يصدّق / يؤمن", "✨", "verbs", "verb", ["Buna inanmıyorum!", "I don't believe it!", "لا أصدّق هذا!"], N("Takes -(y)A: sana inanıyorum (I believe you).", "يأخذ ‎-(y)A: sana inanıyorum (أصدّقك).", "-(y)A ile.")),
  b("gercek", "gerçek", "real, true; truth", "حقيقي؛ حقيقة", "✅", "society", "adj", ["Bu hikâye gerçek mi?", "Is this story true?", "هل هذه القصة حقيقية؟"]),

  /* ── Work (Rize · lesson 4) ── */
  b("meslek", "meslek", "profession", "مهنة", "👔", "work", "noun", ["Mesleğiniz ne?", "What is your profession?", "ما مهنتك؟"]),
  b("maas", "maaş", "salary", "راتب", "💵", "work", "noun", ["Maaşlar ayın on beşinde yatıyor.", "Salaries are paid on the fifteenth of the month.", "تُصرف الرواتب في الخامس عشر من الشهر."]),
  b("patron", "patron", "boss", "صاحب العمل / المدير", "🧑‍💼", "work", "noun", ["Patronum çok anlayışlı.", "My boss is very understanding.", "مديري متفهّم جدًّا."]),
  b("toplanti", "toplantı", "meeting", "اجتماع", "📅", "work", "noun", ["Saat onda toplantımız var.", "We have a meeting at ten.", "لدينا اجتماع في العاشرة."]),
  b("gorev", "görev", "duty, task", "مهمّة / واجب", "📋", "work", "noun", ["Bu senin görevin.", "This is your duty.", "هذه مهمّتك."]),
  b("mesai", "mesai", "working hours", "ساعات الدوام", "⌚", "work", "noun", ["Mesai saat altıda bitiyor.", "Work finishes at six.", "ينتهي الدوام في السادسة."], N("From Arabic مساعي; “fazla mesai” = overtime.", "من العربية «مساعٍ»، و«fazla mesai» = عمل إضافي.", "fazla mesai = ek çalışma")),
  b("izin", "izin", "leave (time off); permission", "إجازة؛ إذن", "🆗", "work", "noun", ["Yarın izinliyim.", "I'm off work tomorrow.", "أنا في إجازة غدًا."], N("From Arabic إذن.", "من العربية «إذن».", "Arapça “izn”den.")),
  b("zorunda", "zorunda", "obliged to, have to", "مضطرّ إلى", "⛓️", "work", "phrase", ["Bu akşam çalışmak zorundayım.", "I have to work this evening.", "أنا مضطرّ للعمل هذا المساء."], N("Pattern: -mAk zorundayım.", "النمط: ‎-mAk zorundayım.", "-mAk zorunda olmak")),
  b("gerek", "gerek", "necessary; need", "لازم / ضروري", "❗️", "work", "adj", ["Acele etmene gerek yok.", "There's no need for you to hurry.", "لا داعي لأن تستعجل."]),
  b("lazim", "lazım", "needed, necessary (colloquial)", "لازم", "🧰", "work", "adj", ["Bana bir kalem lazım.", "I need a pen.", "أحتاج إلى قلم."], N("From Arabic لازم; very common in speech.", "من العربية «لازم»، شائعة جدًّا في الكلام.", "Konuşmada çok yaygın.")),
  b("cay-bahcesi", "çay bahçesi", "tea plantation; tea garden", "مزرعة شاي؛ حديقة شاي", "🌱", "work", "noun", ["Rize'de her yer çay bahçesi.", "In Rize there are tea plantations everywhere.", "في ريزه مزارع الشاي في كل مكان."]),

  /* ── Study & conditions (lesson 5) ── */
  b("sinav", "sınav", "exam", "امتحان", "📝", "work", "noun", ["Yarın sınavım var.", "I have an exam tomorrow.", "عندي امتحان غدًا."]),
  b("basvuru", "başvuru", "application", "طلب (تقديم)", "📨", "work", "noun", ["Başvurular cuma günü bitiyor.", "Applications close on Friday.", "ينتهي التقديم يوم الجمعة."]),
  b("burs", "burs", "scholarship", "منحة دراسية", "🎓", "work", "noun", ["Burs kazanırsam Ankara'da okuyacağım.", "If I win a scholarship I'll study in Ankara.", "إن حصلتُ على منحة سأدرس في أنقرة."]),
  b("mezun", "mezun", "graduate", "متخرّج", "👩‍🎓", "work", "adj", ["Geçen yıl üniversiteden mezun oldum.", "I graduated from university last year.", "تخرّجت من الجامعة العام الماضي."], N("From Arabic مأذون; “mezun olmak” = to graduate (from -DAn).", "من العربية «مأذون»؛ «mezun olmak» = يتخرّج (مع ‎-DAn).", "-DAn mezun olmak")),
  b("basarili", "başarılı", "successful", "ناجح", "🏆", "work", "adj", ["Çok başarılı bir öğrenci.", "She is a very successful student.", "إنها طالبة ناجحة جدًّا."]),
  b("kazanmak", "kazanmak", "to win; to earn", "يربح؛ يكسب", "🥇", "verbs", "verb", ["Çok para kazanmıyorum ama işimi seviyorum.", "I don't earn much money but I love my job.", "لا أكسب مالًا كثيرًا لكنني أحب عملي."]),
  b("eger", "eğer", "if", "إذا / إن", "🔀", "work", "adv", ["Eğer vaktin varsa bize gel.", "If you have time, come to us.", "إن كان لديك وقت فتعال إلينا."], N("Optional — the -sA ending already means “if”.", "اختيارية، فاللاحقة ‎-sA تعني «إذا» أصلًا.", "İsteğe bağlı; -sA yeterli.")),
  b("yoksa", "yoksa", "otherwise; or else", "وإلّا", "↔️", "work", "adv", ["Acele et, yoksa geç kalacağız.", "Hurry up, otherwise we'll be late.", "أسرع وإلّا سنتأخر."]),
  b("sans", "şans", "luck", "حظ", "🍀", "feelings", "noun", ["Sınavda bol şans!", "Good luck in the exam!", "حظًّا موفقًا في الامتحان!"]),

  /* ── Wishes & suggestions (lesson 6) ── */
  b("keske", "keşke", "if only, I wish", "يا ليت", "🌠", "feelings", "adv", ["Keşke daha çok zamanım olsa.", "I wish I had more time.", "ليت لديّ وقتًا أكثر."]),
  b("dilek", "dilek", "wish", "أمنية", "🪄", "feelings", "noun", ["Bir dilek tut!", "Make a wish!", "تمنَّ أمنية!"]),
  b("oneri", "öneri", "suggestion", "اقتراح", "💡", "society", "noun", ["Bir önerim var: yarın gidelim.", "I have a suggestion: let's go tomorrow.", "لديّ اقتراح: لنذهب غدًا."]),
  b("tavsiye", "tavsiye", "advice, recommendation", "نصيحة / توصية", "🗨️", "society", "noun", ["Bana bir restoran tavsiye eder misin?", "Can you recommend a restaurant to me?", "هل تنصحني بمطعم؟"], N("From Arabic توصية.", "من العربية «توصية».", "Arapça kökenli.")),
  b("hayal", "hayal", "dream, imagination", "حلم / خيال", "☁️", "feelings", "noun", ["Hayalim Karadeniz'de bir ev almak.", "My dream is to buy a house on the Black Sea.", "حلمي أن أشتري بيتًا على البحر الأسود."], N("From Arabic خيال; “hayal etmek” = to imagine.", "من العربية «خيال»؛ «hayal etmek» = يتخيّل.", "hayal etmek")),
  b("plan", "plan", "plan", "خطّة", "📐", "work", "noun", ["Hafta sonu için planın var mı?", "Do you have a plan for the weekend?", "هل لديك خطة لعطلة نهاية الأسبوع؟"]),
  b("emeklilik", "emeklilik", "retirement", "تقاعد", "🪑", "work", "noun", ["Emeklilikte köyde yaşamak istiyor.", "In retirement he wants to live in the village.", "يريد أن يعيش في القرية بعد التقاعد."]),
  b("tasarruf", "tasarruf", "saving (money, energy)", "توفير / ادّخار", "🐷", "work", "noun", ["Tasarruf etmemiz lazım.", "We need to save money.", "يجب أن ندّخر."], N("From Arabic تصرّف (with a different meaning!).", "من العربية «تصرّف» لكن بمعنى مختلف: الادّخار.", "Arapçadan, anlamı farklı.")),
  b("yayla", "yayla", "highland pasture", "مرعى جبلي (هضبة)", "🏞️", "places", "noun", ["Yazın yaylaya çıkıyoruz.", "In summer we go up to the highland pasture.", "في الصيف نصعد إلى الهضبة الجبلية."]),

  /* ── Health (Amasra · lesson 7) ── */
  b("bas", "baş", "head", "رأس", "🤕", "health", "noun", ["Başım ağrıyor.", "I have a headache.", "رأسي يؤلمني."]),
  b("mide", "mide", "stomach", "معدة", "🥴", "health", "noun", ["Midem bulanıyor.", "I feel sick (nauseous).", "أشعر بالغثيان."], N("From Arabic معدة.", "من العربية «معدة».", "Arapça kökenli.")),
  b("bogaz", "boğaz", "throat; strait", "حلق؛ مضيق", "🧣", "health", "noun", ["Boğazım ağrıyor.", "My throat hurts.", "حلقي يؤلمني."], N("“İstanbul Boğazı” = the Bosphorus.", "«İstanbul Boğazı» = مضيق البوسفور.", "İstanbul Boğazı")),
  b("ates", "ateş", "fever; fire", "حرارة (حمّى)؛ نار", "🌡️", "health", "noun", ["Ateşim var.", "I have a fever.", "عندي حرارة."]),
  b("ilac", "ilaç", "medicine", "دواء", "💊", "health", "noun", ["Bu ilacı günde iki kere alın.", "Take this medicine twice a day.", "خذ هذا الدواء مرتين يوميًّا."]),
  b("eczane", "eczane", "pharmacy", "صيدلية", "⚕️", "health", "noun", ["Nöbetçi eczane nerede?", "Where is the on-duty pharmacy?", "أين الصيدلية المناوبة؟"], N("From Arabic أجزاء + Persian -hane.", "من العربية «أجزاء» مع اللاحقة الفارسية ‎-hane.", "ecza + hane")),
  b("agrimak", "ağrımak", "to hurt, ache", "يؤلم", "😣", "health", "verb", ["Dişim çok ağrıyor.", "My tooth hurts a lot.", "سنّي يؤلمني كثيرًا."]),
  b("oksuruk", "öksürük", "cough", "سعال", "😷", "health", "noun", ["Kötü bir öksürüğüm var.", "I have a bad cough.", "عندي سعال شديد."]),
  b("grip", "grip", "flu", "إنفلونزا", "🤧", "health", "noun", ["Kışın herkes grip oluyor.", "In winter everyone gets the flu.", "في الشتاء يُصاب الجميع بالإنفلونزا."]),
  b("saglikli", "sağlıklı", "healthy", "صحّي", "🥗", "health", "adj", ["Sağlıklı yaşamak için her gün yürüyorum.", "I walk every day to live healthily.", "أمشي كل يوم لأعيش حياة صحية."]),
  b("randevu", "randevu", "appointment", "موعد", "📆", "health", "noun", ["Doktordan randevu aldım.", "I made an appointment with the doctor.", "أخذت موعدًا من الطبيب."]),

  /* ── Describing people (lesson 8) ── */
  b("gozluk", "gözlük", "glasses", "نظارة", "👓", "people", "noun", ["Gözlük takan adam benim öğretmenim.", "The man wearing glasses is my teacher.", "الرجل الذي يضع النظارة هو معلّمي."]),
  b("sakal", "sakal", "beard", "لحية", "🪒", "people", "noun", ["Sakallı adam kim?", "Who is the man with the beard?", "من الرجل الملتحي؟"]),
  b("sac", "saç", "hair", "شعر", "💇", "people", "noun", ["Kızın saçları çok uzun.", "The girl's hair is very long.", "شعر البنت طويل جدًّا."]),
  b("boy", "boy", "height", "طول (القامة)", "📏", "people", "noun", ["Boyun kaç?", "How tall are you?", "كم طولك؟"]),
  b("giymek", "giymek", "to wear, put on (clothes)", "يلبس", "🧥", "verbs", "verb", ["Kırmızı mont giyen çocuk kayboldu.", "The child wearing a red coat got lost.", "الطفل الذي يلبس معطفًا أحمر ضاع."]),
  b("takmak", "takmak", "to put on (glasses, jewellery, a tie)", "يضع (نظارة، حليًّا، ربطة عنق)", "🎀", "verbs", "verb", ["Gözlük takıyor musun?", "Do you wear glasses?", "هل تضع نظارة؟"]),
  b("tanimak", "tanımak", "to know (a person), recognise", "يعرف (شخصًا)", "🤝", "verbs", "verb", ["Seni tanıyorum!", "I know you!", "أنا أعرفك!"], N("bilmek = know a fact; tanımak = know a person.", "bilmek لمعرفة معلومة، وtanımak لمعرفة شخص.", "bilmek ≠ tanımak")),
  b("kibar", "kibar", "polite", "مهذّب", "🎩", "people", "adj", ["Çok kibar bir genç.", "He's a very polite young man.", "إنه شاب مهذّب جدًّا."], N("From Arabic كبار.", "من العربية «كبار».", "Arapça kökenli.")),
  b("sessiz", "sessiz", "quiet", "هادئ / صامت", "🤫", "people", "adj", ["Sessiz bir çocuktu.", "He was a quiet child.", "كان طفلًا هادئًا."]),
  b("kilo", "kilo", "weight; kilo", "وزن؛ كيلو", "⚖️", "people", "noun", ["Kilo vermem lazım.", "I need to lose weight.", "يجب أن أخسر وزنًا."], N("kilo vermek = lose weight; kilo almak = gain weight.", "kilo vermek = يخسر وزنًا؛ kilo almak = يكتسب وزنًا.", "kilo vermek / almak")),

  /* ── The coast (lesson 9) ── */
  b("kale", "kale", "castle, fortress", "قلعة", "🏰", "places", "noun", ["Amasra'nın kalesi denize bakıyor.", "Amasra's castle overlooks the sea.", "قلعة أماسرا تطلّ على البحر."], N("From Arabic قلعة.", "من العربية «قلعة».", "Arapça kökenli.")),
  b("liman", "liman", "harbour, port", "ميناء", "⚓", "places", "noun", ["Tekneler limanda bekliyor.", "The boats are waiting in the harbour.", "القوارب تنتظر في الميناء."]),
  b("balikci", "balıkçı", "fisherman; fish restaurant", "صيّاد سمك؛ مطعم سمك", "🎣", "people", "noun", ["Balıkçının yakaladığı balıkları yedik.", "We ate the fish the fisherman caught.", "أكلنا السمك الذي اصطاده الصياد."]),
  b("tekne", "tekne", "boat", "قارب", "🚤", "travel", "noun", ["Tekneyle adaya gittik.", "We went to the island by boat.", "ذهبنا إلى الجزيرة بالقارب."]),
  b("manzara", "manzara", "view, scenery", "منظر", "🌄", "places", "noun", ["Otelden gördüğümüz manzara harikaydı.", "The view we saw from the hotel was wonderful.", "المنظر الذي رأيناه من الفندق كان رائعًا."], N("From Arabic منظر.", "من العربية «منظر».", "Arapça kökenli.")),
  b("hediye", "hediye", "gift", "هدية", "🎁", "shopping", "noun", ["Sana aldığım hediyeyi beğendin mi?", "Did you like the gift I bought you?", "هل أعجبتك الهدية التي اشتريتها لك؟"], N("From Arabic هدية.", "من العربية «هدية».", "Arapça kökenli.")),
  b("ani", "anı", "memory; souvenir", "ذكرى", "🖼️", "feelings", "noun", ["Bu fotoğraf güzel bir anı.", "This photo is a lovely memory.", "هذه الصورة ذكرى جميلة."]),
  b("yuruyus", "yürüyüş", "walk, hike", "نزهة سيرًا / مشي", "🥾", "leisure", "noun", ["Akşam sahilde yürüyüş yaptık.", "In the evening we went for a walk on the shore.", "مشينا على الشاطئ في المساء."]),
  b("sahil", "sahil", "coast, seaside", "ساحل", "🏖️", "places", "noun", ["Sahilde oturduğumuz kafe kapanmış.", "The café we used to sit in on the seafront has closed.", "المقهى الذي كنا نجلس فيه على الساحل أُغلق."], N("From Arabic ساحل.", "من العربية «ساحل».", "Arapça kökenli.")),
  b("ada", "ada", "island", "جزيرة", "🏝️", "places", "noun", ["Amasra'nın yanında küçük bir ada var.", "There's a small island next to Amasra.", "بجانب أماسرا جزيرة صغيرة."]),

  /* ── Opinions (Sinop · lesson 10) ── */
  b("dusunmek", "düşünmek", "to think", "يفكّر / يظنّ", "🤔", "verbs", "verb", ["Haklı olduğunu düşünüyorum.", "I think you're right.", "أظن أنك محق."]),
  b("katilmak", "katılmak", "to agree (with); to join", "يوافق؛ ينضمّ", "👍", "society", "verb", ["Sana katılıyorum.", "I agree with you.", "أوافقك الرأي."], N("Takes -(y)A: sana katılıyorum.", "يأخذ ‎-(y)A: sana katılıyorum.", "-(y)A katılmak")),
  b("fikir", "fikir", "idea, opinion", "فكرة / رأي", "💭", "society", "noun", ["Bu konuda fikrin ne?", "What's your opinion on this?", "ما رأيك في هذا الموضوع؟"], N("The vowel drops before a suffix: fikrim, fikrin. From Arabic فكر.", "تسقط الحركة قبل اللاحقة: fikrim وfikrin. من العربية «فكر».", "fikir → fikrim")),
  b("tartisma", "tartışma", "discussion, argument", "نقاش / جدال", "🗯️", "society", "noun", ["Toplantıda büyük bir tartışma oldu.", "There was a big argument in the meeting.", "حدث نقاش كبير في الاجتماع."]),
  b("cevre", "çevre", "environment; surroundings", "البيئة؛ المحيط", "🌳", "nature", "noun", ["Çevreyi korumamız gerekiyor.", "We need to protect the environment.", "يجب أن نحمي البيئة."]),
  b("kirlilik", "kirlilik", "pollution", "تلوّث", "🏭", "nature", "noun", ["Denizdeki kirlilik artıyor.", "Pollution in the sea is increasing.", "التلوّث في البحر يزداد."]),
  b("doga", "doğa", "nature", "الطبيعة", "🌿", "nature", "noun", ["Karadeniz'in doğası çok güzel.", "The Black Sea's nature is very beautiful.", "طبيعة البحر الأسود جميلة جدًّا."]),
  b("onemli", "önemli", "important", "مهمّ", "⭐", "society", "adj", ["Bence en önemli sorun trafik.", "In my opinion the most important problem is traffic.", "برأيي أهمّ مشكلة هي المرور."]),
  b("sorun", "sorun", "problem", "مشكلة", "⚠️", "society", "noun", ["Sorun değil!", "No problem!", "لا مشكلة!"]),
  b("cozum", "çözüm", "solution", "حلّ", "🧩", "society", "noun", ["Bu soruna bir çözüm bulmalıyız.", "We must find a solution to this problem.", "يجب أن نجد حلًّا لهذه المشكلة."]),

  /* ── Reporting (lesson 11) ── */
  b("soz", "söz", "word; promise", "كلمة؛ وعد", "🤞", "society", "noun", ["Söz veriyorum, yarın geleceğim.", "I promise, I'll come tomorrow.", "أعدك بأنني سآتي غدًا."], N("söz vermek = to promise.", "söz vermek = يَعِد.", "söz vermek")),
  b("sormak", "sormak", "to ask", "يسأل", "🙋", "verbs", "verb", ["Öğretmene bir soru sordum.", "I asked the teacher a question.", "سألتُ المعلّم سؤالًا."], N("Ask someone = -(y)A sormak.", "يسأل شخصًا = ‎-(y)A sormak.", "birine sormak")),
  b("cevap", "cevap", "answer", "جواب", "💬", "society", "noun", ["Mesajıma cevap vermedi.", "She didn't answer my message.", "لم تردّ على رسالتي."], N("From Arabic جواب.", "من العربية «جواب».", "Arapça kökenli.")),
  b("anlatmak", "anlatmak", "to tell, explain", "يحكي / يشرح", "🗨", "verbs", "verb", ["Bana her şeyi anlattı.", "He told me everything.", "حكى لي كل شيء."]),
  b("aciklamak", "açıklamak", "to explain; to announce", "يوضّح؛ يعلن", "📢", "verbs", "verb", ["Bakan yeni kararları açıkladı.", "The minister announced the new decisions.", "أعلن الوزير القرارات الجديدة."]),
  b("mesaj", "mesaj", "message", "رسالة", "✉️", "society", "noun", ["Annem bana mesaj attı.", "My mother texted me.", "أرسلت لي أمي رسالة."]),
  b("aramak", "aramak", "to call (phone); to look for", "يتصل؛ يبحث عن", "📞", "verbs", "verb", ["Seni akşam ararım.", "I'll call you in the evening.", "سأتصل بك في المساء."]),
  b("haber-vermek", "haber vermek", "to let (someone) know", "يُخبر / يُعلِم", "📣", "society", "phrase", ["Gelince bana haber ver.", "Let me know when you arrive.", "أخبرني عندما تصل."]),
  b("rica", "rica", "request", "رجاء / طلب", "🙏", "society", "noun", ["Bir ricam var.", "I have a favour to ask.", "لديّ طلب."], N("“Rica ederim” = you’re welcome. From Arabic رجاء.", "«Rica ederim» = عفوًا (ردًّا على الشكر). من العربية «رجاء».", "rica ederim")),
  b("iddia", "iddia", "claim", "ادّعاء", "☝️", "society", "noun", ["Bu iddiaya inanmıyorum.", "I don't believe this claim.", "لا أصدّق هذا الادّعاء."], N("From Arabic ادّعاء.", "من العربية «ادّعاء».", "Arapça kökenli.")),

  /* ── Linking actions (lesson 12) ── */
  b("fener", "fener", "lighthouse; lantern", "منارة؛ فانوس", "🗼", "places", "noun", ["Feneri görünce limana yaklaştığımızı anladık.", "When we saw the lighthouse we knew we were near the harbour.", "عندما رأينا المنارة فهمنا أننا اقتربنا من الميناء."], N("From Arabic فنار.", "من العربية «فنار».", "Arapça kökenli.")),
  b("cezaevi", "cezaevi", "prison", "سجن", "🔒", "places", "noun", ["Eski cezaevi şimdi müze.", "The old prison is now a museum.", "السجن القديم صار متحفًا الآن."]),
  b("yarimada", "yarımada", "peninsula", "شبه جزيرة", "🗺️", "places", "noun", ["Sinop bir yarımadanın üstünde.", "Sinop is on a peninsula.", "تقع سينوب على شبه جزيرة."], N("Literally “half island” — like Arabic شبه جزيرة.", "حرفيًّا «نصف جزيرة»، مثل «شبه جزيرة» العربية.", "yarım + ada")),
  b("bisiklet", "bisiklet", "bicycle", "درّاجة", "🚲", "leisure", "noun", ["Bisiklete binip sahile gittik.", "We got on our bikes and went to the seaside.", "ركبنا الدراجات وذهبنا إلى الساحل."]),
  b("yurumek", "yürümek", "to walk", "يمشي", "🚶", "verbs", "verb", ["Yürüyerek gitmek istiyorum.", "I want to go on foot.", "أريد أن أذهب مشيًا."]),
  b("gulmek", "gülmek", "to laugh", "يضحك", "😂", "feelings", "verb", ["Gülerek anlattı.", "She told it laughing.", "حكت ذلك وهي تضحك."]),
  b("aglamak", "ağlamak", "to cry", "يبكي", "😢", "feelings", "verb", ["Film bitince ağlamaya başladım.", "When the film ended I started crying.", "عندما انتهى الفيلم بدأت أبكي."]),
  b("durmadan", "durmadan", "non-stop, without stopping", "دون توقّف", "♾️", "stories", "adv", ["Bütün gün durmadan yağmur yağdı.", "It rained non-stop all day.", "أمطرت طوال اليوم دون توقّف."]),
  b("hemen", "hemen", "immediately, right away", "فورًا", "🏃‍♂️", "stories", "adv", ["Eve gelir gelmez hemen yattım.", "As soon as I got home I went straight to bed.", "ما إن وصلت إلى البيت حتى نمت فورًا."]),
  b("yavas-yavas", "yavaş yavaş", "slowly, little by little", "شيئًا فشيئًا / ببطء", "🐢", "stories", "adv", ["Türkçeyi yavaş yavaş öğreniyorum.", "I'm learning Turkish little by little.", "أتعلم التركية شيئًا فشيئًا."]),
];
