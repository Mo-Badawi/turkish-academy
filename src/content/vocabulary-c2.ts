/**
 * C2 vocabulary: Ottoman heritage & loanwords, Arabic–Turkish false friends,
 * legal language, humour, colloquial speech, pragmatics, dialects, advanced
 * morphology, media rhetoric, poetry, stylistics and integrated skills.
 * Units: Topkapı (Istanbul), Akşehir, Kars, Galata (Istanbul).
 */
import type { L10n, TopicId, VocabItem } from "./types";
import { type Ex, v } from "./vocab-helpers";

const c = (id: string, tr: string, en: string, ar: string, emoji: string, topic: TopicId, pos: VocabItem["pos"], ex?: Ex, note?: L10n) =>
  v(id, tr, en, ar, emoji, topic, pos, ex, { level: "C2", note });

const N = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });

export const VOCAB_C2: VocabItem[] = [
  /* ── Ottoman heritage & loanwords (Topkapı · lesson 1) ── */
  c("osmanlica", "Osmanlıca", "Ottoman Turkish", "التركية العثمانية", "📜", "heritage", "noun", ["Osmanlıca Arap harfleriyle yazılırdı.", "Ottoman Turkish used to be written in Arabic letters.", "كانت التركية العثمانية تُكتب بالحروف العربية."]),
  c("izafet", "izafet", "Persian-style noun linking (-ı)", "الإضافة الفارسية", "🔗", "heritage", "noun", ["“Bab-ı Âli” bir izafet örneğidir.", "“Bab-ı Ali” is an example of izafet.", "«باب عالي» مثال على الإضافة الفارسية."], N("Persian construction: Dâr-ı Saadet = House of Felicity.", "تركيب فارسي: Dâr-ı Saadet = دار السعادة.", "Farsça tamlama.")),
  c("divan", "divan", "imperial council", "الديوان", "🏛️", "heritage", "noun", ["Divan, vezirlerin toplandığı yerdi.", "The Divan was where the viziers met.", "كان الديوان مكان اجتماع الوزراء."]),
  c("harem", "harem", "harem (private quarters)", "الحرم / الحريم", "🚪", "heritage", "noun", ["Harem, sarayın en gizli bölümüydü.", "The harem was the most private part of the palace.", "كان الحرم أكثر أجزاء القصر خصوصية."]),
  c("padisah", "padişah", "sultan, emperor", "السلطان / الپادشاه", "👑", "heritage", "noun", ["Padişah, Topkapı Sarayı'nda yaşardı.", "The sultan lived in Topkapı Palace.", "كان السلطان يعيش في قصر طوب قابي."]),
  c("vezir", "vezir", "vizier, minister", "وزير", "🎩", "heritage", "noun", ["Sadrazam, padişahın baş veziriydi.", "The grand vizier was the sultan's chief minister.", "كان الصدر الأعظم كبير وزراء السلطان."]),
  c("ferman", "ferman", "imperial decree", "فرمان", "📃", "heritage", "noun", ["Padişah yeni bir ferman yayımladı.", "The sultan issued a new decree.", "أصدر السلطان فرمانًا جديدًا."]),
  c("hazine", "hazine", "treasury, treasure", "خزينة / كنز", "💎", "heritage", "noun", ["Kaşıkçı Elması hazine dairesinde sergileniyor.", "The Spoonmaker's Diamond is displayed in the treasury.", "يُعرض «ألماس صانع الملاعق» في جناح الخزينة."]),
  c("kitabe", "kitabe", "inscription", "كتابة منقوشة", "🪧", "heritage", "noun", ["Kapının üstündeki kitabeyi okuyabildin mi?", "Could you read the inscription above the gate?", "هل استطعت قراءة الكتابة المنقوشة فوق البوابة؟"]),
  c("lugat", "lügat", "dictionary (old)", "لُغة / قاموس", "📚", "heritage", "noun", ["Eski metinleri okurken hep lügat kullanırım.", "I always use a dictionary when reading old texts.", "أستعمل القاموس دائمًا حين أقرأ النصوص القديمة."], N("Today usually sözlük.", "اليوم يُقال غالبًا sözlük.", "Bugün: sözlük.")),

  /* ── Arabic–Turkish false friends (lesson 2) ── */
  c("sohbet", "sohbet", "chat, conversation", "دردشة / حديث", "☕", "society", "noun", ["Akşam çay eşliğinde uzun bir sohbet ettik.", "In the evening we had a long chat over tea.", "تحدّثنا مساءً حديثًا طويلًا مع الشاي."], N("Arabic صحبة = companionship; Turkish sohbet = conversation.", "في العربية «صحبة» = الرفقة؛ وفي التركية sohbet = الحديث.", "Arapçada “arkadaşlık”.")),
  c("ihtiyar", "ihtiyar", "old (person)", "مسنّ / عجوز", "👴", "society", "adj", ["Parkta ihtiyar bir adam güvercinleri besliyordu.", "An old man was feeding the pigeons in the park.", "كان رجل مسنّ يطعم الحمام في الحديقة."], N("Arabic اختيار = choice; Turkish ihtiyar = old.", "في العربية «اختيار» = الانتقاء؛ وفي التركية ihtiyar = مسنّ.", "Arapçada “seçim”.")),
  c("sefer", "sefer", "military campaign; trip / time (bu sefer)", "حملة / رحلة / مرّة", "⛵", "society", "noun", ["Bu sefer geç kalmayacağım.", "This time I won't be late.", "هذه المرّة لن أتأخّر."], N("Arabic سفر = travel; Turkish sefer = campaign, trip, or “time” (bu sefer).", "في العربية «سفر» = الرحلة؛ وفي التركية sefer = حملة أو رحلة أو «مرّة».", "bu sefer = bu kez")),
  c("garip", "garip", "strange; poor, lonely", "غريب الأطوار / مسكين", "🤨", "society", "adj", ["Bugün garip bir şey oldu.", "Something strange happened today.", "حدث اليوم شيء غريب."], N("Arabic غريب = stranger/foreign; Turkish garip = odd or pitiable.", "في العربية «غريب» = الأجنبي؛ وفي التركية garip = عجيب أو مسكين.", "yabancı ≠ garip")),
  c("tesaduf", "tesadüf", "coincidence", "صدفة", "🎲", "society", "noun", ["Ne tesadüf! Ben de buradayım.", "What a coincidence! I'm here too.", "يا لها من صدفة! أنا أيضًا هنا."]),
  c("mektep", "mektep", "school (old)", "مدرسة (قديمًا)", "🏫", "heritage", "noun", ["Dedem mektebe Osmanlıca okuyarak başlamış.", "My grandfather started school learning Ottoman.", "بدأ جدّي المدرسة بتعلّم العثمانية."], N("Arabic مكتب = office/desk; Turkish mektep = school.", "في العربية «مكتب» = مكتب العمل؛ وفي التركية mektep = المدرسة.", "Arapçada “ofis”.")),
  c("rezalet", "rezalet", "scandal, disgrace", "فضيحة", "😱", "society", "noun", ["Maçtaki kavga tam bir rezaletti.", "The fight at the match was a complete disgrace.", "كان الشجار في المباراة فضيحة كاملة."], N("Arabic رذالة = vileness; Turkish rezalet = public scandal.", "في العربية «رذالة» = الخسّة؛ وفي التركية rezalet = الفضيحة.", "rezalet = skandal")),
  c("memur", "memur", "civil servant", "موظّف حكومي", "🗂️", "work", "noun", ["Babam otuz yıl devlet memuru olarak çalıştı.", "My father worked as a civil servant for thirty years.", "عمل أبي موظّفًا حكوميًّا ثلاثين عامًا."], N("Arabic مأمور = one who is ordered; Turkish memur = government employee.", "في العربية «مأمور» = مَن يُؤمَر؛ وفي التركية memur = موظّف حكومي.", "devlet memuru")),
  c("hakaret", "hakaret", "insult", "إهانة", "🗯️", "society", "noun", ["Bu sözler bana hakaret gibi geldi.", "These words felt like an insult to me.", "بدت لي هذه الكلمات إهانة."], N("Arabic حقارة = baseness; Turkish hakaret = an insult.", "في العربية «حقارة» = الدناءة؛ وفي التركية hakaret = إهانة.", "hakaret etmek")),
  c("fena", "fena", "bad", "سيّئ", "👎", "society", "adj", ["Fena değil, idare eder.", "Not bad, it'll do.", "ليس سيّئًا، يمشي الحال."], N("Arabic فناء = annihilation; Turkish fena = bad.", "في العربية «فناء» = الزوال؛ وفي التركية fena = سيّئ.", "fena değil = not bad")),

  /* ── Legal language (lesson 3) ── */
  c("mahkeme", "mahkeme", "court", "محكمة", "⚖️", "society", "noun", ["Dava yarın mahkemede görülecek.", "The case will be heard in court tomorrow.", "ستُنظر القضية في المحكمة غدًا."]),
  c("dava", "dava", "lawsuit, case", "دعوى / قضية", "📁", "society", "noun", ["Komşusuna karşı dava açtı.", "He filed a lawsuit against his neighbour.", "رفع دعوى على جاره."]),
  c("sanik", "sanık", "the accused, defendant", "المتّهم", "🧍", "society", "noun", ["Sanık suçlamaları reddetti.", "The defendant denied the charges.", "أنكر المتّهم التهم."]),
  c("tanik", "tanık", "witness", "شاهد", "👁️", "society", "noun", ["Tanık olay yerinde olduğunu söyledi.", "The witness said she was at the scene.", "قال الشاهد إنه كان في مكان الحادث."], N("Also şahit (from Arabic شاهد).", "ويُقال أيضًا şahit (من العربية «شاهد»).", "şahit")),
  c("savci", "savcı", "prosecutor", "المدّعي العام", "🧑‍⚖️", "society", "noun", ["Savcı sanık için hapis cezası istedi.", "The prosecutor asked for a prison sentence for the defendant.", "طالب المدّعي العام بالسجن للمتّهم."]),
  c("hakim", "hâkim", "judge", "قاضٍ", "👨‍⚖️", "society", "noun", ["Hâkim kararını açıkladı.", "The judge announced the verdict.", "أعلن القاضي قراره."], N("hâkim (judge, long â) ≠ hakim (dominant).", "hâkim (القاضي، بألف ممدودة) ≠ hakim (مسيطر).", "hâkim ≠ hakim")),
  c("beraat", "beraat", "acquittal", "براءة", "🕊️", "society", "noun", ["Sanık delil yetersizliğinden beraat etti.", "The defendant was acquitted for lack of evidence.", "بُرّئ المتّهم لعدم كفاية الأدلّة."]),
  c("itiraz", "itiraz", "objection, appeal", "اعتراض", "✋", "society", "noun", ["Avukat karara itiraz etti.", "The lawyer appealed against the decision.", "اعترض المحامي على القرار."]),
  c("hukum", "hüküm", "ruling, judgment, provision", "حُكم", "🔨", "society", "noun", ["Mahkeme hükmünü verdi.", "The court gave its ruling.", "أصدرت المحكمة حكمها."]),
  c("mezkur", "mezkûr", "the aforementioned", "المذكور", "☝️", "society", "adj", ["Mezkûr taşınmaz davacıya aittir.", "The aforementioned property belongs to the plaintiff.", "العقار المذكور ملك للمدّعي."], N("Legal/archaic; in normal writing: söz konusu.", "قانوني / قديم؛ وفي الكتابة العادية: söz konusu.", "söz konusu")),

  /* ── Humour: Nasreddin Hoca (Akşehir · lesson 4) ── */
  c("fikra", "fıkra", "joke, anecdote", "نكتة / نادرة", "😄", "arts", "noun", ["Nasreddin Hoca fıkraları dünyaca ünlüdür.", "Nasreddin Hoca's anecdotes are world-famous.", "نوادر جحا مشهورة في العالم كلّه."]),
  c("nukte", "nükte", "witticism", "نكتة لطيفة / دُعابة", "✨", "arts", "noun", ["Konuşmasını ince nüktelerle süsledi.", "He adorned his speech with subtle witticisms.", "زيّن حديثه بنكات لطيفة."]),
  c("espri", "espri", "joke, wit", "مزحة / ظُرف", "😜", "arts", "noun", ["Espri yapmayı çok sever.", "He loves making jokes.", "يحبّ المزاح كثيرًا."], N("From French esprit.", "من الفرنسية esprit.", "Fransızca kökenli.")),
  c("kavuk", "kavuk", "large turban (traditional)", "عمامة كبيرة", "👳", "heritage", "noun", ["Hoca'nın kavuğu çok büyüktü.", "The Hoca's turban was very big.", "كانت عمامة الخوجة كبيرة جدًّا."]),
  c("esek", "eşek", "donkey", "حمار", "🫏", "nature", "noun", ["Hoca eşeğine ters binmiş.", "The Hoca rode his donkey backwards.", "ركب الخوجة حماره بالمقلوب."], N("Also an insult — careful!", "وهي شتيمة أيضًا — انتبه!", "Hakaret olarak da kullanılır.")),
  c("kazan", "kazan", "cauldron, large pot", "قِدر كبير", "🍲", "objects", "noun", ["Komşusundan bir kazan ödünç almış.", "He borrowed a cauldron from his neighbour.", "استعار قِدرًا كبيرًا من جاره."]),
  c("hazircevap", "hazırcevap", "quick-witted", "حاضر البديهة", "⚡", "arts", "adj", ["Hoca çok hazırcevap bir adamdı.", "The Hoca was a very quick-witted man.", "كان الخوجة رجلًا حاضر البديهة."]),
  c("saf", "saf", "naive; pure", "ساذج / صافٍ", "😇", "society", "adj", ["Saf gibi görünür ama çok akıllıdır.", "He seems naive but he is very clever.", "يبدو ساذجًا لكنه ذكي جدًّا."]),
  c("kurnaz", "kurnaz", "cunning, sly", "ماكر", "🦊", "society", "adj", ["Kurnaz komşu kazanı geri istedi.", "The sly neighbour wanted the cauldron back.", "طلب الجار الماكر استرداد القِدر."]),
  c("gulmece", "gülmece", "humour (as a genre)", "الأدب الساخر / الفكاهة", "🎭", "arts", "noun", ["Aziz Nesin, Türk gülmecesinin ustasıdır.", "Aziz Nesin is the master of Turkish humour writing.", "عزيز نسين سيّد الأدب الساخر التركي."], N("Öztürkçe for mizah.", "الكلمة التركية الخالصة بدل mizah.", "mizah")),

  /* ── Colloquial Turkish (lesson 5) ── */
  c("falan-filan", "falan filan", "and so on, and stuff", "وإلى آخره / وهكذا", "🔁", "society", "phrase", ["Ekmek, peynir, zeytin falan filan aldım.", "I bought bread, cheese, olives and stuff.", "اشتريت خبزًا وجبنًا وزيتونًا وهكذا."]),
  c("valla", "valla", "honestly, I swear (colloquial)", "والله", "🤞", "society", "phrase", ["Valla bilmiyorum.", "Honestly, I don't know.", "والله لا أعرف."], N("From vallahi (والله); very common, not religious in tone.", "من vallahi (والله)؛ شائعة جدًّا وليست بنبرة دينية.", "vallahi")),
  c("yok-artik", "yok artık", "no way!", "معقول؟! / لا يُصدَّق", "😲", "society", "phrase", ["— Piyangoyu kazandım! — Yok artık!", "— I won the lottery! — No way!", "— ربحت اليانصيب! — معقول؟!"]),
  c("hadi-ya", "hadi ya", "really?! / come on!", "حقًّا؟! / هيّا!", "🙄", "society", "phrase", ["Hadi ya, şaka yapıyorsun!", "Come on, you're joking!", "هيّا، أنت تمزح!"]),
  c("bos-ver", "boş ver", "never mind, forget it", "لا تهتمّ / انسَ الأمر", "🤷", "society", "phrase", ["Boş ver, önemli değil.", "Never mind, it's not important.", "انسَ الأمر، ليس مهمًّا."]),
  c("eyvah", "eyvah", "oh no!", "يا ويلي!", "😨", "society", "phrase", ["Eyvah, anahtarı evde unuttum!", "Oh no, I left the key at home!", "يا ويلي، نسيت المفتاح في البيت!"]),
  c("bayagi", "bayağı", "quite, pretty (colloquial)", "كثيرًا / جدًّا (عامّية)", "📈", "society", "adv", ["Film bayağı güzeldi.", "The film was pretty good.", "كان الفيلم جميلًا جدًّا."], N("In formal Turkish bayağı also means “vulgar”.", "في التركية الرسمية تعني bayağı أيضًا «مبتذل».", "bayağı = oldukça / adi")),
  c("acayip", "acayip", "weird; incredibly (colloquial)", "عجيب / للغاية", "🤯", "society", "adj", ["Acayip yorgunum bugün.", "I'm incredibly tired today.", "أنا متعب للغاية اليوم."], N("From Arabic عجائب.", "من العربية «عجائب».", "çok")),
  c("resmen", "resmen", "officially; literally (colloquial)", "رسميًّا / حرفيًّا", "📌", "society", "adv", ["Resmen donuyorum!", "I'm literally freezing!", "أنا أتجمّد حرفيًّا!"]),
  c("sey", "şey", "thing; um… (filler)", "شيء / يعني…", "💭", "society", "noun", ["Şey… nasıl desem… biraz geç kaldım.", "Um… how shall I put it… I'm a bit late.", "يعني… كيف أقول… تأخّرت قليلًا."]),

  /* ── Pragmatics: social formulas (lesson 6) ── */
  c("insallah", "inşallah", "hopefully, God willing", "إن شاء الله", "🤲", "society", "phrase", ["İnşallah yarın hava güzel olur.", "Hopefully the weather will be nice tomorrow.", "إن شاء الله يكون الجو جميلًا غدًا."]),
  c("masallah", "maşallah", "wonderful! (protective praise)", "ما شاء الله", "🧿", "society", "phrase", ["Maşallah, çocuk ne kadar büyümüş!", "Mashallah, how the child has grown!", "ما شاء الله، كم كبر الطفل!"]),
  c("estagfurullah", "estağfurullah", "not at all! (rejecting self-criticism or praise)", "أستغفر الله / العفو", "🙏", "society", "phrase", ["— Sizi rahatsız ettim. — Estağfurullah!", "— I disturbed you. — Not at all!", "— أزعجتك. — العفو!"], N("Turkish use differs from Arabic: it politely rejects an apology or humble remark.", "يختلف استعمالها التركي عن العربي: تُقال لرفض اعتذار أو تواضع بلطف.", "Kibar bir itiraz.")),
  c("eline-saglik", "eline sağlık", "well done (to a cook / maker)", "سلمت يداك", "🍽️", "society", "phrase", ["Yemek harika olmuş, eline sağlık!", "The food is wonderful, well done!", "الطعام رائع، سلمت يداك!"]),
  c("basiniz-sag-olsun", "başınız sağ olsun", "my condolences", "البقاء في حياتك / عظّم الله أجركم", "🖤", "society", "phrase", ["Babanızı kaybettiğinizi duydum, başınız sağ olsun.", "I heard you lost your father; my condolences.", "سمعت بوفاة والدك، عظّم الله أجركم."]),
  c("hayirli-olsun", "hayırlı olsun", "congratulations (on a new thing)", "مبروك / إن شاء الله خير", "🎉", "society", "phrase", ["Yeni işin hayırlı olsun!", "Congratulations on your new job!", "مبروك العمل الجديد!"]),
  c("gecmis-olsun", "geçmiş olsun", "get well soon / sorry for your trouble", "سلامتك / الحمد لله على السلامة", "🩹", "society", "phrase", ["Ameliyat olduğunu duydum, geçmiş olsun.", "I heard you had surgery; get well soon.", "سمعت أنك أجريت عملية، سلامتك."]),
  c("bakariz", "bakarız", "we'll see (often a polite no)", "سنرى (رفض مهذّب غالبًا)", "🤔", "society", "phrase", ["— Yarın gelir misin? — Bakarız.", "— Will you come tomorrow? — We'll see.", "— هل تأتي غدًا؟ — سنرى."], N("Often means “probably not”.", "تعني غالبًا «على الأرجح لا».", "Kibar ret.")),
  c("nazar-degmesin", "nazar değmesin", "touch wood (against the evil eye)", "عين الحسود فيها عود / اللهم بارك", "🧿", "society", "phrase", ["Çok güzel bir evin var, nazar değmesin!", "You have a beautiful house — touch wood!", "عندك بيت جميل، اللهم بارك!"]),
  c("kismet", "kısmet", "fate, destiny", "قسمة / نصيب", "🍀", "society", "noun", ["Kısmetse seneye yine geliriz.", "If fate allows, we'll come again next year.", "إن كان لنا نصيب نأتي ثانيةً العام المقبل."]),

  /* ── Dialects (Kars · lesson 7) ── */
  c("yoresel-agiz", "yöresel ağız", "regional dialect", "لهجة محلّية", "🗣️", "society", "noun", ["Karadeniz'in yöresel ağzı çok renklidir.", "The regional dialect of the Black Sea is very colourful.", "لهجة البحر الأسود المحلّية ملوّنة جدًّا."]),
  c("sive", "şive", "accent", "لكنة", "🎙️", "society", "noun", ["Konuşmasında hafif bir Kars şivesi var.", "There is a slight Kars accent in his speech.", "في كلامه لكنة قارصية خفيفة."]),
  c("lehce", "lehçe", "dialect, related language", "لهجة / لغة شقيقة", "🌍", "society", "noun", ["Azerbaycan Türkçesi bir Türk lehçesidir.", "Azerbaijani is a Turkic dialect/language.", "التركية الأذربيجانية لهجة تركية."], N("Linguists use lehçe for related Turkic languages; ağız for local dialects.", "يستعمل اللغويون lehçe للّغات التركية الشقيقة، وağız للّهجات المحلّية.", "lehçe ≠ ağız")),
  c("yore", "yöre", "region, locality", "منطقة / ناحية", "🗺️", "places", "noun", ["Bu yörenin peyniri çok meşhurdur.", "The cheese of this region is very famous.", "جبن هذه المنطقة مشهور جدًّا."]),
  c("olcunlu-dil", "ölçünlü dil", "standard language", "اللغة المعيارية", "📏", "society", "noun", ["Haberlerde ölçünlü dil kullanılır.", "The standard language is used on the news.", "تُستعمل اللغة المعيارية في الأخبار."], N("Also standart Türkçe / İstanbul Türkçesi.", "ويُقال أيضًا standart Türkçe / İstanbul Türkçesi.", "standart Türkçe")),
  c("asik", "âşık", "folk minstrel; lover", "شاعر شعبي جوّال / عاشق", "🪕", "arts", "noun", ["Kars, âşıklar şehri olarak bilinir.", "Kars is known as the city of minstrels.", "تُعرف قارص بمدينة الشعراء الشعبيين."]),
  c("saz", "saz", "saz, long-necked lute", "الساز (آلة وترية)", "🎸", "arts", "noun", ["Âşık, sazını alıp türküsüne başladı.", "The minstrel took his saz and began his song.", "أخذ الشاعر سازه وبدأ أغنيته."]),
  c("kaz", "kaz", "goose", "إوزّة", "🪿", "food", "noun", ["Kars'ta kışın kaz eti yenir.", "In Kars, goose is eaten in winter.", "في قارص يؤكل لحم الإوزّ شتاءً."]),
  c("kasar", "kaşar", "kashar cheese", "جبنة القشقوان", "🧀", "food", "noun", ["Kars kaşarı her yerde aranır.", "Kars kashar is sought after everywhere.", "قشقوان قارص مطلوب في كل مكان."]),
  c("harabe", "harabe", "ruins", "أطلال / خرائب", "🏚️", "heritage", "noun", ["Ani harabeleri sınırın hemen yanındadır.", "The ruins of Ani are right next to the border.", "تقع أطلال آني بجوار الحدود مباشرة."]),

  /* ── Advanced morphology (lesson 8) ── */
  c("kacinilmaz", "kaçınılmaz", "inevitable", "حتمي / لا مفرّ منه", "🚧", "academic", "adj", ["Değişim kaçınılmazdır.", "Change is inevitable.", "التغيير حتمي."], N("kaç-ın-ıl-maz: escape + reflexive + passive + negative aorist.", "kaç-ın-ıl-maz: يهرب + انعكاسي + مجهول + مضارع عام منفي.", "kaç-ın-ıl-maz")),
  c("vazgecilmez", "vazgeçilmez", "indispensable", "لا غنى عنه", "🔑", "academic", "adj", ["Çay, Türk kahvaltısının vazgeçilmezidir.", "Tea is indispensable to a Turkish breakfast.", "الشاي لا غنى عنه في الفطور التركي."]),
  c("dayanilmaz", "dayanılmaz", "unbearable; irresistible", "لا يُطاق / لا يُقاوَم", "🥵", "academic", "adj", ["Sıcak dayanılmaz hâle geldi.", "The heat became unbearable.", "صار الحرّ لا يُطاق."]),
  c("anlasilmazlik", "anlaşılmazlık", "incomprehensibility", "الغموض / عدم الوضوح", "❓", "academic", "noun", ["Metnin anlaşılmazlığı okuru yoruyor.", "The text's incomprehensibility tires the reader.", "غموض النصّ يُتعب القارئ."]),
  c("surdurulebilir", "sürdürülebilir", "sustainable", "مستدام", "♻️", "academic", "adj", ["Sürdürülebilir turizm doğayı korur.", "Sustainable tourism protects nature.", "السياحة المستدامة تحمي الطبيعة."], N("sür-dür-ül-ebil-ir: continue + causative + passive + ability + aorist.", "sür-dür-ül-ebil-ir: يستمرّ + تعدية + مجهول + قدرة + مضارع عام.", "sür-dür-ül-ebil-ir")),
  c("kisisellestirmek", "kişiselleştirmek", "to personalise", "يُخصّص / يجعله شخصيًّا", "🎨", "academic", "verb", ["Uygulamayı kendine göre kişiselleştirebilirsin.", "You can personalise the app to suit you.", "يمكنك تخصيص التطبيق بحسب حاجتك."]),
  c("olaganustu", "olağanüstü", "extraordinary", "استثنائي", "🌟", "academic", "adj", ["Olağanüstü bir performans sergiledi.", "She gave an extraordinary performance.", "قدّمت أداءً استثنائيًّا."]),
  c("bilirkisi", "bilirkişi", "expert witness", "خبير (قضائي)", "🔬", "society", "noun", ["Mahkeme bir bilirkişi atadı.", "The court appointed an expert witness.", "عيّنت المحكمة خبيرًا."], N("bil-ir + kişi: “the person who knows”.", "bil-ir + kişi: «الشخص الذي يعرف».", "bilir + kişi")),
  c("uyusmazlik", "uyuşmazlık", "dispute, incompatibility", "نزاع / عدم توافق", "⚔️", "society", "noun", ["Taraflar arasındaki uyuşmazlık mahkemeye taşındı.", "The dispute between the parties was taken to court.", "نُقل النزاع بين الطرفين إلى المحكمة."]),
  c("yeniden-yapilandirmak", "yeniden yapılandırmak", "to restructure", "يُعيد الهيكلة", "🏗️", "business", "verb", ["Şirket borçlarını yeniden yapılandırdı.", "The company restructured its debts.", "أعادت الشركة هيكلة ديونها."]),

  /* ── Media rhetoric (lesson 9) ── */
  c("manset", "manşet", "headline", "عنوان رئيسي (مانشيت)", "📰", "media", "noun", ["Gazetenin manşeti çok iddialıydı.", "The paper's headline was very bold.", "كان العنوان الرئيسي للصحيفة جريئًا جدًّا."]),
  c("kose-yazari", "köşe yazarı", "columnist", "كاتب عمود", "✒️", "media", "noun", ["Köşe yazarı hükümeti eleştirdi.", "The columnist criticised the government.", "انتقد كاتب العمود الحكومة."]),
  c("dezenformasyon", "dezenformasyon", "disinformation", "تضليل إعلامي", "🕸️", "media", "noun", ["Sosyal medyada dezenformasyon hızla yayılıyor.", "Disinformation spreads fast on social media.", "ينتشر التضليل بسرعة على وسائل التواصل."]),
  c("tarafli", "taraflı", "biased", "منحاز", "↗️", "media", "adj", ["Bu haber bence çok taraflı.", "I think this report is very biased.", "أرى أن هذا الخبر منحاز جدًّا."]),
  c("tarafsiz", "tarafsız", "impartial, neutral", "محايد", "⚖️", "media", "adj", ["Gazeteci tarafsız olmalıdır.", "A journalist should be impartial.", "يجب أن يكون الصحفي محايدًا."]),
  c("kamuoyu", "kamuoyu", "public opinion", "الرأي العام", "👥", "media", "noun", ["Karar kamuoyunda büyük tepki gördü.", "The decision drew a strong reaction from the public.", "لقي القرار ردّ فعل كبيرًا لدى الرأي العام."]),
  c("algi", "algı", "perception", "تصوّر / إدراك", "🧠", "media", "noun", ["Medya, toplumun algısını şekillendirir.", "The media shapes society's perception.", "يشكّل الإعلام تصوّر المجتمع."], N("algı yönetimi = perception management, spin.", "algı yönetimi = إدارة التصوّرات / التلاعب الإعلامي.", "algı yönetimi")),
  c("soylem", "söylem", "discourse, rhetoric", "خطاب", "📢", "media", "noun", ["Politikacının söylemi giderek sertleşti.", "The politician's rhetoric grew harsher.", "ازداد خطاب السياسي حدّة."]),
  c("ortmece", "örtmece", "euphemism", "تلطيف (لفظي)", "🎀", "media", "noun", ["“Ekonomik dalgalanma” krizin bir örtmecesidir.", "“Economic fluctuation” is a euphemism for the crisis.", "«تقلّب اقتصادي» تلطيف لكلمة الأزمة."]),
  c("abarti", "abartı", "exaggeration", "مبالغة", "🎈", "media", "noun", ["Başlıktaki abartı okuru yanıltıyor.", "The exaggeration in the headline misleads the reader.", "المبالغة في العنوان تضلّل القارئ."]),

  /* ── Poetry (Galata · lesson 10) ── */
  c("dize", "dize", "line of verse", "بيت / سطر شعري", "📝", "arts", "noun", ["Şiirin ilk dizesini ezbere biliyorum.", "I know the first line of the poem by heart.", "أحفظ السطر الأول من القصيدة."], N("Also mısra (from Arabic مصراع).", "ويُقال أيضًا mısra (من العربية «مصراع»).", "mısra")),
  c("uyak", "uyak", "rhyme", "قافية", "🎶", "arts", "noun", ["Halk şiirinde uyak çok önemlidir.", "Rhyme is very important in folk poetry.", "القافية مهمّة جدًّا في الشعر الشعبي."], N("Also kafiye (from Arabic قافية).", "ويُقال أيضًا kafiye (من العربية «قافية»).", "kafiye")),
  c("hece-olcusu", "hece ölçüsü", "syllabic metre", "الوزن المقطعي", "🔢", "arts", "noun", ["Yunus Emre çoğunlukla hece ölçüsünü kullanmıştır.", "Yunus Emre mostly used syllabic metre.", "استخدم يونس أمره الوزن المقطعي غالبًا."]),
  c("aruz", "aruz", "quantitative (Arabic) metre", "العَروض", "📐", "arts", "noun", ["Divan şairleri aruzla yazardı.", "Divan poets wrote in aruz metre.", "كان شعراء الديوان ينظمون على العروض."]),
  c("tasavvuf", "tasavvuf", "Sufism", "التصوّف", "🌀", "arts", "noun", ["Yunus Emre'nin şiirleri tasavvufla doludur.", "Yunus Emre's poems are full of Sufism.", "قصائد يونس أمره مليئة بالتصوّف."]),
  c("ilahi", "ilahi", "hymn", "إنشاد ديني / ترنيمة", "🎼", "arts", "noun", ["Tekkede ilahiler okunurdu.", "Hymns used to be sung in the lodge.", "كانت الأناشيد الدينية تُنشد في التكية."]),
  c("mecaz", "mecaz", "figurative sense, metaphor", "مجاز", "🌈", "arts", "noun", ["Bu kelime burada mecaz anlamda kullanılmış.", "This word is used figuratively here.", "استُعملت هذه الكلمة هنا بمعنى مجازي."]),
  c("imge", "imge", "image (poetic)", "صورة شعرية", "🖼️", "arts", "noun", ["Şair, deniz imgesini sıkça kullanır.", "The poet often uses the image of the sea.", "يستعمل الشاعر صورة البحر كثيرًا."]),
  c("ozan", "ozan", "poet, bard", "شاعر / منشد", "🎤", "arts", "noun", ["Halk ozanları köy köy dolaşırdı.", "Folk bards used to travel from village to village.", "كان الشعراء الشعبيون يتنقّلون من قرية إلى قرية."]),
  c("divan-siiri", "divan şiiri", "Ottoman court poetry", "شعر الديوان", "🖋️", "arts", "noun", ["Divan şiiri Arapça ve Farsça kelimelerle doludur.", "Divan poetry is full of Arabic and Persian words.", "شعر الديوان مليء بالكلمات العربية والفارسية."]),

  /* ── Stylistics (lesson 11) ── */
  c("devrik-cumle", "devrik cümle", "inverted sentence", "جملة مقلوبة الترتيب", "🔄", "arts", "noun", ["“Gel gör beni aşk neyledi” devrik bir cümledir.", "“Come see what love has done to me” is an inverted sentence.", "«تعالَ وانظر ماذا فعل بي العشق» جملة مقلوبة الترتيب."]),
  c("es-anlamli", "eş anlamlı", "synonymous; synonym", "مرادف", "🟰", "academic", "adj", ["“Sorun” ve “mesele” eş anlamlıdır.", "“Sorun” and “mesele” are synonyms.", "«sorun» و«mesele» مترادفتان."]),
  c("ozturkce", "Öztürkçe", "pure Turkish (purist vocabulary)", "التركية الخالصة", "🌱", "academic", "noun", ["“Olanak” Öztürkçe, “imkân” Arapça kökenlidir.", "“Olanak” is pure Turkish; “imkân” is of Arabic origin.", "«olanak» تركية خالصة و«imkân» عربية الأصل."]),
  c("anlatim-bozuklugu", "anlatım bozukluğu", "faulty expression, stylistic error", "خلل في التعبير", "🩹", "academic", "noun", ["“Geri iade etmek” bir anlatım bozukluğudur.", "“Give back back” is a faulty expression.", "«يُعيد مرّة أخرى للخلف» خلل في التعبير."]),
  c("akici", "akıcı", "fluent, flowing", "سلس / طليق", "🌊", "academic", "adj", ["Yazarın üslubu çok akıcı.", "The author's style is very fluent.", "أسلوب الكاتب سلس جدًّا."]),
  c("yalin", "yalın", "plain, simple (style)", "بسيط / بلا تكلّف", "⚪", "academic", "adj", ["Yalın bir dille yazmayı tercih ediyor.", "She prefers to write in plain language.", "تفضّل الكتابة بلغة بسيطة."]),
  c("agdali", "ağdalı", "ornate, heavy (style)", "متكلّف / مُثقَل", "🍯", "academic", "adj", ["Ağdalı bir üslup okuru yorar.", "An ornate style tires the reader.", "الأسلوب المتكلّف يُتعب القارئ."]),
  c("baglam", "bağlam", "context", "سياق", "🧩", "academic", "noun", ["Kelimenin anlamı bağlama göre değişir.", "The word's meaning changes with context.", "يتغيّر معنى الكلمة بحسب السياق."]),
  c("cagrisim", "çağrışım", "connotation, association", "إيحاء / تداعٍ", "💫", "academic", "noun", ["“Ev” kelimesi bende sıcak çağrışımlar uyandırır.", "The word “home” has warm connotations for me.", "كلمة «بيت» توحي لي بمعانٍ دافئة."]),
  c("sozcuk-secimi", "sözcük seçimi", "word choice", "اختيار الكلمات", "🎯", "academic", "noun", ["İyi bir yazıda sözcük seçimi çok önemlidir.", "Word choice is very important in good writing.", "اختيار الكلمات مهمّ جدًّا في الكتابة الجيّدة."]),

  /* ── Capstone: integrated skills (lesson 12) ── */
  c("ozetlemek", "özetlemek", "to summarise", "يلخّص", "📋", "academic", "verb", ["Makaleyi üç cümleyle özetle.", "Summarise the article in three sentences.", "لخّص المقال في ثلاث جمل."]),
  c("yeniden-ifade", "yeniden ifade etmek", "to paraphrase", "يُعيد الصياغة", "🔁", "academic", "verb", ["Alıntı yapmak yerine fikri yeniden ifade et.", "Paraphrase the idea instead of quoting.", "أعد صياغة الفكرة بدل الاقتباس."]),
  c("sentez", "sentez", "synthesis", "توليف / تركيب", "🧪", "academic", "noun", ["İki kaynağın sentezini yapmanız gerekiyor.", "You need to synthesise the two sources.", "عليكم التوليف بين المصدرين."]),
  c("alinti", "alıntı", "quotation", "اقتباس", "❝", "academic", "noun", ["Her alıntının kaynağını belirtin.", "State the source of every quotation.", "اذكروا مصدر كل اقتباس."]),
  c("intihal", "intihal", "plagiarism", "انتحال", "🚫", "academic", "noun", ["Kaynak göstermemek intihaldir.", "Not citing sources is plagiarism.", "عدم ذكر المصادر انتحال."], N("From Arabic انتحال.", "من العربية «انتحال».", "Arapça kökenli.")),
  c("ana-fikir", "ana fikir", "main idea", "الفكرة الرئيسية", "💡", "academic", "noun", ["Paragrafın ana fikri nedir?", "What is the main idea of the paragraph?", "ما الفكرة الرئيسية للفقرة؟"]),
  c("yardimci-fikir", "yardımcı fikir", "supporting idea", "فكرة مساندة", "🪜", "academic", "noun", ["Her yardımcı fikir ana fikri desteklemeli.", "Every supporting idea should back the main idea.", "يجب أن تدعم كل فكرة مساندة الفكرة الرئيسية."]),
  c("kaynak-gostermek", "kaynak göstermek", "to cite a source", "يذكر المصدر / يوثّق", "🔖", "academic", "phrase", ["Akademik yazıda kaynak göstermek zorunludur.", "Citing sources is compulsory in academic writing.", "توثيق المصادر إلزامي في الكتابة الأكاديمية."]),
  c("ustalik", "ustalık", "mastery", "إتقان / براعة", "🏆", "academic", "noun", ["Dilde ustalık yıllar ister.", "Mastery of a language takes years.", "إتقان اللغة يتطلّب سنوات."]),
  c("anadil-duzeyi", "ana dili düzeyinde", "at native-speaker level", "بمستوى اللغة الأم", "🎓", "academic", "phrase", ["Türkçeyi ana dili düzeyinde konuşuyor.", "She speaks Turkish at native level.", "تتحدّث التركية بمستوى اللغة الأم."]),
];
