/**
 * Small authoring helpers so lesson files read like curriculum, not code.
 * Vocabulary-driven exercises derive their explanations from the vocab bank,
 * so every answer is always explained.
 */
import { getVocab } from "./vocabulary";
import type {
  ArrangeEx,
  ChoiceEx,
  DialogueEx,
  FillEx,
  Gloss,
  L10n,
  ListenEx,
  MatchEx,
  SpeakEx,
  SuffixEx,
  TranslateEx,
  TypeEx,
} from "./types";

export const L = (en: string, ar: string, tr: string): L10n => ({ en, ar, tr });
export const G = (en: string, ar: string): Gloss => ({ en, ar });

export const P = {
  meaning: L("What does this mean?", "ماذا تعني هذه الكلمة؟", "Bu ne demek?"),
  sayInTurkish: L("How do you say this in Turkish?", "كيف تقول هذا بالتركية؟", "Bunu Türkçe nasıl söylersin?"),
  picture: L("Choose the matching picture", "اختر الصورة المناسبة", "Doğru resmi seç"),
  listen: L("Listen and choose what you hear", "استمع واختر ما تسمعه", "Dinle ve duyduğunu seç"),
  match: L("Match the pairs", "طابِق بين الأزواج", "Eşleştir"),
  matchPics: L("Match the words with the pictures", "طابِق الكلمات مع الصور", "Kelimeleri resimlerle eşleştir"),
  type: L("Type the Turkish word", "اكتب الكلمة بالتركية", "Türkçe kelimeyi yaz"),
  dictation: L("Listen and type what you hear", "استمع واكتب ما تسمعه", "Dinle ve duyduğunu yaz"),
  arrange: L("Put the words in the right order", "رتّب الكلمات بالترتيب الصحيح", "Kelimeleri doğru sıraya koy"),
  translate: L("Translate into Turkish", "ترجم إلى التركية", "Türkçeye çevir"),
  fill: L("Fill in the blank", "املأ الفراغ", "Boşluğu doldur"),
  speak: L("Listen, then say it aloud", "استمع ثم انطقها بصوت عالٍ", "Dinle, sonra sesli söyle"),
  reply: L("Choose the best reply", "اختر الرد المناسب", "En uygun cevabı seç"),
  build: L("Build the word, suffix by suffix", "ابنِ الكلمة لاحقةً بعد لاحقة", "Kelimeyi ek ek kur"),
  read: L("Read and answer", "اقرأ وأجب", "Oku ve cevapla"),
};

const meaningExplain = (id: string): L10n => {
  const w = getVocab(id);
  return {
    en: `“${w.tr}” means “${w.gloss.en}”.`,
    ar: `«${w.tr}» تعني «${w.gloss.ar}».`,
    tr: `“${w.tr}” = ${w.gloss.en} / ${w.gloss.ar}`,
  };
};

/** Learner sees/hears the Turkish word and picks its meaning. */
export function meaningChoice(id: string, distractors: string[], exId?: string): ChoiceEx {
  const all = [id, ...distractors];
  return {
    id: exId ?? `mc-${id}`,
    kind: "choice",
    skill: "vocabulary",
    vocab: [id],
    prompt: P.meaning,
    stimulus: { tr: getVocab(id).tr, audio: true },
    options: all.map((d) => ({ gloss: getVocab(d).gloss })),
    answer: 0,
    explain: meaningExplain(id),
  };
}

/** Learner sees the meaning and picks the Turkish word. */
export function turkishChoice(id: string, distractors: string[], exId?: string): ChoiceEx {
  return {
    id: exId ?? `tc-${id}`,
    kind: "choice",
    skill: "vocabulary",
    vocab: [id],
    prompt: P.sayInTurkish,
    stimulus: { gloss: getVocab(id).gloss, emoji: getVocab(id).emoji },
    options: [id, ...distractors].map((d) => ({ tr: getVocab(d).tr })),
    answer: 0,
    explain: meaningExplain(id),
  };
}

/** Learner hears the word and picks the matching picture. */
export function pictureChoice(id: string, distractors: string[], exId?: string): ChoiceEx {
  return {
    id: exId ?? `pc-${id}`,
    kind: "choice",
    skill: "vocabulary",
    vocab: [id],
    prompt: P.picture,
    stimulus: { tr: getVocab(id).tr, audio: true },
    options: [id, ...distractors].map((d) => ({ emoji: getVocab(d).emoji, label: getVocab(d).gloss })),
    answer: 0,
    explain: meaningExplain(id),
  };
}

/** Audio only: learner identifies the word they hear. */
export function listenWord(id: string, distractors: string[], explain?: L10n, exId?: string): ListenEx {
  return {
    id: exId ?? `lw-${id}`,
    kind: "listen",
    skill: "listening",
    vocab: [id],
    prompt: P.listen,
    audio: getVocab(id).tr,
    options: [id, ...distractors].map((d) => ({ tr: getVocab(d).tr })),
    answer: 0,
    explain: explain ?? meaningExplain(id),
  };
}

