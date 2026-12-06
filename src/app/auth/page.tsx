"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useHydrated } from "@/components/Providers";
import { LanguageSwitcher, Logo, ThemeToggle } from "@/components/ui/primitives";
import { useT } from "@/i18n";
import { useStore, useUser } from "@/lib/store";

function AuthForm() {
  const { t } = useT();
  const params = useSearchParams();
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useUser();
  const register = useStore((s) => s.register);
  const login = useStore((s) => s.login);
  const guest = useStore((s) => s.continueAsGuest);
  const [mode, setMode] = useState<"login" | "register">(params.get("mode") === "register" ? "register" : "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [guestName, setGuestName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (hydrated && user) router.replace(user.profile.onboarded ? "/dashboard" : "/onboarding");
  }, [hydrated, user, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (mode === "register" && !name.trim()) return setError(t("auth.errName"));
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError(t("auth.errEmail"));
    if (password.length < 6) return setError(t("auth.errPassword"));
    setBusy(true);
    const r = mode === "register" ? await register(name, email, password) : await login(email, password);
    setBusy(false);
    if (r === "exists") setError(t("auth.errExists"));
    else if (r === "wrong") setError(t("auth.errWrong"));
  }

  return (
    <div className="pattern-iznik grid min-h-dvh place-items-center px-4 py-10">
      <div className="fixed end-4 top-4 flex gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex justify-center">
          <Logo />
        </Link>
        <div className="card p-6 sm:p-8">
          <h1 className="h-display mb-6 text-center text-3xl">{mode === "login" ? t("auth.loginTitle") : t("auth.registerTitle")}</h1>
          <form onSubmit={submit} className="space-y-4" noValidate>
            {mode === "register" && (
              <div>
                <label className="label" htmlFor="name">
                  {t("auth.name")}
                </label>
                <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">
                {t("auth.email")}
              </label>
              <input id="email" type="email" dir="ltr" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div>
              <label className="label" htmlFor="password">
                {t("auth.password")}
              </label>
              <input id="password" type="password" dir="ltr" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} />
            </div>
            {error && (
              <p className="rounded-xl bg-bad-soft px-3 py-2 text-sm font-medium text-bad" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {mode === "login" ? t("auth.login") : t("auth.register")}
            </button>
          </form>
          <button type="button" className="mt-4 w-full text-center text-sm font-semibold text-brand" onClick={() => (setMode(mode === "login" ? "register" : "login"), setError(null))}>
            {mode === "login" ? t("auth.toRegister") : t("auth.toLogin")}
          </button>

          <div className="my-6 flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-line" /> {t("common.or")} <span className="h-px flex-1 bg-line" />
          </div>
          <div className="flex gap-2">
            <input className="input" placeholder={t("auth.guestName")} value={guestName} onChange={(e) => setGuestName(e.target.value)} aria-label={t("auth.guestName")} />
            <button type="button" className="btn-ghost shrink-0" onClick={() => guest(guestName)}>
              {t("auth.guest")}
            </button>
          </div>
          <p className="mt-6 flex gap-2 rounded-xl bg-surface-2 p-3 text-xs text-muted">
            <Info size={14} className="mt-0.5 shrink-0" /> {t("auth.localNote")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  );
}
