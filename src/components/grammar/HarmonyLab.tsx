"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { FlaskConical } from "lucide-react";
import { useState } from "react";
import { TurkishKeys, useInputRef } from "@/components/exercises/shared";
import { AudioButton } from "@/components/ui/primitives";
import { useT } from "@/i18n";
import { aorist, type Derivation, future, isTurkishWord, locative, lowerTr, nounCase, past, PERSONS, type Person, possessive, PRONOUN, plural, presentContinuous, questionParticle, toBe } from "@/lib/turkish";

type NounSuffix = "plural" | "locative" | "question" | "toBe" | "possessive" | "acc" | "dat" | "abl" | "gen";
type VerbSuffix = "cont" | "past" | "future" | "aorist";
type Suffix = NounSuffix | VerbSuffix;
const NOUNS: { s: NounSuffix; level: "A1" | "A2" }[] = [
  { s: "plural", level: "A1" },
  { s: "locative", level: "A1" },
  { s: "question", level: "A1" },
  { s: "toBe", level: "A1" },
  { s: "possessive", level: "A2" },
  { s: "acc", level: "A2" },
  { s: "dat", level: "A2" },
  { s: "abl", level: "A2" },
  { s: "gen", level: "A2" },
];
const VERBS: { s: VerbSuffix; level: "A1" | "A2" }[] = [
  { s: "cont", level: "A1" },
  { s: "past", level: "A2" },
  { s: "future", level: "A2" },
  { s: "aorist", level: "A2" },
];
const isVerb = (s: Suffix): s is VerbSuffix => VERBS.some((v) => v.s === s);
const PERSONAL: Suffix[] = ["toBe", "possessive", "cont", "past", "future", "aorist"];
const EXAMPLES: Record<Suffix, string[]> = {
  plural: ["ev", "kitap", "göz", "saat"],
  locative: ["ev", "okul", "park", "sokak"],
  question: ["çay", "ev", "doktor", "Türk"],
  toBe: ["öğrenci", "doktor", "Türk", "mutlu"],
  possessive: ["ev", "araba", "kitap", "çocuk"],
  acc: ["ev", "araba", "kitap", "su"],
  dat: ["ev", "okul", "çocuk", "sinema"],
  abl: ["ev", "okul", "otobüs", "park"],
  gen: ["ev", "araba", "kitap", "öğretmen"],
  cont: ["gelmek", "okumak", "beklemek", "gitmek"],
  past: ["gelmek", "yapmak", "gitmek", "okumak"],
  future: ["gelmek", "yapmak", "gitmek", "yemek"],
  aorist: ["gelmek", "yapmak", "çalışmak", "okumak"],
};

function derive(w: string, suffix: Suffix, person: Person, negative: boolean): Derivation | null {
  switch (suffix) {
    case "plural": return plural(w);
    case "locative": return locative(w);
    case "question": return questionParticle(w);
    case "toBe": return toBe(w, person);
    case "possessive": return possessive(w, person);
    case "acc": case "dat": case "abl": case "gen": return nounCase(w, suffix);
    case "cont": return presentContinuous(w, person, negative);
    case "past": return past(w, person, negative);
    case "future": return future(w, person, negative);
    case "aorist": return aorist(w, person, negative);
  }
}

const ROLE_CLS = { root: "bg-surface-2 text-ink", suffix: "bg-brand-soft text-brand", buffer: "bg-gold-soft text-gold-ink" };

