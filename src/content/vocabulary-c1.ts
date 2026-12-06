/**
 * C1 vocabulary: idioms & proverbs, academic and data language, business
 * correspondence, emphasis, modality, literature, register and essay writing.
 * Units: Konya, Mardin, Edirne, Çanakkale.
 */
import type { L10n, TopicId, VocabItem } from "./types";
import { type Ex, v } from "./vocab-helpers";

const c = (id: string, tr: string, en: string, ar: string, emoji: string, topic: TopicId, pos: VocabItem["pos"], ex?: Ex, note?: L10n) =>
  v(id, tr, en, ar, emoji, topic, pos, ex, { level: "C1", note });

const N = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });

export const VOCAB_C1: VocabItem[] = [
  /* ── Idioms (Konya · lesson 1) ── */
  c("deyim", "deyim", "idiom", "تعبير اصطلاحي", "💬", "idioms", "noun", ["Türkçede binlerce deyim var.", "There are thousands of idioms in Turkish.", "في التركية آلاف التعابير الاصطلاحية."]),
  c("goz-atmak", "göz atmak", "to glance at, have a quick look", "يلقي نظرة", "👀", "idioms", "phrase", ["Rapora bir göz atar mısın?", "Could you have a quick look at the report?", "هل تلقي نظرة على التقرير؟"]),
  c("kulak-vermek", "kulak vermek", "to listen carefully, heed", "يُصغي", "👂", "idioms", "phrase", ["Büyüklerin sözüne kulak ver.", "Heed the words of your elders.", "أصغِ إلى كلام الكبار."]),
  c("agzi-kulaklarinda", "ağzı kulaklarında", "grinning from ear to ear", "فرحان جدًّا", "😁", "idioms", "phrase", ["Sınavı geçince ağzı kulaklarına vardı.", "When she passed the exam she grinned from ear to ear.", "حين نجحت في الامتحان طارت من الفرح."]),
  c("etekleri-zil", "etekleri zil çalmak", "to be overjoyed", "يطير من الفرح", "🔔", "idioms", "phrase", ["Haberi duyunca etekleri zil çaldı.", "When he heard the news he was overjoyed.", "حين سمع الخبر طار من الفرح."]),
  c("burnu-havada", "burnu havada", "stuck-up, arrogant", "متكبّر / أنفه في السماء", "👃", "idioms", "phrase", ["Zengin oldu ama burnu havada değil.", "He got rich but he isn't stuck-up.", "صار غنيًّا لكنه ليس متكبّرًا."]),
  c("eli-acik", "eli açık", "generous", "كريم / يده مبسوطة", "🤲", "idioms", "phrase", ["Konyalılar çok eli açık insanlardır.", "The people of Konya are very generous.", "أهل قونية كرماء جدًّا."]),
  c("kafa-yormak", "kafa yormak", "to rack one’s brains", "يُجهد ذهنه", "🧠", "idioms", "phrase", ["Bu soruya çok kafa yordum.", "I racked my brains over this question.", "أجهدت ذهني كثيرًا في هذا السؤال."]),
  c("ici-rahat", "içi rahat etmek", "to feel reassured", "يطمئن قلبه", "😌", "idioms", "phrase", ["Doktorla konuşunca içim rahat etti.", "When I spoke to the doctor I felt reassured.", "حين تحدّثت مع الطبيب اطمأنّ قلبي."]),
  c("pabucu-dama", "pabucu dama atılmak", "to fall out of favour, become old news", "يصبح منسيًّا / يفقد مكانته", "👞", "idioms", "phrase", ["Akıllı telefonlar çıkınca eski telefonların pabucu dama atıldı.", "When smartphones came out, old phones fell out of favour.", "حين ظهرت الهواتف الذكية صارت الهواتف القديمة منسيّة."], N("Literally “his shoe was thrown onto the roof”.", "حرفيًّا: «رُمي حذاؤه على السطح».", "Mecaz anlam.")),

  /* ── Proverbs & wisdom (lesson 2) ── */
  c("atasozu", "atasözü", "proverb", "مَثَل", "📜", "idioms", "noun", ["Her atasözünün bir hikâyesi vardır.", "Every proverb has a story.", "لكل مَثَل حكاية."]),
  c("hikmet", "hikmet", "wisdom", "حكمة", "🦉", "idioms", "noun", ["Mevlana'nın sözlerinde derin bir hikmet var.", "There is deep wisdom in Rumi's words.", "في كلام مولانا حكمة عميقة."], N("From Arabic حكمة.", "من العربية «حكمة».", "Arapça kökenli.")),
  c("dervis", "derviş", "dervish", "درويش", "🌀", "heritage", "noun", ["Derviş, sema ederken gözlerini kapatır.", "The dervish closes his eyes while whirling.", "يغمض الدرويش عينيه وهو يدور في السماع."]),
  c("sema", "sema", "the whirling ceremony", "السماع (رقصة المولوية)", "🕺", "heritage", "noun", ["Konya'da her aralık ayında sema töreni yapılır.", "Every December a sema ceremony is held in Konya.", "يُقام حفل السماع في قونية كل كانون الأول."], N("From Arabic سماع.", "من العربية «سماع».", "Arapça kökenli.")),
  c("ogut", "öğüt", "piece of advice", "نصيحة / موعظة", "🗣️", "idioms", "noun", ["Dedem bana hep aynı öğüdü verirdi.", "My grandfather always gave me the same advice.", "كان جدّي يعطيني دائمًا النصيحة نفسها."]),
  c("ders-almak", "ders almak", "to learn a lesson", "يتّعظ / يأخذ درسًا", "📝", "idioms", "phrase", ["Hatalarımızdan ders almalıyız.", "We must learn from our mistakes.", "يجب أن نتّعظ من أخطائنا."]),
  c("damlaya-damlaya", "Damlaya damlaya göl olur.", "Many drops make a lake.", "قطرة قطرة يمتلئ الغدير.", "💧", "idioms", "phrase", ["Her gün biraz biriktir; damlaya damlaya göl olur.", "Save a little every day; many drops make a lake.", "ادّخر قليلًا كل يوم؛ قطرة قطرة يمتلئ الغدير."]),
  c("tatli-dil", "Tatlı dil yılanı deliğinden çıkarır.", "A sweet tongue draws the snake from its hole.", "الكلمة الطيبة تُخرج الحيّة من جحرها.", "🐍", "idioms", "phrase", ["Kızma, tatlı dil yılanı deliğinden çıkarır.", "Don't get angry — a sweet tongue draws the snake from its hole.", "لا تغضب؛ فالكلمة الطيبة تُخرج الحيّة من جحرها."]),
  c("yine-gel", "Ne olursan ol, yine gel.", "Whoever you are, come again.", "تعالَ أيًّا كنت.", "🚪", "heritage", "phrase", ["Mevlana'nın en bilinen sözü: “Ne olursan ol, yine gel.”", "Rumi's best-known saying: “Whoever you are, come again.”", "أشهر أقوال مولانا: «تعالَ أيًّا كنت.»"]),
  c("gonul", "gönül", "heart (feelings), soul", "القلب / الفؤاد", "💗", "feelings", "noun", ["Gönül ne kahve ister ne kahvehane.", "The heart wants neither coffee nor the coffeehouse (it wants company).", "القلب لا يريد القهوة ولا المقهى (بل الصحبة)."]),

  /* ── ki & Konya (lesson 3) ── */
  c("ki", "ki", "that; so … that (conjunction)", "أنّ / حتى إنّ", "🔗", "academic", "phrase", ["Öyle yorgunum ki ayakta duramıyorum.", "I’m so tired that I can’t stand.", "أنا متعب لدرجة أنني لا أستطيع الوقوف."], N("From Persian که. Written separately as a conjunction.", "من الفارسية «كه»، ويُكتب منفصلًا حين يكون أداة ربط.", "Bağlaç ki ayrı yazılır.")),
  c("sanki", "sanki", "as if", "كأنّ", "🎭", "academic", "adv", ["Sanki yıllardır tanışıyoruz.", "It’s as if we’ve known each other for years.", "كأننا نعرف بعضنا منذ سنوات."]),
  c("mademki", "mademki", "since (given that)", "ما دام أنّ / بما أنّ", "☝️", "academic", "phrase", ["Mademki geldin, yemeğe kal.", "Since you’ve come, stay for dinner.", "ما دمت جئت فابقَ للعشاء."], N("From Arabic ما دام + ki.", "من العربية «ما دام» + ki.", "Arapça ما دام + ki.")),
  c("nitekim", "nitekim", "indeed, as a matter of fact", "وبالفعل / وهذا ما حدث", "✅", "academic", "adv", ["Yağmur yağacak demiştim; nitekim yağdı.", "I said it would rain; and indeed it did.", "قلت إنها ستمطر، وبالفعل أمطرت."]),
  c("besbelli", "besbelli", "obviously, plainly", "واضح جدًّا", "🔦", "academic", "adv", ["Besbelli ki yorgunsun.", "It’s obvious that you’re tired.", "من الواضح جدًّا أنك متعب."]),
  c("turbe", "türbe", "tomb, mausoleum", "ضريح", "🕌", "heritage", "noun", ["Mevlana Türbesi her yıl milyonlarca ziyaretçi ağırlar.", "The Mevlana Mausoleum hosts millions of visitors every year.", "يستقبل ضريح مولانا ملايين الزوّار كل عام."], N("From Arabic تربة.", "من العربية «تربة».", "Arapça kökenli.")),
  c("tekke", "tekke", "dervish lodge", "تكيّة", "🏚️", "heritage", "noun", ["Eski tekke bugün müze olarak kullanılıyor.", "The old dervish lodge is used as a museum today.", "تُستخدم التكيّة القديمة اليوم متحفًا."]),
  c("etli-ekmek", "etli ekmek", "Konya’s long meat flatbread", "خبز باللحم (قونيوي)", "🫓", "food", "noun", ["Konya'ya gidip etli ekmek yemeyen pişman olur.", "Whoever goes to Konya and doesn’t eat etli ekmek regrets it.", "من يذهب إلى قونية ولا يأكل الخبز باللحم يندم."]),
  c("ziyaretci", "ziyaretçi", "visitor", "زائر", "🧳", "travel", "noun", ["Müze ziyaretçilerle doluydu.", "The museum was full of visitors.", "كان المتحف مليئًا بالزوّار."]),
  c("huzur", "huzur", "peace of mind, serenity", "سكينة / طمأنينة", "🕊️", "feelings", "noun", ["Bu avluda insan huzur buluyor.", "In this courtyard one finds peace.", "في هذا الفناء يجد الإنسان السكينة."], N("From Arabic حضور.", "من العربية «حضور».", "Arapça kökenli.")),

  /* ── Academic Turkish (Mardin · lesson 4) ── */
  c("arastirma", "araştırma", "research, study", "بحث / دراسة", "🔬", "academic", "noun", ["Bu araştırma beş yıl sürdü.", "This research lasted five years.", "استغرق هذا البحث خمس سنوات."]),
  c("bulgu", "bulgu", "finding (research result)", "نتيجة بحثية", "📌", "academic", "noun", ["Araştırmanın bulguları şaşırtıcıydı.", "The study’s findings were surprising.", "كانت نتائج الدراسة مفاجئة."]),
  c("varsayim", "varsayım", "hypothesis, assumption", "فرضية", "❓", "academic", "noun", ["Bu varsayım henüz kanıtlanmadı.", "This hypothesis hasn’t been proven yet.", "لم تُثبَت هذه الفرضية بعد."]),
  c("veri", "veri", "data", "بيانات", "💾", "academic", "noun", ["Veriler 2020-2024 yıllarına aittir.", "The data cover 2020–2024.", "تعود البيانات إلى السنوات 2020-2024."]),
  c("kaynakca", "kaynakça", "bibliography", "قائمة المراجع", "📚", "academic", "noun", ["Kaynakçayı makalenin sonuna ekleyin.", "Add the bibliography at the end of the article.", "أضيفوا قائمة المراجع في نهاية المقال."]),
  c("makale", "makale", "article (academic / newspaper)", "مقالة", "📄", "academic", "noun", ["Hocam makalemi bir dergide yayımladı.", "My professor published my article in a journal.", "نشر أستاذي مقالتي في مجلة."], N("From Arabic مقالة.", "من العربية «مقالة».", "Arapça kökenli.")),
  c("tez", "tez", "thesis", "أطروحة", "🎓", "academic", "noun", ["Yüksek lisans tezimi Mardin'in mimarisi üzerine yazdım.", "I wrote my master’s thesis on Mardin’s architecture.", "كتبت أطروحة الماجستير عن عمارة ماردين."]),
  c("ele-almak", "ele almak", "to deal with, address (a topic)", "يتناول", "✋", "academic", "phrase", ["Bu bölümde göç konusu ele alınmaktadır.", "This chapter deals with the topic of migration.", "يتناول هذا الفصل موضوع الهجرة."]),
  c("soz-konusu", "söz konusu", "the … in question; at issue", "المذكور / المعنيّ", "🗂️", "academic", "phrase", ["Söz konusu bina 12. yüzyıla aittir.", "The building in question dates from the 12th century.", "يعود المبنى المذكور إلى القرن الثاني عشر."]),
  c("acisindan", "açısından", "in terms of, from the point of view of", "من حيث / من منظور", "📐", "academic", "phrase", ["Ekonomik açıdan bu proje çok önemlidir.", "In economic terms this project is very important.", "من الناحية الاقتصادية هذا المشروع مهمّ جدًّا."]),

  /* ── Describing data (lesson 5) ── */
  c("oran", "oran", "rate, ratio, proportion", "نسبة / معدّل", "➗", "academic", "noun", ["İşsizlik oranı yüzde onda kaldı.", "The unemployment rate stayed at ten percent.", "بقي معدّل البطالة عند عشرة في المئة."]),
  c("grafik", "grafik", "graph, chart", "رسم بياني", "📈", "academic", "noun", ["Grafikte son beş yılın verileri görülüyor.", "The graph shows the data for the last five years.", "يُظهر الرسم البياني بيانات السنوات الخمس الأخيرة."]),
  c("ortalama", "ortalama", "average", "متوسّط", "⚖️", "academic", "noun", ["Ortalama sıcaklık iki derece arttı.", "The average temperature rose by two degrees.", "ارتفع متوسّط الحرارة درجتين."]),
  c("iki-kati", "iki katı", "twice as much, double", "ضِعف", "✖️", "numbers", "phrase", ["Turist sayısı on yılda iki katına çıktı.", "The number of tourists doubled in ten years.", "تضاعف عدد السيّاح خلال عشر سنوات."]),
  c("nufus", "nüfus", "population", "السكّان / عدد السكّان", "👥", "society", "noun", ["Mardin'in nüfusu yaklaşık 900 bindir.", "Mardin’s population is about 900,000.", "يبلغ عدد سكّان ماردين نحو 900 ألف."], N("From Arabic نفوس.", "من العربية «نفوس».", "Arapça kökenli.")),
  c("istatistik", "istatistik", "statistics", "إحصاء", "🔢", "academic", "noun", ["Resmî istatistiklere göre göç azaldı.", "According to official statistics, migration decreased.", "وفقًا للإحصاءات الرسمية انخفضت الهجرة."]),
  c("zirve", "zirve", "peak, summit", "ذروة / قمّة", "⛰️", "academic", "noun", ["Satışlar ağustosta zirveye ulaştı.", "Sales reached their peak in August.", "بلغت المبيعات ذروتها في آب."]),
  c("belirgin", "belirgin", "marked, noticeable", "ملحوظ / واضح", "🔎", "academic", "adj", ["Kadın çalışanların sayısında belirgin bir artış var.", "There is a marked increase in the number of women employees.", "هناك ارتفاع ملحوظ في عدد الموظّفات."]),
  c("karsilastirmak", "karşılaştırmak", "to compare", "يقارن", "🆚", "academic", "verb", ["İki şehri ekonomik açıdan karşılaştıralım.", "Let’s compare the two cities in economic terms.", "لنقارن بين المدينتين من الناحية الاقتصادية."]),
  c("egilim", "eğilim", "trend, tendency", "اتّجاه / نزعة", "↗️", "academic", "noun", ["Genel eğilim büyük şehirlere göç yönünde.", "The general trend is towards migration to big cities.", "الاتّجاه العام نحو الهجرة إلى المدن الكبرى."]),

  /* ── Nominalization & Mardin (lesson 6) ── */
  c("kavram", "kavram", "concept", "مفهوم", "💡", "academic", "noun", ["“Hoşgörü” kavramı bu şehirde yaşıyor.", "The concept of “tolerance” lives in this city.", "مفهوم «التسامح» حيّ في هذه المدينة."]),
  c("surec", "süreç", "process", "عملية / مسار", "🔄", "academic", "noun", ["Dil öğrenmek uzun bir süreçtir.", "Learning a language is a long process.", "تعلّم اللغة عملية طويلة."]),
  c("gelisim", "gelişim", "development (growth)", "نموّ / تطوّر", "🌱", "academic", "noun", ["Çocuğun dil gelişimi üç yaşında hızlanır.", "A child’s language development speeds up at age three.", "يتسارع النموّ اللغوي للطفل في الثالثة."]),
  c("anlayis", "anlayış", "understanding; mentality", "فهم / ذهنية", "🤝", "academic", "noun", ["Farklı kültürler arasında anlayış önemlidir.", "Understanding between different cultures is important.", "التفاهم بين الثقافات المختلفة مهمّ."]),
  c("yaklasim", "yaklaşım", "approach", "مقاربة / نهج", "🧭", "academic", "noun", ["Bu yaklaşım öğrenciyi merkeze alır.", "This approach puts the learner at the centre.", "تضع هذه المقاربة المتعلّم في المركز."]),
  c("farkindalik", "farkındalık", "awareness", "وعي", "👁️", "academic", "noun", ["Çevre konusunda farkındalık artıyor.", "Awareness about the environment is growing.", "الوعي بقضايا البيئة يزداد."]),
  c("onem", "önem", "importance", "أهمية", "❗", "academic", "noun", ["Bu konunun önemini herkes biliyor.", "Everyone knows the importance of this topic.", "الجميع يعرف أهمية هذا الموضوع."]),
  c("gereklilik", "gereklilik", "necessity", "ضرورة", "📏", "academic", "noun", ["Yabancı dil bilmek artık bir gerekliliktir.", "Knowing a foreign language is now a necessity.", "معرفة لغة أجنبية صارت ضرورة."]),
  c("telkari", "telkari", "silver filigree", "التلكاري (الصياغة الفضّية المخرّمة)", "🪡", "arts", "noun", ["Mardin'de telkari ustaları gümüşü ince tel hâline getirir.", "In Mardin filigree masters turn silver into fine wire.", "في ماردين يحوّل صنّاع التلكاري الفضّة إلى أسلاك رفيعة."]),
  c("suryani", "Süryani", "Syriac (Christian community)", "سرياني", "⛪", "heritage", "noun", ["Deyrulzafaran, Süryanilerin tarihî manastırıdır.", "Deyrulzafaran is the historic monastery of the Syriacs.", "دير الزعفران هو الدير التاريخي للسريان."]),

  /* ── Business correspondence (Edirne · lesson 7) ── */
  c("sayin", "Sayın", "Dear (formal address)", "حضرة / السيّد المحترم", "✉️", "business", "phrase", ["Sayın Yılmaz, toplantı notlarını ekte bulabilirsiniz.", "Dear Mr Yılmaz, you can find the meeting notes attached.", "حضرة السيّد يلماز، تجدون ملاحظات الاجتماع في المرفق."]),
  c("saygilarimla", "Saygılarımla", "Yours sincerely / Kind regards", "مع خالص الاحترام", "🖋️", "business", "phrase", ["Bilgilerinize sunarım. Saygılarımla.", "Submitted for your information. Kind regards.", "أعرض ذلك لعلمكم. مع خالص الاحترام."]),
  c("ekte", "ekte", "attached (in the attachment)", "في المرفق", "📎", "business", "phrase", ["Fatura ekte gönderilmiştir.", "The invoice has been sent as an attachment.", "أُرسلت الفاتورة في المرفق."]),
  c("sozlesme", "sözleşme", "contract", "عقد", "📑", "business", "noun", ["Sözleşmeyi imzalamadan önce dikkatle okuyun.", "Read the contract carefully before signing.", "اقرؤوا العقد بعناية قبل التوقيع."]),
  c("teklif", "teklif", "offer, proposal, quote", "عرض / اقتراح", "💼", "business", "noun", ["Firma bize uygun bir fiyat teklifi verdi.", "The firm gave us a reasonable price quote.", "قدّمت لنا الشركة عرض سعر مناسبًا."], N("From Arabic تكليف.", "من العربية «تكليف».", "Arapça kökenli.")),
  c("bilgilerinize", "bilgilerinize sunarım", "submitted for your information", "أعرض ذلك لعلمكم", "ℹ️", "business", "phrase", ["Toplantı tarihi değişmiştir; bilgilerinize sunarım.", "The meeting date has changed; for your information.", "تغيّر موعد الاجتماع؛ أعرض ذلك لعلمكم."]),
  c("talep", "talep", "request, demand", "طلب", "🙋", "business", "noun", ["Talebiniz en kısa sürede değerlendirilecektir.", "Your request will be evaluated as soon as possible.", "سيُنظر في طلبكم في أقرب وقت."], N("From Arabic طلب.", "من العربية «طلب».", "Arapça kökenli.")),
  c("onay", "onay", "approval, confirmation", "موافقة / تأكيد", "👍", "business", "noun", ["Müdürün onayı olmadan ödeme yapılamaz.", "No payment can be made without the manager’s approval.", "لا يمكن الدفع دون موافقة المدير."]),
  c("butce", "bütçe", "budget", "ميزانية", "💰", "business", "noun", ["Bu yılki bütçemiz geçen yıldan düşük.", "This year’s budget is lower than last year’s.", "ميزانيتنا هذا العام أقلّ من العام الماضي."]),
  c("tedarikci", "tedarikçi", "supplier", "مورِّد", "🚚", "business", "noun", ["Yeni bir tedarikçiyle anlaştık.", "We made a deal with a new supplier.", "اتّفقنا مع مورِّد جديد."]),

  /* ── Emphasis & Edirne (lesson 8) ── */
  c("masmavi", "masmavi", "deep blue, bright blue", "أزرق تمامًا", "🔵", "colors", "adj", ["Gökyüzü masmaviydi.", "The sky was deep blue.", "كانت السماء زرقاء صافية."]),
  c("bembeyaz", "bembeyaz", "snow-white", "أبيض ناصع", "⚪", "colors", "adj", ["Selimiye'nin avlusu bembeyaz karla örtülmüştü.", "The Selimiye courtyard was covered in snow-white snow.", "كان فناء السليمية مغطّى بثلج أبيض ناصع."]),
  c("kipkirmizi", "kıpkırmızı", "bright red", "أحمر قانٍ", "🔴", "colors", "adj", ["Utancından yüzü kıpkırmızı oldu.", "His face went bright red with embarrassment.", "احمرّ وجهه خجلًا."]),
  c("yapayalniz", "yapayalnız", "all alone", "وحيد تمامًا", "🧍", "feelings", "adj", ["Bayramda yapayalnız kaldım.", "I was left all alone on the holiday.", "بقيت وحيدًا تمامًا في العيد."]),
  c("tertemiz", "tertemiz", "spotless, perfectly clean", "نظيف تمامًا", "✨", "adjectives", "adj", ["Ev tertemiz olmuş, eline sağlık!", "The house is spotless — well done!", "صار البيت نظيفًا تمامًا، تسلم يداك!"]),
  c("ta-kendisi", "ta kendisi", "the very same, himself in person", "هو بعينه", "🎯", "academic", "phrase", ["Kapıyı açan, ünlü şairin ta kendisiydi.", "The one who opened the door was the famous poet himself.", "الذي فتح الباب كان الشاعر المشهور بعينه."]),
  c("hem-de-nasil", "hem de nasıl", "and how!", "وأيّما…!", "💥", "idioms", "phrase", ["Beğendin mi? — Hem de nasıl!", "Did you like it? — And how!", "هل أعجبك؟ — وأيّما إعجاب!"]),
  c("yagli-gures", "yağlı güreş", "oil wrestling", "المصارعة الزيتية", "🤼", "heritage", "noun", ["Kırkpınar yağlı güreşleri 1346'dan beri yapılıyor.", "The Kırkpınar oil wrestling has been held since 1346.", "تُقام مصارعة كيرك بينار الزيتية منذ عام 1346."]),
  c("pehlivan", "pehlivan", "wrestler (traditional); champion", "مصارع / بطل", "💪", "heritage", "noun", ["Başpehlivan altın kemeri kazandı.", "The chief wrestler won the golden belt.", "فاز كبير المصارعين بالحزام الذهبي."]),
  c("ciger", "ciğer", "liver", "كبد", "🍢", "food", "noun", ["Edirne'nin tava ciğeri çok meşhurdur.", "Edirne’s fried liver is very famous.", "كبد أدرنة المقلي مشهور جدًّا."]),

  /* ── Modality & Edirne (lesson 9) ── */
  c("olasilik", "olasılık", "probability, possibility", "احتمال", "🎲", "academic", "noun", ["Yağmur yağma olasılığı yüzde yetmiş.", "The probability of rain is seventy percent.", "احتمال هطول المطر سبعون في المئة."]),
  c("muhtemel", "muhtemel", "probable, likely", "محتمل", "🤔", "academic", "adj", ["Toplantının ertelenmesi muhtemel.", "It is likely that the meeting will be postponed.", "من المحتمل أن يُؤجَّل الاجتماع."], N("From Arabic محتمل.", "من العربية «محتمل».", "Arapça kökenli.")),
  c("uzere", "üzere", "about to; on condition that; in order to", "على وشك / على أن", "⏱️", "academic", "phrase", ["Tren kalkmak üzere, acele et!", "The train is about to leave, hurry!", "القطار على وشك الانطلاق، أسرع!"]),
  c("zorunlu", "zorunlu", "compulsory, obligatory", "إلزامي", "📛", "society", "adj", ["Bu derse katılım zorunludur.", "Attendance at this class is compulsory.", "حضور هذا الدرس إلزامي."]),
  c("serbest", "serbest", "free, permitted; freelance", "حرّ / مسموح", "🆓", "society", "adj", ["Müzeye giriş öğrencilere serbest.", "Entry to the museum is free for students.", "الدخول إلى المتحف مسموح للطلاب مجانًا."]),
  c("yetki", "yetki", "authority, power (to decide)", "صلاحية", "🔑", "business", "noun", ["Bu kararı vermeye yetkim yok.", "I don’t have the authority to make this decision.", "ليست لديّ صلاحية اتّخاذ هذا القرار."]),
  c("selimiye", "Selimiye Camii", "the Selimiye Mosque", "جامع السليمية", "🕌", "heritage", "noun", ["Mimar Sinan, Selimiye için “ustalık eserim” demiştir.", "Mimar Sinan called the Selimiye “my masterpiece”.", "قال المعمار سنان عن السليمية: «تحفتي»."]),
  c("mimar", "mimar", "architect", "معماري / مهندس معماري", "📐", "work", "noun", ["Mimar Sinan yüzlerce eser bırakmıştır.", "Mimar Sinan left hundreds of works.", "ترك المعمار سنان مئات الأعمال."], N("From Arabic معمار.", "من العربية «معمار».", "Arapça kökenli.")),
  c("kubbe", "kubbe", "dome", "قبّة", "🛕", "heritage", "noun", ["Selimiye'nin kubbesi otuz bir metreden geniştir.", "The Selimiye’s dome is wider than thirty-one metres.", "قبّة السليمية أعرض من واحد وثلاثين مترًا."], N("From Arabic قبّة.", "من العربية «قبّة».", "Arapça kökenli.")),
  c("ihtimal-dahilinde", "ihtimal dahilinde", "within the realm of possibility", "في حدود الممكن", "🌫️", "academic", "phrase", ["Fiyatların düşmesi ihtimal dahilinde.", "A fall in prices is within the realm of possibility.", "انخفاض الأسعار في حدود الممكن."]),

  /* ── Literary narrative (Çanakkale · lesson 10) ── */
  c("roman", "roman", "novel", "رواية", "📖", "arts", "noun", ["Bu roman Çanakkale Savaşı'nı anlatıyor.", "This novel tells of the Gallipoli campaign.", "تروي هذه الرواية معركة جناق قلعة."]),
  c("anlatici", "anlatıcı", "narrator", "الراوي", "🗣️", "arts", "noun", ["Romanın anlatıcısı yaşlı bir askerdir.", "The novel’s narrator is an old soldier.", "راوي الرواية جنديّ عجوز."]),
  c("kahraman", "kahraman", "hero; main character", "بطل", "🦸", "arts", "noun", ["Hikâyenin kahramanı on yedi yaşında bir çocuk.", "The hero of the story is a seventeen-year-old boy.", "بطل القصة فتى في السابعة عشرة."]),
  c("olay-orgusu", "olay örgüsü", "plot", "الحبكة", "🧵", "arts", "noun", ["Olay örgüsü çok sürükleyici.", "The plot is very gripping.", "الحبكة مشوّقة جدًّا."]),
  c("siper", "siper", "trench", "خندق", "🪖", "heritage", "noun", ["Askerler siperlerde aylarca bekledi.", "The soldiers waited for months in the trenches.", "انتظر الجنود شهورًا في الخنادق."]),
  c("destan", "destan", "epic", "ملحمة", "⚔️", "arts", "noun", ["Çanakkale bir destan olarak anlatılır.", "Çanakkale is told as an epic.", "تُروى جناق قلعة كملحمة."]),
  c("anit", "anıt", "monument, memorial", "نُصب تذكاري", "🗿", "heritage", "noun", ["Şehitler Anıtı Gelibolu Yarımadası'ndadır.", "The Martyrs’ Memorial is on the Gallipoli Peninsula.", "يقع نُصب الشهداء في شبه جزيرة غاليبولي."]),
  c("truva", "Truva", "Troy", "طروادة", "🐴", "heritage", "noun", ["Truva Atı'nın bir kopyası Çanakkale sahilinde duruyor.", "A copy of the Trojan Horse stands on the Çanakkale seafront.", "تقف نسخة من حصان طروادة على شاطئ جناق قلعة."]),
  c("sessizlik", "sessizlik", "silence", "صمت", "🤫", "feelings", "noun", ["Mezarlıkta derin bir sessizlik vardı.", "There was a deep silence in the cemetery.", "كان في المقبرة صمت عميق."]),
  c("hasret", "hasret", "longing, yearning", "شوق / حنين", "💌", "feelings", "noun", ["Asker mektubunda annesine hasretini yazdı.", "In his letter the soldier wrote of his longing for his mother.", "كتب الجندي في رسالته عن شوقه إلى أمّه."], N("From Arabic حسرة — but in Turkish it means longing.", "من العربية «حسرة» لكنها في التركية تعني الشوق.", "Arapça حسرة; Türkçede özlem.")),

  /* ── Register (lesson 11) ── */
  c("kanka", "kanka", "mate, bro (slang)", "صاحبي / يا صاحب (عامّية)", "🤙", "people", "noun", ["Naber kanka, ne yapıyorsun?", "What's up bro, what are you doing?", "شو الأخبار يا صاحبي، ماذا تفعل؟"], N("Very informal — only with close friends.", "عامّية جدًّا — مع الأصدقاء المقرّبين فقط.", "Argo, samimi.")),
  c("zahmet", "zahmet", "trouble, bother", "عناء / إزعاج", "🙇", "greetings", "noun", ["Zahmet olmazsa pencereyi açar mısınız?", "If it’s no trouble, could you open the window?", "إن لم يكن في ذلك إزعاج، هل تفتحون النافذة؟"], N("From Arabic زحمة.", "من العربية «زحمة».", "Arapça kökenli.")),
  c("arz-etmek", "arz etmek", "to present, submit (very formal)", "يعرض / يقدّم (رسمي جدًّا)", "📨", "business", "phrase", ["Gereğini arz ederim.", "I respectfully submit this for necessary action.", "أعرض ذلك لاتّخاذ اللازم."], N("From Arabic عرض.", "من العربية «عرض».", "Resmî yazışma.")),
  c("buyurmak", "buyurmak", "to deign to (honorific “to say / come / do”)", "يتفضّل", "🎩", "greetings", "verb", ["Hocam ne buyurdunuz?", "Sir, what did you say? (very polite)", "ماذا تفضّلتم يا أستاذ؟"]),
  c("hitap", "hitap", "form of address", "مخاطبة / صيغة النداء", "📢", "society", "noun", ["Türkçede hitap şekilleri çok önemlidir.", "Forms of address are very important in Turkish.", "صيغ المخاطبة مهمّة جدًّا في التركية."], N("From Arabic خطاب.", "من العربية «خطاب».", "Arapça kökenli.")),
  c("argo", "argo", "slang", "عامّية سوقية / لغة الشارع", "🛹", "society", "noun", ["Gençlerin argosunu anlamak zor.", "It’s hard to understand young people’s slang.", "من الصعب فهم عامّية الشباب."]),
  c("uslup", "üslup", "style (of speaking / writing)", "أسلوب", "🎨", "arts", "noun", ["Yazarın üslubu çok sade.", "The author’s style is very plain.", "أسلوب الكاتب بسيط جدًّا."], N("From Arabic أسلوب.", "من العربية «أسلوب».", "Arapça kökenli.")),
  c("nezaket", "nezaket", "courtesy, politeness", "لباقة / أدب", "🌷", "society", "noun", ["Nezaket hiçbir şeye mal olmaz.", "Courtesy costs nothing.", "اللباقة لا تكلّف شيئًا."], N("From Arabic نزاكة (delicacy).", "من العربية «نزاكة».", "Arapça kökenli.")),
  c("samimi", "samimi", "sincere; close, informal", "صادق / ودود", "🫶", "feelings", "adj", ["Çok samimi bir ortam vardı.", "There was a very warm, informal atmosphere.", "كان الجوّ ودودًا جدًّا."], N("From Arabic صميمي.", "من العربية «صميمي».", "Arapça kökenli.")),
  c("resmiyet", "resmiyet", "formality", "رسمية", "👔", "society", "noun", ["Aramızda resmiyete gerek yok, sen de.", "No need for formality between us — say sen.", "لا داعي للرسميات بيننا، خاطبني بـ sen."]),

  /* ── Essay writing (lesson 12) ── */
  c("deneme", "deneme", "essay; attempt", "مقالة أدبية / محاولة", "✍️", "academic", "noun", ["Bu hafta bir deneme yazmamız gerekiyor.", "We need to write an essay this week.", "يجب أن نكتب مقالة هذا الأسبوع."]),
  c("paragraf", "paragraf", "paragraph", "فقرة", "¶", "academic", "noun", ["Her paragraf tek bir fikri anlatmalı.", "Each paragraph should express a single idea.", "يجب أن تعبّر كل فقرة عن فكرة واحدة."]),
  c("tez-cumlesi", "tez cümlesi", "thesis statement", "جملة الأطروحة", "🎯", "academic", "noun", ["Tez cümlesi giriş paragrafının sonunda gelir.", "The thesis statement comes at the end of the introduction.", "تأتي جملة الأطروحة في نهاية فقرة المقدّمة."]),
  c("karsi-gorus", "karşı görüş", "counter-argument, opposing view", "الرأي المخالف", "🔁", "academic", "noun", ["İyi bir deneme karşı görüşe de yer verir.", "A good essay also gives space to the opposing view.", "المقالة الجيدة تفسح مجالًا للرأي المخالف أيضًا."]),
  c("deginmek", "değinmek", "to touch on, mention briefly", "يتطرّق إلى", "👉", "academic", "verb", ["Yazar bu konuya kısaca değiniyor.", "The author briefly touches on this topic.", "يتطرّق الكاتب إلى هذا الموضوع باختصار."]),
  c("vurgulamak", "vurgulamak", "to emphasise, stress", "يؤكّد / يشدّد", "🖍️", "academic", "verb", ["Rapor eğitimin önemini vurguluyor.", "The report emphasises the importance of education.", "يشدّد التقرير على أهمية التعليم."]),
  c("tartismali", "tartışmalı", "controversial, disputed", "مثير للجدل", "🌶️", "academic", "adj", ["Bu konu toplumda hâlâ tartışmalı.", "This topic is still controversial in society.", "لا يزال هذا الموضوع مثيرًا للجدل في المجتمع."]),
  c("ikna-etmek", "ikna etmek", "to persuade, convince", "يُقنع", "🎤", "academic", "phrase", ["Beni ikna etmek için güçlü kanıtlar lazım.", "You need strong evidence to convince me.", "تحتاج إلى أدلّة قوية لتقنعني."], N("From Arabic إقناع.", "من العربية «إقناع».", "Arapça kökenli.")),
  c("ozgun", "özgün", "original", "أصيل / مبتكر", "🌟", "academic", "adj", ["Özgün bir fikirle başla.", "Start with an original idea.", "ابدأ بفكرة مبتكرة."]),
  c("elestiri", "eleştiri", "criticism, critique", "نقد", "🧐", "academic", "noun", ["Yapıcı eleştiri herkese faydalıdır.", "Constructive criticism benefits everyone.", "النقد البنّاء مفيد للجميع."]),
];
