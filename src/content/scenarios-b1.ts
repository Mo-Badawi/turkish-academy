import { L, G, choice } from "./builders";
import type { Scenario } from "./types";

const Q = L("Comprehension check", "سؤال فهم", "Anlama sorusu");

export const SCENARIOS_B1: Scenario[] = [
  {
    id: "job-interview",
    level: "B1",
    emoji: "💼",
    scene: "interview",
    title: L("A job interview", "مقابلة عمل", "İş görüşmesi"),
    setting: L("A tea export company in Rize. You applied for a job in the sales department.", "شركة لتصدير الشاي في ريزه. تقدّمتَ لوظيفة في قسم المبيعات.", "Rize'de bir çay ihracat şirketi. Satış bölümü için başvurdun."),
    roles: [
      { id: "you", name: "Sen", label: L("You (candidate)", "أنت (المرشّح)", "Sen (aday)") },
      { id: "hr", name: "Selin Hanım", label: L("HR manager", "مديرة الموارد البشرية", "İnsan kaynakları müdürü") },
    ],
    lines: [
      { speaker: "hr", tr: "Hoş geldiniz. Biraz kendinizden bahseder misiniz?", gloss: G("Welcome. Could you tell us a little about yourself?", "أهلًا بك. هل تحدّثنا قليلًا عن نفسك؟"), register: "formal" },
      { speaker: "you", tr: "Tabii. Halep'te doğdum, iki yıl önce İstanbul'da işletme bölümünden mezun oldum.", gloss: G("Of course. I was born in Aleppo, and two years ago I graduated in business administration in Istanbul.", "بالطبع. وُلدتُ في حلب، وتخرّجتُ قبل عامين من قسم إدارة الأعمال في إسطنبول.") },
      { speaker: "hr", tr: "Daha önce nerede çalıştınız?", gloss: G("Where have you worked before?", "أين عملتَ من قبل؟"), register: "formal" },
      { speaker: "you", tr: "Bir lojistik firmasında çalıştım. Orada Arap müşterilerle yazışmak benim görevimdi.", gloss: G("I worked at a logistics firm. Corresponding with Arab customers was my job there.", "عملتُ في شركة لوجستية، وكانت مهمّتي هناك مراسلة العملاء العرب.") },
      { speaker: "hr", tr: "Neden bu işe başvurdunuz?", gloss: G("Why did you apply for this job?", "لماذا تقدّمتَ لهذه الوظيفة؟"), register: "formal" },
      { speaker: "you", tr: "Şirketinizin Orta Doğu'ya çay sattığını biliyorum. Arapça bildiğim için size faydalı olabileceğimi düşünüyorum.", gloss: G("I know that your company sells tea to the Middle East. Since I know Arabic, I think I could be useful to you.", "أعرف أن شركتكم تبيع الشاي إلى الشرق الأوسط، ولأنني أعرف العربية أظنّ أنني قد أكون مفيدًا لكم.") },
      { speaker: "hr", tr: "Bu pozisyonda sık sık seyahat etmeniz gerekecek. Sorun olur mu?", gloss: G("In this position you'll need to travel often. Would that be a problem?", "ستحتاج في هذا المنصب إلى السفر كثيرًا. هل يشكّل ذلك مشكلة؟"), register: "formal" },
      { speaker: "you", tr: "Hayır, seyahat etmeyi severim. Maaş ve çalışma saatlerini sorabilir miyim?", gloss: G("No, I like travelling. May I ask about the salary and working hours?", "لا، أحبّ السفر. هل لي أن أسأل عن الراتب وساعات العمل؟") },
      { speaker: "hr", tr: "Elbette. Mesai dokuzda başlıyor, altıda bitiyor. Maaşı ikinci görüşmede konuşuruz. Size en geç cuma günü haber vereceğiz.", gloss: G("Of course. Work starts at nine and ends at six. We'll discuss the salary at the second interview. We'll let you know by Friday at the latest.", "بالطبع. يبدأ الدوام في التاسعة وينتهي في السادسة، وسنتحدّث عن الراتب في المقابلة الثانية. وسنُبلغك يوم الجمعة على أبعد تقدير."), register: "formal" },
      { speaker: "you", tr: "Çok teşekkür ederim. Haberinizi bekliyorum.", gloss: G("Thank you very much. I look forward to hearing from you.", "شكرًا جزيلًا. أنتظر ردّكم.") },
    ],
    vocab: ["mezun", "gorev", "maas", "mesai", "basvuru", "haber-vermek"],
    culture: L(
      "Turkish job interviews are formal: use siz, -sInIz endings and titles (Selin Hanım, Ahmet Bey). A CV (özgeçmiş) usually includes a photo. It is normal to wait for the employer to raise salary, and “Haberinizi bekliyorum” is the polite closing line.",
      "مقابلات العمل التركية رسمية: استخدم siz ولواحق ‎-sInIz والألقاب (Selin Hanım وAhmet Bey). وتتضمّن السيرة الذاتية (özgeçmiş) عادةً صورة شخصية. ومن الطبيعي أن تنتظر صاحب العمل ليفتح موضوع الراتب، و«Haberinizi bekliyorum» (أنتظر ردّكم) هي عبارة الختام المهذّبة.",
      "Resmî dil, özgeçmişte fotoğraf, “Haberinizi bekliyorum”.",
    ),
    expressions: [
      { tr: "Kendinizden bahseder misiniz?", gloss: G("Could you tell us about yourself?", "هل تحدّثنا عن نفسك؟"), register: "formal" },
      { tr: "…bölümünden mezun oldum.", gloss: G("I graduated from the … department.", "تخرّجتُ من قسم…"), register: "neutral" },
      { tr: "Size faydalı olabileceğimi düşünüyorum.", gloss: G("I think I could be useful to you.", "أظنّ أنني قد أكون مفيدًا لكم."), register: "formal" },
      { tr: "Haberinizi bekliyorum.", gloss: G("I look forward to hearing from you.", "أنتظر ردّكم."), register: "formal" },
    ],
    questions: [
      choice({ id: "scb1-q1", skill: "listening", prompt: Q, stimulus: { tr: "Aday neden faydalı olabileceğini düşünüyor?" }, options: [{ gloss: G("because he knows Arabic", "لأنه يعرف العربية") }, { gloss: G("because he lives in Rize", "لأنه يعيش في ريزه") }, { gloss: G("because he likes tea", "لأنه يحبّ الشاي") }], answer: 0, explain: L("“Arapça bildiğim için size faydalı olabileceğimi düşünüyorum.”", "«Arapça bildiğim için size faydalı olabileceğimi düşünüyorum.»", "Arapça bildiği için") }),
      choice({ id: "scb1-q2", skill: "listening", prompt: Q, stimulus: { tr: "Bu işte ne yapmak gerekecek?" }, options: [{ gloss: G("travel often", "السفر كثيرًا") }, { gloss: G("work at night", "العمل ليلًا") }, { gloss: G("pick tea", "قطف الشاي") }], answer: 0, explain: L("“…sık sık seyahat etmeniz gerekecek.”", "«…sık sık seyahat etmeniz gerekecek.»", "seyahat") }),
      choice({ id: "scb1-q3", skill: "reading", prompt: L("End a formal interview politely:", "اختم مقابلة رسمية بأدب:", "Görüşmeyi kibarca bitir:"), options: [{ tr: "Haberinizi bekliyorum." }, { tr: "Hadi görüşürüz!" }, { tr: "Maaş ne kadar, söyle!" }], answer: 0, explain: L("Formal closing: Haberinizi bekliyorum.", "ختام رسمي: Haberinizi bekliyorum.", "Haberinizi bekliyorum") }),
    ],
  },
  {
    id: "bank-account",
    level: "B1",
    emoji: "🏦",
    scene: "bank",
    title: L("Opening a bank account", "فتح حساب مصرفي", "Banka hesabı açmak"),
    setting: L("A bank branch in Trabzon. You need an account to receive your salary.", "فرع مصرف في طرابزون. تحتاج إلى حساب لتستلم راتبك.", "Trabzon'da bir banka şubesi. Maaşın için hesap lazım."),
    roles: [
      { id: "you", name: "Sen", label: L("You (customer)", "أنت (العميل)", "Sen (müşteri)") },
      { id: "clerk", name: "Memur", label: L("Bank clerk", "موظف المصرف", "Banka memuru") },
    ],
    lines: [
      { speaker: "clerk", tr: "Buyurun, size nasıl yardımcı olabilirim?", gloss: G("Go ahead — how can I help you?", "تفضّل، كيف يمكنني مساعدتك؟"), register: "formal" },
      { speaker: "you", tr: "Hesap açtırmak istiyorum. Maaşımın bu bankaya yatacağını söylediler.", gloss: G("I'd like to open an account. They told me my salary will be paid into this bank.", "أريد أن أفتح حسابًا. قالوا لي إن راتبي سيُحوَّل إلى هذا المصرف.") },
      { speaker: "clerk", tr: "Tabii. Kimliğiniz veya oturma izniniz yanınızda mı?", gloss: G("Of course. Do you have your ID or residence permit with you?", "بالطبع. هل معك هويتك أو إقامتك؟"), register: "formal" },
      { speaker: "you", tr: "Evet, oturma iznim burada. Başka bir belge gerekiyor mu?", gloss: G("Yes, here's my residence permit. Is any other document needed?", "نعم، هذه إقامتي. هل يلزم مستند آخر؟") },
      { speaker: "clerk", tr: "Adresinizi gösteren bir belge de lazım. E-Devlet'ten alabilirsiniz.", gloss: G("We also need a document that shows your address. You can get it from e-Devlet.", "نحتاج أيضًا إلى مستند يُثبت عنوانك، ويمكنك الحصول عليه من بوابة e-Devlet."), register: "formal" },
      { speaker: "you", tr: "Telefonumda var, göstereyim mi?", gloss: G("I have it on my phone — shall I show you?", "إنه على هاتفي، هل أُريك إياه؟") },
      { speaker: "clerk", tr: "Olur. Banka kartınız bir hafta içinde adresinize gelecek. Şifrenizi kimseye söylemeyin.", gloss: G("All right. Your bank card will arrive at your address within a week. Don't tell your PIN to anyone.", "حسنًا. ستصل بطاقتك المصرفية إلى عنوانك خلال أسبوع. لا تُخبر أحدًا برقمك السرّي."), register: "formal" },
      { speaker: "you", tr: "Mobil bankacılığı kullanmak için ne yapmam gerekiyor?", gloss: G("What do I need to do to use mobile banking?", "ماذا عليّ أن أفعل لأستخدم الخدمات المصرفية عبر الهاتف؟") },
      { speaker: "clerk", tr: "Uygulamayı indirip müşteri numaranızla giriş yapmanız yeterli.", gloss: G("Just download the app and log in with your customer number.", "يكفي أن تنزّل التطبيق وتدخل برقم العميل الخاص بك."), register: "formal" },
    ],
    vocab: ["maas", "lazim", "gerek", "sormak"],
    culture: L(
      "In Türkiye, banks ask foreigners for a passport or residence permit (ikamet) and a tax number (vergi numarası), which you can get free at the tax office. Almost everything official is also on e-Devlet, the state’s online portal. Banks never ask for your PIN (şifre) by phone — a common scam.",
      "تطلب المصارف في تركيا من الأجانب جواز السفر أو الإقامة (ikamet) ورقمًا ضريبيًّا (vergi numarası) يمكن الحصول عليه مجانًا من دائرة الضرائب. وتقريبًا كل المعاملات الرسمية متاحة أيضًا على e-Devlet، البوابة الإلكترونية للدولة. ولا تطلب المصارف أبدًا رقمك السرّي (şifre) عبر الهاتف — وهذه حيلة احتيال شائعة.",
      "İkamet, vergi numarası, e-Devlet; şifre kimseye söylenmez.",
    ),
    expressions: [
      { tr: "Hesap açtırmak istiyorum.", gloss: G("I'd like to open an account.", "أريد فتح حساب."), register: "neutral" },
      { tr: "Başka bir belge gerekiyor mu?", gloss: G("Is any other document needed?", "هل يلزم مستند آخر؟"), register: "neutral" },
      { tr: "Şifrenizi kimseye söylemeyin.", gloss: G("Don't tell anyone your PIN.", "لا تُخبر أحدًا برقمك السرّي."), register: "formal" },
    ],
    questions: [
      choice({ id: "scb2-q1", skill: "listening", prompt: Q, stimulus: { tr: "Müşteri neden hesap açıyor?" }, options: [{ gloss: G("His salary will be paid into this bank.", "سيُحوَّل راتبه إلى هذا المصرف.") }, { gloss: G("He wants a loan.", "يريد قرضًا.") }, { gloss: G("He is buying a house.", "يشتري بيتًا.") }], answer: 0, explain: L("“Maaşımın bu bankaya yatacağını söylediler.”", "«Maaşımın bu bankaya yatacağını söylediler.»", "maaş") }),
      choice({ id: "scb2-q2", skill: "listening", prompt: Q, stimulus: { tr: "Kart ne zaman gelecek?" }, options: [{ gloss: G("within a week", "خلال أسبوع") }, { gloss: G("today", "اليوم") }, { gloss: G("in a month", "بعد شهر") }], answer: 0, explain: L("“…bir hafta içinde adresinize gelecek.”", "«…bir hafta içinde adresinize gelecek.»", "bir hafta içinde") }),
      choice({ id: "scb2-q3", skill: "reading", prompt: L("Someone on the phone asks for your PIN “from the bank”. You say:", "شخص على الهاتف يطلب رقمك السرّي «من المصرف». تقول:", "Telefonda biri şifreni istiyor:"), options: [{ tr: "Şifremi kimseye söylemem." }, { tr: "Tabii, şifrem 1234." }, { tr: "Şifremi yarın söylerim." }], answer: 0, explain: L("Never share your PIN: Şifremi kimseye söylemem.", "لا تشارك رقمك السرّي أبدًا: Şifremi kimseye söylemem.", "kimseye söylemem") }),
    ],
  },
  {
    id: "lost-wallet",
    level: "B1",
    emoji: "👮",
    scene: "police",
    title: L("Reporting a lost wallet", "الإبلاغ عن محفظة مفقودة", "Kayıp cüzdan bildirmek"),
    setting: L("A police station in Sinop. You lost your wallet on the way back from the lighthouse.", "مركز شرطة في سينوب. أضعتَ محفظتك في طريق العودة من المنارة.", "Sinop'ta bir karakol. Cüzdanını kaybettin."),
    roles: [
      { id: "you", name: "Sen", label: L("You", "أنت", "Sen") },
      { id: "officer", name: "Polis", label: L("Police officer", "الشرطي", "Polis memuru") },
    ],
    lines: [
      { speaker: "officer", tr: "Buyurun, ne oldu?", gloss: G("Yes, what happened?", "تفضّل، ماذا حدث؟"), register: "formal" },
      { speaker: "you", tr: "Cüzdanımı kaybettim. Galiba fenerden dönerken düşürdüm.", gloss: G("I lost my wallet. I think I dropped it while I was coming back from the lighthouse.", "أضعتُ محفظتي. أظنّ أنها وقعت منّي وأنا عائد من المنارة.") },
      { speaker: "officer", tr: "Saat kaçta fark ettiniz?", gloss: G("What time did you notice?", "في أيّ ساعة انتبهت؟"), register: "formal" },
      { speaker: "you", tr: "Otele gelince fark ettim, saat altı civarındaydı.", gloss: G("I noticed when I got to the hotel; it was around six.", "انتبهتُ عندما وصلتُ إلى الفندق، كانت الساعة نحو السادسة.") },
      { speaker: "officer", tr: "Cüzdanın içinde neler vardı?", gloss: G("What was in the wallet?", "ماذا كان في المحفظة؟"), register: "formal" },
      { speaker: "you", tr: "Oturma iznim, banka kartım ve biraz para vardı. Kartımı hemen iptal ettirdim.", gloss: G("My residence permit, my bank card and some money. I had my card cancelled right away.", "إقامتي وبطاقتي المصرفية وبعض المال. وقد ألغيتُ البطاقة فورًا.") },
      { speaker: "officer", tr: "İyi yapmışsınız. Biri bulursa genellikle buraya getirir. Telefon numaranızı bırakın, sizi ararız.", gloss: G("You did well. If someone finds it, they usually bring it here. Leave your phone number and we'll call you.", "أحسنت. إن وجدها أحد فعادةً يُحضرها إلى هنا. اترك رقم هاتفك وسنتّصل بك."), register: "formal" },
      { speaker: "you", tr: "Çok teşekkürler. Bir tutanak alabilir miyim? Göç idaresine götürmem gerekiyor.", gloss: G("Thank you very much. Can I get a written report? I need to take it to the migration office.", "شكرًا جزيلًا. هل يمكنني الحصول على محضر؟ يجب أن آخذه إلى دائرة الهجرة.") },
      { speaker: "officer", tr: "Tabii, hemen hazırlıyorum.", gloss: G("Of course, I'm preparing it right now.", "بالطبع، أجهّزه الآن."), register: "formal" },
    ],
    vocab: ["polis", "hemen", "fener", "aramak"],
    culture: L(
      "For lost documents you can go to any police station (karakol) and ask for a report (tutanak) — you’ll need it to replace a residence permit at the migration office (Göç İdaresi). The emergency number for everything is 112. People in small towns really do bring lost wallets to the police!",
      "في حال فقدان المستندات يمكنك الذهاب إلى أي مركز شرطة (karakol) وطلب محضر (tutanak)، وستحتاج إليه لاستخراج بدل الإقامة من دائرة الهجرة (Göç İdaresi). ورقم الطوارئ الموحّد هو 112. وفي البلدات الصغيرة يُحضر الناس فعلًا المحافظ الضائعة إلى الشرطة!",
      "Karakol, tutanak, Göç İdaresi, 112.",
    ),
    expressions: [
      { tr: "Cüzdanımı kaybettim.", gloss: G("I've lost my wallet.", "أضعتُ محفظتي."), register: "neutral" },
      { tr: "…dönerken düşürdüm.", gloss: G("I dropped it while coming back…", "وقعت منّي وأنا عائد…"), register: "neutral" },
      { tr: "Bir tutanak alabilir miyim?", gloss: G("Can I get a written report?", "هل يمكنني الحصول على محضر؟"), register: "formal" },
    ],
    questions: [
      choice({ id: "scb3-q1", skill: "listening", prompt: Q, stimulus: { tr: "Cüzdanı ne zaman fark etti?" }, options: [{ gloss: G("when he got to the hotel", "عندما وصل إلى الفندق") }, { gloss: G("at the lighthouse", "عند المنارة") }, { gloss: G("in the morning", "في الصباح") }], answer: 0, explain: L("“Otele gelince fark ettim.”", "«Otele gelince fark ettim.»", "otele gelince") }),
      choice({ id: "scb3-q2", skill: "listening", prompt: Q, stimulus: { tr: "Neden tutanak istiyor?" }, options: [{ gloss: G("to take it to the migration office", "ليأخذه إلى دائرة الهجرة") }, { gloss: G("to show the hotel", "ليُريه للفندق") }, { gloss: G("for the bank", "من أجل المصرف") }], answer: 0, explain: L("“Göç idaresine götürmem gerekiyor.”", "«Göç idaresine götürmem gerekiyor.»", "Göç İdaresi") }),
      choice({ id: "scb3-q3", skill: "reading", prompt: L("“İyi yapmışsınız” — why -mış here?", "«İyi yapmışsınız» — لماذا ‎-mış هنا؟", "Neden -mış?"), options: [{ gloss: G("The officer learns about it only now, from you.", "لأن الشرطي يعلم بالأمر الآن فقط منك.") }, { gloss: G("It's in the future.", "لأنه في المستقبل.") }, { gloss: G("It's a question.", "لأنه سؤال.") }], answer: 0, explain: L("He didn’t see you cancel the card — he’s just found out → -mış.", "لم يرَك تُلغي البطاقة، بل علم بذلك الآن ← ‎-mış.", "-mış") }),
    ],
  },
];
