/**
 * Supabase connection.
 *
 * Both values are PUBLIC by design: the publishable (anon) key only allows what
 * the row-level security policies in supabase/schema.sql permit (each signed-in
 * user can read and write their own row, nothing else). Never put the
 * service_role / secret key here.
 *
 * To run fully offline with accounts stored on the device, set both to "".
 * Build-time overrides: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * (used by the automated tests against a local Supabase).
 */
export const SUPABASE_URL: string = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://gvsbcqvforifbkjyoqfk.supabase.co";
export const SUPABASE_ANON_KEY: string = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "sb_publishable_JMfGYmS7Der8hK6E3lciEw_wJTJfHvh";

/**
 * Whether the project can send email (custom SMTP with a working password).
 * Controls the "Forgot your password?" link. Turn on once SMTP works
 * (Supabase → Authentication → Emails → SMTP Settings).
 */
export const EMAIL_SENDING: boolean = (process.env.NEXT_PUBLIC_EMAIL_SENDING ?? "false") === "true";
