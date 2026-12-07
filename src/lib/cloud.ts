/**
 * Supabase backend: accounts (Supabase Auth) and progress sync (table
 * `learner_state`, one JSON document per user — see supabase/schema.sql).
 *
 * Everything here is optional: when no project is configured (cloud-config.ts)
 * `cloudEnabled` is false and the app keeps its device-only accounts.
 * The app always works from its local copy; the cloud copy is a synced backup,
 * so lessons keep working offline and are uploaded when the connection returns.
 */
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./cloud-config";
import type { UserData } from "./model";

export const cloudEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
export const SCHEMA_VERSION = 1;

let client: SupabaseClient | null = null;

export function sb(): SupabaseClient | null {
  if (!cloudEnabled || typeof window === "undefined") return null;
  client ??= createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      // PKCE puts the code in ?code=… (not in #…), which keeps the hash router of the single-file build intact.
      flowType: "pkce",
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storageKey: "turkish-academy-auth",
    },
  });
  return client;
}

/** Where email links (confirmation, password reset) bring the user back to. */
function returnUrl(kind: "confirm" | "reset"): string {
  return `${window.location.origin}${window.location.pathname}?auth=${kind}`;
}

const isNetwork = (e: unknown) => e instanceof TypeError || /fetch|network|Failed to fetch|Load failed/i.test(String((e as Error)?.message ?? e));

export type SignUpResult = { kind: "session"; user: User } | { kind: "confirm" } | { kind: "exists" } | { kind: "error"; network: boolean };
export type SignInResult = { kind: "session"; user: User } | { kind: "wrong" } | { kind: "unconfirmed" } | { kind: "error"; network: boolean };

export async function cloudSignUp(name: string, email: string, password: string): Promise<SignUpResult> {
  const c = sb();
  if (!c) return { kind: "error", network: false };
  try {
    const { data, error } = await c.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: returnUrl("confirm") } });
    if (error) {
      if (/already registered|already exists/i.test(error.message) || error.code === "user_already_exists") return { kind: "exists" };
      return { kind: "error", network: isNetwork(error) || error.status === 0 };
    }
    // With email confirmation on, Supabase hides existing emails behind a user with no identities.
    if (data.user && data.user.identities && data.user.identities.length === 0) return { kind: "exists" };
    if (data.session && data.user) return { kind: "session", user: data.user };
    return { kind: "confirm" };
  } catch (e) {
    return { kind: "error", network: isNetwork(e) };
  }
}

export async function cloudSignIn(email: string, password: string): Promise<SignInResult> {
  const c = sb();
  if (!c) return { kind: "error", network: false };
  try {
    const { data, error } = await c.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.code === "email_not_confirmed" || /not confirmed/i.test(error.message)) return { kind: "unconfirmed" };
      if (error.code === "invalid_credentials" || error.status === 400) return { kind: "wrong" };
      return { kind: "error", network: isNetwork(error) || error.status === 0 };
    }
    return { kind: "session", user: data.user };
  } catch (e) {
    return { kind: "error", network: isNetwork(e) };
  }
}

export async function cloudSignOut(): Promise<void> {
  try {
    await sb()?.auth.signOut({ scope: "local" });
  } catch {
    /* offline: the local session is cleared anyway */
  }
}

export async function cloudUser(): Promise<User | null> {
  const c = sb();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  return data.session?.user ?? null;
}

export async function cloudResendConfirmation(email: string): Promise<boolean> {
  const c = sb();
  if (!c) return false;
  const { error } = await c.auth.resend({ type: "signup", email, options: { emailRedirectTo: returnUrl("confirm") } });
  return !error;
}

export async function cloudRequestReset(email: string): Promise<"ok" | "error"> {
  const c = sb();
  if (!c) return "error";
  try {
    const { error } = await c.auth.resetPasswordForEmail(email, { redirectTo: returnUrl("reset") });
    return error ? "error" : "ok";
  } catch {
    return "error";
  }
}

export async function cloudSetPassword(password: string): Promise<"ok" | "error"> {
  const c = sb();
  if (!c) return "error";
  const { error } = await c.auth.updateUser({ password });
  return error ? "error" : "ok";
}

/**
 * Called once on start-up: finishes an email link (?auth=confirm|reset&code=…).
 * Returns what happened so the UI can react, and cleans the URL.
 */
export async function handleAuthRedirect(): Promise<{ kind: "confirm" | "reset"; user: User | null } | null> {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  const kind = q.get("auth");
  if (kind !== "confirm" && kind !== "reset") return null;
  const code = q.get("code");
  window.history.replaceState(null, "", window.location.pathname + window.location.hash);
  const c = sb();
  if (!c || !code) return { kind, user: null };
  try {
    const { data, error } = await c.auth.exchangeCodeForSession(code);
    // Opened in another browser: the email is confirmed, but there is no session here.
    return { kind, user: error ? null : data.user };
  } catch {
    return { kind, user: null };
  }
}

export interface RemoteState {
  data: UserData;
  updatedAt: number;
}

export async function loadState(userId: string): Promise<RemoteState | null | "error"> {
  const c = sb();
  if (!c) return "error";
  try {
    // Our own sync retries (every 30 s and when the connection returns), so fail fast here.
    const { data, error } = await c.from("learner_state").select("data").eq("user_id", userId).retry(false).maybeSingle();
    if (error) return "error";
    if (!data) return null;
    const d = data.data as UserData;
    return { data: d, updatedAt: d.updatedAt ?? 0 };
  } catch {
    return "error";
  }
}

export async function saveState(userId: string, data: UserData): Promise<boolean> {
  const c = sb();
  if (!c) return false;
  try {
    const { error } = await c.from("learner_state").upsert({ user_id: userId, data, schema_version: SCHEMA_VERSION, updated_at: new Date().toISOString() });
    return !error;
  } catch {
    return false;
  }
}

/** Deletes the auth user; profile and progress rows go with it (on delete cascade). */
export async function cloudDeleteAccount(): Promise<boolean> {
  const c = sb();
  if (!c) return false;
  try {
    const { error } = await c.rpc("delete_my_account");
    if (error) return false;
    await cloudSignOut();
    return true;
  } catch {
    return false;
  }
}
