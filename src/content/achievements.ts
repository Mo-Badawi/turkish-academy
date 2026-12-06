import { L } from "./builders";
import type { L10n } from "./types";
import type { UserData } from "@/lib/model";
import { lessonsCompleted, masteredCount, weekTotals, wordsLearned } from "@/lib/progress";

export interface Achievement {
  id: string;
  emoji: string;
  title: L10n;
  desc: L10n;
  /** Progress towards the goal: [current, target]. */
  progress: (d: UserData) => [number, number];
}

const passed = (d: UserData, id: string) => (d.tests[id]?.passed ? 1 : 0);

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-lesson", emoji: "🌱", title: L("First Steps", "الخطوات الأولى", "İlk Adımlar"), desc: L("Complete your first lesson.", "أكمل درسك الأول.", "İlk dersini tamamla."), progress: (d) => [lessonsCompleted(d), 1] },
  { id: "words-10", emoji: "🔟", title: L("First 10 Words", "أول 10 كلمات", "İlk 10 Kelime"), desc: L("Learn 10 Turkish words.", "تعلّم 10 كلمات تركية.", "10 kelime öğren."), progress: (d) => [wordsLearned(d), 10] },
  { id: "words-50", emoji: "📚", title: L("Word Collector", "جامع الكلمات", "Kelime Koleksiyoncusu"), desc: L("Learn 50 words.", "تعلّم 50 كلمة.", "50 kelime öğren."), progress: (d) => [wordsLearned(d), 50] },
  { id: "words-100", emoji: "💯", title: L("First 100 Words", "أول 100 كلمة", "İlk 100 Kelime"), desc: L("Learn 100 words.", "تعلّم 100 كلمة.", "100 kelime öğren."), progress: (d) => [wordsLearned(d), 100] },
  { id: "mastered-25", emoji: "🧠", title: L("Long-Term Memory", "ذاكرة طويلة المدى", "Uzun Süreli Hafıza"), desc: L("Master 25 words (stability ≥ 21 days).", "أتقن 25 كلمة (ثبات ≥ 21 يومًا).", "25 kelimede ustalaş."), progress: (d) => [masteredCount(d), 25] },
  { id: "first-conversation", emoji: "💬", title: L("First Conversation", "أول محادثة", "İlk Sohbet"), desc: L("Complete a real-life scenario.", "أكمل موقفًا من الحياة الواقعية.", "Bir gerçek hayat senaryosunu tamamla."), progress: (d) => [Object.values(d.scenarios).filter((s) => s.completed).length, 1] },
  { id: "role-player", emoji: "🎭", title: L("Role Player", "متقمّص الأدوار", "Rol Oyuncusu"), desc: L("Finish 5 role-plays.", "أنهِ 5 تمثيليات أدوار.", "5 rol oyunu bitir."), progress: (d) => [Object.values(d.scenarios).reduce((s, x) => s + x.roleplays, 0), 5] },
  { id: "streak-3", emoji: "🔥", title: L("On Fire", "مشتعل", "Alev Aldın"), desc: L("Reach a 3-day streak.", "حقّق سلسلة 3 أيام.", "3 günlük seri yap."), progress: (d) => [d.streak.longest, 3] },
  { id: "streak-7", emoji: "📅", title: L("First 7-Day Streak", "أول سلسلة 7 أيام", "İlk 7 Günlük Seri"), desc: L("Study 7 days in a row.", "ادرس 7 أيام متتالية.", "7 gün üst üste çalış."), progress: (d) => [d.streak.longest, 7] },
  { id: "streak-30", emoji: "🏆", title: L("Unstoppable", "لا يمكن إيقافك", "Durdurulamaz"), desc: L("Study 30 days in a row.", "ادرس 30 يومًا متتاليًا.", "30 gün üst üste çalış."), progress: (d) => [d.streak.longest, 30] },
  { id: "perfect", emoji: "✨", title: L("Flawless", "بلا أخطاء", "Kusursuz"), desc: L("Finish a lesson with 100% first-try accuracy.", "أنهِ درسًا بدقة 100% من المحاولة الأولى.", "Bir dersi hatasız bitir."), progress: (d) => [Object.values(d.lessons).some((l) => l.perfect) ? 1 : 0, 1] },
  { id: "istanbul", emoji: "🕌", title: L("Istanbul Explorer", "مستكشف إسطنبول", "İstanbul Kâşifi"), desc: L("Pass the İstanbul checkpoint.", "اجتز نقطة تفتيش إسطنبول.", "İstanbul kontrol noktasını geç."), progress: (d) => [passed(d, "cp-a1-u1") || (d.placementUnits.includes("a1-u1") ? 1 : 0), 1] },
  { id: "first-story", emoji: "📖", title: L("First Turkish Story", "أول قصة تركية", "İlk Türkçe Hikâye"), desc: L("Pass the A1 reading test.", "اجتز اختبار القراءة لمستوى A1.", "A1 okuma sınavını geç."), progress: (d) => [passed(d, "reading-a1"), 1] },
  { id: "writer", emoji: "✍️", title: L("First Words on Paper", "أولى كلماتك المكتوبة", "Kâğıttaki İlk Kelimeler"), desc: L("Submit a writing assignment.", "سلّم مهمة كتابية.", "Bir yazma ödevi gönder."), progress: (d) => [Object.keys(d.writing).length, 1] },
  { id: "speaker", emoji: "🎙️", title: L("Find Your Voice", "اعثر على صوتك", "Sesini Bul"), desc: L("Complete 10 speaking practices.", "أكمل 10 تمارين نطق.", "10 konuşma alıştırması yap."), progress: (d) => [d.speakingCount, 10] },
  { id: "reviewer", emoji: "🔁", title: L("Memory Builder", "باني الذاكرة", "Hafıza Ustası"), desc: L("Do 100 flashcard reviews.", "أنجز 100 مراجعة للبطاقات.", "100 kart tekrarı yap."), progress: (d) => [d.reviewsCount, 100] },
  { id: "grammar-5", emoji: "🧩", title: L("Grammar Detective", "محقّق القواعد", "Dilbilgisi Dedektifi"), desc: L("Practise 5 grammar topics.", "تدرّب على 5 موضوعات قواعد.", "5 dilbilgisi konusunda alıştırma yap."), progress: (d) => [d.grammarPracticed.length, 5] },
  { id: "xp-1000", emoji: "⭐", title: L("1,000 XP", "1000 نقطة خبرة", "1.000 XP"), desc: L("Earn 1,000 XP.", "اجمع 1000 نقطة خبرة.", "1.000 XP kazan."), progress: (d) => [d.xp, 1000] },
  { id: "a1-complete", emoji: "🎓", title: L("A1 Completed", "إتمام مستوى A1", "A1 Tamamlandı"), desc: L("Pass the A1 final examination.", "اجتز الاختبار النهائي لمستوى A1.", "A1 final sınavını geç."), progress: (d) => [passed(d, "final-a1"), 1] },
  { id: "words-250", emoji: "🗃️", title: L("250 Words", "250 كلمة", "250 Kelime"), desc: L("Learn 250 words.", "تعلّم 250 كلمة.", "250 kelime öğren."), progress: (d) => [wordsLearned(d), 250] },
  { id: "bursa", emoji: "🏔️", title: L("Bursa Explorer", "مستكشف بورصة", "Bursa Kâşifi"), desc: L("Pass the Bursa checkpoint.", "اجتز نقطة تفتيش بورصة.", "Bursa kontrol noktasını geç."), progress: (d) => [passed(d, "cp-a2-u1") || (d.placementUnits.includes("a2-u1") ? 1 : 0), 1] },
  { id: "a2-traveller", emoji: "🧳", title: L("Grand Tour", "الجولة الكبرى", "Büyük Tur"), desc: L("Pass all four A2 checkpoints.", "اجتز نقاط تفتيش A2 الأربع.", "Dört A2 kontrol noktasını geç."), progress: (d) => [["a2-u1", "a2-u2", "a2-u3", "a2-u4"].filter((u) => passed(d, `cp-${u}`) || d.placementUnits.includes(u)).length, 4] },
  { id: "reader-a2", emoji: "📰", title: L("Letters & Memories", "رسائل وذكريات", "Mektuplar ve Anılar"), desc: L("Pass the A2 reading test.", "اجتز اختبار القراءة لمستوى A2.", "A2 okuma sınavını geç."), progress: (d) => [passed(d, "reading-a2"), 1] },
  { id: "xp-3000", emoji: "🌟", title: L("3,000 XP", "3000 نقطة خبرة", "3.000 XP"), desc: L("Earn 3,000 XP.", "اجمع 3000 نقطة خبرة.", "3.000 XP kazan."), progress: (d) => [d.xp, 3000] },
  { id: "a2-complete", emoji: "🏅", title: L("A2 Completed", "إتمام مستوى A2", "A2 Tamamlandı"), desc: L("Pass the A2 final examination.", "اجتز الاختبار النهائي لمستوى A2.", "A2 final sınavını geç."), progress: (d) => [passed(d, "final-a2"), 1] },
];