/** Audio only, arbitrary Turkish strings (minimal pairs, sentences). */
export function listenText(exId: string, audio: string, options: string[], explain: L10n, tag?: ListenEx["tag"]): ListenEx {
  return { id: exId, kind: "listen", skill: "listening", prompt: P.listen, audio, options: options.map((tr) => ({ tr })), answer: options.indexOf(audio), explain, tag };
}

export function matchVocab(exId: string, ids: string[], mode: "gloss" | "emoji" = "gloss"): MatchEx {
  return {
    id: exId,
    kind: "match",
    skill: "vocabulary",
    vocab: ids,
    prompt: mode === "emoji" ? P.matchPics : P.match,
    pairs: ids.map((id) => ({
      left: { tr: getVocab(id).tr },
      right: mode === "emoji" ? { emoji: getVocab(id).emoji, label: getVocab(id).gloss } : { gloss: getVocab(id).gloss },
    })),
    explain: L(
      ids.map((id) => `${getVocab(id).tr} = ${getVocab(id).gloss.en}`).join(" · "),
      ids.map((id) => `${getVocab(id).tr} = ${getVocab(id).gloss.ar}`).join(" · "),
      ids.map((id) => `${getVocab(id).tr} = ${getVocab(id).gloss.en}`).join(" · "),
    ),
  };
}

export function typeWord(id: string, exId?: string): TypeEx {
  const w = getVocab(id);
  return {
    id: exId ?? `tw-${id}`,
    kind: "type",
    skill: "writing",
    vocab: [id],
    prompt: P.type,
    emoji: w.emoji,
    gloss: w.gloss,
    accept: [w.tr],
    explain: meaningExplain(id),
  };
}

export function dictation(id: string, exId?: string, tag?: TypeEx["tag"]): TypeEx {
  const w = getVocab(id);
  return {
    id: exId ?? `dc-${id}`,
    kind: "type",
    skill: "listening",
    tag,
    vocab: [id],
    prompt: P.dictation,
    dictation: true,
    accept: [w.tr],
    explain: meaningExplain(id),
  };
}

export function speak(exId: string, tr: string, gloss: Gloss, vocab?: string[]): SpeakEx {
  return { id: exId, kind: "speak", skill: "speaking", prompt: P.speak, tr, gloss, vocab, explain: L(`“${tr}” — ${gloss.en}`, `«${tr}» — ${gloss.ar}`, `“${tr}”`) };
}

export function choice(e: Omit<ChoiceEx, "kind">): ChoiceEx {
  return { kind: "choice", ...e };
}
export function fill(e: Omit<FillEx, "kind" | "prompt"> & { prompt?: L10n }): FillEx {
  return { kind: "fill", prompt: P.fill, ...e };
}
export function arrange(e: Omit<ArrangeEx, "kind" | "prompt"> & { prompt?: L10n }): ArrangeEx {
  return { kind: "arrange", prompt: P.arrange, ...e };
}
export function translate(e: Omit<TranslateEx, "kind" | "prompt"> & { prompt?: L10n }): TranslateEx {
  return { kind: "translate", prompt: P.translate, ...e };
}
export function suffix(e: Omit<SuffixEx, "kind" | "prompt"> & { prompt?: L10n }): SuffixEx {
  return { kind: "suffix", prompt: P.build, ...e };
}
export function dialogue(e: Omit<DialogueEx, "kind" | "prompt"> & { prompt?: L10n }): DialogueEx {
  return { kind: "dialogue", prompt: P.reply, ...e };
}
export function match(e: Omit<MatchEx, "kind" | "prompt"> & { prompt?: L10n }): MatchEx {
  return { kind: "match", prompt: P.match, ...e };
}

/** Common suffix-role labels. */
export const ROLE = {
  plural: L("plural", "الجمع", "çoğul"),
  person: L("person (to be)", "الضمير (الكينونة)", "kişi eki"),
  locative: L("in / at", "في / عند", "bulunma hâli"),
  origin: L("from (origin)", "النسبة (من)", "-li eki"),
  tense: L("present continuous", "المضارع المستمر", "şimdiki zaman"),
  negative: L("negative", "النفي", "olumsuzluk"),
  possessive: L("my", "ياء الملكية", "iyelik"),
  poss: L("possessive", "لاحقة الملكية", "iyelik eki"),
  gen: L("of (genitive)", "الإضافة (المضاف إليه)", "ilgi hâli"),
  acc: L("object (the…)", "المفعول (المعرَّف)", "belirtme hâli"),
  dat: L("to (direction)", "إلى (الاتجاه)", "yönelme hâli"),
  abl: L("from", "من", "ayrılma hâli"),
  buffer: L("buffer", "حرف وصل", "kaynaştırma"),
  aorist: L("aorist (habit)", "المضارع العام (العادة)", "geniş zaman"),
  future: L("future", "المستقبل", "gelecek zaman"),
  past: L("past", "الماضي", "geçmiş zaman"),
  ability: L("can (ability)", "القدرة (يستطيع)", "yeterlilik"),
  inability: L("can’t", "عدم القدرة", "yetersizlik"),
  pastBe: L("was / were", "كان", "ek fiilin geçmişi"),
  imperative: L("polite command", "الأمر المهذّب", "emir (kibar)"),
};
