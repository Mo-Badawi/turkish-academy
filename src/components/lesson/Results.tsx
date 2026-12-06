"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Check, Clock, Target, X, Zap } from "lucide-react";
import { useEffect } from "react";
import type { Exercise } from "@/content/types";
import { useT } from "@/i18n";
import { formatDuration } from "@/lib/dates";
import { chime } from "@/lib/speech";
import { useUser } from "@/lib/store";
import { useCorrectAnswer } from "../exercises/ExerciseView";
import { ProgressRing, RichText, Tr } from "../ui/primitives";
import type { PlayerResult } from "./Player";

/** Short human-readable description of an exercise for review lists. */
export function useExerciseLabel() {
  const { loc, gloss } = useT();
  return (ex: Exercise): string => {
    switch (ex.kind) {
      case "choice":
        return ex.stimulus?.tr ?? (ex.stimulus?.gloss ? gloss(ex.stimulus.gloss) : loc(ex.prompt));
      case "listen":
        return `🔊 ${loc(ex.prompt)}`;
      case "fill":
        return ex.sentence;
      case "arrange":
        return gloss(ex.gloss);
      case "translate":
        return gloss(ex.source);
      case "type":
        return ex.dictation || !ex.gloss ? `🔊 ${loc(ex.prompt)}` : gloss(ex.gloss);
      case "suffix":
        return `${ex.root} → ${gloss(ex.target)}`;
      case "dialogue":
        return ex.lines.map((l) => l.tr).join(" / ");
      case "match":
        return loc(ex.prompt);
      default:
        return loc(ex.prompt);
    }
  };
}

export function AnswerReview({ result }: { result: PlayerResult }) {
  const { t, loc } = useT();
  const label = useExerciseLabel();
  const correctAnswer = useCorrectAnswer();
  const graded = result.exercises.filter((e) => e.id in result.firstTry);
  return (
    <ul className="space-y-2">
      {graded.map((ex) => {
        const ok = result.firstTry[ex.id];
        return (
          <li key={ex.id} className={clsx("rounded-2xl border p-3 text-sm", ok ? "border-good/30 bg-good-soft/40" : "border-bad/30 bg-bad-soft/40")}>
            <div className="flex items-start gap-2">
              <span className={clsx("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white", ok ? "bg-good" : "bg-bad")}>{ok ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  <Tr>{label(ex)}</Tr>
                </p>
                {!ok && (
                  <>
                    <p className="mt-1 text-muted">
                      {t("common.yourAnswer")}: <Tr>{result.given[ex.id] || t("tests.noAnswer")}</Tr>
                    </p>
                    <p className="text-good">
                      {t("common.correctAnswer")}: <Tr className="font-semibold">{correctAnswer(ex)}</Tr>
                    </p>
                    <RichText text={loc(ex.explain)} className="mt-1 text-muted" />
                  </>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ResultStats({ score, xp, seconds, passed }: { score: number; xp: number; seconds: number; passed: boolean }) {
  const { t, num, pct, locale } = useT();
  const user = useUser();
  useEffect(() => {
    if (user?.settings.sfx) chime(passed ? "level" : "bad");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="card flex flex-col items-center gap-2 p-4">
        <ProgressRing value={score} size={64} tone={passed ? "good" : "gold"}>
          <Target size={18} className={passed ? "text-good" : "text-gold-ink"} />
        </ProgressRing>
        <p className="text-xl font-bold">{pct(score)}</p>
        <p className="text-center text-xs text-muted">{t("lesson.accuracy")}</p>
      </div>
      <div className="card flex flex-col items-center gap-2 p-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-soft">
          <Zap size={26} className="fill-gold text-gold-ink" />
        </span>
        <motion.p initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-xl font-bold">
          +{num(xp)}
        </motion.p>
        <p className="text-center text-xs text-muted">{t("lesson.xpEarned")}</p>
      </div>
      <div className="card flex flex-col items-center gap-2 p-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-soft">
          <Clock size={26} className="text-brand" />
        </span>
        <p className="text-xl font-bold">{formatDuration(seconds, locale)}</p>
        <p className="text-center text-xs text-muted">{t("lesson.timeSpent")}</p>
      </div>
    </div>
  );
}
