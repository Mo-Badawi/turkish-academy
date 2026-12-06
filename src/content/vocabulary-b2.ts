/**
 * B2 vocabulary: news & society, services, debate, cause & effect,
 * hypotheticals, history & archaeology, word-building and time.
 * Units: Gaziantep, Hatay, Şanlıurfa, Mersin.
 */
import type { L10n, TopicId, VocabItem } from "./types";
import { type Ex, v } from "./vocab-helpers";

const b = (id: string, tr: string, en: string, ar: string, emoji: string, topic: TopicId, pos: VocabItem["pos"], ex?: Ex, note?: L10n) =>
  v(id, tr, en, ar, emoji, topic, pos, ex, { level: "B2", note });

const N = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });

export const VOCAB_B2: VocabItem[] = [
  /* ── Passive & processes (Gaziantep · lesson 1) ── */
  b("uretmek", "üretmek", "to produce", "يُنتج", "🏭", "business", "verb", ["Gaziantep'te bol fıstık üretilir.", "A lot of pistachios are produced in Gaziantep.", "يُنتَج الكثير من الفستق في غازي عنتاب."]),
  b("fistik", "fıstık", "pistachio", "فستق", "🥜", "food", "noun", ["Antep fıstığı dünyaca ünlüdür.", "The Antep pistachio is world-famous.", "فستق عنتاب مشهور عالميًّا."], N("Antep fıstığı = pistachio; yer fıstığı = peanut.", "Antep fıstığı = الفستق الحلبي؛ yer fıstığı = الفول السوداني.", "Antep fıstığı / yer fıstığı")),
  b("yontem", "yöntem", "method", "طريقة / منهج", "🛠️", "science", "noun", ["Bu yöntem yüzyıllardır kullanılıyor.", "This method has been used for centuries.", "تُستخدم هذه الطريقة منذ قرون."]),
  b("malzeme", "malzeme", "ingredient; material", "مكوّن؛ مادّة", "🧂", "food", "noun", ["Malzemeler önce karıştırılır.", "First the ingredients are mixed.", "تُخلط المكوّنات أولًا."]),
  b("ihracat", "ihracat", "export(s)", "تصدير", "🚢", "business", "noun", ["Şehrin ihracatı her yıl artıyor.", "The city's exports grow every year.", "صادرات المدينة تزداد كل عام."], N("From Arabic إخراجات; import = ithalat.", "من العربية «إخراجات»؛ والاستيراد = ithalat.", "ithalat ↔ ihracat")),
  b("sanayi", "sanayi", "industry", "صناعة", "⚙️", "business", "noun", ["Gaziantep bir sanayi şehridir.", "Gaziantep is an industrial city.", "غازي عنتاب مدينة صناعية."], N("From Arabic صنائع.", "من العربية «صنائع».", "Arapça kökenli.")),
  b("bakir", "bakır", "copper", "نحاس", "🥘", "objects", "noun", ["Bakırcılar Çarşısı'nda her şey elle yapılır.", "In the Coppersmiths' Bazaar everything is made by hand.", "في سوق النحّاسين يُصنع كل شيء يدويًّا."]),
  b("elde", "elde (yapılmak)", "by hand", "يدويًّا", "✋", "objects", "phrase", ["Bu halılar elde dokunmuş.", "These carpets were woven by hand.", "هذه السجّاد نُسج يدويًّا."]),
  b("kurulmak", "kurulmak", "to be founded / set up", "يُؤسَّس", "🏗️", "society", "verb", ["Şehir binlerce yıl önce kurulmuş.", "The city was founded thousands of years ago.", "تأسّست المدينة قبل آلاف السنين."]),

  /* ── News language (lesson 2) ── */
  b("gazete", "gazete", "newspaper", "جريدة", "🗞️", "media", "noun", ["Babam her sabah gazete okur.", "My father reads the newspaper every morning.", "يقرأ أبي الجريدة كل صباح."]),
  b("muhabir", "muhabir", "reporter", "مراسل", "🎤", "media", "noun", ["Muhabir olay yerinden bildiriyor.", "The reporter is reporting from the scene.", "المراسل ينقل من موقع الحدث."], N("From Arabic مُخبِر.", "من العربية «مُخبِر».", "Arapça kökenli.")),
  b("aciklama", "açıklama", "statement, announcement", "تصريح / بيان", "📄", "media", "noun", ["Bakanlık bir açıklama yaptı.", "The ministry made a statement.", "أصدرت الوزارة بيانًا."]),
  b("yetkili", "yetkili", "official (person); authorised", "مسؤول", "🧑‍⚖️", "media", "noun", ["Yetkililer yolun yarın açılacağını bildirdi.", "Officials announced the road will open tomorrow.", "أعلن المسؤولون أن الطريق سيُفتح غدًا."]),
  b("belediye", "belediye", "municipality", "بلدية", "🏛️", "society", "noun", ["Belediye yeni bir park yapıyor.", "The municipality is building a new park.", "تبني البلدية حديقة جديدة."], N("From Arabic بلدية.", "من العربية «بلدية».", "Arapça kökenli.")),
  b("vatandas", "vatandaş", "citizen", "مواطن", "🪪", "society", "noun", ["Vatandaşlar sabah erkenden sıraya girdi.", "Citizens queued from early morning.", "اصطفّ المواطنون منذ الصباح الباكر."], N("vatan (from Arabic وطن) + -daş.", "vatan (من العربية «وطن») + ‎-daş.", "vatan + -daş")),
  b("artis", "artış", "increase", "ارتفاع / زيادة", "📈", "business", "noun", ["Fiyatlarda yüzde on artış var.", "There's a ten percent increase in prices.", "هناك زيادة بنسبة عشرة في المئة في الأسعار."]),
  b("dusus", "düşüş", "fall, decrease", "انخفاض", "📉", "business", "noun", ["Turist sayısında düşüş yaşandı.", "There was a fall in the number of tourists.", "حدث انخفاض في عدد السيّاح."]),
  b("rapor", "rapor", "report", "تقرير", "📑", "media", "noun", ["Rapora göre işsizlik azalmaktadır.", "According to the report, unemployment is decreasing.", "وفقًا للتقرير فإن البطالة آخذة في الانخفاض."]),
  b("gundem", "gündem", "agenda; current affairs", "جدول الأعمال؛ الأحداث الجارية", "📰", "media", "noun", ["Bugün gündemde ne var?", "What's on the agenda today?", "ما أبرز الأحداث اليوم؟"]),

  /* ── Causative (lesson 3) ── */
  b("tamir", "tamir", "repair", "تصليح", "🔧", "home", "noun", ["Arabamı tamir ettirdim.", "I had my car repaired.", "صلّحتُ سيارتي (عند الميكانيكي)."], N("From Arabic تعمير.", "من العربية «تعمير».", "Arapça kökenli.")),
  b("kuafor", "kuaför", "hairdresser", "مصفّف الشعر", "💈", "people", "noun", ["Kuaförde saçımı kestirdim.", "I had my hair cut at the hairdresser's.", "قصصتُ شعري عند المصفّف."]),
  b("terzi", "terzi", "tailor", "خيّاط", "🧵", "people", "noun", ["Terziye pantolonumu kısalttırdım.", "I had the tailor shorten my trousers.", "قصّرتُ بنطالي عند الخيّاط."]),
  b("temizlemek", "temizlemek", "to clean", "ينظّف", "🧽", "verbs", "verb", ["Halıları temizletmemiz lazım.", "We need to have the carpets cleaned.", "يجب أن ننظّف السجّاد (عند مختص)."]),
  b("boyamak", "boyamak", "to paint", "يطلي / يلوّن", "🖌️", "verbs", "verb", ["Evi geçen yaz boyattık.", "We had the house painted last summer.", "طلينا البيت الصيف الماضي (بواسطة عمّال)."]),
  b("gondermek", "göndermek", "to send", "يُرسل", "📤", "verbs", "verb", ["Paketi kargoyla gönderdim.", "I sent the package by courier.", "أرسلتُ الطرد بشركة الشحن."]),
  b("ustasi", "usta", "master craftsman; skilled worker", "معلّم صنعة / حِرفي", "👷", "people", "noun", ["Usta yarın gelip musluğu değiştirecek.", "The repairman will come tomorrow and change the tap.", "سيأتي الحِرفي غدًا ويغيّر الصنبور."], N("Also a respectful way to address a workman: “Usta, kolay gelsin!”", "وتُستخدم أيضًا لمخاطبة العامل باحترام: «Usta, kolay gelsin!»", "Hitap: Usta!")),
  b("kargo", "kargo", "courier, parcel delivery", "شحن / بريد سريع", "📦", "shopping", "noun", ["Kargonuz yolda.", "Your parcel is on the way.", "طردك في الطريق."]),
  b("fatura", "fatura", "bill, invoice", "فاتورة", "🧾", "shopping", "noun", ["Elektrik faturası çok geldi.", "The electricity bill was very high.", "جاءت فاتورة الكهرباء مرتفعة جدًّا."]),

  /* ── Concession (Hatay · lesson 4) ── */
  b("ragmen", "rağmen", "despite, although", "رغم", "🌧️", "society", "adv", ["Yağmura rağmen yola çıktık.", "We set off despite the rain.", "انطلقنا رغم المطر."], N("From Arabic رغم; takes -(y)A.", "من العربية «رغم»؛ وتأخذ ‎-(y)A.", "-(y)A rağmen")),
  b("halde", "halde", "although (… -DIğI halde)", "مع أنّ", "🙃", "society", "adv", ["Hasta olduğu halde işe geldi.", "Although he was ill, he came to work.", "جاء إلى العمل مع أنه كان مريضًا."], N("From Arabic حال.", "من العربية «حال».", "-DIğI halde")),
  b("yine-de", "yine de", "even so, still", "ومع ذلك", "🔁", "society", "adv", ["Pahalı, ama yine de alacağım.", "It's expensive, but I'll still buy it.", "إنه غالٍ، ومع ذلك سأشتريه."]),
  b("bile", "bile", "even", "حتّى", "‼️", "society", "adv", ["Çocuklar bile bu şarkıyı biliyor.", "Even children know this song.", "حتّى الأطفال يعرفون هذه الأغنية."]),
  b("kunefe", "künefe", "künefe (cheese pastry)", "كنافة", "🧀", "food", "noun", ["Hatay'a gidip künefe yemeden dönmeyin!", "Don't come back from Hatay without eating künefe!", "لا تعودوا من هاتاي دون أن تأكلوا الكنافة!"]),
  b("deprem", "deprem", "earthquake", "زلزال", "🌋", "nature", "noun", ["2023 depreminde şehir çok zarar gördü.", "The city was badly damaged in the 2023 earthquake.", "تضرّرت المدينة كثيرًا في زلزال 2023."]),
  b("yeniden", "yeniden", "again, anew", "من جديد", "🔄", "society", "adv", ["Şehir yeniden inşa ediliyor.", "The city is being rebuilt.", "يُعاد بناء المدينة من جديد."]),
  b("dayanisma", "dayanışma", "solidarity", "تضامن", "🤲", "society", "noun", ["Depremden sonra büyük bir dayanışma oldu.", "After the earthquake there was great solidarity.", "بعد الزلزال كان هناك تضامن كبير."]),
  b("umut", "umut", "hope", "أمل", "🌱", "feelings", "noun", ["Her şeye rağmen umudumuzu kaybetmedik.", "Despite everything, we didn't lose hope.", "رغم كل شيء لم نفقد الأمل."]),

  /* ── Cause & effect (lesson 5) ── */
  b("sonuc", "sonuç", "result", "نتيجة", "🎯", "society", "noun", ["Sonuç olarak herkes memnun kaldı.", "As a result, everyone was satisfied.", "ونتيجةً لذلك رضي الجميع."]),
  b("etki", "etki", "effect, impact", "تأثير", "🌀", "society", "noun", ["İklim değişikliğinin etkileri görülüyor.", "The effects of climate change are being seen.", "آثار تغيّر المناخ أصبحت ظاهرة."]),
  b("sayesinde", "sayesinde", "thanks to", "بفضل", "🙌", "society", "adv", ["Senin sayende sınavı geçtim.", "Thanks to you I passed the exam.", "بفضلك نجحتُ في الامتحان."]),
  b("dolayisiyla", "dolayısıyla", "consequently, therefore", "وبالتالي", "➡️", "society", "adv", ["Yol kapalı, dolayısıyla geç kalacağız.", "The road is closed; consequently we'll be late.", "الطريق مغلق، وبالتالي سنتأخّر."]),
  b("iklim", "iklim", "climate", "مناخ", "🌡", "nature", "noun", ["Akdeniz iklimi ılıktır.", "The Mediterranean climate is mild.", "المناخ المتوسطي معتدل."], N("From Arabic إقليم.", "من العربية «إقليم».", "Arapça kökenli.")),
  b("kuraklik", "kuraklık", "drought", "جفاف", "🏜️", "nature", "noun", ["Kuraklık yüzünden ürün az oldu.", "Because of the drought the harvest was small.", "بسبب الجفاف كان المحصول قليلًا."]),
  b("goc", "göç", "migration", "هجرة", "🧳", "society", "noun", ["Savaş büyük bir göçe neden oldu.", "The war caused a great migration.", "تسبّبت الحرب في هجرة كبيرة."]),
  b("issizlik", "işsizlik", "unemployment", "بطالة", "📭", "business", "noun", ["Gençler arasında işsizlik yüksek.", "Unemployment is high among young people.", "البطالة مرتفعة بين الشباب."]),
  b("zeytin", "zeytin", "olive", "زيتون", "🫒", "food", "noun", ["Hatay'ın zeytinyağı çok meşhurdur.", "Hatay's olive oil is very famous.", "زيت زيتون هاتاي مشهور جدًّا."], N("From Arabic زيتون.", "من العربية «زيتون».", "Arapça kökenli.")),

  /* ── Connectors & debate (lesson 6) ── */
  b("ustelik", "üstelik", "moreover, what's more", "علاوة على ذلك", "➕", "society", "adv", ["Ucuz, üstelik çok lezzetli.", "It's cheap, and what's more, very tasty.", "إنه رخيص، وعلاوة على ذلك لذيذ جدًّا."]),
  b("oysa", "oysa", "whereas, however", "في حين أنّ / بينما", "⚖️", "society", "adv", ["Herkes geldi, oysa sen gelmedin.", "Everyone came, whereas you didn't.", "جاء الجميع، في حين أنك لم تأتِ."]),
  b("ayrica", "ayrıca", "also, in addition", "بالإضافة إلى ذلك", "📎", "society", "adv", ["Ayrıca bir sorunum daha var.", "I also have another problem.", "بالإضافة إلى ذلك لديّ مشكلة أخرى."]),
  b("ancak", "ancak", "however; only", "لكنّ / إلّا أنّ؛ فقط", "🚧", "society", "adv", ["Plan güzel; ancak çok pahalı.", "The plan is nice; however, it's very expensive.", "الخطة جميلة، إلّا أنها مكلفة جدًّا."]),
  b("ozetle", "özetle", "in short, to sum up", "باختصار", "🧾", "society", "adv", ["Özetle, bu proje şehre faydalı olacak.", "In short, this project will benefit the city.", "باختصار، سيفيد هذا المشروع المدينة."]),
  b("savunmak", "savunmak", "to defend, argue for", "يدافع عن", "🛡️", "society", "verb", ["Fikrini çok iyi savundu.", "She defended her idea very well.", "دافعت عن فكرتها جيدًا."]),
  b("taraf", "taraf", "side, party", "طرف / جانب", "↔", "society", "noun", ["Her iki tarafı da dinlemeliyiz.", "We should listen to both sides.", "يجب أن نستمع إلى الطرفين."], N("From Arabic طرف.", "من العربية «طرف».", "Arapça kökenli.")),
  b("hosgoru", "hoşgörü", "tolerance", "تسامح", "🕊️", "society", "noun", ["Hatay, hoşgörünün şehri olarak bilinir.", "Hatay is known as the city of tolerance.", "تُعرف هاتاي بأنها مدينة التسامح."]),
  b("inanc", "inanç", "belief, faith", "معتقد / إيمان", "🛐", "society", "noun", ["Farklı inançlardan insanlar yan yana yaşıyor.", "People of different faiths live side by side.", "يعيش أناس من معتقدات مختلفة جنبًا إلى جنب."]),

  /* ── Hypotheticals (Şanlıurfa · lesson 7) ── */
  b("zengin", "zengin", "rich", "غني", "💰", "adjectives", "adj", ["Zengin olsaydım dünyayı gezerdim.", "If I were rich, I'd travel the world.", "لو كنتُ غنيًّا لجُبتُ العالم."]),
  b("firsat", "fırsat", "opportunity, chance", "فرصة", "🚪", "society", "noun", ["Fırsatım olsaydı Urfa'da yaşardım.", "If I had the chance, I'd live in Urfa.", "لو سنحت لي الفرصة لعشتُ في أورفا."], N("From Arabic فرصة.", "من العربية «فرصة».", "Arapça kökenli.")),
  b("pisman", "pişman", "regretful", "نادم", "😔", "feelings", "adj", ["O sözü söylediğime pişmanım.", "I regret saying that.", "أنا نادم على قول تلك الكلمة."]),
  b("hayat", "hayat", "life", "حياة", "🌳", "society", "noun", ["Hayat bazen çok sürprizli.", "Life is sometimes full of surprises.", "الحياة أحيانًا مليئة بالمفاجآت."], N("From Arabic حياة.", "من العربية «حياة».", "Arapça kökenli.")),
  b("secim", "seçim", "choice; election", "اختيار؛ انتخابات", "🗳️", "society", "noun", ["Zor bir seçim yapmak zorundaydım.", "I had to make a difficult choice.", "كان عليّ أن أتّخذ قرارًا صعبًا."]),
  b("balikli-gol", "Balıklıgöl", "the Pool of Abraham (Urfa)", "بركة إبراهيم (أورفا)", "🐠", "places", "noun", ["Balıklıgöl'deki balıklar kutsal sayılır.", "The fish in Balıklıgöl are considered sacred.", "يُعَدّ السمك في بركة إبراهيم مقدّسًا."]),
  b("isot", "isot", "isot (Urfa chilli)", "فلفل أورفا (إيسوت)", "🌶️", "food", "noun", ["Urfa'nın isotu çok meşhur.", "Urfa's chilli is very famous.", "فلفل أورفا مشهور جدًّا."]),
  b("sira-gecesi", "sıra gecesi", "Urfa music evening", "سهرة «سيرا» في أورفا", "🎶", "leisure", "noun", ["Dün akşam bir sıra gecesine gittik.", "Last night we went to a sıra gecesi.", "مساء أمس ذهبنا إلى سهرة سيرا."]),
  b("davet", "davet", "invitation", "دعوة", "💌", "society", "noun", ["Davetiniz için teşekkürler.", "Thank you for your invitation.", "شكرًا على دعوتكم."], N("From Arabic دعوة.", "من العربية «دعوة».", "Arapça kökenli.")),

  /* ── Past perspectives (lesson 8) ── */
  b("arkeolog", "arkeolog", "archaeologist", "عالم آثار", "🧑‍🔬", "science", "noun", ["Arkeologlar yeni bir tapınak buldu.", "Archaeologists found a new temple.", "اكتشف علماء الآثار معبدًا جديدًا."]),
  b("kazi", "kazı", "excavation", "تنقيب / حفريات", "⛏️", "science", "noun", ["Kazılar 1995'te başlamıştı.", "The excavations had begun in 1995.", "كانت الحفريات قد بدأت عام 1995."]),
  b("tapinak", "tapınak", "temple", "معبد", "🛕", "places", "noun", ["Göbeklitepe dünyanın en eski tapınağı olabilir.", "Göbeklitepe may be the world's oldest temple.", "قد يكون غوبكلي تبه أقدم معبد في العالم."]),
  b("tas", "taş", "stone", "حجر", "🪨", "nature", "noun", ["Taşların üzerinde hayvan resimleri var.", "There are pictures of animals on the stones.", "هناك صور حيوانات على الحجارة."]),
  b("kesfetmek", "keşfetmek", "to discover", "يكتشف", "🔭", "science", "verb", ["Alanı bir çiftçi keşfetmişti.", "A farmer had discovered the site.", "كان مزارع قد اكتشف الموقع."], N("From Arabic كشف.", "من العربية «كشف».", "keşif → keşfetmek")),
  b("donem", "dönem", "period, era", "حقبة / فترة", "🕰", "stories", "noun", ["O dönemde insanlar avcıydı.", "In that period people were hunters.", "في تلك الحقبة كان الناس صيّادين."]),
  b("insanlik", "insanlık", "humanity, mankind", "البشرية", "🌍", "society", "noun", ["Bu keşif insanlık tarihini değiştirdi.", "This discovery changed the history of mankind.", "غيّر هذا الاكتشاف تاريخ البشرية."]),
  b("zaten", "zaten", "already; anyway", "أصلًا / على أي حال", "🤷‍♂️", "society", "adv", ["Ben geldiğimde film zaten başlamıştı.", "When I arrived the film had already started.", "عندما وصلتُ كان الفيلم قد بدأ أصلًا."]),
  b("henuz", "henüz", "yet; just", "بعدُ؛ للتوّ", "⏱️", "time", "adv", ["Henüz karar vermedim.", "I haven't decided yet.", "لم أقرّر بعد."]),
  b("tam", "tam", "exactly, just; complete", "تمامًا؛ كامل", "🎯", "time", "adv", ["Tam çıkacaktım ki telefon çaldı.", "I was just about to leave when the phone rang.", "كنتُ على وشك الخروج حين رنّ الهاتف."]),

  /* ── Inference & probability (lesson 9) ── */
  b("muhtemelen", "muhtemelen", "probably", "على الأرجح / من المحتمل", "🎲", "society", "adv", ["Muhtemelen yarın yağmur yağacak.", "It will probably rain tomorrow.", "على الأرجح ستمطر غدًا."], N("From Arabic محتمل.", "من العربية «محتمل».", "Arapça kökenli.")),
  b("kesin", "kesin", "certain, definite", "مؤكّد", "💯", "society", "adj", ["Bu bilgi kesin mi?", "Is this information certain?", "هل هذه المعلومة مؤكّدة؟"]),
  b("ihtimal", "ihtimal", "possibility, probability", "احتمال", "📊", "society", "noun", ["Gelme ihtimali çok düşük.", "The chance of him coming is very low.", "احتمال مجيئه ضعيف جدًّا."], N("From Arabic احتمال.", "من العربية «احتمال».", "Arapça kökenli.")),
  b("iz", "iz", "trace, track", "أثر", "👣", "science", "noun", ["Kumda ayak izleri vardı.", "There were footprints in the sand.", "كانت هناك آثار أقدام في الرمل."]),
  b("kanit", "kanıt", "evidence, proof", "دليل / برهان", "🧪", "science", "noun", ["Bunun için hiçbir kanıt yok.", "There's no evidence for this.", "لا يوجد أي دليل على هذا."]),
  b("tahmin", "tahmin", "guess, estimate", "تخمين / توقّع", "🔮", "society", "noun", ["Tahminimce saat üç olmuştur.", "My guess is it must be three o'clock.", "أظنّ أن الساعة صارت الثالثة."], N("From Arabic تخمين.", "من العربية «تخمين».", "Arapça kökenli.")),
  b("anlasilmak", "anlaşılmak", "to be understood; to become clear", "يُفهَم / يتّضح", "💡", "society", "verb", ["Anlaşılan o da bilmiyor.", "Apparently he doesn't know either.", "يبدو أنه لا يعرف أيضًا."]),
  b("supheli", "şüpheli", "suspicious; suspect", "مشبوه؛ مشتبه به", "🕵️", "society", "adj", ["Şüpheli bir paket bulundu.", "A suspicious package was found.", "عُثر على طرد مشبوه."]),
  b("dedektif", "dedektif", "detective", "مُحقّق", "🔎", "people", "noun", ["Dedektif ipuçlarını inceledi.", "The detective examined the clues.", "فحص المحقّق الأدلّة."]),
  b("ipucu", "ipucu", "clue, hint", "دليل / مفتاح لغز", "🧶", "science", "noun", ["Bir ipucu verir misin?", "Can you give a hint?", "هل تعطيني تلميحًا؟"]),

  /* ── Word-building (Mersin · lesson 10) ── */
  b("narenciye", "narenciye", "citrus fruits", "حمضيّات", "🍊", "food", "noun", ["Mersin'de narenciye bahçeleri çok.", "There are many citrus orchards in Mersin.", "في مرسين بساتين حمضيات كثيرة."], N("From Persian نارنج.", "من الفارسية «نارنج».", "Farsça kökenli.")),
  b("liman-sehri", "liman şehri", "port city", "مدينة ساحلية / ميناء", "🏙️", "places", "noun", ["Mersin büyük bir liman şehridir.", "Mersin is a big port city.", "مرسين مدينة ساحلية كبيرة."]),
  b("gunes", "güneş", "sun", "شمس", "🌞", "nature", "noun", ["Güneş gözlüğünü unutma!", "Don't forget your sunglasses!", "لا تنسَ نظارتك الشمسية!"]),
  b("saglik", "sağlık", "health", "صحّة", "❤️‍🩹", "health", "noun", ["Sağlık her şeyden önemli.", "Health is more important than anything.", "الصحّة أهمّ من كل شيء."]),
  b("ozgurluk", "özgürlük", "freedom", "حرية", "🗽", "society", "noun", ["Özgürlük herkesin hakkıdır.", "Freedom is everyone's right.", "الحرية حقّ للجميع."]),
  b("yalnizlik", "yalnızlık", "loneliness", "وحدة", "🌑", "feelings", "noun", ["Büyük şehirde yalnızlık zor.", "Loneliness in a big city is hard.", "الوحدة في المدينة الكبيرة صعبة."]),
  b("arkadaslik", "arkadaşlık", "friendship", "صداقة", "🤗", "feelings", "noun", ["Arkadaşlığımız yirmi yıldır sürüyor.", "Our friendship has lasted twenty years.", "صداقتنا مستمرة منذ عشرين عامًا."]),
  b("guzellesmek", "güzelleşmek", "to become beautiful", "يصبح جميلًا", "🌸", "verbs", "verb", ["Şehir son yıllarda çok güzelleşti.", "The city has become very beautiful in recent years.", "أصبحت المدينة جميلة جدًّا في السنوات الأخيرة."]),
  b("issiz", "işsiz", "unemployed", "عاطل عن العمل", "🪫", "business", "adj", ["Kardeşim bir yıldır işsiz.", "My brother has been unemployed for a year.", "أخي عاطل عن العمل منذ سنة."]),
  b("balikcilik", "balıkçılık", "fishing (industry)", "صيد الأسماك (مهنة)", "🐟", "business", "noun", ["Kasabada herkes balıkçılıkla geçiniyor.", "Everyone in the town makes a living from fishing.", "يعيش الجميع في البلدة من صيد الأسماك."]),

  /* ── Reflexive & reciprocal (lesson 11) ── */
  b("bulusmak", "buluşmak", "to meet (up)", "يلتقي", "📍", "society", "verb", ["Sahilde buluşalım mı?", "Shall we meet on the seafront?", "هل نلتقي على الشاطئ؟"]),
  b("anlasmak", "anlaşmak", "to get along; to agree", "يتفاهم؛ يتّفق", "🤝", "society", "verb", ["Komşularımızla çok iyi anlaşıyoruz.", "We get on very well with our neighbours.", "نتفاهم جيدًا جدًّا مع جيراننا."]),
  b("tartismak", "tartışmak", "to argue, discuss", "يتجادل / يناقش", "🗣", "society", "verb", ["Kardeşimle hiç tartışmam.", "I never argue with my brother.", "لا أتجادل مع أخي أبدًا."]),
  b("sevinmek", "sevinmek", "to be glad", "يفرح", "😊", "feelings", "verb", ["Seni gördüğüme çok sevindim.", "I'm very glad to see you.", "فرحتُ كثيرًا برؤيتك."]),
  b("giyinmek", "giyinmek", "to get dressed", "يرتدي ملابسه", "👔", "verbs", "verb", ["Hızlıca giyinip çıktım.", "I got dressed quickly and went out.", "ارتديتُ ملابسي بسرعة وخرجت."]),
  b("yikanmak", "yıkanmak", "to wash oneself", "يغتسل", "🛁", "verbs", "verb", ["Denizden sonra duşta yıkandık.", "After the sea we washed in the shower.", "بعد البحر اغتسلنا تحت الدش."]),
  b("kendi", "kendi", "self, own", "نفس / ذات", "🪞", "people", "pron", ["Kendime yeni bir telefon aldım.", "I bought myself a new phone.", "اشتريتُ لنفسي هاتفًا جديدًا."]),
  b("birbiri", "birbiri", "each other", "بعضهم بعضًا", "🔗", "people", "pron", ["Birbirimizi yıllardır tanıyoruz.", "We've known each other for years.", "نعرف بعضنا منذ سنوات."]),
  b("kavga", "kavga", "fight, quarrel", "شجار", "🥊", "society", "noun", ["Çocuklar yine kavga ediyor.", "The children are fighting again.", "الأطفال يتشاجرون مرة أخرى."]),
  b("baris", "barış", "peace", "سلام", "☮️", "society", "noun", ["Sonunda barıştılar.", "In the end they made peace.", "في النهاية تصالحا."]),

  /* ── Time clauses (lesson 12) ── */
  b("beri", "beri", "since", "منذ", "⏮️", "time", "adv", ["Mersin'e taşındığımdan beri çok mutluyum.", "Since I moved to Mersin I've been very happy.", "منذ أن انتقلتُ إلى مرسين وأنا سعيد جدًّا."]),
  b("kadar", "kadar", "until; as … as", "حتّى؛ بقدر", "⏭️", "time", "adv", ["Sen gelene kadar bekleyeceğim.", "I'll wait until you come.", "سأنتظر حتّى تأتي."]),
  b("surece", "sürece", "as long as", "طالما", "♾", "time", "adv", ["Sağlığımız olduğu sürece sorun yok.", "As long as we have our health, there's no problem.", "طالما أننا بصحة جيدة فلا مشكلة."]),
  b("an", "an", "moment", "لحظة", "⏳", "time", "noun", ["O anı hiç unutmayacağım.", "I'll never forget that moment.", "لن أنسى تلك اللحظة أبدًا."]),
  b("emekli", "emekli", "retired; pensioner", "متقاعد", "👴", "work", "adj", ["Dedem emekli olduğundan beri bahçeyle uğraşıyor.", "Since my grandfather retired, he's been busy with the garden.", "منذ أن تقاعد جدّي وهو منشغل بالحديقة."]),
  b("cocukluk", "çocukluk", "childhood", "طفولة", "🧸", "stories", "noun", ["Çocukluğum Halep'te geçti.", "I spent my childhood in Aleppo.", "قضيتُ طفولتي في حلب."]),
  b("gecmis", "geçmiş", "the past", "الماضي", "📜", "time", "noun", ["Geçmişi unutma ama geçmişte yaşama.", "Don't forget the past, but don't live in it.", "لا تنسَ الماضي، لكن لا تعِش فيه."]),
  b("simdiye", "şimdiye kadar", "so far, until now", "حتّى الآن", "📌", "time", "adv", ["Şimdiye kadar hiç Mersin'e gitmedim.", "So far I've never been to Mersin.", "حتّى الآن لم أذهب إلى مرسين أبدًا."]),
  b("sabir", "sabır", "patience", "صبر", "🧘", "feelings", "noun", ["Sabrın sonu selamettir.", "Patience leads to salvation (proverb).", "الصبر مفتاح الفرج."], N("From Arabic صبر; the proverb ≈ «الصبر مفتاح الفرج».", "من العربية «صبر»؛ والمثل يقابل «الصبر مفتاح الفرج».", "Arapça kökenli.")),
];
