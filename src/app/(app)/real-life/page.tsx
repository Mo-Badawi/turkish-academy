"use client";

import clsx from "clsx";
import { CheckCircle2, Lock } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { ScenarioScene } from "@/components/illustrations/Scenes";
import { LevelFilter, PageHeader, Pill } from "@/components/ui/primitives";
import { SCENARIOS } from "@/content/scenarios";
import { useT } from "@/i18n";
import { LEVELS, levelUnlocked } from "@/lib/progress";
import { useUser } from "@/lib/store";

export default function RealLifeIndex() {
  const user = useUser()!;
  const { t, loc, num } = useT();
  const [level, setLevel] = useState<string | null>(null);
  return (
    <div>
      <PageHeader title={t("realLife.title")} subtitle={t("realLife.subtitle")} emoji="🇹🇷" />
      <div className="mb-4">
        <LevelFilter levels={LEVELS} value={level} onChange={setLevel} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SCENARIOS.filter((s) => !level || s.level === level).map((s) => {
          const p = user.scenarios[s.id];
          const open = levelUnlocked(user, s.level);
          return (
            <Link key={s.id} href={`/real-life/${s.id}`} className={clsx("card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift", !open && "border-dashed")}>
              <ScenarioScene scene={s.scene} emoji={s.emoji} className="h-36" />
              <div className="p-4">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <Pill tone="brand">{t("realLife.level", { l: s.level })}</Pill>
                  {!open && (
                    <Pill>
                      <Lock size={11} /> {t("common.locked")}
                    </Pill>
                  )}
                  {p?.completed && (
                    <Pill tone="good">
                      <CheckCircle2 size={12} /> {t("realLife.completed")}
                    </Pill>
                  )}
                  {p && p.roleplays > 0 && <Pill tone="gold">🎭 {num(p.roleplays)}</Pill>}
                </div>
                <h2 className="text-lg font-bold">{loc(s.title)}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{loc(s.setting)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
