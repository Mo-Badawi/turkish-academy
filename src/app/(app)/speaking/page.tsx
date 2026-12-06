"use client";

import clsx from "clsx";
import { Ear, Keyboard, Mic, RotateCcw, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { InlineQuiz } from "@/components/exercises/InlineQuiz";
import { SpeakPanel } from "@/components/exercises/kinds";
import { AudioButton, PageHeader, Pill, Tr } from "@/components/ui/primitives";
import { VoiceNotice } from "@/components/ui/VoiceNotice";
import { G } from "@/content/builders";
import { generate, STATIC_EXERCISES } from "@/content/exercises";
import type { Gloss, SpeakEx } from "@/content/types";
import { useT } from "@/i18n";
import { sample, shuffle } from "@/lib/random";
import { chime, speak } from "@/lib/speech";
import { useStore, useUser } from "@/lib/store";

const PAIRS: { focus: string; a: [string, Gloss]; b: [string, Gloss] }[] = [
  { focus: "ü / u", a: ["üç", G("three", "ثلاثة")], b: ["uç", G("tip, end", "طرف")] },
  { focus: "ü / u", a: ["düş", G("dream", "حلم")], b: ["duş", G("shower", "دُش")] },
  { focus: "ı / i", a: ["kır", G("countryside", "ريف")], b: ["kir", G("dirt", "وسخ")] },
  { focus: "ı / i", a: ["kıl", G("(body) hair", "شعر الجسم")], b: ["kil", G("clay", "طين")] },
  { focus: "ö / o", a: ["kör", G("blind", "أعمى")], b: ["kor", G("ember", "جمرة")] },
  { focus: "ö / o", a: ["göl", G("lake", "بحيرة")], b: ["gol", G("goal (football)", "هدف (كرة القدم)")] },
  { focus: "ş / s", a: ["şu", G("that", "ذلك")], b: ["su", G("water", "ماء")] },
  { focus: "ş / s", a: ["kaş", G("eyebrow", "حاجب")], b: ["kas", G("muscle", "عضلة")] },
  { focus: "ç / c", a: ["çam", G("pine", "صنوبر")], b: ["cam", G("glass (material)", "زجاج")] },
  { focus: "ç / s", a: ["saç", G("hair (on the head)", "شعر الرأس")], b: ["sac", G("sheet metal", "صفيحة معدنية")] },
];

function MinimalPairs() {
  const user = useUser()!;
  const { t, gloss, num } = useT();
  const [order, setOrder] = useState(() => shuffle(PAIRS.map((_, i) => i)));
  const [k, setK] = useState(0);
  const [target, setTarget] = useState<0 | 1>(() => (Math.random() < 0.5 ? 0 : 1));
  const [picked, setPicked] = useState<0 | 1 | null>(null);
  const [score, setScore] = useState({ a: 0, b: 0 });
  const pair = PAIRS[order[k % order.length]];
  const words = [pair.a, pair.b] as const;
  const play = () => speak(words[target][0], { rate: Math.min(user.settings.ttsRate, 0.85), voiceURI: user.settings.voiceURI });

  function choose(i: 0 | 1) {
    if (picked !== null) return;
    setPicked(i);
    const ok = i === target;
    setScore((s) => ({ a: s.a + (ok ? 1 : 0), b: s.b + 1 }));
    if (user.settings.sfx) chime(ok ? "good" : "bad");
  }
  function next() {
    setPicked(null);
    const t2: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
    setTarget(t2);
    if ((k + 1) % order.length === 0) setOrder(shuffle(PAIRS.map((_, i) => i)));
    setK(k + 1);
    const nextPair = PAIRS[order[(k + 1) % order.length]];
    setTimeout(() => speak([nextPair.a, nextPair.b][t2][0], { rate: Math.min(user.settings.ttsRate, 0.85), voiceURI: user.settings.voiceURI }), 150);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Pill tone="brand">
          {t("speaking.sounds")}: <span dir="ltr">{pair.focus}</span>
        </Pill>
        <Pill tone="gold">{t("speaking.score", { a: num(score.a), b: num(score.b) })}</Pill>
      </div>
      <div className="flex justify-center">
        <button type="button" onClick={play} className="grid h-24 w-24 place-items-center rounded-full bg-brand text-white shadow-press transition active:translate-y-1 active:shadow-none dark:text-bg" aria-label={t("speaking.playSound")}>
          <Volume2 size={40} />
        </button>
      </div>
      <p className="text-center font-semibold">{t("speaking.whichHeard")}</p>
      <div className="grid grid-cols-2 gap-3">
        {words.map(([w, g], i) => {
          const state = picked === null ? "idle" : i === target ? "correct" : picked === i ? "wrong" : "dim";
          return (
            <button
              key={w}
              type="button"
              onClick={() => choose(i as 0 | 1)}
              className={clsx(
                "flex flex-col items-center gap-1 rounded-2xl border-2 p-5 transition",
                state === "idle" && "border-line bg-surface hover:border-brand",
                state === "correct" && "border-good bg-good-soft",
                state === "wrong" && "animate-shake border-bad bg-bad-soft",
                state === "dim" && "border-line opacity-60",
              )}
            >
              <Tr className="text-3xl font-bold">{w}</Tr>
              {picked !== null && <span className="text-sm text-muted">{gloss(g)}</span>}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {words.map(([w]) => (
            <span key={w} className="inline-flex items-center gap-1 rounded-xl bg-surface-2 px-2 py-1">
              <Tr className="font-semibold">{w}</Tr> <AudioButton text={w} size="sm" slow />
            </span>
          ))}
          <button type="button" className="btn-primary" onClick={next}>
            {t("speaking.newPair")}
          </button>
        </div>
      )}
    </div>
  );
}

function Phrases() {
  const { t, gloss } = useT();
  const phrases = useMemo(() => {
    const seen = new Set<string>();
    return Object.values(STATIC_EXERCISES).filter((e): e is SpeakEx => e.kind === "speak" && !seen.has(e.tr) && !!seen.add(e.tr));
  }, []);
  const [sel, setSel] = useState(0);
  const p = phrases[sel];
  return (
    <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
      <div>
        <p className="label">{t("speaking.choose")}</p>
        <div className="max-h-96 space-y-1 overflow-y-auto pe-1">
          {phrases.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={clsx("w-full rounded-xl px-3 py-2 text-start text-sm transition", sel === i ? "bg-brand-soft font-bold text-brand" : "hover:bg-surface-2")}>
              <Tr>{x.tr}</Tr>
            </button>
          ))}
        </div>
      </div>
      {p && (
        <div key={p.id} className="rounded-2xl bg-surface-2/50 p-4">
          <SpeakPanel text={p.tr} glossText={gloss(p.gloss)} />
        </div>
      )}
    </div>
  );
}

function Dictation() {
  const user = useUser()!;
  const { t, num } = useT();
  const addXP = useStore((s) => s.addXP);
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ c: number; n: number } | null>(null);
  const items = useMemo(() => {
    const known = Object.values(user.srs).map((c) => c.id);
    const base = ["merhaba", "evet", "hayir", "su", "cay", "ekmek", "kitap", "ev", "tesekkur-ederim", "gunaydin", "okul", "kedi"];
    const pool = known.length >= 8 ? known : base;
    return sample(pool, 6).map((id) => generate("dict", id));
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  if (res)
    return (
      <div className="text-center">
        <p className="text-3xl font-bold">
          {num(res.c)}/{num(res.n)}
        </p>
        <button type="button" className="btn-primary mt-4" onClick={() => (setRes(null), setRun((r) => r + 1))}>
          <RotateCcw size={16} /> {t("lesson.again")}
        </button>
      </div>
    );
  return (
    <div className="pb-6">
      <InlineQuiz
        key={run}
        exercises={items}
        source="dictation"
        onDone={(c, n) => {
          addXP(c * 2);
          setRes({ c, n });
        }}
      />
    </div>
  );
}

export default function SpeakingPage() {
  const { t } = useT();
  const [tab, setTab] = useState<"pairs" | "phrases" | "dictation">("pairs");
  const TABS = [
    { id: "pairs", icon: Ear, title: t("speaking.pairsTitle"), body: t("speaking.pairsBody") },
    { id: "phrases", icon: Mic, title: t("speaking.phrasesTitle"), body: t("speaking.phrasesBody") },
    { id: "dictation", icon: Keyboard, title: t("speaking.dictationTitle"), body: t("speaking.dictationBody") },
  ] as const;
  const cur = TABS.find((x) => x.id === tab)!;
  return (
    <div className="space-y-5">
      <PageHeader title={t("speaking.title")} subtitle={t("speaking.subtitle")} emoji="🎧" />
      <VoiceNotice />
      <div className="grid gap-2 sm:grid-cols-3" role="tablist">
        {TABS.map((x) => (
          <button key={x.id} role="tab" type="button" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className={clsx("card flex items-center gap-3 p-4 text-start transition", tab === x.id ? "ring-2 ring-brand" : "hover:shadow-lift")}>
            <span className={clsx("grid h-11 w-11 shrink-0 place-items-center rounded-xl", tab === x.id ? "bg-brand text-white dark:text-bg" : "bg-brand-soft text-brand")}>
              <x.icon size={20} />
            </span>
            <span className="font-bold">{x.title}</span>
          </button>
        ))}
      </div>
      <section className="card p-5">
        <p className="mb-4 text-sm text-muted">{cur.body}</p>
        {tab === "pairs" && <MinimalPairs />}
        {tab === "phrases" && <Phrases />}
        {tab === "dictation" && <Dictation />}
      </section>
    </div>
  );
}
