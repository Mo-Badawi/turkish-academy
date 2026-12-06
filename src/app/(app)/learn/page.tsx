"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Check, Flag, Lock, Star } from "lucide-react";
import Link from "next/link";
import { Scene } from "@/components/illustrations/Scenes";
import { PageHeader, Pill, ProgressBar } from "@/components/ui/primitives";
import { LESSON_BY_ID, LEVEL_INFO, ROADMAP, UNITS } from "@/content/curriculum";
import { useT } from "@/i18n";
import { checkpointPassed, checkpointUnlocked, finalId, finalUnlocked, LEVELS, lessonState, levelComplete, levelProgress, levelUnits, levelUnlocked, nextStep, unitCredited, unitProgress, unitUnlocked } from "@/lib/progress";
import { useUser } from "@/lib/store";

/** Horizontal offsets for the winding road (percent of container width). */
const WIND = [0, 22, 30, 12, -14, -28, -18];

function Node({
  href,
  state,
  emoji,
  title,
  sub,
  offset,
  big,
}: {
  href?: string;
  state: "completed" | "current" | "unlocked" | "locked";
  emoji: React.ReactNode;
  title: string;
  sub?: React.ReactNode;
  offset: number;
  big?: boolean;
}) {
  const circle = (
    <span
      className={clsx(
        "relative grid place-items-center rounded-full border-4 text-3xl shadow-press transition",
        big ? "h-24 w-24" : "h-20 w-20",
        state === "completed" && "border-good bg-good-soft",
        state === "current" && "border-brand bg-brand-soft ring-8 ring-brand/15",
        state === "unlocked" && "border-brand/40 bg-surface",
        state === "locked" && "border-line bg-surface-2 grayscale",
      )}
    >
      {state === "locked" ? <Lock size={26} className="text-muted" /> : emoji}
      {state === "completed" && (
        <span className="absolute -bottom-1 -end-1 grid h-7 w-7 place-items-center rounded-full bg-good text-white">
          <Check size={16} strokeWidth={3} />
        </span>
      )}
      {state === "current" && <span className="absolute inset-0 animate-ping rounded-full border-2 border-brand/40 motion-reduce:hidden" />}
    </span>
  );
  const body = (
    <span className="flex flex-col items-center gap-2 text-center">
      {circle}
      <span className={clsx("max-w-44 font-semibold leading-tight", state === "locked" && "text-muted")}>{title}</span>
      {sub}
    </span>
  );
  return (
    <div className="flex justify-center" style={{ transform: `translateX(${offset}%)` }}>
    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
      {href && state !== "locked" ? (
        <Link href={href} className="rounded-3xl p-1 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30">
          {body}
        </Link>
      ) : (
        <div aria-disabled className="cursor-not-allowed p-1">
          {body}
        </div>
      )}
    </motion.div>
    </div>
  );
}

