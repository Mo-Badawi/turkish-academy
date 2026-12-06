import type { CEFR, GrammarTag, GrammarTopic, TeachStep } from "./types";

/** Helpers grammar.ts passes to the per-level topic files. */
export interface GrammarKit {
  topic: (t: Omit<GrammarTopic, "exercises" | "level"> & { level?: CEFR; extraTags?: GrammarTag[] }) => GrammarTopic;
  sections: (lessonId: string, ...titles: string[]) => TeachStep[];
}
export type GrammarTopicFactory = (kit: GrammarKit) => GrammarTopic[];
