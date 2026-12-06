import { L, G, choice } from "./builders";
import type { Scenario } from "./types";

const Q = L("Comprehension check", "سؤال فهم", "Anlama sorusu");

export const SCENARIOS_B2: Scenario[] = [
  {
    id: "repair-complaint",
    level: "B2",
    emoji: "🔧",
    scene: "office",
    title: L("A complaint to the landlord", "شكوى إلى المالك", "Ev sahibine şikâyet"),
    setting: L("Your flat in Gaziantep has had a broken boiler for a week. You call the landlord’s office.", "سخّان شقّتك في غازي عنتاب معطّل منذ أسبوع. تتّصل بمكتب المالك.", "Gaziantep'teki dairenin kombisi bir haftadır bozuk. Ev sahibinin ofisini arıyorsun."),
    roles: [
      { id: "you", name: "Sen", label: L("You (tenant)", "أنت (المستأجر)", "Sen (kiracı)") },
      { id: "owner", name: "Kemal Bey", label: L("Landlord", "المالك", "Ev sahibi") },
    ],
    lines: [
      { speaker: "owner", tr: "Alo, buyurun?", gloss: G("Hello, go ahead?", "ألو، تفضّل؟") },
      { speaker: "you", tr: "Kemal Bey, iyi günler. Kiracınızım. Kombi bir haftadır çalışmıyor; geçen hafta size haber vermiştim.", gloss: G("Kemal Bey, good afternoon. I'm your tenant. The boiler hasn't worked for a week; I had told you last week.", "كمال بيه، نهارك سعيد. أنا المستأجر. السخّان لا يعمل منذ أسبوع، وكنت قد أخبرتك الأسبوع الماضي."), register: "formal" },
      { speaker: "owner", tr: "Haklısınız, kusura bakmayın. Ustaya söylemiştim ama gelmemiş anlaşılan.", gloss: G("You're right, I'm sorry. I had told the repairman, but apparently he didn't come.", "معك حق، المعذرة. كنت قد قلت للفنّي لكن يبدو أنه لم يأتِ."), register: "formal" },
      { speaker: "you", tr: "Hava çok soğuk ve çocuklar hasta oldu. Kombiyi bu hafta tamir ettirmeniz gerekiyor.", gloss: G("It's very cold and the children got sick. You need to have the boiler repaired this week.", "الجو بارد جدًّا ومرض الأطفال. يجب أن تُصلحوا السخّان هذا الأسبوع."), register: "formal" },
      { speaker: "owner", tr: "Tabii. Yarın sabah başka bir usta göndereceğim. Masrafı ben karşılarım.", gloss: G("Of course. Tomorrow morning I'll send another repairman. I'll cover the cost.", "بالطبع. سأرسل فنّيًّا آخر صباح الغد، وأنا أتحمّل التكاليف."), register: "formal" },
      { speaker: "you", tr: "Teşekkür ederim. Ancak yarın da gelmezse kiradan düşmek zorunda kalacağım.", gloss: G("Thank you. However, if he doesn't come tomorrow either, I'll have to deduct it from the rent.", "شكرًا. لكن إن لم يأتِ غدًا أيضًا فسأضطرّ إلى خصم المبلغ من الإيجار."), register: "formal" },
      { speaker: "owner", tr: "Merak etmeyin, gelecek. Faturayı da bana gönderirsiniz.", gloss: G("Don't worry, he'll come. And send me the invoice.", "لا تقلق، سيأتي. وأرسل لي الفاتورة أيضًا."), register: "formal" },
      { speaker: "you", tr: "Anlaştık. İyi günler.", gloss: G("Agreed. Have a good day.", "اتفقنا. نهارك سعيد.") },
    ],
    vocab: ["tamir", "ustasi", "fatura", "kira", "gondermek"],
    culture: L(
      "In Türkiye the landlord (ev sahibi) usually pays for major repairs such as the boiler (kombi), while the tenant pays small ones. Contracts are commonly for one year, and rent increases are regulated by law. Being firm but polite — Kemal Bey, kusura bakmayın, anlaştık — works better than anger.",
      "في تركيا يدفع المالك (ev sahibi) عادةً تكاليف الإصلاحات الكبيرة مثل السخّان (kombi)، ويدفع المستأجر الصغيرة. والعقود سنوية غالبًا، وزيادات الإيجار ينظّمها القانون. والحزم مع الأدب — Kemal Bey وkusura bakmayın وanlaştık — أنجع من الغضب.",
      "Büyük tamirler ev sahibine; kibar ama kararlı ol.",
    ),
    expressions: [
      { tr: "Size haber vermiştim.", gloss: G("I had told you.", "كنت قد أخبرتك."), register: "neutral" },
      { tr: "Tamir ettirmeniz gerekiyor.", gloss: G("You need to have it repaired.", "يجب أن تُصلحوه."), register: "formal" },
      { tr: "Masrafı ben karşılarım.", gloss: G("I'll cover the cost.", "أنا أتحمّل التكاليف."), register: "formal" },
      { tr: "Anlaştık.", gloss: G("Agreed. / Deal.", "اتفقنا."), register: "neutral" },
    ],
    questions: [
      choice({ id: "sb2a-q1", skill: "listening", prompt: Q, stimulus: { tr: "Kombi ne zamandan beri bozuk?" }, options: [{ gloss: G("for a week", "منذ أسبوع") }, { gloss: G("since yesterday", "منذ أمس") }, { gloss: G("for a month", "منذ شهر") }], answer: 0, explain: L("“Kombi bir haftadır çalışmıyor.”", "«Kombi bir haftadır çalışmıyor.»", "bir haftadır") }),
      choice({ id: "sb2a-q2", skill: "listening", prompt: Q, stimulus: { tr: "Masrafı kim ödeyecek?" }, options: [{ gloss: G("the landlord", "المالك") }, { gloss: G("the tenant", "المستأجر") }, { gloss: G("the repairman", "الفنّي") }], answer: 0, explain: L("“Masrafı ben karşılarım.” (Kemal Bey)", "«Masrafı ben karşılarım.» (كمال بيه)", "ev sahibi") }),
      choice({ id: "sb2a-q3", skill: "reading", prompt: L("Ask firmly for a repair (have it done):", "اطلب الإصلاح بحزم (أن يُنجَز):", "Kararlı bir şekilde tamir iste:"), options: [{ tr: "Bu hafta tamir ettirmeniz gerekiyor." }, { tr: "Bu hafta tamir edildiniz." }, { tr: "Tamir belki olur, bilmem." }], answer: 0, explain: L("Causative + necessity: tamir ettirmeniz gerekiyor.", "تعدية + وجوب: tamir ettirmeniz gerekiyor.", "ettirmeniz") }),
    ],
  },
  {
    id: "radio-interview",
    level: "B2",
    emoji: "📻",
    scene: "radio",
    title: L("A local radio interview", "مقابلة في إذاعة محلية", "Yerel radyo röportajı"),
    setting: L("A radio station in Antakya interviews you about volunteering after the earthquake.", "إذاعة في أنطاكية تُجري معك مقابلة عن التطوّع بعد الزلزال.", "Antakya'da bir radyo, depremden sonraki gönüllülüğün hakkında seninle konuşuyor."),
    roles: [
      { id: "you", name: "Sen", label: L("You (volunteer)", "أنت (متطوّع)", "Sen (gönüllü)") },
      { id: "host", name: "Sunucu", label: L("Radio host", "مقدّم البرنامج", "Sunucu") },
    ],
    lines: [
      { speaker: "host", tr: "Bugün stüdyomuzda bir gönüllü var. Hoş geldiniz! Neden Hatay'a geldiniz?", gloss: G("Today we have a volunteer in our studio. Welcome! Why did you come to Hatay?", "معنا اليوم في الاستوديو متطوّع. أهلًا بك! لماذا جئت إلى هاتاي؟"), register: "formal" },
      { speaker: "you", tr: "Hoş bulduk. Depremi haberlerde görünce yerimde duramadım. Arapça ve Türkçe bildiğim için tercümanlık yapabileceğimi düşündüm.", gloss: G("Thank you. When I saw the earthquake on the news, I couldn't stay still. Since I know Arabic and Turkish, I thought I could interpret.", "شكرًا. حين رأيت الزلزال في الأخبار لم أستطع البقاء مكتوف اليدين. ولأنني أعرف العربية والتركية فكّرت أنني أستطيع الترجمة.") },
      { speaker: "host", tr: "Zor olmadı mı?", gloss: G("Wasn't it hard?", "ألم يكن الأمر صعبًا؟") },
      { speaker: "you", tr: "Elbette zordu. Çadırlarda yaşamamıza rağmen insanlar bize hep çay ikram etti. Üstelik herkes birbirine yardım ediyordu.", gloss: G("Of course it was hard. Even though we lived in tents, people always offered us tea. Moreover, everyone was helping each other.", "بالطبع كان صعبًا. ورغم أننا عشنا في الخيام كان الناس يقدّمون لنا الشاي دائمًا، وعلاوة على ذلك كان الجميع يساعد بعضهم بعضًا.") },
      { speaker: "host", tr: "Sizce en büyük ihtiyaç neydi?", gloss: G("In your opinion, what was the greatest need?", "برأيك ما كانت أكبر حاجة؟"), register: "formal" },
      { speaker: "you", tr: "İlk günlerde barınma. Ancak bence asıl ihtiyaç psikolojik destekti; çocuklar çok korkmuştu.", gloss: G("Shelter in the first days. But in my view the real need was psychological support; the children had been very frightened.", "المأوى في الأيام الأولى. لكن برأيي كانت الحاجة الحقيقية الدعم النفسي، فقد كان الأطفال خائفين جدًّا.") },
      { speaker: "host", tr: "Dinleyicilerimize ne söylemek istersiniz?", gloss: G("What would you like to say to our listeners?", "ماذا تودّ أن تقول لمستمعينا؟"), register: "formal" },
      { speaker: "you", tr: "Dayanışma sayesinde bu şehir yeniden ayağa kalkacak. Herkes bir şey yapabilir.", gloss: G("Thanks to solidarity this city will stand up again. Everyone can do something.", "بفضل التضامن ستنهض هذه المدينة من جديد. كلّ إنسان يستطيع أن يفعل شيئًا.") },
    ],
    vocab: ["deprem", "dayanisma", "umut", "yeniden", "ragmen", "ustelik"],
    culture: L(
      "After the February 2023 earthquakes, millions of people in Türkiye and Syria volunteered, donated or opened their homes. AFAD is the state disaster agency; AHBAP and the Turkish Red Crescent (Kızılay) are well-known aid organisations. On air, Turkish hosts use siz and polite forms like “Hoş geldiniz” and “Ne söylemek istersiniz?”",
      "بعد زلازل شباط/فبراير 2023 تطوّع ملايين الناس في تركيا وسوريا أو تبرّعوا أو فتحوا بيوتهم. AFAD هي الهيئة الحكومية للكوارث، وAHBAP والهلال الأحمر التركي (Kızılay) من منظمات الإغاثة المعروفة. وعلى الهواء يستخدم المقدّمون الأتراك siz والصيغ المهذّبة مثل «Hoş geldiniz» و«Ne söylemek istersiniz?».",
      "2023 depremi, AFAD, Kızılay, AHBAP; radyoda resmî dil.",
    ),
    expressions: [
      { tr: "Yerimde duramadım.", gloss: G("I couldn't sit still (I had to act).", "لم أستطع البقاء مكتوف اليدين."), register: "neutral" },
      { tr: "Sizce en büyük ihtiyaç neydi?", gloss: G("In your opinion, what was the greatest need?", "برأيك ما كانت أكبر حاجة؟"), register: "formal" },
      { tr: "Dayanışma sayesinde…", gloss: G("Thanks to solidarity…", "بفضل التضامن…"), register: "neutral" },
    ],
    questions: [
      choice({ id: "sb2b-q1", skill: "listening", prompt: Q, stimulus: { tr: "Gönüllü neden tercümanlık yapabileceğini düşündü?" }, options: [{ gloss: G("because he knows Arabic and Turkish", "لأنه يعرف العربية والتركية") }, { gloss: G("because he is a doctor", "لأنه طبيب") }, { gloss: G("because he lives in Hatay", "لأنه يعيش في هاتاي") }], answer: 0, explain: L("“Arapça ve Türkçe bildiğim için…”", "«Arapça ve Türkçe bildiğim için…»", "bildiği için") }),
      choice({ id: "sb2b-q2", skill: "listening", prompt: Q, stimulus: { tr: "Gönüllüye göre asıl ihtiyaç neydi?" }, options: [{ gloss: G("psychological support", "الدعم النفسي") }, { gloss: G("food", "الطعام") }, { gloss: G("money", "المال") }], answer: 0, explain: L("“…bence asıl ihtiyaç psikolojik destekti.”", "«…bence asıl ihtiyaç psikolojik destekti.»", "psikolojik destek") }),
      choice({ id: "sb2b-q3", skill: "reading", prompt: L("Which sentence contains a concession?", "أيّ جملة تتضمّن تنازلًا؟", "Hangi cümlede karşıtlık var?"), options: [{ tr: "Çadırlarda yaşamamıza rağmen insanlar bize çay ikram etti." }, { tr: "Herkes birbirine yardım ediyordu." }, { tr: "İlk günlerde barınma." }], answer: 0, explain: L("-mAmIzA rağmen = even though we…", "‎-mAmIzA rağmen = رغم أننا…", "rağmen") }),
    ],
  },
  {
    id: "team-meeting",
    level: "B2",
    emoji: "📊",
    scene: "meeting",
    title: L("A team meeting", "اجتماع فريق العمل", "Ekip toplantısı"),
    setting: L("At a citrus export company in Mersin, the team discusses why sales fell.", "في شركة لتصدير الحمضيات في مرسين يناقش الفريق سبب انخفاض المبيعات.", "Mersin'de bir narenciye ihracat şirketinde ekip satışların neden düştüğünü konuşuyor."),
    roles: [
      { id: "you", name: "Sen", label: L("You (sales specialist)", "أنت (أخصائي مبيعات)", "Sen (satış uzmanı)") },
      { id: "boss", name: "Aylin Hanım", label: L("Manager", "المديرة", "Müdür") },
    ],
    lines: [
      { speaker: "boss", tr: "Arkadaşlar, bu çeyrekte ihracatımız yüzde yirmi düştü. Sizce bunun nedeni ne olabilir?", gloss: G("Colleagues, this quarter our exports fell by twenty percent. What do you think the reason could be?", "زملائي، انخفضت صادراتنا هذا الربع بنسبة عشرين في المئة. برأيكم ما السبب؟"), register: "formal" },
      { speaker: "you", tr: "Bence iki neden var. Birincisi, kuraklık yüzünden ürün azaldı. İkincisi, nakliye fiyatları çok arttı.", gloss: G("I think there are two reasons. First, the harvest shrank because of the drought. Second, shipping prices rose a lot.", "برأيي هناك سببان: أولًا قلّ المحصول بسبب الجفاف، وثانيًا ارتفعت أسعار الشحن كثيرًا.") },
      { speaker: "boss", tr: "Peki, rakiplerimiz nasıl bu kadar ucuz satıyor?", gloss: G("So how are our competitors selling so cheaply?", "إذن كيف يبيع منافسونا بهذا الرخص؟"), register: "formal" },
      { speaker: "you", tr: "Muhtemelen devletten destek almışlardır. Ayrıca bazıları ürünlerini doğrudan Körfez'e gönderiyor.", gloss: G("They've probably received state support. Also, some are sending their products directly to the Gulf.", "على الأرجح حصلوا على دعم حكومي. كما أن بعضهم يرسل منتجاته مباشرة إلى الخليج.") },
      { speaker: "boss", tr: "Körfez pazarı ilginç. Ancak orada tanıdığımız yok.", gloss: G("The Gulf market is interesting. But we don't know anyone there.", "سوق الخليج مثير للاهتمام، لكن لا نعرف أحدًا هناك."), register: "formal" },
      { speaker: "you", tr: "Arapça bildiğim için ilk görüşmeleri ben yapabilirim. Fuar zamanı Dubai'ye gitsek iyi olur.", gloss: G("Since I know Arabic, I can do the first meetings. It would be good if we went to Dubai at trade-fair time.", "لأنني أعرف العربية أستطيع إجراء الاتصالات الأولى. ومن الجيد لو ذهبنا إلى دبي في موعد المعرض.") },
      { speaker: "boss", tr: "Güzel fikir. Önümüzdeki hafta bir rapor hazırlar mısınız?", gloss: G("Good idea. Could you prepare a report next week?", "فكرة جيدة. هل تُعدّ تقريرًا الأسبوع القادم؟"), register: "formal" },
      { speaker: "you", tr: "Tabii, cumaya kadar size gönderirim.", gloss: G("Of course, I'll send it to you by Friday.", "بالطبع، سأرسله لك قبل الجمعة.") },
    ],
    vocab: ["ihracat", "kuraklik", "narenciye", "rapor", "dusus", "ayrica"],
    culture: L(
      "Turkish business meetings often start with tea and small talk, and colleagues address the manager with Hanım / Bey. Opinions are usually softened (Bence…, Muhtemelen…). Mersin is Türkiye’s biggest citrus exporter, and Arabic speakers are valuable for trade with the Gulf and Iraq.",
      "كثيرًا ما تبدأ اجتماعات العمل التركية بالشاي والحديث الجانبي، ويخاطب الزملاء المدير بـ Hanım / Bey. وتُقدَّم الآراء عادةً بلطف (Bence… وMuhtemelen…). ومرسين أكبر مُصدّر للحمضيات في تركيا، والناطقون بالعربية مطلوبون للتجارة مع الخليج والعراق.",
      "Toplantı kültürü; Mersin narenciye ihracatı.",
    ),
    expressions: [
      { tr: "Sizce bunun nedeni ne olabilir?", gloss: G("What do you think the reason could be?", "برأيكم ما السبب؟"), register: "formal" },
      { tr: "Bence iki neden var.", gloss: G("I think there are two reasons.", "برأيي هناك سببان."), register: "neutral" },
      { tr: "Muhtemelen … almışlardır.", gloss: G("They have probably received …", "على الأرجح حصلوا على …"), register: "neutral" },
      { tr: "Cumaya kadar gönderirim.", gloss: G("I'll send it by Friday.", "سأرسله قبل الجمعة."), register: "neutral" },
    ],
    questions: [
      choice({ id: "sb2c-q1", skill: "listening", prompt: Q, stimulus: { tr: "İhracat neden düştü?" }, options: [{ gloss: G("drought and higher shipping prices", "الجفاف وارتفاع أسعار الشحن") }, { gloss: G("a strike", "إضراب") }, { gloss: G("a new law", "قانون جديد") }], answer: 0, explain: L("“…kuraklık yüzünden ürün azaldı … nakliye fiyatları çok arttı.”", "«…kuraklık yüzünden ürün azaldı … nakliye fiyatları çok arttı.»", "kuraklık, nakliye") }),
      choice({ id: "sb2c-q2", skill: "listening", prompt: Q, stimulus: { tr: "Rapor ne zamana kadar hazır olacak?" }, options: [{ gloss: G("by Friday", "قبل الجمعة") }, { gloss: G("tomorrow", "غدًا") }, { gloss: G("next month", "الشهر القادم") }], answer: 0, explain: L("“…cumaya kadar size gönderirim.”", "«…cumaya kadar size gönderirim.»", "cumaya kadar") }),
      choice({ id: "sb2c-q3", skill: "reading", prompt: L("Make a cautious guess about competitors:", "قدّم تخمينًا حذرًا عن المنافسين:", "Rakipler hakkında temkinli tahmin:"), options: [{ tr: "Muhtemelen devletten destek almışlardır." }, { tr: "Kesinlikle destek aldılar, biliyorum." }, { tr: "Destek alsınlar." }], answer: 0, explain: L("muhtemelen + -mIşlArdIr = they’ve probably…", "muhtemelen + ‎-mIşlArdIr = على الأرجح أنهم…", "almışlardır") }),
    ],
  },
];