export default function LearnPage() {
  const user = useUser()!;
  const { t, loc, pct, dir } = useT();
  const step = nextStep(user);
  const flip = dir === "rtl" ? -1 : 1;

  return (
    <div>
      <PageHeader title={t("learn.title")} subtitle={t("learn.subtitle")} emoji="🗺️" />
      <div className="space-y-10">
        {LEVELS.map((level) => {
          const info = LEVEL_INFO[level]!;
          const lvOpen = levelUnlocked(user, level);
          const fid = finalId(level);
          const finalState = user.tests[fid]?.passed ? "completed" : finalUnlocked(user, level) ? "current" : "locked";
          const prevLevel = LEVELS[LEVELS.indexOf(level) - 1];
          return (
            <div key={level} className="space-y-10">
              <header className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">{t("learn.levelLabel", { level })}</p>
                  <h2 className="h-display text-3xl">
                    {level} · {loc(info.title)}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{loc(info.summary)}</p>
                </div>
                <div className="flex min-w-40 items-center gap-3">
                  <ProgressBar value={levelProgress(user, level)} tone={levelComplete(user, level) ? "good" : "brand"} label={`${level} · ${loc(info.title)}`} />
                  <span className="text-xs font-semibold text-muted">{pct(levelProgress(user, level))}</span>
                </div>
                {!lvOpen && prevLevel && <p className="w-full rounded-xl bg-surface-2 p-3 text-sm text-muted">🔒 {t("learn.levelLocked", { level: prevLevel })}</p>}
              </header>
            {levelUnits(level).map((u) => {
              const open = unitUnlocked(user, u);
              const credited = unitCredited(user, u);
              const ui = UNITS.indexOf(u);
              const prev = UNITS[ui - 1];
              const cpState = checkpointPassed(user, u) ? "completed" : checkpointUnlocked(user, u) ? (step.kind === "checkpoint" && step.unit.id === u.id ? "current" : "unlocked") : "locked";
              return (
                <section key={u.id} aria-labelledby={`unit-${u.id}`} className="card overflow-hidden">
                  <div className="relative">
                    <Scene scene={u.scene} className="h-40 sm:h-52" locked={!open} />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider opacity-90">
                        {u.level} · {t("learn.unit", { n: ui + 1 })} · {t("learn.lessonsCount", { n: u.lessons.length })}
                      </p>
                      <h2 id={`unit-${u.id}`} className="h-display text-3xl">
                        {loc(u.destination)}
                      </h2>
                      <p className="text-sm opacity-90">{loc(u.title)}</p>
                    </div>
                    {!open && (
                      <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
                        <Lock size={12} /> {t("common.locked")}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-muted">{loc(u.description)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <ProgressBar value={unitProgress(user, u)} tone="good" label={loc(u.title)} />
                      <span className="text-xs font-semibold text-muted">{pct(unitProgress(user, u))}</span>
                    </div>
                    {credited && (
                      <p className="mt-3">
                        <Pill tone="gold">⭐ {t("learn.credited")}</Pill>
                      </p>
                    )}
                    {!open && prev && prev.level === u.level && <p className="mt-3 rounded-xl bg-surface-2 p-3 text-sm text-muted">🔒 {t("learn.unlockHint", { name: loc(prev.destination) })}</p>}

                    <div className="relative mx-auto mt-6 flex max-w-md flex-col gap-6 py-2">
                      {u.lessons.map((id, i) => {
                        const l = LESSON_BY_ID[id];
                        const st = lessonState(user, l);
                        const best = user.lessons[id]?.best;
                        return (
                          <Node
                            key={id}
                            href={`/lesson/${id}`}
                            state={st}
                            emoji={l.emoji}
                            title={loc(l.title)}
                            offset={WIND[i % WIND.length] * flip}
                            sub={
                              st === "completed" && best !== undefined ? (
                                <Pill tone="good">{t("learn.best", { pct: Math.round(best * 100) })}</Pill>
                              ) : st === "current" ? (
                                <Pill tone="brand">{t("common.current")}</Pill>
                              ) : null
                            }
                          />
                        );
                      })}
                      <Node
                        href={`/exam/${u.checkpoint}`}
                        state={cpState}
                        emoji={<Flag size={30} className="text-accent" />}
                        title={t("learn.checkpoint")}
                        offset={0}
                        big
                        sub={
                          cpState === "locked" ? (
                            <span className="text-xs text-muted">{t("learn.checkpointHint")}</span>
                          ) : user.tests[u.checkpoint] ? (
                            <Pill tone={user.tests[u.checkpoint].passed ? "good" : "accent"}>{t("learn.best", { pct: Math.round(user.tests[u.checkpoint].best * 100) })}</Pill>
                          ) : null
                        }
                      />
                    </div>
                  </div>
                </section>
              );
            })}

              <section className="card pattern-iznik p-6 text-center">
                <Node
                  href={`/exam/${fid}`}
                  state={finalState}
                  emoji="🎓"
                  title={t("learn.finalExamLevel", { level })}
                  offset={0}
                  big
                  sub={finalState === "locked" ? <span className="text-xs text-muted">{t("learn.finalHint")}</span> : user.tests[fid] ? <Pill tone={user.tests[fid].passed ? "good" : "accent"}>{t("learn.best", { pct: Math.round(user.tests[fid].best * 100) })}</Pill> : null}
                />
              </section>
            </div>
          );
        })}

        {ROADMAP.length > 0 && (
        <section>
          <h2 className="h-display text-2xl">{t("learn.roadmapTitle")}</h2>
          <p className="mb-4 mt-1 text-sm text-muted">{t("learn.roadmapNote")}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {ROADMAP.map((r) => (
              <div key={r.level} className="card border-dashed p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-2xl font-extrabold text-muted">{r.level}</span>
                  <Pill>
                    <Star size={11} /> {t("learn.inDevelopment")}
                  </Pill>
                </div>
                <p className="font-bold">{loc(r.title)}</p>
                <p className="mb-2 text-sm text-muted">📍 {loc(r.destinations)}</p>
                <ul className="list-disc space-y-1 ps-5 text-sm text-muted">
                  {r.topics.map((tp, i) => (
                    <li key={i}>{loc(tp)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        )}
      </div>
    </div>
  );
}
