"use client";

import clsx from "clsx";
import { CheckCircle2, Lock, PenLine } from "lucide-react";
import Link from "next/link";
import { PageHeader, Pill, ProgressBar } from "@/components/ui/primitives";
import { UNIT_BY_ID } from "@/content/curriculum";
import { TESTS, WRITING_TASKS } from "@/content/tests";
import type { Test } from "@/content/types";
import { useT } from "@/i18n";
import type { UserData } from "@/lib/model";
import { checkpointUnlocked, finalUnlocked, levelUnlocked, skillReport, strongTags, unitUnlocked, weakTags } from "@/lib/progress";
import { useUser } from "@/lib/store";

const EMOJI: Record<Test["kind"], string> = { placement: "🧭", checkpoint: "🚩", final: "🎓", vocabulary: "📚", listening: "🎧", reading: "📖", grammar: "🧩" };

function locked(test: Test, d: UserData) {
  if (test.kind === "checkpoint" && test.unit) return !checkpointUnlocked(d, UNIT_BY_ID[test.unit]);
  if (test.kind === "final") return !test.level || !finalUnlocked(d, test.level);
  if (test.kind === "reading" && test.level) return !levelUnlocked(d, test.level);
  return false;
}

function TestCard({ test }: { test: Test }) {
  const user = useUser()!;
  const { t, loc, num } = useT();
  const res = user.tests[test.id];
  const isLocked = locked(test, user);
  const count = test.exercises?.length ?? (test.kind === "vocabulary" ? 15 : 12);
  return (
    <Link href={`/exam/${test.id}`} className={clsx("card flex gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lift", isLocked && "border-dashed bg-surface-2/50 [&_img]:grayscale")}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-2xl">{isLocked ? <Lock size={20} className="text-muted" /> : EMOJI[test.kind]}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{loc(test.title)}</span>
        <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{loc(test.description)}</span>
        <span className="mt-2 flex flex-wrap gap-1.5">
          {test.level && <Pill tone="brand">{test.level}</Pill>}
          <Pill>{t("tests.questions", { n: num(count) })}</Pill>
          {test.kind !== "placement" && <Pill>{t("tests.passMark", { pct: Math.round(test.passMark * 100) })}</Pill>}
          {res && (
            <Pill tone={res.passed ? "good" : "accent"}>
              {res.passed && <CheckCircle2 size={12} />} {t("tests.best", { pct: Math.round(res.best * 100) })}
            </Pill>
          )}
          {isLocked && <Pill>{test.kind === "final" ? t("tests.lockedFinal") : test.kind === "reading" ? t("tests.lockedLevel") : t("tests.lockedCheckpoint")}</Pill>}
        </span>
      </span>
    </Link>
  );
}

function Report() {
  const user = useUser()!;
  const { t, td, loc, pct } = useT();
  const skills = skillReport(user);
  const weak = weakTags(user);
  const strong = strongTags(user);
  if (!skills.some((s) => s.n > 0)) return <p className="text-sm text-muted">{t("tests.noReport")}</p>;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h3 className="mb-3 font-bold">{t("tests.bySkill")}</h3>
        <div className="space-y-3">
          {skills.map((s) => (
            <div key={s.skill}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-semibold">{td(`skills.${s.skill}`)}</span>
                <span className="text-muted">{s.acc === null ? "—" : `${pct(s.acc)} · ${s.n}`}</span>
              </div>
              <ProgressBar value={s.acc ?? 0} tone={s.acc === null ? "brand" : s.acc >= 0.8 ? "good" : s.acc >= 0.6 ? "gold" : "accent"} />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-5">
        <div>
          <h3 className="mb-2 font-bold text-good">{t("tests.strengths")}</h3>
          {strong.length ? (
            <ul className="flex flex-wrap gap-2">
              {strong.slice(0, 6).map((s) => (
                <li key={s.tag}>
                  <Pill tone="good">
                    {s.topic ? loc(s.topic.title) : s.tag} · {Math.round(s.acc * 100)}%
                  </Pill>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">—</p>
          )}
        </div>
        <div>
          <h3 className="mb-2 font-bold text-accent">{t("tests.weaknesses")}</h3>
          {weak.length ? (
            <ul className="space-y-2">
              {weak.slice(0, 5).map((w) => (
                <li key={w.tag} className="flex items-center justify-between gap-2 text-sm">
                  <span>
                    {w.topic ? loc(w.topic.title) : w.tag} · <span className="text-accent">{Math.round(w.acc * 100)}%</span>
                  </span>
                  {w.topic && (
                    <Link href={`/practice?topic=${w.topic.id}`} className="font-semibold text-brand">
                      {t("review.practiseTopic")} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">—</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TestsPage() {
  const user = useUser()!;
  const { t, loc } = useT();
  const group = (kinds: Test["kind"][]) => TESTS.filter((x) => kinds.includes(x.kind));
  return (
    <div className="space-y-8">
      <PageHeader title={t("tests.title")} subtitle={t("tests.subtitle")} emoji="📝" />
      <section className="card p-5">
        <h2 className="h-display mb-4 text-xl">{t("tests.report")}</h2>
        <Report />
      </section>
      {[
        { title: t("tests.placement"), items: group(["placement"]) },
        { title: t("tests.checkpoints"), items: group(["checkpoint"]) },
        { title: t("tests.skills"), items: group(["vocabulary", "listening", "reading", "grammar"]) },
        { title: t("tests.final"), items: group(["final"]) },
      ].map((g) => (
        <section key={g.title}>
          <h2 className="h-display mb-3 text-xl">{g.title}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {g.items.map((x) => (
              <TestCard key={x.id} test={x} />
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className="h-display mb-3 text-xl">{t("tests.writing")}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {WRITING_TASKS.map((w) => {
            const open = unitUnlocked(user, UNIT_BY_ID[w.unit]);
            const saved = user.writing[w.id];
            return (
              <Link key={w.id} href={`/tests/writing/${w.id}`} className={clsx("card flex gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lift", !open && "border-dashed bg-surface-2/50")}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface-2">{open ? <PenLine size={20} className="text-brand" /> : <Lock size={20} className="text-muted" />}</span>
                <span className="min-w-0">
                  <span className="block font-bold">{loc(w.title)}</span>
                  <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{loc(w.prompt)}</span>
                  <span className="mt-2 flex gap-1.5">
                    <Pill>{loc(UNIT_BY_ID[w.unit].destination)}</Pill>
                    {saved && <Pill tone="good">{t("tests.writingSaved", { a: saved.score, b: w.checks.length })}</Pill>}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
