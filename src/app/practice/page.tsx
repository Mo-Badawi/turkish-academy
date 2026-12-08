"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { FullScreenLoader, useAuthGuard } from "@/components/layout/AppShell";
import { Player, type PlayerResult } from "@/components/lesson/Player";
import { AnswerReview, ResultStats } from "@/components/lesson/Results";
import { Illustration } from "@/components/ui/primitives";
import { exerciseById } from "@/content/exercises";
import { GRAMMAR_BY_ID } from "@/content/grammar";
import type { Step } from "@/content/types";
import { useT } from "@/i18n";
import { shuffle } from "@/lib/random";
import { useStore, useUser } from "@/lib/store";

function PracticeInner() {
  const ok = useAuthGuard();
  const params = useSearchParams();
  const router = useRouter();
  const user = useUser();
  const { t, loc } = useT();
  const addXP = useStore((s) => s.addXP);
  const update = useStore((s) => s.update);
  const topicId = params.get("topic");
  const topic = topicId ? GRAMMAR_BY_ID[topicId] : undefined;
  const back = topic ? `/grammar/${topic.id}` : "/review";
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<{ r: PlayerResult; xp: number } | null>(null);
  // Freeze the exercise set when the run starts, so answering (which edits the mistakes list) doesn't reshuffle it.
  const [steps, setSteps] = useState<Step[] | null>(null);

  useEffect(() => {
    if (!ok || steps) return;
    const d = useStore.getState();
    const u = d.currentId ? d.data[d.currentId] : undefined;
    if (!u) return;
    const exercises = topic
      ? shuffle(topic.exercises)
      : u.mistakes
          .slice()
          .reverse()
          .map((m) => exerciseById(m.exId))
          .filter((e): e is NonNullable<typeof e> => !!e && e.kind !== "speak")
          .slice(0, 12);
    setSteps(exercises.map((ex) => ({ kind: "exercise", ex })));
  }, [ok, steps, topic]);

  const onFinish = useCallback(
    (r: PlayerResult) => {
      const xp = r.correct * 2;
      addXP(xp);
      if (topic)
        update((d) => {
          if (!d.grammarPracticed.includes(topic.id)) d.grammarPracticed.push(topic.id);
        });
      setResult({ r, xp });
      window.scrollTo(0, 0);
    },
    [addXP, update, topic],
  );

  if (!ok || !user) return <FullScreenLoader />;

  if (steps && !steps.length) {
    return (
      <div className="paper page-panel grid place-items-center p-6 text-center">
        <div className="card max-w-md p-8">
          <Illustration emoji="✅" size="lg" className="mx-auto" />
          <p className="mt-4 text-lg font-semibold">{t("review.noMistakes")}</p>
          <Link href={back} className="btn-primary mt-6">
            {t("common.back")}
          </Link>
        </div>
      </div>
    );
  }
  if (!steps) return <FullScreenLoader />;

  if (result) {
    const score = result.r.graded ? result.r.correct / result.r.graded : 1;
    return (
      <div className="paper page-panel px-4 py-10">
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="text-center">
            <div className="mx-auto w-fit">
              <Illustration emoji={score >= 0.8 ? "🎯" : "💪"} size="xl" />
            </div>
            <h1 className="h-display mt-4 text-3xl">{t("grammar.practiceDone")}</h1>
            <p className="text-muted">{topic ? `${topic.emoji} ${loc(topic.title)}` : t("review.mistakesTitle")}</p>
          </div>
          <ResultStats score={score} xp={result.xp} seconds={result.r.seconds} passed={score >= 0.7} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="btn-primary flex-1"
              onClick={() => {
                setResult(null);
                setSteps(null);
                setRun((x) => x + 1);
              }}
            >
              <RotateCcw size={16} /> {t("lesson.again")}
            </button>
            <button type="button" className="btn-ghost" onClick={() => router.push(back)}>
              {t("common.back")}
            </button>
          </div>
          <div className="card p-5">
            <AnswerReview result={result.r} />
          </div>
        </div>
      </div>
    );
  }

  return <Player key={run} steps={steps} mode="practice" source={topic ? `grammar:${topic.id}` : "mistakes"} title={topic ? loc(topic.title) : t("review.mistakesTitle")} onExit={() => router.push(back)} onFinish={onFinish} />;
}

export default function PracticePage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <PracticeInner />
    </Suspense>
  );
}
