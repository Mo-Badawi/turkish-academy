import type { CEFR, L10n, TopicId, VocabItem } from "./types";

export type Ex = [tr: string, en: string, ar: string];

/** Compact vocabulary constructor: v(id, tr, en, ar, emoji, topic, pos, example?, extra?) */
export function v(
  id: string,
  tr: string,
  en: string,
  ar: string,
  emoji: string,
  topic: TopicId,
  pos: VocabItem["pos"],
  ex?: Ex,
  extra: { related?: string[]; note?: L10n; level?: CEFR } = {},
): VocabItem {
  return {
    id,
    tr,
    gloss: { en, ar },
    emoji,
    topic,
    pos,
    level: extra.level ?? "A1",
    example: ex ? { tr: ex[0], gloss: { en: ex[1], ar: ex[2] } } : undefined,
    related: extra.related,
    note: extra.note,
  };
}
