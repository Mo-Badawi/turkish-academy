"use client";

import { useCallback, useMemo } from "react";
import type { Gloss, L10n, Locale } from "@/content/types";
import { useStore } from "@/lib/store";
import { ar } from "./ar";
import { type Dict, en } from "./en";
import { tr } from "./tr";

export const DICTS: Record<Locale, Dict> = { en, ar, tr };
export const RTL: Record<Locale, boolean> = { en: false, ar: true, tr: false };
export const INTL_LOCALE: Record<Locale, string> = { en: "en-GB", ar: "ar", tr: "tr-TR" };

type Leaves<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : T[K] extends string[] ? never : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];
export type TKey = Leaves<typeof en>;

function lookup(dict: Dict, key: string): unknown {
  return key.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), dict);
}

export function interpolate(s: string, vars?: Record<string, string | number>): string {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export function translate(locale: Locale, key: string, vars?: Record<string, string | number>): string {
  const v = lookup(DICTS[locale], key) ?? lookup(en, key);
  return typeof v === "string" ? interpolate(v, vars) : key;
}

export function useT() {
  const locale = useStore((s) => s.prefs.locale);
  const t = useCallback((key: TKey, vars?: Record<string, string | number>) => translate(locale, key, vars), [locale]);
  return useMemo(
    () => ({
      t,
      /** Dynamic key (e.g. built from data). */
      td: (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars),
      list: (key: "ex.correct") => (lookup(DICTS[locale], key) as string[]) ?? (lookup(en, key) as string[]),
      locale,
      dir: (RTL[locale] ? "rtl" : "ltr") as "rtl" | "ltr",
      /** Pick the interface-language version of a content string. */
      loc: (x: L10n) => x[locale] || x.en,
      /** Meaning of a Turkish item. In the Turkish interface we show the English gloss. */
      gloss: (g: Gloss) => (locale === "ar" ? g.ar : g.en),
      num: (n: number) => new Intl.NumberFormat(INTL_LOCALE[locale]).format(n),
      pct: (x: number) => translate(locale, "common.percent", { n: new Intl.NumberFormat(INTL_LOCALE[locale]).format(Math.round(x * 100)) }),
      date: (ms: number) => new Intl.DateTimeFormat(INTL_LOCALE[locale], { day: "numeric", month: "short", year: "numeric" }).format(ms),
    }),
    [t, locale],
  );
}
