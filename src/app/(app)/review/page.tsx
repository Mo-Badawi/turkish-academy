"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Brain, Info, Sparkles, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AudioButton, Illustration, PageHeader, Pill, ProgressBar, Tr } from "@/components/ui/primitives";
import { VOCAB_BY_ID } from "@/content/vocabulary";
import { useT } from "@/i18n";
import { type Grade, previewIntervals } from "@/lib/fsrs";
import { dueCards, weakTags } from "@/lib/progress";
import { shuffle } from "@/lib/random";
import { speak } from "@/lib/speech";
import { useStore, useUser } from "@/lib/store";

const GRADES: { g: Grade; key: "review.again" | "review.hard" | "review.good" | "review.easy"; cls: string }[] = [
  { g: 1, key: "review.again", cls: "border-bad/40 bg-bad-soft text-bad" },
  { g: 2, key: "review.hard", cls: "border-gold/40 bg-gold-soft text-gold-ink" },
  { g: 3, key: "review.good", cls: "border-good/40 bg-good-soft text-good" },
  { g: 4, key: "review.easy", cls: "border-brand/40 bg-brand-soft text-brand" },
];

function useInterval() {
  const { locale, num } = useT();
  return (days: number) => {
    const mins = Math.round(days * 1440);
    const u = (en: string, ar: string, tr: string) => (locale === "ar" ? ar : locale === "tr" ? tr : en);
    if (mins < 60) return `${num(Math.max(1, mins))} ${u("min", "د", "dk")}`;
    if (days < 1) return `${num(Math.round(mins / 60))} ${u("h", "س", "sa")}`;
    if (days < 30) return `${num(Math.round(days))} ${u("d", "ي", "g")}`;
    if (days < 365) return `${num(Math.round(days / 30))} ${u("mo", "ش", "ay")}`;
    return `${num(Math.round((days / 365) * 10) / 10)} ${u("y", "سنة", "yıl")}`;
  };
}

