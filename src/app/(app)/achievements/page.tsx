"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { PageHeader, Pill, ProgressBar } from "@/components/ui/primitives";
import { ACHIEVEMENTS, CHALLENGES } from "@/content/achievements";
import { useT } from "@/i18n";
import { weekKey } from "@/lib/dates";
import { useStore, useUser } from "@/lib/store";

export default function AchievementsPage() {
  const user = useUser()!;
  const { t, loc, num, date } = useT();
  const claim = useStore((s) => s.claimChallenge);
  const wk = weekKey();
  const unlocked = ACHIEVEMENTS.filter((a) => user.achievements[a.id]).length;
  return (
    <div className="space-y-8">
      <PageHeader title={t("achievements.title")} subtitle={t("achievements.subtitle")} emoji="🏆">
        <div className="card flex items-center gap-3 px-4 py-3">
          <span className="text-3xl font-extrabold text-gold-ink">{num(user.xp)}</span>
          <span className="text-sm text-muted">XP</span>
        </div>
      </PageHeader>

      <section>
        <h2 className="h-display mb-3 text-xl">{t("dashboard.weeklyChallenges")}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CHALLENGES.map((c) => {
            const v = c.value(user);
            const done = v >= c.target;
            const claimed = !!user.challengesClaimed[`${wk}:${c.id}`];
            return (
              <div key={c.id} className="card flex items-center gap-3 p-4">
                <span className="text-3xl">{c.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{loc(c.title)}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <ProgressBar value={v / c.target} tone={done ? "good" : "brand"} label={loc(c.title)} />
                    <span className="text-xs tabular-nums text-muted">
                      {num(Math.min(v, c.target))}/{num(c.target)}
                    </span>
                  </div>
                </div>
                {claimed ? (
                  <Pill tone="good">{t("dashboard.claimed")}</Pill>
                ) : (
                  <button type="button" disabled={!done} onClick={() => claim(c.id)} className="btn-soft h-9 min-h-0 shrink-0 px-3 text-xs">
                    {t("dashboard.claim", { n: c.bonus })}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="h-display mb-1 text-xl">{t("nav.achievements")}</h2>
        <p className="mb-3 text-sm text-muted">{t("achievements.count", { a: num(unlocked), b: num(ACHIEVEMENTS.length) })}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => {
            const at = user.achievements[a.id];
            const [cur, target] = a.progress(user);
            return (
              <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.3) }} className={clsx("card flex flex-col items-center gap-2 p-4 text-center", !at && "bg-surface/60")}>
                <span className={clsx("relative grid h-16 w-16 place-items-center rounded-2xl text-4xl", at ? "bg-gold-soft" : "bg-surface-2 opacity-70 grayscale")}>
                  {a.emoji}
                  {!at && (
                    <span className="absolute -bottom-1 -end-1 grid h-6 w-6 place-items-center rounded-full bg-surface text-muted shadow-card">
                      <Lock size={12} />
                    </span>
                  )}
                </span>
                <p className="font-bold leading-tight">{loc(a.title)}</p>
                <p className="text-xs text-muted">{loc(a.desc)}</p>
                {at ? (
                  <Pill tone="gold">{t("achievements.unlocked", { date: date(at) })}</Pill>
                ) : (
                  <div className="mt-auto w-full">
                    <ProgressBar value={cur / target} tone="gold" />
                    <p className="mt-1 text-xs tabular-nums text-muted">{t("achievements.progress", { a: num(Math.min(cur, target)), b: num(target) })}</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
