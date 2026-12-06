"use client";

import clsx from "clsx";
import { ArrowLeft, Check, Info, Lock, X } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { TurkishKeys } from "@/components/exercises/shared";
import { AudioButton, Pill, Tr } from "@/components/ui/primitives";
import { UNIT_BY_ID } from "@/content/curriculum";
import { WRITING_TASKS } from "@/content/tests";
import { useT } from "@/i18n";
import { unitUnlocked } from "@/lib/progress";
import { useStore, useUser } from "@/lib/store";
import { lowerTr } from "@/lib/turkish";

type Task = (typeof WRITING_TASKS)[number];
type Check = Task["checks"][number];

function runCheck(c: Check, text: string): boolean {
  const s = " " + lowerTr(text) + " ";
  if ("any" in c && c.any) return c.any.some((x) => s.includes(x));
  if ("regex" in c && c.regex) return new RegExp(c.regex, "u").test(s);
  return false;
}

export default function WritingPage() {
  const { id } = useParams<{ id: string }>();
  const user = useUser()!;
  const { t, loc, num } = useT();
  const update = useStore((s) => s.update);
  const addXP = useStore((s) => s.addXP);
  const task = WRITING_TASKS.find((w) => w.id === id);
  const [text, setText] = useState(() => (task ? user.writing[task.id]?.text ?? "" : ""));
  const [checked, setChecked] = useState<boolean[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLTextAreaElement>(null);

  if (!task) {
    return (
      <div className="card p-8 text-center">
        <p className="h-display text-2xl">{t("notFound.title")}</p>
        <Link href="/tests" className="btn-primary mt-4">
          {t("tests.title")}
        </Link>
      </div>
    );
  }
  const unit = UNIT_BY_ID[task.unit];
  const open = unitUnlocked(user, unit);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  function submit() {
    setError(null);
    const minWords = task!.minWords ?? 15;
    if (words < minWords) return setError(t("tests.writingTooShort", { n: num(minWords) }));
    const res = task!.checks.map((c) => runCheck(c, text));
    setChecked(res);
    const score = res.filter(Boolean).length;
    const first = !user.writing[task!.id];
    update((d) => {
      d.writing[task!.id] = { text, at: Date.now(), score };
      const st = (d.skillStats.writing ??= { c: 0, t: 0 });
      st.t += task!.checks.length;
      st.c += score;
    });
    if (first) addXP(20 + score * 4);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/tests" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
        <ArrowLeft size={16} className="rtl:rotate-180" /> {t("tests.title")}
      </Link>
      <header>
        <Pill tone="brand">{loc(unit.destination)}</Pill>
        <h1 className="h-display mt-2 text-3xl">✍️ {loc(task.title)}</h1>
      </header>
      {!open ? (
        <p className="card flex items-center gap-2 p-6">
          <Lock size={16} /> {t("learn.unlockHint", { name: loc(unit.destination) })}
        </p>
      ) : (
        <>
          <div className="card p-5">
            <p className="label">{t("tests.writingPrompt")}</p>
            <p>{loc(task.prompt)}</p>
          </div>
          <div className="card p-5">
            <textarea
              ref={ref}
              className="input min-h-44 resize-y py-3 text-lg leading-relaxed"
              dir="ltr"
              lang="tr"
              value={text}
              onChange={(e) => (setText(e.target.value), setChecked(null))}
              placeholder={t("common.typeHere")}
              aria-label={t("tests.writingPrompt")}
              spellCheck={false}
            />
            <TurkishKeys inputRef={ref} value={text} onChange={(v) => (setText(v), setChecked(null))} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted">{t("tests.words", { n: num(words) })}</span>
              <button type="button" className="btn-primary" onClick={submit}>
                {t("tests.writingSubmit")}
              </button>
            </div>
            {error && <p className="mt-3 rounded-xl bg-gold-soft p-3 text-sm">{error}</p>}
          </div>

          {checked && (
            <div className="card space-y-4 p-5">
              <p className="font-bold text-good">{t("tests.writingSaved", { a: checked.filter(Boolean).length, b: checked.length })}</p>
              <div>
                <p className="label">{t("tests.writingChecks")}</p>
                <ul className="space-y-2">
                  {task.checks.map((c, i) => (
                    <li key={c.id} className={clsx("flex items-center gap-2 rounded-xl px-3 py-2 text-sm", checked[i] ? "bg-good-soft" : "bg-bad-soft")}>
                      {checked[i] ? <Check size={16} className="text-good" /> : <X size={16} className="text-bad" />} {loc(c.label)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label">{t("tests.writingModel")}</p>
                <div className="flex items-start gap-2 rounded-xl bg-surface-2 p-3">
                  <AudioButton text={task.model} size="sm" />
                  <Tr className="leading-relaxed">{task.model}</Tr>
                </div>
              </div>
              <p className="flex gap-2 text-xs text-muted">
                <Info size={14} className="mt-0.5 shrink-0" /> {t("tests.writingNote")}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
