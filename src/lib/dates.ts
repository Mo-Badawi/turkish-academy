/** Local-time date helpers. Streaks and daily goals follow the learner's own calendar day. */

export function dayKey(d: Date | number = new Date()): string {
  const x = typeof d === "number" ? new Date(d) : d;
  const m = String(x.getMonth() + 1).padStart(2, "0");
  const day = String(x.getDate()).padStart(2, "0");
  return `${x.getFullYear()}-${m}-${day}`;
}

export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return dayKey(dt);
}

export function lastNDays(n: number, from = dayKey()): string[] {
  return Array.from({ length: n }, (_, i) => addDays(from, i - (n - 1)));
}

/** ISO-8601 week id like "2026-W49" — used for weekly challenges. */
export function weekKey(d: Date = new Date()): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

/** Day keys (Mon..Sun) of the ISO week containing `d`. */
export function weekDays(d: Date = new Date()): string[] {
  const dow = (d.getDay() + 6) % 7; // Monday = 0
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow);
  return Array.from({ length: 7 }, (_, i) => dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)));
}

export function formatDuration(seconds: number, locale: string): string {
  const h = Math.floor(seconds / 3600);
  const m = seconds > 0 && seconds < 60 ? 1 : Math.round((seconds % 3600) / 60);
  const fmt = new Intl.NumberFormat(locale);
  if (locale.startsWith("ar")) return h ? `${fmt.format(h)} س ${fmt.format(m)} د` : `${fmt.format(m)} د`;
  if (locale.startsWith("tr")) return h ? `${h} sa ${m} dk` : `${m} dk`;
  return h ? `${h}h ${m}m` : `${m} min`;
}
