import { L, G, choice } from "./builders";
import type { Scenario } from "./types";

const Q = L("Comprehension check", "سؤال فهم", "Anlama sorusu");

export const SCENARIOS_C2: Scenario[] = [
  {
    id: "court-interpreter",
    level: "C2",
    emoji: "⚖️",
    scene: "court",
    title: L("Interpreting in court", "الترجمة في المحكمة", "Mahkemede tercümanlık"),
    setting: L("At the Istanbul courthouse you act as a sworn interpreter for an Arabic-speaking witness in a rental dispute.", "في قصر العدل بإسطنبول تعمل مترجمًا محلّفًا لشاهد ناطق بالعربية في نزاع على إيجار.", "İstanbul Adliyesi'nde bir kira uyuşmazlığında Arapça konuşan bir tanık için yeminli tercümansın."),
    roles: [
      { id: "you", name: "Sen", label: L("You (interpreter)", "أنت (المترجم)", "Sen (tercüman)") },
      { id: "judge", name: "Hâkim", label: L("Judge", "القاضي", "Hâkim") },
    ],
    lines: [
      { speaker: "judge", tr: "Tercüman hanım, tanığa davalıyı ne zamandan beri tanıdığını sorar mısınız?", gloss: G("Madam interpreter, would you ask the witness how long she has known the defendant?", "سيّدتي المترجمة، هل تسألين الشاهدة منذ متى تعرف المدّعى عليه؟"), register: "formal" },
      { speaker: "you", tr: "Sayın Hâkim, tanık davalıyı yaklaşık beş yıldır tanıdığını, aynı apartmanda oturduklarını beyan ediyor.", gloss: G("Your Honour, the witness states that she has known the defendant for about five years and that they live in the same building.", "حضرة القاضي، تُفيد الشاهدة بأنها تعرف المدّعى عليه منذ خمس سنوات تقريبًا وأنهما يسكنان في العمارة نفسها."), register: "formal" },
      { speaker: "judge", tr: "Kiranın banka yoluyla mı, elden mi ödendiğini biliyor mu?", gloss: G("Does she know whether the rent was paid by bank or in cash?", "هل تعرف إن كان الإيجار يُدفع عن طريق المصرف أم يدًا بيد؟"), register: "formal" },
      { speaker: "you", tr: "Tanık, kiranın elden ödendiğini birkaç kez bizzat gördüğünü, ancak miktarını bilmediğini söylüyor.", gloss: G("The witness says she personally saw the rent being paid in cash several times, but she doesn't know the amount.", "تقول الشاهدة إنها رأت بنفسها دفع الإيجار يدًا بيد عدّة مرّات، لكنها لا تعرف المبلغ."), register: "formal" },
      { speaker: "judge", tr: "Bu beyan tutanağa geçirilsin. Davacı vekilinin bir sorusu var mı?", gloss: G("Let this statement be entered into the record. Does the plaintiff's counsel have a question?", "ليُدوَّن هذا الإفادة في المحضر. هل لوكيل المدّعي سؤال؟"), register: "formal" },
      { speaker: "you", tr: "Sayın Hâkim, izin verirseniz bir düzeltme yapmak istiyorum: tanık “beş yıl” değil, “beş yıldan fazla” dedi.", gloss: G("Your Honour, with your permission I'd like to make a correction: the witness said not “five years” but “more than five years”.", "حضرة القاضي، اسمحوا لي بتصحيح: لم تقل الشاهدة «خمس سنوات» بل «أكثر من خمس سنوات»."), register: "formal" },
      { speaker: "judge", tr: "Düzeltme not edildi, teşekkür ederiz. Duruşma on beş dakika ara verilmiştir.", gloss: G("The correction is noted, thank you. The hearing is adjourned for fifteen minutes.", "دُوِّن التصحيح، شكرًا لكِ. رُفعت الجلسة خمس عشرة دقيقة."), register: "formal" },
    ],
    vocab: ["mahkeme", "tanik", "hakim", "dava", "uyusmazlik", "bilirkisi"],
    culture: L(
      "In Turkish courts, anyone who does not speak Turkish has the right to a free interpreter (tercüman). Sworn interpreters (yeminli tercüman) take an oath and must translate everything exactly — including corrections of their own mistakes. Judges are addressed as “Sayın Hâkim” or “Sayın Başkan” when presiding over a panel.",
      "في المحاكم التركية يحقّ لكل مَن لا يتكلّم التركية الحصول على مترجم مجّاني. ويؤدّي المترجمون المحلّفون اليمين ويجب أن يترجموا كل شيء بدقّة، بما في ذلك تصحيح أخطائهم. ويُخاطَب القضاة بـ «Sayın Hâkim» أو «Sayın Başkan» حين يترأّسون هيئة.",
      "Ücretsiz tercüman hakkı; yeminli tercüman; “Sayın Hâkim”.",
    ),
    expressions: [
      { tr: "…-DIğInI beyan ediyor.", gloss: G("…states that…", "…يُفيد بأنّ…"), register: "formal" },
      { tr: "Tutanağa geçirilsin.", gloss: G("Let it be entered into the record.", "ليُدوَّن في المحضر."), register: "formal" },
      { tr: "İzin verirseniz bir düzeltme yapmak istiyorum.", gloss: G("With your permission, I'd like to make a correction.", "اسمحوا لي بتصحيح."), register: "formal" },
      { tr: "Duruşmaya ara verilmiştir.", gloss: G("The hearing is adjourned.", "رُفعت الجلسة."), register: "formal" },
    ],
    questions: [
      choice({ id: "sc2a-q1", skill: "listening", prompt: Q, stimulus: { tr: "Tanık kiranın nasıl ödendiğini söylüyor?" }, options: [{ gloss: G("In cash", "يدًا بيد") }, { gloss: G("By bank transfer", "بتحويل مصرفي") }, { gloss: G("She doesn't know", "لا تعرف") }], answer: 0, explain: L("“…kiranın elden ödendiğini … bizzat gördüğünü…”", "«…kiranın elden ödendiğini … bizzat gördüğünü…»", "elden") }),
      choice({ id: "sc2a-q2", skill: "listening", prompt: Q, stimulus: { tr: "Tercüman neyi düzeltiyor?" }, options: [{ gloss: G("“five years” → “more than five years”", "«خمس سنوات» ← «أكثر من خمس سنوات»") }, { gloss: G("The amount of rent", "مبلغ الإيجار") }, { gloss: G("The judge's name", "اسم القاضي") }], answer: 0, explain: L("“…“beş yıl” değil, “beş yıldan fazla” dedi.”", "«…“beş yıl” değil, “beş yıldan fazla” dedi.»", "beş yıldan fazla") }),
      choice({ id: "sc2a-q3", skill: "reading", prompt: L("Report a statement formally in court:", "انقل إفادة رسميًّا في المحكمة:", "Mahkemede resmî aktarım:"), options: [{ tr: "Tanık, olay saatinde evde olduğunu beyan ediyor." }, { tr: "Tanık diyor ki evdeymiş falan." }, { tr: "Tanık evde, bitti." }], answer: 0, explain: L("-DIğInI beyan ediyor = formal reporting.", "‎-DIğInI beyan ediyor = نقل رسمي.", "beyan ediyor") }),
    ],
  },
  {
    id: "tv-debate",
    level: "C2",
    emoji: "📺",
    scene: "news",
    title: L("A live TV debate", "مناظرة تلفزيونية مباشرة", "Canlı yayında tartışma"),
    setting: L("You are invited to a live TV debate on “Should Ottoman Turkish be compulsory in high schools?” The presenter and another guest challenge you.", "دُعيت إلى مناظرة تلفزيونية مباشرة حول «هل يجب أن تكون العثمانية إلزامية في المدارس الثانوية؟» ويضغط عليك المقدّم وضيف آخر.", "“Osmanlıca liselerde zorunlu olmalı mı?” konulu canlı bir tartışma programına konuksun."),
    roles: [
      { id: "you", name: "Sen", label: L("You (guest)", "أنت (ضيف)", "Sen (konuk)") },
      { id: "host", name: "Sunucu", label: L("Presenter", "المقدّم", "Sunucu") },
      { id: "guest", name: "Doç. Dr. Yalçın", label: L("Other guest", "الضيف الآخر", "Diğer konuk") },
    ],
    lines: [
      { speaker: "host", tr: "İyi akşamlar. Konumuz tartışmalı: Osmanlıca zorunlu ders mi olmalı? Sizce?", gloss: G("Good evening. Our topic is controversial: should Ottoman be a compulsory subject? What do you think?", "مساء الخير. موضوعنا مثير للجدل: هل يجب أن تكون العثمانية مادة إلزامية؟ ما رأيك؟"), register: "formal" },
      { speaker: "you", tr: "Bence zorunlu değil, seçmeli olmalı. Osmanlıca bilmek arşivleri ve edebiyatı anlamak için büyük bir imkân; ancak her öğrenciye dayatılırsa ilgiden çok tepki doğurabilir.", gloss: G("I think it should be elective, not compulsory. Knowing Ottoman is a great opportunity for understanding archives and literature; but if it's imposed on every student it may provoke resistance more than interest.", "أرى أنها يجب أن تكون اختيارية لا إلزامية. فمعرفة العثمانية فرصة كبيرة لفهم الأرشيفات والأدب، لكن إذا فُرضت على كل طالب فقد تولّد نفورًا أكثر من الاهتمام."), register: "formal" },
      { speaker: "guest", tr: "Affedersiniz ama katılmıyorum. Kendi tarihini okuyamayan bir nesil, köklerinden kopar.", gloss: G("Excuse me, but I disagree. A generation that cannot read its own history is cut off from its roots.", "عذرًا، لكنني لا أوافق. الجيل الذي لا يستطيع قراءة تاريخه ينقطع عن جذوره."), register: "formal" },
      { speaker: "you", tr: "Bu kaygıyı anlıyorum ve tamamen haksız bulmuyorum. Ne var ki arşivlerin büyük kısmı zaten çevriliyor; asıl mesele, gençlerde tarih merakı uyandırmak.", gloss: G("I understand this concern and don't find it entirely unjustified. However, most of the archives are already being translated; the real issue is awakening an interest in history in young people.", "أفهم هذا القلق ولا أراه في غير محلّه تمامًا. غير أن معظم الأرشيفات تُترجَم أصلًا؛ والمسألة الحقيقية هي إيقاظ الفضول التاريخي لدى الشباب."), register: "formal" },
      { speaker: "host", tr: "Peki, kısaca toparlar mısınız? Otuz saniyeniz var.", gloss: G("Well, could you sum up briefly? You have thirty seconds.", "حسنًا، هل تلخّص باختصار؟ لديك ثلاثون ثانية."), register: "formal" },
      { speaker: "you", tr: "Özetle: Osmanlıca değerli bir mirastır; onu sevdirmenin yolu zorunluluk değil, iyi öğretmen ve seçme özgürlüğüdür.", gloss: G("In short: Ottoman is a valuable heritage; the way to make people love it isn't compulsion but good teachers and freedom of choice.", "باختصار: العثمانية إرث قيّم، والطريق إلى تحبيبها ليس الإلزام بل المعلّم الجيّد وحرّية الاختيار."), register: "formal" },
    ],
    vocab: ["osmanlica", "tartismali", "kamuoyu", "soylem", "karsi-gorus", "ozetlemek"],
    culture: L(
      "Political talk shows (tartışma programları) are hugely popular on Turkish TV and often loud — guests interrupt each other and presenters cut people off. Staying calm, conceding a point (“Bu kaygıyı anlıyorum”) and summarising clearly in a few seconds are signs of an excellent speaker. The Ottoman-in-schools debate is real: it was discussed nationally in 2014.",
      "برامج النقاش السياسي شائعة جدًّا في التلفزيون التركي وصاخبة غالبًا: يقاطع الضيوف بعضهم ويقطع المقدّمون الكلام. والهدوء والتسليم بنقطة («Bu kaygıyı anlıyorum») والتلخيص الواضح في ثوانٍ علامات المتحدّث الممتاز. والجدل حول تدريس العثمانية في المدارس حقيقي، فقد نوقش على المستوى الوطني عام 2014.",
      "Tartışma programları; sakin kalmak, bir noktayı kabul etmek, özetlemek.",
    ),
    expressions: [
      { tr: "Affedersiniz ama katılmıyorum.", gloss: G("Excuse me, but I disagree.", "عذرًا، لكنني لا أوافق."), register: "formal" },
      { tr: "Bu kaygıyı anlıyorum.", gloss: G("I understand this concern.", "أفهم هذا القلق."), register: "formal" },
      { tr: "Ne var ki…", gloss: G("However… (literary)", "غير أنّ…"), register: "formal" },
      { tr: "Özetle…", gloss: G("In short…", "باختصار…"), register: "neutral" },
    ],
    questions: [
      choice({ id: "sc2b-q1", skill: "listening", prompt: Q, stimulus: { tr: "Konuk Osmanlıca dersi için ne öneriyor?" }, options: [{ gloss: G("It should be elective", "أن تكون اختيارية") }, { gloss: G("It should be compulsory", "أن تكون إلزامية") }, { gloss: G("It should be abolished", "أن تُلغى") }], answer: 0, explain: L("“Bence zorunlu değil, seçmeli olmalı.”", "«Bence zorunlu değil, seçmeli olmalı.»", "seçmeli") }),
      choice({ id: "sc2b-q2", skill: "listening", prompt: Q, stimulus: { tr: "Doç. Dr. Yalçın'ın ana kaygısı nedir?" }, options: [{ gloss: G("A generation cut off from its roots", "جيل منقطع عن جذوره") }, { gloss: G("The cost of teachers", "كلفة المعلّمين") }, { gloss: G("Too many school hours", "كثرة الساعات الدراسية") }], answer: 0, explain: L("“…köklerinden kopar.”", "«…köklerinden kopar.»", "kökler") }),
      choice({ id: "sc2b-q3", skill: "reading", prompt: L("Concede a point, then counter (C2 style):", "سلّم بنقطة ثم ردّ (بأسلوب C2):", "Kabul et, sonra karşı çık:"), options: [{ tr: "Bu kaygıyı anlıyorum; ne var ki asıl mesele başka." }, { tr: "Yanlışsınız, bitti." }, { tr: "Kesinlikle belki haklısınız." }], answer: 0, explain: L("Concession + ne var ki + counter-argument.", "تسليم + ne var ki + حجّة مضادّة.", "ne var ki") }),
    ],
  },
  {
    id: "oral-exam",
    level: "C2",
    emoji: "🎓",
    scene: "interview",
    title: L("The final oral exam", "الامتحان الشفهي النهائي", "Son sözlü sınav"),
    setting: L("In a C2 proficiency exam in Istanbul, the examiner gives you a proverb and asks you to discuss it, then to explain an idiom and a dialect form.", "في امتحان كفاءة بمستوى C2 في إسطنبول يعطيك الممتحِن مثلًا ويطلب منك مناقشته، ثم شرح تعبير اصطلاحي وصيغة لهجية.", "İstanbul'da bir C2 yeterlik sınavında sınav görevlisi sana bir atasözü veriyor."),
    roles: [
      { id: "you", name: "Sen", label: L("You (candidate)", "أنت (المتقدّم)", "Sen (aday)") },
      { id: "exam", name: "Sınav görevlisi", label: L("Examiner", "الممتحِن", "Sınav görevlisi") },
    ],
    lines: [
      { speaker: "exam", tr: "“Bir lisan, bir insan” atasözünü nasıl yorumlarsınız?", gloss: G("How would you interpret the proverb “One language, one person”?", "كيف تفسّر المثل «لغة واحدة، إنسان واحد»؟"), register: "formal" },
      { speaker: "you", tr: "Bu atasözüne göre her yeni dil insana yeni bir kimlik kazandırır. Ben de Türkçe öğrendikçe kendimde yeni bir mizah anlayışı, yeni bir nezaket dili keşfettim.", gloss: G("According to this proverb, each new language gives a person a new identity. As I learned Turkish, I too discovered in myself a new sense of humour and a new language of politeness.", "بحسب هذا المثل تكسب كل لغة جديدة الإنسانَ هوية جديدة. وأنا أيضًا كلّما تعلّمت التركية اكتشفت في نفسي حسّ فكاهة جديدًا ولغة لطف جديدة."), register: "formal" },
      { speaker: "exam", tr: "Güzel. Peki “pabucu dama atılmak” deyimini bir örnekle açıklar mısınız?", gloss: G("Good. And could you explain the idiom “pabucu dama atılmak” with an example?", "جيّد. وهل تشرح التعبير «pabucu dama atılmak» بمثال؟"), register: "formal" },
      { speaker: "you", tr: "Birinin ya da bir şeyin gözden düşmesi, eskimesi demek. Örneğin akıllı telefonlar çıkınca fotoğraf makinelerinin pabucu dama atıldı.", gloss: G("It means someone or something falling out of favour, becoming outdated. For example, when smartphones came out, cameras fell out of favour.", "تعني أن يفقد شخص أو شيء مكانته ويصبح قديمًا. فمثلًا حين ظهرت الهواتف الذكية فقدت الكاميرات مكانتها."), register: "formal" },
      { speaker: "exam", tr: "Son olarak, Karadeniz'de duyduğunuz “geliyrum” biçimini ölçünlü dile nasıl çevirirsiniz?", gloss: G("Finally, how would you convert the form “geliyrum” you heard on the Black Sea into the standard language?", "أخيرًا، كيف تحوّل صيغة «geliyrum» التي سمعتها في البحر الأسود إلى اللغة المعيارية؟"), register: "formal" },
      { speaker: "you", tr: "“Geliyorum” olarak. Ama açıkçası bu ağızları duymak Türkçeyi daha da sevmemi sağladı.", gloss: G("As “geliyorum”. But honestly, hearing these dialects made me love Turkish even more.", "إلى «geliyorum». لكن بصراحة جعلني سماع هذه اللهجات أحبّ التركية أكثر."), register: "formal" },
      { speaker: "exam", tr: "Tebrik ederim. Türkçeniz gerçekten ustalık düzeyinde.", gloss: G("Congratulations. Your Turkish is truly at mastery level.", "أهنّئك. تركيتك حقًّا بمستوى الإتقان."), register: "formal" },
    ],
    vocab: ["atasozu", "pabucu-dama", "yoresel-agiz", "ustalik", "anadil-duzeyi", "olcunlu-dil"],
    culture: L(
      "Official Turkish proficiency is tested by exams such as the Yunus Emre Institute's TYS and university TÖMER exams, which include an oral part with a short presentation and discussion. Examiners value natural use of idioms and proverbs, register control and the ability to defend an opinion — exactly the C2 skills of this course. Remember: this course prepares you, but finishing it is not an official qualification.",
      "تُختبر الكفاءة الرسمية في التركية بامتحانات مثل TYS لمعهد يونس أمره وامتحانات TÖMER الجامعية، وتتضمّن جزءًا شفهيًّا فيه عرض قصير ونقاش. ويقدّر الممتحِنون الاستعمال الطبيعي للتعابير والأمثال، والتحكّم في المستوى اللغوي، والقدرة على الدفاع عن الرأي — وهي بالضبط مهارات C2 في هذه الدورة. تذكّر: هذه الدورة تهيّئك، لكن إتمامها ليس مؤهّلًا رسميًّا.",
      "TYS, TÖMER; bu kursu bitirmek resmî bir belge değildir.",
    ),
    expressions: [
      { tr: "Bu atasözüne göre…", gloss: G("According to this proverb…", "بحسب هذا المثل…"), register: "formal" },
      { tr: "…demek. Örneğin…", gloss: G("It means… For example…", "تعني… مثلًا…"), register: "neutral" },
      { tr: "Açıkçası…", gloss: G("Honestly / frankly…", "بصراحة…"), register: "neutral" },
    ],
    questions: [
      choice({ id: "sc2c-q1", skill: "listening", prompt: Q, stimulus: { tr: "Aday atasözünü nasıl yorumluyor?" }, options: [{ gloss: G("Each new language gives a new identity", "كل لغة جديدة تمنح هوية جديدة") }, { gloss: G("One language is enough", "لغة واحدة تكفي") }, { gloss: G("Languages are hard", "اللغات صعبة") }], answer: 0, explain: L("“…her yeni dil insana yeni bir kimlik kazandırır.”", "«…her yeni dil insana yeni bir kimlik kazandırır.»", "yeni kimlik") }),
      choice({ id: "sc2c-q2", skill: "listening", prompt: Q, stimulus: { tr: "Adayın deyim için verdiği örnek nedir?" }, options: [{ gloss: G("Cameras after smartphones", "الكاميرات بعد الهواتف الذكية") }, { gloss: G("Old shoes on a roof", "أحذية قديمة على السطح") }, { gloss: G("Newspapers after radio", "الجرائد بعد الإذاعة") }], answer: 0, explain: L("“…akıllı telefonlar çıkınca fotoğraf makinelerinin pabucu dama atıldı.”", "«…akıllı telefonlar çıkınca fotoğraf makinelerinin pabucu dama atıldı.»", "fotoğraf makineleri") }),
      choice({ id: "sc2c-q3", skill: "reading", prompt: L("Explain an idiom like a C2 speaker:", "اشرح تعبيرًا اصطلاحيًّا كمتحدّث بمستوى C2:", "Deyimi açıkla:"), options: [{ tr: "Gözden düşmek demek; örneğin eski telefonların pabucu dama atıldı." }, { tr: "Ayakkabıyı çatıya atmak demek, başka anlamı yok." }, { tr: "Bilmiyorum, deyim değil." }], answer: 0, explain: L("Meaning + example.", "المعنى + مثال.", "örnek") }),
    ],
  },
];
