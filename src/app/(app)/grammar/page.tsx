"use client";

import { CheckCircle2, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { HarmonyLab } from "@/components/grammar/HarmonyLab";
import { LevelFilter, PageHeader, Pill } from "@/components/ui/primitives";
import { GRAMMAR } from "@/content/grammar";
import { useT } from "@/i18n";
import { fold } from "@/lib/turkish";
import { LEVELS } from "@/lib/progress";
import { useUser } from "@/lib/store";

export default function GrammarIndex() {
  const user = useUser()!;
  const { t, loc, num } = useT();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string | null>(null);
  const needle = fold(q.trim());
  const list = GRAMMAR.filter((g) => !level || g.level === level).filter(
    (g) => !needle || [g.title.en, g.title.tr, g.summary.en, g.summary.tr].some((s) => fold(s).includes(needle)) || g.title.ar.includes(q.trim()) || g.summary.ar.includes(q.trim()),
  );
  return (
    <div className="space-y-6">
      <PageHeader title={t("grammar.title")} subtitle={t("grammar.subtitle")} emoji="🧩" />
      <label className="relative block">
        <Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input ps-9" placeholder={t("grammar.search")} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t("grammar.search")} />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelFilter levels={LEVELS} value={level} onChange={setLevel} />
        <p className="text-sm text-muted">
          {num(list.length)} {t("grammar.topics")}
        </p>
      </div>
      {list.length === 0 ? (
        <p className="card p-8 text-center text-muted">{t("vocab.noResults")}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((g) => {
            const practised = user.grammarPracticed.includes(g.id);
            const stat = user.tagStats[g.tag];
            return (
              <Link key={g.id} href={`/grammar/${g.id}`} className="card flex gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-2xl">{g.emoji}</span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-bold">
                    {loc(g.title)} {practised && <CheckCircle2 size={16} className="shrink-0 text-good" />}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{loc(g.summary)}</span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    <Pill>{g.level}</Pill>
                    {stat && stat.t >= 3 && <Pill tone={stat.c / stat.t >= 0.8 ? "good" : "accent"}>{Math.round((stat.c / stat.t) * 100)}%</Pill>}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
      <HarmonyLab />
    </div>
  );
}
