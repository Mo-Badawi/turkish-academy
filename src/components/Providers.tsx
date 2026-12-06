"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { RTL } from "@/i18n";
import { useStore } from "@/lib/store";
import { Toaster } from "./ui/Toaster";

/** True once persisted state has been loaded from storage (client only). */
export function useHydrated(): boolean {
  const [h, setH] = useState(false);
  useEffect(() => {
    const p = useStore.persist;
    if (p.hasHydrated()) setH(true);
    const unsub = p.onFinishHydration(() => setH(true));
    return unsub;
  }, []);
  return h;
}

function DocumentSync() {
  const { locale, theme } = useStore((s) => s.prefs);
  const hydrated = useHydrated();
  useEffect(() => {
    void useStore.persist.rehydrate();
  }, []);
  useEffect(() => {
    if (!hydrated) return; // keep the attributes set by the boot script until saved prefs are loaded
    const el = document.documentElement;
    el.lang = locale;
    el.dir = RTL[locale] ? "rtl" : "ltr";
  }, [locale, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme, hydrated]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <DocumentSync />
      {children}
      <Toaster />
    </MotionConfig>
  );
}
