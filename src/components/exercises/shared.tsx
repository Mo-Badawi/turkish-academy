"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Exercise, Opt } from "@/content/types";
import { useT } from "@/i18n";
import { Illustration, Tr } from "../ui/primitives";

export type Status = "idle" | "correct" | "wrong";

export interface AnswerInfo {
  /** Typed answer accepted despite missing Turkish letters. */
  accent?: string;
  /** What the learner answered, for test review. */
  given?: string;
  /** Speaking practice: not scored. */
  ungraded?: boolean;
}

export interface ExProps<E extends Exercise> {
  ex: E;
  status: Status;
  onAnswer: (correct: boolean, info?: AnswerInfo) => void;
  /** Test mode: no answer reveal inside the exercise. */
  reveal: boolean;
}

/** Render an option in whatever form it takes (Turkish text, gloss, UI text, picture). */
export function OptionContent({ opt, showLabel = true }: { opt: Opt; showLabel?: boolean }) {
  const { loc, gloss } = useT();
  if ("tr" in opt)
    return (
      <span className="inline-flex items-center gap-2">
        {opt.emoji && <span aria-hidden>{opt.emoji}</span>}
        <Tr className="font-semibold">{opt.tr}</Tr>
      </span>
    );
  if ("gloss" in opt) return <span className="font-semibold">{gloss(opt.gloss)}</span>;
  if ("text" in opt) return <span className="font-semibold">{loc(opt.text)}</span>;
  return (
    <span className="flex flex-col items-center gap-2">
      <Illustration emoji={opt.emoji} size="lg" />
      {showLabel && opt.label && <span className="text-sm font-semibold text-muted">{gloss(opt.label)}</span>}
    </span>
  );
}

export function optText(opt: Opt, loc: (x: import("@/content/types").L10n) => string, gloss: (g: import("@/content/types").Gloss) => string): string {
  if ("tr" in opt) return opt.tr;
  if ("gloss" in opt) return gloss(opt.gloss);
  if ("text" in opt) return loc(opt.text);
  return opt.label ? `${opt.emoji} ${gloss(opt.label)}` : opt.emoji;
}

export function Prompt({ children }: { children: React.ReactNode }) {
  return <h2 className="h-display mb-5 text-xl sm:text-2xl">{children}</h2>;
}

export function CheckButton({ disabled, onClick, label }: { disabled?: boolean; onClick: () => void; label?: string }) {
  const { t } = useT();
  return (
    <div className="mt-6 flex justify-end">
      <button type="button" className="btn-primary w-full px-10 sm:w-auto" disabled={disabled} onClick={onClick}>
        {label ?? t("common.check")}
      </button>
    </div>
  );
}

export function choiceClass(state: "idle" | "selected" | "correct" | "wrong" | "dim") {
  return clsx(
    "relative w-full rounded-2xl border-2 px-4 py-3.5 text-start transition active:scale-[0.99] disabled:cursor-default",
    state === "idle" && "border-line bg-surface hover:border-brand/50 hover:bg-brand-soft/40",
    state === "selected" && "border-brand bg-brand-soft",
    state === "correct" && "border-good bg-good-soft",
    state === "wrong" && "border-bad bg-bad-soft",
    state === "dim" && "border-line bg-surface opacity-55",
  );
}

/** Wiggle on error, pop on success. */
export function Feedbacker({ status, children }: { status: Status; children: React.ReactNode }) {
  return (
    <motion.div
      key={status}
      animate={status === "wrong" ? { x: [0, -8, 8, -5, 5, 0] } : status === "correct" ? { scale: [1, 1.015, 1] } : {}}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

const TR_KEYS = ["ç", "ğ", "ı", "İ", "ö", "ş", "ü"];

/** On-screen Turkish letters that insert at the cursor. */
export function TurkishKeys({ inputRef, value, onChange, disabled }: { inputRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const { t } = useT();
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label={t("ex.turkishKeys")}>
      {TR_KEYS.map((k) => (
        <button
          key={k}
          type="button"
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const el = inputRef.current;
            const start = el?.selectionStart ?? value.length;
            const end = el?.selectionEnd ?? value.length;
            const next = value.slice(0, start) + k + value.slice(end);
            onChange(next);
            requestAnimationFrame(() => {
              el?.focus();
              el?.setSelectionRange(start + 1, start + 1);
            });
          }}
          className="h-10 min-w-10 rounded-lg border border-line bg-surface px-2 text-lg font-semibold transition hover:bg-brand-soft disabled:opacity-40"
          lang="tr"
        >
          {k}
        </button>
      ))}
    </div>
  );
}

export function useInputRef() {
  return useRef<HTMLInputElement>(null);
}

/** Desktop shortcuts for single-choice exercises: 1–9 pick an option, Enter checks. */
export function useChoiceKeys(order: number[], sel: number | null, setSel: (i: number) => void, check: () => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) {
        e.preventDefault();
        setSel(order[n - 1]);
      } else if (e.key === "Enter" && sel !== null && (tag !== "BUTTON" || (e.target as HTMLElement).dataset.opt !== undefined)) {
        e.preventDefault();
        check();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}

/** Small keyboard hint shown on desktop next to an option. */
export function KeyHint({ n }: { n: number }) {
  return (
    <span aria-hidden className="pointer-events-none absolute end-2 top-2 hidden h-5 min-w-5 place-items-center rounded-md border border-line px-1 text-[10px] font-bold text-muted sm:grid">
      {n}
    </span>
  );
}
