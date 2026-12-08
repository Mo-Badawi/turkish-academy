"use client";

import { motion } from "framer-motion";
import { ArrowRight, AudioLines, BrainCircuit, Eye, Languages, MapPinned, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useHydrated } from "@/components/Providers";
import { Scene } from "@/components/illustrations/Scenes";
import { AudioButton, LanguageSwitcher, Logo, ThemeToggle, Tr } from "@/components/ui/primitives";
import { LEVEL_INFO, ROADMAP, UNITS } from "@/content/curriculum";
import { useT } from "@/i18n";
import { useUser } from "@/lib/store";

const DEMO = [
  { piece: "ev", en: "house", ar: "بيت" },
  { piece: "ler", en: "houses", ar: "بيوت" },
  { piece: "im", en: "my houses", ar: "بيوتي" },
  { piece: "de", en: "in my houses", ar: "في بيوتي" },
];

function AgglutinationDemo() {
  const { t, locale } = useT();
  const [n, setN] = useState(1);
  const word = DEMO.slice(0, n).map((d) => d.piece).join("");
  const meaning = locale === "ar" ? DEMO[n - 1].ar : DEMO[n - 1].en;
  const colors = ["bg-surface-2 text-ink", "bg-accent-soft text-accent", "bg-gold-soft text-gold-ink", "bg-brand-soft text-brand"];
  return (
    <div className="card relative overflow-hidden p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">{t("landing.demoTitle")}</p>
      <button type="button" onClick={() => setN((x) => (x >= DEMO.length ? 1 : x + 1))} className="mt-4 flex w-full flex-wrap items-center justify-center gap-1.5 py-4" dir="ltr" lang="tr" aria-label={t("landing.demoCaption")}>
        {DEMO.slice(0, n).map((d, i) => (
          <motion.span key={d.piece} layout initial={{ y: -24, opacity: 0, scale: 0.7 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} className={`rounded-2xl px-3.5 py-2.5 text-3xl font-bold sm:text-4xl ${colors[i]}`}>
            {d.piece}
          </motion.span>
        ))}
      </button>
      <div className="flex items-center justify-center gap-3">
        <Tr className="text-xl font-semibold">{word}</Tr>
        <AudioButton text={word} size="sm" />
        <span className="text-muted">= {meaning}</span>
      </div>
      <p className="mt-3 text-center text-sm text-muted">{t("landing.demoCaption")}</p>
    </div>
  );
}

export default function Landing() {
  const { t, loc } = useT();
  const user = useUser();
  const hydrated = useHydrated();
  const signedIn = hydrated && !!user;
  const features = [
    { icon: Languages, t: t("landing.f1t"), d: t("landing.f1d") },
    { icon: AudioLines, t: t("landing.f2t"), d: t("landing.f2d") },
    { icon: Eye, t: t("landing.f3t"), d: t("landing.f3d") },
    { icon: BrainCircuit, t: t("landing.f4t"), d: t("landing.f4d") },
    { icon: MapPinned, t: t("landing.f5t"), d: t("landing.f5d") },
    { icon: ShieldCheck, t: t("landing.f6t"), d: t("landing.f6d") },
  ];

  return (
    <main className="paper page-panel overflow-clip">
      <header className="sticky top-0 z-30 border-b border-line/60 bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Logo />
          <div className="ms-auto flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <ThemeToggle />
            <Link href={signedIn ? "/dashboard" : "/auth"} className="btn-primary h-10 min-h-0 px-4">
              {signedIn ? t("nav.dashboard") : t("auth.login")}
            </Link>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="chip mb-5 border-brand/30 text-brand">{t("landing.eyebrow")}</p>
            <h1 className="h-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">{t("landing.title")}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{t("landing.subtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={signedIn ? "/dashboard" : "/auth?mode=register"} className="btn-primary h-12 px-6 text-base">
                {signedIn ? t("dashboard.continueLearning") : t("landing.ctaStart")} <ArrowRight size={18} className="rtl:rotate-180" />
              </Link>
              {!signedIn && (
                <Link href="/auth" className="btn-ghost h-12 px-6 text-base">
                  {t("landing.ctaLogin")}
                </Link>
              )}
            </div>
            <LanguageSwitcher className="mt-6 sm:hidden" />
          </div>
          <AgglutinationDemo />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="h-display mb-8 text-3xl sm:text-4xl">{t("landing.featuresTitle")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card p-6">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                <f.icon size={22} />
              </span>
              <h3 className="mb-1.5 text-lg font-bold">{f.t}</h3>
              <p className="text-sm leading-relaxed text-muted">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-surface-2/90 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="h-display text-3xl sm:text-4xl">{t("landing.pathTitle")}</h2>
          <p className="mb-8 mt-2 text-muted">{t("landing.pathSubtitle")}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UNITS.filter((u) => u.order === 1).map((u) => (
              <div key={u.id} className="card overflow-hidden">
                <Scene scene={u.scene} className="h-32" />
                <div className="p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-brand">
                    {u.level} · {LEVEL_INFO[u.level] ? loc(LEVEL_INFO[u.level]!.title) : ""}
                  </p>
                  <h3 className="h-display text-xl">{loc(u.destination)}</h3>
                  <p className="mt-1 text-sm text-muted">{LEVEL_INFO[u.level] ? loc(LEVEL_INFO[u.level]!.summary) : loc(u.title)}</p>
                </div>
              </div>
            ))}
          </div>
          {ROADMAP.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {ROADMAP.map((r) => (
                <span key={r.level} className="chip">
                  {r.level} · {loc(r.title)} — {t("learn.inDevelopment")}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="h-display text-3xl">{t("landing.honestTitle")}</h2>
        <p className="mt-4 leading-relaxed text-muted">{t("landing.honestBody")}</p>
        <Link href={signedIn ? "/dashboard" : "/auth?mode=register"} className="btn-primary mt-8 h-12 px-8 text-base">
          {signedIn ? t("dashboard.continueLearning") : t("landing.ctaStart")}
        </Link>
      </section>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">{t("landing.footer")}</footer>
    </main>
  );
}