export function isUnlocked(a: Achievement, d: UserData): boolean {
  const [c, t] = a.progress(d);
  return c >= t;
}

/* ─────────── Weekly challenges ─────────── */

export interface Challenge {
  id: string;
  emoji: string;
  title: L10n;
  target: number;
  bonus: number;
  value: (d: UserData) => number;
}

export const CHALLENGES: Challenge[] = [
  { id: "xp", emoji: "⚡", title: L("Earn 250 XP this week", "اجمع 250 نقطة خبرة هذا الأسبوع", "Bu hafta 250 XP kazan"), target: 250, bonus: 50, value: (d) => weekTotals(d).xp },
  { id: "reviews", emoji: "🗂️", title: L("Review 40 flashcards this week", "راجع 40 بطاقة هذا الأسبوع", "Bu hafta 40 kart tekrar et"), target: 40, bonus: 40, value: (d) => weekTotals(d).reviews },
  { id: "lessons", emoji: "📘", title: L("Finish 3 lessons or scenarios", "أنهِ 3 دروس أو مواقف", "3 ders veya senaryo bitir"), target: 3, bonus: 40, value: (d) => weekTotals(d).lessons + weekTotals(d).scenarios },
  { id: "speaking", emoji: "🎤", title: L("Practise speaking 5 times", "تدرّب على النطق 5 مرات", "5 kez konuşma alıştırması yap"), target: 5, bonus: 30, value: (d) => weekTotals(d).speaking },
];
