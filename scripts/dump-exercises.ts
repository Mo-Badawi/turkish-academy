// Dumps every exercise (and vocab) as JSON for the end-to-end test bot.
import { writeFileSync } from "node:fs";
import { STATIC_EXERCISES } from "@/content/exercises";
import { VOCAB } from "@/content/vocabulary";
writeFileSync(process.argv[2], JSON.stringify({ ex: STATIC_EXERCISES, vocab: Object.fromEntries(VOCAB.map((v) => [v.id, v.tr])) }));