function Session({ ids, reverse, onDone }: { ids: string[]; reverse: boolean; onDone: (n: number) => void }) {
  const user = useUser()!;
  const { t, gloss } = useT();
  const reviewCard = useStore((s) => s.reviewCard);
  const fmt = useInterval();
  const [queue, setQueue] = useState(ids);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [count, setCount] = useState(0);
  const id = queue[i];
  const w = VOCAB_BY_ID[id];
  const card = user.srs[id];

  useEffect(() => {
    if (w && !reverse) speak(w.tr, { rate: user.settings.ttsRate, voiceURI: user.settings.voiceURI });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (!shown && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setShown(true);
      } else if (shown && ["1", "2", "3", "4"].includes(e.key)) grade(Number(e.key) as Grade);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!w || !card) return null;
  const preview = previewIntervals(card);

  function grade(g: Grade) {
    reviewCard(id, g);
    setCount((c) => c + 1);
    setShown(false);
    // "Again" cards come back at the end of this session (once).
    const nextQueue = g === 1 && queue.filter((x) => x === id).length < 2 ? [...queue, id] : queue;
    setQueue(nextQueue);
    if (i + 1 >= nextQueue.length) onDone(count + 1);
    else setI(i + 1);
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={i / queue.length} tone="good" />
        <span className="text-sm tabular-nums text-muted">
          {i + 1}/{queue.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${id}-${i}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="card flex min-h-80 flex-col items-center justify-center gap-4 p-8 text-center">
          {reverse ? (
            <>
              <Illustration emoji={w.emoji} size="lg" />
              <p className="text-2xl font-bold">{gloss(w.gloss)}</p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <Tr className="text-4xl font-bold">{w.tr}</Tr>
                <AudioButton text={w.tr} />
              </div>
            </>
          )}
          {shown && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full border-t border-line pt-4">
              {reverse ? (
                <div className="flex items-center justify-center gap-3">
                  <Tr className="text-3xl font-bold text-brand">{w.tr}</Tr>
                  <AudioButton text={w.tr} />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Illustration emoji={w.emoji} size="md" />
                  <p className="text-xl font-semibold">{gloss(w.gloss)}</p>
                </div>
              )}
              {w.example && (
                <p className="mt-3 text-sm text-muted">
                  <Tr className="font-semibold text-ink">{w.example.tr}</Tr> — {gloss(w.example.gloss)}
                </p>
              )}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      {!shown ? (
        <button type="button" className="btn-primary mt-4 w-full" onClick={() => setShown(true)}>
          {t("review.showAnswer")}
        </button>
      ) : (
        <div className="mt-4">
          <p className="mb-2 text-center text-sm text-muted">{t("review.howWell")}</p>
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((x) => (
              <button key={x.g} type="button" onClick={() => grade(x.g)} className={clsx("flex flex-col items-center rounded-2xl border-2 px-2 py-2.5 font-bold transition hover:-translate-y-0.5", x.cls)}>
                <span>{t(x.key)}</span>
                <span className="text-xs font-medium opacity-80">{fmt(preview[x.g])}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ReviewPage() {
  const user = useUser()!;
  const { t, num, loc } = useT();
  const fmt = useInterval();
  const [session, setSession] = useState<{ ids: string[] } | null>(null);
  const [done, setDone] = useState<number | null>(null);
  const [reverse, setReverse] = useState(false);
  const due = dueCards(user).sort((a, b) => a.due - b.due);
  const fresh = Object.values(user.srs).filter((c) => c.reps === 0 && VOCAB_BY_ID[c.id]);
  const upcoming = Object.values(user.srs)
    .filter((c) => c.reps > 0 && c.due > Date.now())
    .sort((a, b) => a.due - b.due)[0];
  const weak = weakTags(user);

  if (session) {
    return (
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="h-display text-2xl">{t("review.title")}</h1>
          <button type="button" className="btn-ghost" onClick={() => setSession(null)}>
            {t("common.close")}
          </button>
        </div>
        <Session
          ids={session.ids}
          reverse={reverse}
          onDone={(n) => {
            setSession(null);
            setDone(n);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title={t("review.title")} subtitle={t("review.subtitle")} emoji="🧠" />

      {done !== null && (
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card flex items-center gap-4 border-good/40 bg-good-soft/50 p-5">
          <span className="text-4xl">🎉</span>
          <div>
            <p className="text-lg font-bold">{t("review.sessionDone")}</p>
            <p className="text-sm text-muted">{t("review.sessionStats", { n: num(done) })}</p>
          </div>
        </motion.div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card flex flex-col gap-3 p-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent">
            <Brain size={24} />
          </span>
          <p className="text-2xl font-bold">{due.length ? t("review.due", { n: num(due.length) }) : t("review.noneDue")}</p>
          {!due.length && upcoming && <p className="text-sm text-muted">{t("review.nextDue", { when: fmt((upcoming.due - Date.now()) / 86400000) })}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">{t("review.direction")}:</span>
            <button type="button" aria-pressed={!reverse} className={clsx("chip", !reverse && "border-brand bg-brand-soft text-brand")} onClick={() => setReverse(false)}>
              {t("review.forward")}
            </button>
            <button type="button" aria-pressed={reverse} className={clsx("chip", reverse && "border-brand bg-brand-soft text-brand")} onClick={() => setReverse(true)}>
              {t("review.reverse")}
            </button>
          </div>
          <button type="button" className="btn-primary mt-auto" disabled={!due.length} onClick={() => (setDone(null), setSession({ ids: due.slice(0, 30).map((c) => c.id) }))}>
            {t("review.studyDue")}
          </button>
        </div>

        <div className="card flex flex-col gap-3 p-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
            <Sparkles size={24} />
          </span>
          <p className="text-2xl font-bold">{t("review.learnNew", { n: num(Math.min(10, fresh.length)) })}</p>
          <p className="text-sm text-muted">{t("review.learnNewBody")}</p>
          {fresh.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {fresh.slice(0, 10).map((c) => (
                <Tr key={c.id} className="rounded-lg bg-surface-2 px-2 py-0.5 text-sm">
                  {VOCAB_BY_ID[c.id].tr}
                </Tr>
              ))}
            </div>
          )}
          <button type="button" className="btn-soft mt-auto" disabled={!fresh.length} onClick={() => (setDone(null), setSession({ ids: shuffle(fresh).slice(0, 10).map((c) => c.id) }))}>
            {t("common.start")}
          </button>
          {!fresh.length && (
            <Link href="/learn" className="text-sm font-semibold text-brand">
              {t("nav.learn")} →
            </Link>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <div className="mb-2 flex items-center gap-2">
            <Wrench size={20} className="text-bad" />
            <h2 className="h-display text-xl">{t("review.mistakesTitle")}</h2>
          </div>
          <p className="mb-4 text-sm text-muted">{t("review.mistakesBody")}</p>
          {user.mistakes.length ? (
            <Link href="/practice?mode=mistakes" className="btn-accent">
              {t("review.practiseMistakes", { n: num(Math.min(12, user.mistakes.length)) })}
            </Link>
          ) : (
            <p className="rounded-xl bg-good-soft p-3 text-sm font-semibold text-good">{t("review.noMistakes")}</p>
          )}
        </div>
        <div className="card p-6">
          <h2 className="h-display mb-2 text-xl">{t("review.weakTitle")}</h2>
          {weak.length ? (
            <ul className="space-y-2">
              {weak.slice(0, 5).map((w) => (
                <li key={w.tag} className="flex items-center gap-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{w.topic ? loc(w.topic.title) : w.tag}</span>
                    <ProgressBar value={w.acc} tone="accent" className="mt-1" />
                  </span>
                  <Pill tone="accent">{Math.round(w.acc * 100)}%</Pill>
                  {w.topic && (
                    <Link href={`/practice?topic=${w.topic.id}`} className="btn-soft h-9 min-h-0 px-3 text-sm">
                      {t("review.practiseTopic")}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">{t("review.weakNone")}</p>
          )}
        </div>
      </div>

      <p className="flex gap-2 rounded-2xl bg-surface-2 p-4 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("review.algorithm")}
      </p>
    </div>
  );
}
