"use client";

import { MotionConfig } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RTL, useT } from "@/i18n";
import { cloudEnabled, cloudUser, handleAuthRedirect } from "@/lib/cloud";
import { pullSync, useStore } from "@/lib/store";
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

/** Cloud accounts: finish email links (confirmation, password reset) and pull progress saved on other devices. */
function CloudSync() {
  const hydrated = useHydrated();
  const router = useRouter();
  const { t } = useT();
  const started = useRef(false);
  useEffect(() => {
    if (!cloudEnabled || !hydrated || started.current) return;
    started.current = true;
    void (async () => {
      const st = useStore.getState();
      const link = await handleAuthRedirect();
      if (link?.kind === "reset") {
        if (link.user) router.replace("/auth?mode=reset");
        else {
          st.pushToast({ kind: "info", title: t("auth.linkExpired"), emoji: "⏳" });
          router.replace("/auth?mode=forgot");
        }
        return;
      }
      if (link?.kind === "confirm") {
        if (link.user && (await st.adoptCloudUser(link.user)) === "ok") {
          st.pushToast({ kind: "info", title: t("auth.emailConfirmed"), emoji: "✅" });
          const d = useStore.getState();
          router.replace(d.currentId && d.data[d.currentId]?.profile.onboarded ? "/dashboard" : "/onboarding");
        } else {
          st.pushToast({ kind: "info", title: t("auth.emailConfirmedLogin"), emoji: "✅" });
          router.replace("/auth?mode=login");
        }
        return;
      }
      const id = st.currentId;
      if (!id || !st.accounts[id]?.cloud) return;
      const u = await cloudUser();
      if (!u || u.id !== id) {
        useStore.setState({ sync: { status: "signedOut" } });
        return;
      }
      await pullSync();
    })();
  }, [hydrated, router, t]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <DocumentSync />
      <CloudSync />
      {children}
      <Toaster />
    </MotionConfig>
  );
}
