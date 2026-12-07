/**
 * Supabase connection (optional).
 *
 * Both values are PUBLIC by design: the anon key only allows what the row-level
 * security policies in supabase/schema.sql permit (each user can read and write
 * their own row, nothing else). Never put the service_role key here.
 *
 * Leave both empty to run fully offline with accounts stored on the device.
 * They can also be provided at build time through NEXT_PUBLIC_SUPABASE_URL and
 * NEXT_PUBLIC_SUPABASE_ANON_KEY (used by the automated tests).
 */
export const SUPABASE_URL: string = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY: string = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
