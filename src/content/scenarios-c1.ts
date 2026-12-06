import { L, G, choice } from "./builders";
import type { Scenario } from "./types";

const Q = L("Comprehension check", "سؤال فهم", "Anlama sorusu");

export const SCENARIOS_C1: Scenario[] = [
  {
    id: "teahouse-wisdom",
    level: "C1",
    emoji: "🫖",
    scene: "teahouse",
    title: L("Proverbs at the teahouse", "أمثال في المقهى الشعبي", "Kahvehanede atasözleri"),
    setting: L("In a Konya teahouse, an old man joins your table while you complain about learning Turkish.", "في مقهى شعبي في قونية ينضمّ رجل مسنّ إلى طاولتك بينما تشكو من صعوبة تعلّم التركية.", "Konya'da bir kahvehanede yaşlı bir amca masana oturuyor; sen de Türkçe öğrenmenin zorluğundan yakınıyorsun."),
    roles: [
      { id: "you", name: "Sen", label: L("You", "أنت", "Sen") },
      { id: "amca", name: "Hasan Amca", label: L("An old man", "رجل مسنّ", "Yaşlı amca") },
    ],
    lines: [
      { speaker: "amca", tr: "Hayırdır evladım, yüzünden düşen bin parça. Ne oldu?", gloss: G("What's wrong, my child? You look really down. What happened?", "خيرًا يا بنيّ، وجهك عابس جدًّا. ماذا حدث؟") },
      { speaker: "you", tr: "Türkçe öğreniyorum amca, ama deyimleri bir türlü anlayamıyorum. Kafa yormaktan yoruldum.", gloss: G("I'm learning Turkish, uncle, but I just can't understand the idioms. I'm tired of racking my brains.", "أتعلّم التركية يا عمّ، لكنني لا أستطيع فهم التعابير الاصطلاحية أبدًا. تعبت من إعمال فكري.") },
      { speaker: "amca", tr: "Ne demişler: damlaya damlaya göl olur. Her gün bir deyim öğren, bir yıl sonra bak gör.", gloss: G("As they say: drop by drop a lake forms. Learn one idiom a day and see where you are in a year.", "كما يقولون: قطرة قطرة تصير بحيرة. تعلّم تعبيرًا كل يوم وانظر بعد سنة.") },
      { speaker: "you", tr: "Haklısınız. Ama bazen konuşurken yanlış deyim kullanıyorum, herkes gülüyor.", gloss: G("You're right. But sometimes I use the wrong idiom when speaking and everyone laughs.", "معك حق. لكنني أحيانًا أستخدم التعبير الخطأ أثناء الكلام فيضحك الجميع.") },
      { speaker: "amca", tr: "Gülsünler! Mevlânâ ne der: “Ne olursan ol, yine gel.” Hata yapmayan öğrenemez.", gloss: G("Let them laugh! What does Mevlana say: “Whoever you are, come again.” Someone who makes no mistakes can't learn.", "دعهم يضحكون! ماذا يقول مولانا: «تعالَ، تعالَ، أيًّا كنت.» مَن لا يخطئ لا يتعلّم.") },
      { speaker: "you", tr: "Bu sözünüzü hiç unutmayacağım. Bir çay daha içer misiniz? Benden olsun.", gloss: G("I'll never forget these words of yours. Will you have another tea? It's on me.", "لن أنسى كلامك هذا أبدًا. هل تشرب كوب شاي آخر؟ على حسابي.") },
      { speaker: "amca", tr: "Eksik olma evladım. Tatlı dil yılanı deliğinden çıkarır derler; sen de dilini tatlı kullanıyorsun.", gloss: G("Bless you, my child. They say a sweet tongue draws the snake from its hole — you use your tongue sweetly too.", "بارك الله فيك يا بنيّ. يقولون الكلام الطيّب يُخرج الحيّة من جحرها، وأنت تستعمل لسانك بلطف.") },
    ],
    vocab: ["deyim", "atasozu", "kafa-yormak", "damlaya-damlaya", "tatli-dil", "yine-gel"],
    culture: L(
      "Traditional teahouses (kıraathane / kahvehane) are social centres where older men play okey and backgammon and talk politics. Elders love to give advice (öğüt) with proverbs, often introduced with “Ne demişler…” or “Atalarımız ne demiş…”. Offering to pay for tea (“Benden olsun”) is a warm gesture; the answer “Eksik olma” literally means “may you never be lacking”.",
      "المقاهي الشعبية التقليدية (kıraathane / kahvehane) مراكز اجتماعية يلعب فيها كبار السنّ الأوكي والطاولة ويتحدّثون في السياسة. ويحبّ الكبار إسداء النصح (öğüt) بالأمثال، ويقدّمونها غالبًا بـ «Ne demişler…» أو «Atalarımız ne demiş…». وعرضُ دفع ثمن الشاي («Benden olsun») لفتة ودّية، والردّ «Eksik olma» معناه حرفيًّا «لا نقصك شيء».",
      "Kahvehane, öğüt ve atasözü; “Benden olsun”, “Eksik olma”.",
    ),
    expressions: [
      { tr: "Yüzünden düşen bin parça.", gloss: G("You look really down. (lit. what falls from your face is a thousand pieces)", "وجهك عابس جدًّا. (حرفيًّا: ما يسقط من وجهك ألف قطعة)"), register: "informal" },
      { tr: "Ne demişler…", gloss: G("As they say…", "كما يقولون…"), register: "neutral" },
      { tr: "Benden olsun.", gloss: G("It's on me.", "على حسابي."), register: "neutral" },
      { tr: "Eksik olma.", gloss: G("Bless you / thank you kindly.", "بارك الله فيك / شكرًا جزيلًا."), register: "informal" },
    ],
    questions: [
      choice({ id: "sc1a-q1", skill: "listening", prompt: Q, stimulus: { tr: "Amca, deyim öğrenmek için ne öneriyor?" }, options: [{ gloss: G("Learn one idiom every day", "تعلّم تعبير كل يوم") }, { gloss: G("Stop learning idioms", "التوقّف عن تعلّم التعابير") }, { gloss: G("Read only Mevlana", "قراءة مولانا فقط") }], answer: 0, explain: L("“Her gün bir deyim öğren…”", "«Her gün bir deyim öğren…»", "her gün bir deyim") }),
      choice({ id: "sc1a-q2", skill: "listening", prompt: Q, stimulus: { tr: "Amcaya göre hata yapmak hakkında ne doğru?" }, options: [{ gloss: G("Someone who makes no mistakes can't learn.", "مَن لا يخطئ لا يتعلّم.") }, { gloss: G("Mistakes are shameful.", "الأخطاء عيب.") }, { gloss: G("You should only speak when you are sure.", "يجب ألّا تتكلّم إلا إذا كنت متأكّدًا.") }], answer: 0, explain: L("“Hata yapmayan öğrenemez.”", "«Hata yapmayan öğrenemez.»", "Hata yapmayan öğrenemez") }),
      choice({ id: "sc1a-q3", skill: "reading", prompt: L("Introduce a proverb naturally:", "قدّم مثلًا بشكل طبيعي:", "Atasözünü doğal bir şekilde söyle:"), options: [{ tr: "Ne demişler, damlaya damlaya göl olur." }, { tr: "Atasözü şudur kanka: göl damla." }, { tr: "Damla göl olacaktı demişti." }], answer: 0, explain: L("“Ne demişler…” is the classic way to quote a proverb.", "«Ne demişler…» الطريقة الكلاسيكية للاستشهاد بالمثل.", "Ne demişler") }),
    ],
  },
  {
    id: "conference-qa",
    level: "C1",
    emoji: "🎤",
    scene: "conference",
    title: L("Questions after a conference talk", "أسئلة بعد محاضرة في مؤتمر", "Bildiri sonrası soru-cevap"),
    setting: L("At a conference at Mardin Artuklu University, you have just presented your research on tourism. A professor asks questions.", "في مؤتمر بجامعة ماردين أرتوكلو، قدّمت للتوّ بحثك عن السياحة. وتطرح أستاذة أسئلة.", "Mardin'de bir sempozyumda turizm üzerine bildirini sundun. Bir profesör soru soruyor."),
    roles: [
      { id: "you", name: "Sen", label: L("You (researcher)", "أنت (باحث)", "Sen (araştırmacı)") },
      { id: "prof", name: "Prof. Dr. Aydın", label: L("Professor", "أستاذة جامعية", "Profesör") },
    ],
    lines: [
      { speaker: "prof", tr: "Değerli sunumunuz için teşekkür ederim. Bulgularınız oldukça ilginç. Ancak örneklem büyüklüğünüz yeterli midir?", gloss: G("Thank you for your valuable presentation. Your findings are quite interesting. But is your sample size sufficient?", "شكرًا على عرضك القيّم. نتائجك مثيرة للاهتمام. لكن هل حجم العيّنة كافٍ؟"), register: "formal" },
      { speaker: "you", tr: "Çok yerinde bir soru, teşekkür ederim hocam. Çalışmaya 450 katılımcı dahil edilmiştir; ancak sınırlılıklar bölümünde de belirttiğim gibi, sonuçların genellenmesi için daha geniş bir araştırma gerekmektedir.", gloss: G("A very apt question, thank you, professor. 450 participants were included in the study; however, as I also stated in the limitations section, a broader study is needed to generalise the results.", "سؤال في محلّه تمامًا، شكرًا يا أستاذة. شمل البحث 450 مشاركًا، لكن كما ذكرتُ في قسم حدود البحث، يحتاج تعميم النتائج إلى بحث أوسع."), register: "formal" },
      { speaker: "prof", tr: "Peki, turist sayısındaki artışı neye bağlıyorsunuz?", gloss: G("Well, what do you attribute the increase in tourist numbers to?", "حسنًا، إلامَ تعزو الزيادة في عدد السيّاح؟"), register: "formal" },
      { speaker: "you", tr: "Verilere bakıldığında, artışın büyük ölçüde dizilerden kaynaklandığı söylenebilir. Mardin'de çekilen dizilerin yayınlanmasından sonra ziyaretçi sayısı iki katına çıkmıştır.", gloss: G("Looking at the data, it can be said that the increase largely stems from TV series. After the broadcast of series filmed in Mardin, the number of visitors doubled.", "بالنظر إلى البيانات يمكن القول إن الزيادة ناتجة إلى حدّ كبير عن المسلسلات. فبعد بثّ المسلسلات التي صُوّرت في ماردين تضاعف عدد الزوّار."), register: "formal" },
      { speaker: "prof", tr: "İkna edici. Bir de, bu eğilimin süreceğini düşünüyor musunuz?", gloss: G("Convincing. And do you think this trend will continue?", "مقنع. وهل تعتقد أن هذا الاتّجاه سيستمرّ؟"), register: "formal" },
      { speaker: "you", tr: "Kesin bir şey söylemek zor; ancak altyapı yatırımları devam ettiği takdirde artışın sürmesi muhtemeldir.", gloss: G("It's hard to say anything for certain; but provided infrastructure investment continues, the increase is likely to go on.", "يصعب الجزم بشيء، لكن في حال استمرّت الاستثمارات في البنية التحتية فمن المرجّح أن تستمرّ الزيادة."), register: "formal" },
      { speaker: "prof", tr: "Teşekkürler, emeğinize sağlık.", gloss: G("Thank you — well done on your work.", "شكرًا، سلمت يداك على هذا الجهد."), register: "formal" },
    ],
    vocab: ["arastirma", "bulgu", "veri", "egilim", "muhtemel", "ikna-etmek"],
    culture: L(
      "At Turkish academic events, speakers address professors as “Hocam” and thank questioners with phrases like “Çok yerinde bir soru”. Conferences are often called sempozyum or kongre; a talk is a bildiri. “Emeğinize sağlık” (health to your effort) is the standard way to praise someone’s work.",
      "في الفعاليات الأكاديمية التركية يخاطب المتحدّثون الأساتذة بـ «Hocam» ويشكرون السائلين بعبارات مثل «Çok yerinde bir soru» (سؤال في محلّه). وتُسمّى المؤتمرات غالبًا sempozyum أو kongre، والورقة المقدَّمة bildiri. و«Emeğinize sağlık» (الصحة لجهدك) هي الطريقة المعتادة لمدح عمل شخص ما.",
      "Hocam, “Çok yerinde bir soru”, bildiri, “Emeğinize sağlık”.",
    ),
    expressions: [
      { tr: "Çok yerinde bir soru.", gloss: G("A very apt question.", "سؤال في محلّه تمامًا."), register: "formal" },
      { tr: "…-DIğI söylenebilir.", gloss: G("It can be said that…", "يمكن القول إنّ…"), register: "formal" },
      { tr: "…-DIğI takdirde", gloss: G("provided that / in the event that…", "في حال…"), register: "formal" },
      { tr: "Emeğinize sağlık.", gloss: G("Well done on your work.", "سلمت يداك على هذا الجهد."), register: "formal" },
    ],
    questions: [
      choice({ id: "sc1b-q1", skill: "listening", prompt: Q, stimulus: { tr: "Araştırmaya kaç katılımcı dahil edilmiş?" }, options: [{ gloss: G("450", "450") }, { gloss: G("45", "45") }, { gloss: G("4,500", "4500") }], answer: 0, explain: L("“Çalışmaya 450 katılımcı dahil edilmiştir.”", "«Çalışmaya 450 katılımcı dahil edilmiştir.»", "450") }),
      choice({ id: "sc1b-q2", skill: "listening", prompt: Q, stimulus: { tr: "Araştırmacıya göre artışın başlıca nedeni nedir?" }, options: [{ gloss: G("TV series filmed in Mardin", "المسلسلات التي صُوّرت في ماردين") }, { gloss: G("Cheaper flights", "رحلات طيران أرخص") }, { gloss: G("A new university", "جامعة جديدة") }], answer: 0, explain: L("“…artışın büyük ölçüde dizilerden kaynaklandığı söylenebilir.”", "«…artışın büyük ölçüde dizilerden kaynaklandığı söylenebilir.»", "diziler") }),
      choice({ id: "sc1b-q3", skill: "reading", prompt: L("Answer a difficult question cautiously:", "أجب عن سؤال صعب بحذر:", "Zor bir soruya temkinli cevap ver:"), options: [{ tr: "Kesin bir şey söylemek zor; ancak … muhtemeldir." }, { tr: "Kesinlikle böyle olacak, eminim." }, { tr: "Bilmiyorum, sormayın." }], answer: 0, explain: L("Hedging: kesin bir şey söylemek zor + muhtemeldir.", "التلطيف: kesin bir şey söylemek zor + muhtemeldir.", "muhtemeldir") }),
    ],
  },
  {
    id: "supplier-negotiation",
    level: "C1",
    emoji: "🤝",
    scene: "meeting",
    title: L("Negotiating with a supplier", "التفاوض مع مورّد", "Tedarikçiyle pazarlık"),
    setting: L("Your company in Edirne needs a new olive oil supplier. You meet the sales manager to negotiate price and delivery.", "تحتاج شركتك في أدرنة إلى مورّد جديد لزيت الزيتون. تلتقي مدير المبيعات للتفاوض على السعر والتسليم.", "Edirne'deki şirketin yeni bir zeytinyağı tedarikçisi arıyor. Satış müdürüyle fiyat ve teslimat konuşuyorsun."),
    roles: [
      { id: "you", name: "Sen", label: L("You (buyer)", "أنت (المشتري)", "Sen (alıcı)") },
      { id: "mgr", name: "Selin Hanım", label: L("Sales manager", "مديرة المبيعات", "Satış müdürü") },
    ],
    lines: [
      { speaker: "mgr", tr: "Hoş geldiniz. Teklifimizi incelediniz mi?", gloss: G("Welcome. Have you reviewed our offer?", "أهلًا بكم. هل اطّلعتم على عرضنا؟"), register: "formal" },
      { speaker: "you", tr: "İnceledik, teşekkür ederiz. Ürün kaliteniz gerçekten çok iyi; ancak fiyatlar bütçemizin biraz üzerinde.", gloss: G("We have, thank you. Your product quality is really very good; however, the prices are slightly above our budget.", "اطّلعنا عليه، شكرًا. جودة منتجكم ممتازة حقًّا، لكن الأسعار أعلى قليلًا من ميزانيتنا."), register: "formal" },
      { speaker: "mgr", tr: "Anlıyorum. Sipariş miktarınızı artırırsanız yüzde beş indirim yapabiliriz.", gloss: G("I understand. If you increase your order quantity we can give a five percent discount.", "أفهم ذلك. إذا زدتم كمية الطلب يمكننا تقديم خصم خمسة بالمئة."), register: "formal" },
      { speaker: "you", tr: "Bu makul bir teklif. Yıllık sözleşme imzaladığımız takdirde indirimi yüzde ona çıkarmanız mümkün müdür?", gloss: G("That's a reasonable offer. If we sign an annual contract, would it be possible to raise the discount to ten percent?", "هذا عرض معقول. هل يمكن رفع الخصم إلى عشرة بالمئة في حال وقّعنا عقدًا سنويًّا؟"), register: "formal" },
      { speaker: "mgr", tr: "Yönetimin onayını almam gerekiyor, ama yüzde sekiz olabilir.", gloss: G("I need to get management's approval, but eight percent may be possible.", "عليّ أن أحصل على موافقة الإدارة، لكن ثمانية بالمئة ممكنة."), register: "formal" },
      { speaker: "you", tr: "Anlaşabiliriz gibi görünüyor. Teslimatın her ayın ilk haftasında yapılmasını rica ederiz.", gloss: G("It seems we can reach an agreement. We would ask that delivery be made in the first week of every month.", "يبدو أننا نستطيع الاتّفاق. ونرجو أن يتمّ التسليم في الأسبوع الأول من كل شهر."), register: "formal" },
      { speaker: "mgr", tr: "Elbette. Sözleşme taslağını yarın e-postayla gönderirim. Hayırlı olsun!", gloss: G("Of course. I'll send the draft contract by e-mail tomorrow. Congratulations on the deal!", "بالطبع. سأرسل مسوّدة العقد بالبريد الإلكتروني غدًا. مبارك!"), register: "formal" },
    ],
    vocab: ["teklif", "butce", "sozlesme", "onay", "tedarikci", "talep"],
    culture: L(
      "Turkish business negotiations usually start with tea and small talk; rushing straight to price can seem cold. Concessions are made step by step, and “Yönetimin onayını almam gerekiyor” (I need management approval) is a common way to buy time. Deals are often closed with “Hayırlı olsun” (may it be blessed) and a handshake.",
      "تبدأ مفاوضات العمل التركية عادةً بالشاي والحديث الودّي، والدخول مباشرة في السعر قد يبدو جافًّا. وتُقدَّم التنازلات خطوة بخطوة، و«Yönetimin onayını almam gerekiyor» (عليّ أن أحصل على موافقة الإدارة) طريقة شائعة لكسب الوقت. وكثيرًا ما تُختم الصفقات بـ «Hayırlı olsun» (مبارك) ومصافحة.",
      "Çayla başlayan pazarlık, adım adım tavizler, “Hayırlı olsun”.",
    ),
    expressions: [
      { tr: "Bütçemizin biraz üzerinde.", gloss: G("Slightly above our budget.", "أعلى قليلًا من ميزانيتنا."), register: "formal" },
      { tr: "…mümkün müdür?", gloss: G("Would … be possible?", "هل يمكن …؟"), register: "formal" },
      { tr: "Yönetimin onayını almam gerekiyor.", gloss: G("I need to get management's approval.", "عليّ أن أحصل على موافقة الإدارة."), register: "formal" },
      { tr: "Hayırlı olsun!", gloss: G("Congratulations! / May it be blessed!", "مبارك!"), register: "neutral" },
    ],
    questions: [
      choice({ id: "sc1c-q1", skill: "listening", prompt: Q, stimulus: { tr: "Satış müdürü sonunda en fazla ne kadar indirim önerebiliyor?" }, options: [{ gloss: G("8%", "8%") }, { gloss: G("10%", "10%") }, { gloss: G("5% only", "5% فقط") }], answer: 0, explain: L("“…ama yüzde sekiz olabilir.”", "«…ama yüzde sekiz olabilir.»", "yüzde sekiz") }),
      choice({ id: "sc1c-q2", skill: "listening", prompt: Q, stimulus: { tr: "Alıcı teslimatın ne zaman yapılmasını istiyor?" }, options: [{ gloss: G("In the first week of every month", "في الأسبوع الأول من كل شهر") }, { gloss: G("Every day", "كل يوم") }, { gloss: G("Once a year", "مرّة في السنة") }], answer: 0, explain: L("“Teslimatın her ayın ilk haftasında yapılmasını rica ederiz.”", "«Teslimatın her ayın ilk haftasında yapılmasını rica ederiz.»", "ilk hafta") }),
      choice({ id: "sc1c-q3", skill: "reading", prompt: L("Make a counter-offer formally:", "قدّم عرضًا مقابلًا بأسلوب رسمي:", "Resmî bir karşı teklif yap:"), options: [{ tr: "Yıllık sözleşme imzaladığımız takdirde indirimi artırmanız mümkün müdür?" }, { tr: "Daha ucuz yap, yoksa giderim." }, { tr: "İndirim istemem kanka." }], answer: 0, explain: L("-DIğI takdirde + -mAnIz mümkün müdür?", "‎-DIğI takdirde + ‎-mAnIz mümkün müdür?", "takdirde") }),
    ],
  },
];
