"use client";

import { ArrowLeft, Check, X } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TeachView } from "@/components/lesson/Teach";
import { AudioButton, Pill, Tr } from "@/components/ui/primitives";
import { LESSON_BY_ID } from "@/content/curriculum";
import { GRAMMAR_BY_ID } from "@/content/grammar";
import { VOCAB_BY_ID } from "@/content/vocabulary";
import { useT } from "@/i18n";
import { lessonUnlocked } from "@/lib/progress";
import { useUser } from "@/lib/store";

export default function GrammarTopicPage() {
  const { id } = useParams<{ id: string }>();
  const user = useUser()!;
  const { t, loc, gloss, num } = useT();
  const g = GRAMMAR_BY_ID[id];
  if (!g) {
    return (
      <div className="card p-8 text-center">
        <p className="h-display text-2xl">{t("notFound.title")}</p>
        <Link href="/grammar" className="btn-primary mt-4">
          {t("grammar.title")}
        </Link>
      </div>
    );
  }
  const stat = user.tagStats[g.tag];
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Link href="/grammar" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
        <ArrowLeft size={16} className="rtl:rotate-180" /> {t("grammar.title")}
      </Link>
      <header className="flex items-start gap-4">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-brand-soft text-4xl">{g.emoji}</span>
        <div>
          <h1 className="h-display text-3xl sm:text-4xl">{loc(g.title)}</h1>
          <p className="mt-1 text-muted">{loc(g.summary)}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill>{g.level}</Pill>
            {stat && stat.t > 0 && (
              <Pill tone={stat.c / stat.t >= 0.8 ? "good" : "accent"}>
                {num(stat.c)}/{num(stat.t)} · {Math.round((stat.c / stat.t) * 100)}%
              </Pill>
            )}
          </div>
        </div>
      </header>

      <section className="card p-5">
        <h2 className="h-display mb-3 text-xl">{t("grammar.rules")}</h2>
        <ol className="space-y-2">
          {g.rules.map((r, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
              <span>{loc(r)}</span>
            </li>
          ))}
        </ol>
      </section>

      {g.sections.map((s, i) => (
        <section key={i} className="card p-5 sm:p-6">
          <TeachView step={s} />
        </section>
      ))}

      {g.mistakes.length > 0 && (
        <section>
          <h2 className="h-display mb-3 text-xl">{t("grammar.mistakes")}</h2>
          <div className="space-y-3">
            {g.mistakes.map((m, i) => (
              <div key={i} className="card p-4">
                <div className="grid gap-2 sm:grid-cols-2">
                  <p className="flex items-center gap-2 rounded-xl bg-bad-soft px-3 py-2">
                    <X size={16} className="shrink-0 text-bad" />
                    <span className="text-xs font-bold uppercase text-bad">{t("grammar.wrong")}</span>
                    <Tr className="font-semibold line-through decoration-bad/60">{m.wrong}</Tr>
                  </p>
                  <p className="flex items-center gap-2 rounded-xl bg-good-soft px-3 py-2">
                    <Check size={16} className="shrink-0 text-good" />
                    <span className="text-xs font-bold uppercase text-good">{t("grammar.right")}</span>
                    <Tr className="font-semibold">{m.right}</Tr>
                    <AudioButton text={m.right} size="sm" className="ms-auto" />
                  </p>
                </div>
                <p className="mt-2 text-sm text-muted">{loc(m.why)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="card flex flex-col items-start gap-3 bg-brand-soft/40 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">{t("grammar.practise")}</p>
          <p className="text-sm text-muted">
            {t("grammar.exerciseCount", { n: num(g.exercises.length) })}
          </p>
        </div>
        <Link href={`/practice?topic=${g.id}`} className={g.exercises.length ? "btn-primary" : "btn-primary pointer-events-none opacity-50"} aria-disabled={!g.exercises.length}>
          {t("grammar.practise")}
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-2 font-bold">{t("grammar.relatedLessons")}</h2>
          <ul className="space-y-1.5">
            {g.lessons.map((lid) => {
              const l = LESSON_BY_ID[lid];
              const open = lessonUnlocked(user, l);
              return (
                <li key={lid}>
                  {open ? (
                    <Link href={`/lesson/${lid}`} className="font-semibold text-brand hover:underline">
                      {l.emoji} {loc(l.title)}
                    </Link>
                  ) : (
                    <span className="text-muted">
                      🔒 {loc(l.title)}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="mb-2 font-bold">{t("grammar.relatedVocab")}</h2>
          <div className="flex flex-wrap gap-2">
            {g.vocab.map((vid) => {
              const w = VOCAB_BY_ID[vid];
              if (!w) return null;
              return (
                <span key={vid} className="inline-flex items-center gap-1.5 rounded-xl bg-surface-2 px-2.5 py-1 text-sm">
                  {w.emoji} <Tr className="font-semibold">{w.tr}</Tr> <span className="text-muted">· {gloss(w.gloss)}</span>
                </span>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
