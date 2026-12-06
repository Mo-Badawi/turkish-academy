import type { Gloss, L10n } from "./types";

export interface Letter {
  upper: string;
  lower: string;
  word: string;
  gloss: Gloss;
  emoji: string;
  sound: L10n;
  /** Letters that look like English/French ones but sound different. */
  tricky?: boolean;
}

const l = (upper: string, lower: string, word: string, en: string, ar: string, emoji: string, sound: L10n, tricky = false): Letter => ({
  upper,
  lower,
  word,
  gloss: { en, ar },
  emoji,
  sound,
  tricky,
});
const s = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });

export const ALPHABET: Letter[] = [
  l("A", "a", "araba", "car", "سيارة", "🚗", s("like “a” in “father”, but short", "كالفتحة: «a»", "“a” sesi")),
  l("B", "b", "balık", "fish", "سمك", "🐟", s("like English “b”", "مثل «ب»", "“b” sesi")),
  l("C", "c", "cami", "mosque", "مسجد", "🕌", s("like “j” in “jam” — never “k” or “s”", "مثل «ج» الفصيحة (dj)", "“ce” sesi — “cami”deki gibi"), true),
  l("Ç", "ç", "çay", "tea", "شاي", "🍵", s("like “ch” in “chair”", "صوت «تش»", "“çe” sesi"), true),
  l("D", "d", "deniz", "sea", "بحر", "🌊", s("like English “d”", "مثل «د»", "“d” sesi")),
  l("E", "e", "ev", "house", "بيت", "🏠", s("like “e” in “bed”", "مثل e في bed — بين الفتحة والكسرة", "“e” sesi")),
  l("F", "f", "fil", "elephant", "فيل", "🐘", s("like English “f”", "مثل «ف»", "“f” sesi")),
  l("G", "g", "göz", "eye", "عين", "👁️", s("always hard, like “g” in “go”", "دائمًا كالجيم المصرية (g)", "“g” sesi — her zaman sert")),
  l("Ğ", "ğ", "dağ", "mountain", "جبل", "⛰️", s("“soft g”: silent; it lengthens the vowel before it. Never starts a word.", "«الغين اللينة»: لا تُنطق، بل تُطيل الحرف المتحرك الذي قبلها، ولا تأتي في أول الكلمة.", "“yumuşak g”: önceki ünlüyü uzatır; kelime başında gelmez."), true),
  l("H", "h", "hastane", "hospital", "مستشفى", "🏥", s("like “h” in “hello”", "مثل «هـ»", "“h” sesi")),
  l("I", "ı", "ışık", "light", "ضوء", "💡", s("dotless ı: like the “a” in “about” — lips relaxed, not smiling", "«ı» بلا نقطة: صوت مكتوم قريب من الكسرة مع إرخاء الشفتين — لا مقابل له في العربية", "noktasız “ı” sesi"), true),
  l("İ", "i", "iki", "two", "اثنان", "2️⃣", s("like “ee” in “see”, but short", "مثل الكسرة «إي» القصيرة", "noktalı “i” sesi")),
  l("J", "j", "jeton", "token", "قطعة رمزية", "🪙", s("like “s” in “measure” (rare, mostly loanwords)", "مثل «ج» الشامية (zh)", "“j” sesi — genellikle yabancı kökenli kelimelerde"), true),
  l("K", "k", "kedi", "cat", "قطة", "🐈", s("like English “k”", "مثل «ك»", "“k” sesi")),
  l("L", "l", "limon", "lemon", "ليمون", "🍋", s("like English “l”", "مثل «ل»", "“l” sesi")),
  l("M", "m", "masa", "table", "طاولة", "🪵", s("like English “m”", "مثل «م»", "“m” sesi")),
  l("N", "n", "nane", "mint", "نعناع", "🌿", s("like English “n”", "مثل «ن»", "“n” sesi")),
  l("O", "o", "okul", "school", "مدرسة", "🏫", s("like “o” in “more”, short and rounded", "ضمة مفتوحة «أو» قصيرة", "“o” sesi")),
  l("Ö", "ö", "öğretmen", "teacher", "معلّم", "🧑‍🏫", s("say “e” (bed) while rounding your lips — like German ö", "انطق «e» مع ضمّ الشفتين — لا مقابل له في العربية", "“ö” sesi"), true),
  l("P", "p", "peynir", "cheese", "جبن", "🧀", s("like English “p”", "مثل الباء لكن بنفَس وبدون صوت (p)", "“p” sesi")),
  l("R", "r", "restoran", "restaurant", "مطعم", "🍽️", s("a light tapped “r”, softer at the end of words", "مثل «ر» خفيفة", "“r” sesi")),
  l("S", "s", "su", "water", "ماء", "💧", s("always “s” as in “sun”, never “z”", "مثل «س» دائمًا", "“s” sesi")),
  l("Ş", "ş", "şeker", "sugar", "سكّر", "🍬", s("like “sh” in “shoe”", "مثل «ش»", "“ş” sesi"), true),
  l("T", "t", "tavuk", "chicken", "دجاج", "🍗", s("like English “t”", "مثل «ت»", "“t” sesi")),
  l("U", "u", "uçak", "aeroplane", "طائرة", "✈️", s("like “oo” in “book”", "مثل الضمة «أُ»", "“u” sesi")),
  l("Ü", "ü", "üzüm", "grapes", "عنب", "🍇", s("say “ee” while rounding your lips — like French “u” in “tu”", "انطق «إي» مع ضمّ الشفتين — لا مقابل له في العربية", "“ü” sesi"), true),
  l("V", "v", "vazo", "vase", "مزهرية", "🏺", s("like English “v” (softer, close to “w” between vowels)", "مثل «ڤ»", "“v” sesi")),
  l("Y", "y", "yumurta", "egg", "بيضة", "🥚", s("always a consonant, like “y” in “yes”", "مثل «ي» الساكنة", "“y” sesi")),
  l("Z", "z", "zeytin", "olive", "زيتون", "🫒", s("like English “z”", "مثل «ز»", "“z” sesi")),
];
