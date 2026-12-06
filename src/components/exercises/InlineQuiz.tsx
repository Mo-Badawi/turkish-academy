"use client";

import { useState } from "react";
import type { Exercise } from "@/content/types";
import { useT } from "@/i18n";
import { chime } from "@/lib/speech";
import { useStore, useUser } from "@/lib/store";
import { ProgressBar } from "../ui/primitives";
import { ExerciseView, FeedbackPanel } from "./ExerciseView";
import type { AnswerInfo, Status } from "./shared";

/** A compact sequence of exercises embedded in a page (feedback panel slides up from the bottom). */
export function InlineQuiz({ exercises, source, onDone }: { exercises: Exercise[]; source: string; onDone: (correct: number, total: number) => void }) {
  const { t } = useT();
  const user = useUser();
  const recordAnswer = useStore((s) => s.recordAnswer);
  const [i, setI] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [info, setInfo] = useState<AnswerInfo>();
  const [attempt, setAttempt] = useState(0);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const ex = exercises[i];
  if (!ex) return null;

  function answer(ok: boolean, inf?: AnswerInfo) {
    if (inf?.ungraded) return next();
    if (!(ex.id in first)) {
      setFirst((f) => ({ ...f, [ex.id]: ok }));
      recordAnswer(ex, ok, source);
    }
    if (user?.settings.sfx) chime(ok ? "good" : "bad");
    setInfo(inf);
    setStatus(ok ? "correct" : "wrong");
  }

  function next() {
    setStatus("idle");
    setInfo(undefined);
    setAttempt(0);
    if (i + 1 >= exercises.length) {
      const all = { ...first };
      onDone(exercises.filter((e) => all[e.id]).length, exercises.length);
    } else setI(i + 1);
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={(i + (status !== "idle" ? 1 : 0)) / exercises.length} tone="good" />
        <span className="text-sm tabular-nums text-muted">{t("common.of", { a: i + 1, b: exercises.length })}</span>
      </div>
      <div key={`${ex.id}-${attempt}`} data-ex={ex.id} data-kind={ex.kind}>
        <ExerciseView ex={ex} status={status} onAnswer={answer} reveal />
      </div>
      {status !== "idle" && (
        <FeedbackPanel
          ex={ex}
          correct={status === "correct"}
          info={info}
          onContinue={next}
          onRetry={
            status === "wrong"
              ? () => {
                  setStatus("idle");
                  setAttempt((a) => a + 1);
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
