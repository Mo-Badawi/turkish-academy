"use client";

import { Info, MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useHydrated } from "@/components/Providers";
import { LanguageSwitcher, Logo, ThemeToggle } from "@/components/ui/primitives";
import { useT } from "@/i18n";
import { EMAIL_SENDING } from "@/lib/cloud-config";
import { cloudEnabled, cloudRequestReset, cloudResendConfirmation, cloudSetPassword, cloudUser } from "@/lib/cloud";
import { useAccount, useStore, useUser } from "@/lib/store";

type Mode = "login" | "register" | "forgot" | "reset";

function AuthForm() {
  const { t } = useT();
  const params = useSearchParams();
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useUser();
  const account = useAccount();
  const register = useStore((s) => s.register);
  const login = useStore((s) => s.login);
  const adopt = useStore((s) => s.adoptCloudUser);
  const guest = useStore((s) => s.continueAsGuest);
  const pushToast = useStore((s) => s.pushToast);
  const initial = params.get("mode");
  const [mode, setMode] = useState<Mode>(initial === "register" || initial === "forgot" || initial === "reset" ? initial : "login");
  // A guest turning their progress into an account (cloud only).
  const upgrade = cloudEnabled && params.get("upgrade") === "1" && !!account?.guest;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [guestName, setGuestName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [resend, setResend] = useState(false);
  const [busy, setBusy] = useState(false);

  // The page can stay mounted while ?mode= changes (e.g. an email link redirecting to the reset form).
  useEffect(() => {
    if (initial === "register" || initial === "forgot" || initial === "reset" || initial === "login") {
      setMode(initial);
      setError(null);
      setInfo(null);
      setSentTo(null);
      setResend(false);
    }
  }, [initial]);

  useEffect(() => {
    if (hydrated && user && !upgrade && mode !== "reset") router.replace(user.profile.onboarded ? "/dashboard" : "/onboarding");
  }, [hydrated, user, router, upgrade, mode]);

  const go = (m: Mode) => (setMode(m), setError(null), setInfo(null), setResend(false));
  const fail = (r: string) =>
    setError(
      r === "exists" ? t(cloudEnabled ? "auth.errExistsCloud" : "auth.errExists") : r === "wrong" ? t("auth.errWrong") : r === "unconfirmed" ? t("auth.errUnconfirmed") : r === "offline" ? t("auth.errOffline") : t("auth.errServer"),
    );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setResend(false);
    if (mode === "reset") {
      if (password.length < 6) return setError(t("auth.errPassword"));
      setBusy(true);
      const r = await cloudSetPassword(password);
      const u = r === "ok" ? await cloudUser() : null;
      if (u) await adopt(u);
      setBusy(false);
      if (r !== "ok") return setError(t("auth.linkExpired"));
      pushToast({ kind: "info", title: t("auth.resetDone"), emoji: "🔑" });
      router.replace("/dashboard");
      return;
    }
    if (mode === "register" && !name.trim()) return setError(t("auth.errName"));
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError(t("auth.errEmail"));
    if (mode === "forgot") {
      setBusy(true);
      const r = await cloudRequestReset(email.trim().toLowerCase());
      setBusy(false);
      return r === "ok" ? setInfo(t("auth.forgotSent")) : setError(t("auth.errOffline"));
    }
    if (password.length < 6) return setError(t("auth.errPassword"));
    setBusy(true);
    const r = mode === "register" ? await register(name, email, password) : await login(email, password);
    setBusy(false);
    if (r === "ok") {
      if (upgrade) router.replace("/dashboard");
      return;
    }
    if (r === "confirm") return setSentTo(email.trim().toLowerCase());
    if (r === "migrate-confirm") return pushToast({ kind: "info", title: t("auth.migrateConfirm"), emoji: "✉️" });
    if (r === "unconfirmed") setResend(true);
    fail(r);
  }

  async function resendLink(to: string) {
    setBusy(true);
    const ok = await cloudResendConfirmation(to);
    setBusy(false);
    setError(null);
    if (ok) setInfo(t("auth.resent"));
    else setError(t("auth.errOffline"));
  }

  const title = mode === "login" ? t("auth.loginTitle") : mode === "register" ? (upgrade ? t("auth.upgradeTitle") : t("auth.registerTitle")) : mode === "forgot" ? t("auth.forgotTitle") : t("auth.resetTitle");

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
          {sentTo ? (
            <div className="text-center" data-testid="confirm-sent">
              <MailCheck size={40} className="mx-auto text-brand" />
              <h1 className="h-display mt-3 text-3xl">{t("auth.confirmTitle")}</h1>
              <p className="mt-3 text-muted">{t("auth.confirmBody", { email: sentTo })}</p>
              {info && <p className="mt-4 rounded-xl bg-good-soft px-3 py-2 text-sm font-medium text-good">{info}</p>}
              {error && (
                <p className="mt-4 rounded-xl bg-bad-soft px-3 py-2 text-sm font-medium text-bad" role="alert">
                  {error}
                </p>
              )}
              <div className="mt-6 flex flex-col gap-2">
                <button type="button" className="btn-soft" disabled={busy} onClick={() => resendLink(sentTo)}>
                  {t("auth.resend")}
                </button>
                <button type="button" className="text-sm font-semibold text-brand" onClick={() => (setSentTo(null), go("login"))}>
                  {t("auth.backToLogin")}
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="h-display mb-6 text-center text-3xl">{title}</h1>
              {upgrade && mode === "register" && <p className="-mt-3 mb-5 text-center text-sm text-muted">{t("auth.upgradeNote")}</p>}
              <form onSubmit={submit} className="space-y-4" noValidate>
                {mode === "register" && (
                  <div>
                    <label className="label" htmlFor="name">
                      {t("auth.name")}
                    </label>
                    <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                  </div>
                )}
                {mode !== "reset" && (
                  <div>
                    <label className="label" htmlFor="email">
                      {t("auth.email")}
                    </label>
                    <input id="email" type="email" dir="ltr" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                  </div>
                )}
                {mode !== "forgot" && (
                  <div>
                    <label className="label" htmlFor="password">
                      {mode === "reset" ? t("auth.newPassword") : t("auth.password")}
                    </label>
                    <input id="password" type="password" dir="ltr" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} />
                  </div>
                )}
                {error && (
                  <p className="rounded-xl bg-bad-soft px-3 py-2 text-sm font-medium text-bad" role="alert">
                    {error}
                  </p>
                )}
                {info && (
                  <p className="rounded-xl bg-good-soft px-3 py-2 text-sm font-medium text-good" role="status">
                    {info}
                  </p>
                )}
                {resend && (
                  <button type="button" className="btn-soft w-full" disabled={busy} onClick={() => resendLink(email.trim().toLowerCase())}>
                    {t("auth.resend")}
                  </button>
                )}
                <button type="submit" className="btn-primary w-full" disabled={busy}>
                  {mode === "login" ? t("auth.login") : mode === "register" ? t("auth.register") : mode === "forgot" ? t("auth.forgotSend") : t("auth.resetSave")}
                </button>
              </form>
              {mode === "login" && cloudEnabled && EMAIL_SENDING && (
                <button type="button" className="mt-3 w-full text-center text-sm text-muted hover:text-ink" onClick={() => go("forgot")}>
                  {t("auth.forgot")}
                </button>
              )}
              {(mode === "login" || mode === "register") && !upgrade && (
                <button type="button" className="mt-4 w-full text-center text-sm font-semibold text-brand" onClick={() => go(mode === "login" ? "register" : "login")}>
                  {mode === "login" ? t("auth.toRegister") : t("auth.toLogin")}
                </button>
              )}
              {mode === "forgot" && (
                <button type="button" className="mt-4 w-full text-center text-sm font-semibold text-brand" onClick={() => go("login")}>
                  {t("auth.backToLogin")}
                </button>
              )}

              {(mode === "login" || mode === "register") && !upgrade && (
                <>
                  <div className="my-6 flex items-center gap-3 text-xs text-muted">
                    <span className="h-px flex-1 bg-line" /> {t("common.or")} <span className="h-px flex-1 bg-line" />
                  </div>
                  <div className="flex gap-2">
                    <input className="input" placeholder={t("auth.guestName")} value={guestName} onChange={(e) => setGuestName(e.target.value)} aria-label={t("auth.guestName")} />
                    <button type="button" className="btn-ghost shrink-0" onClick={() => guest(guestName)}>
                      {t("auth.guest")}
                    </button>
                  </div>
                </>
              )}
              <p className="mt-6 flex gap-2 rounded-xl bg-surface-2 p-3 text-xs text-muted">
                <Info size={14} className="mt-0.5 shrink-0" /> {cloudEnabled ? t("auth.cloudNote") : t("auth.localNote")}
              </p>
            </>
          )}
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