export function HarmonyLab() {
  const { t, td } = useT();
  const [word, setWord] = useState("kitap");
  const [suffix, setSuffix] = useState<Suffix>("plural");
  const [person, setPerson] = useState<Person>("1s");
  const [negative, setNegative] = useState(false);
  const ref = useInputRef();

  const w = lowerTr(word.trim());
  const valid = isTurkishWord(w) && w.length > 0;
  let result: Derivation | null = null;
  let error: string | null = null;
  if (!valid) error = t("grammar.labInvalid");
  else {
    result = derive(w, suffix, person, negative);
    if (!result) error = t("grammar.labVerbHint");
  }

  // Possessives show the matching pronoun in the genitive (benim evim); verbs and "to be" show the subject.
  const GEN: Record<Person, string> = { "1s": "benim", "2s": "senin", "3s": "onun", "1p": "bizim", "2p": "sizin", "3p": "onların" };
  const lead = PERSONAL.includes(suffix) ? (suffix === "possessive" ? GEN[person] : PRONOUN[person]) : null;
  const shown = result && lead ? `${lead} ${result.word}` : result?.word;

  const pick = (s2: Suffix) => {
    setSuffix(s2);
    if (isVerb(s2) !== isVerb(suffix)) setWord(EXAMPLES[s2][0]);
  };
  const chip = (s2: Suffix, level: string) => (
    <button key={s2} type="button" aria-pressed={suffix === s2} className={clsx("chip", suffix === s2 && "border-brand bg-brand-soft text-brand")} onClick={() => pick(s2)}>
      {td(`grammar.suffixes.${s2}`)}
      <span className="rounded bg-surface-2 px-1 text-[10px] font-bold text-muted">{level}</span>
    </button>
  );

  return (
    <section className="card overflow-hidden">
      <div className="pattern-iznik border-b border-line p-5">
        <h2 className="h-display flex items-center gap-2 text-2xl">
          <FlaskConical className="text-brand" /> {t("grammar.labTitle")}
        </h2>
        <p className="mt-1 text-sm text-muted">{t("grammar.labBody")}</p>
      </div>
      <div className="grid gap-5 p-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <p className="label">{t("grammar.labNouns")}</p>
            <div className="flex flex-wrap gap-2">{NOUNS.map((n) => chip(n.s, n.level))}</div>
            <p className="label mt-3">{t("grammar.labVerbs")}</p>
            <div className="flex flex-wrap gap-2">{VERBS.map((n) => chip(n.s, n.level))}</div>
            {isVerb(suffix) && (
              <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold">
                <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={negative} onChange={(e) => setNegative(e.target.checked)} />
                {t("grammar.labNegative")}
              </label>
            )}
          </div>
          <div>
            <label className="label" htmlFor="lab-word">
              {t("grammar.labWord")}
            </label>
            <input id="lab-word" ref={ref as React.RefObject<HTMLInputElement>} className="input text-lg" dir="ltr" lang="tr" value={word} onChange={(e) => setWord(e.target.value)} autoComplete="off" spellCheck={false} />
            <TurkishKeys inputRef={ref} value={word} onChange={setWord} />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {EXAMPLES[suffix].map((x) => (
                <button key={x} type="button" className="rounded-lg bg-surface-2 px-2 py-1 text-sm font-semibold" lang="tr" onClick={() => setWord(x)}>
                  {x}
                </button>
              ))}
            </div>
          </div>
          {PERSONAL.includes(suffix) && (
            <div>
              <p className="label">{t("grammar.labPerson")}</p>
              <div className="grid grid-cols-3 gap-2">
                {PERSONS.map((p) => (
                  <button key={p} type="button" aria-pressed={person === p} lang="tr" className={clsx("chip justify-center", person === p && "border-brand bg-brand-soft text-brand")} onClick={() => setPerson(p)}>
                    {PRONOUN[p]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col rounded-2xl bg-surface-2/60 p-5">
          <p className="label">{t("grammar.labResult")}</p>
          {error ? (
            <p className="rounded-xl bg-gold-soft p-3 text-sm">{error}</p>
          ) : result ? (
            <>
              <div className="flex flex-wrap items-center gap-1.5 py-3" dir="ltr" lang="tr">
                {lead && <span className="me-2 text-2xl font-bold text-muted">{lead}</span>}
                <AnimatePresence mode="popLayout">
                  {result.pieces.map((p, i) => (
                    <motion.span
                      key={`${p.t}-${i}-${result!.word}`}
                      layout
                      initial={{ y: -16, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08, type: "spring", stiffness: 380, damping: 22 }}
                      className={clsx("rounded-xl px-2.5 py-1.5 text-2xl font-bold", ROLE_CLS[p.role])}
                    >
                      {p.t.trim()}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xl font-bold" dir="ltr" lang="tr">
                  = {shown}
                </span>
                {shown && <AudioButton text={shown} size="sm" />}
              </div>
              <ul className="space-y-1.5 text-sm">
                {result.notes.map((n, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-brand">•</span>
                    <span>{td(n.key.replace(/^lab\./, "grammar."), n.vars)}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p className="mt-auto pt-4 text-xs text-muted">{t("grammar.labCaveat")}</p>
        </div>
      </div>
    </section>
  );
}
