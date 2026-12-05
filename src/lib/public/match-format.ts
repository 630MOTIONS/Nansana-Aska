// Dates and times are stored in UTC and always shown in Uganda time (UTC+3), so
// the server and every visitor's browser agree.
const ZONE = "Africa/Kampala";

function format(
  iso: string,
  options: Intl.DateTimeFormatOptions,
  locale = "en-US",
): string {
  return new Intl.DateTimeFormat(locale, { timeZone: ZONE, ...options }).format(
    new Date(iso),
  );
}

// Saturday, Nov 7, 2026
export const formatLongDate = (iso: string) =>
  format(iso, { weekday: "long", month: "short", day: "numeric", year: "numeric" });

// Sat, Nov 7, 2026
export const formatShortDate = (iso: string) =>
  format(iso, { weekday: "short", month: "short", day: "numeric", year: "numeric" });

// Nov 7, 2026
export const formatDateOnly = (iso: string) =>
  format(iso, { month: "short", day: "numeric", year: "numeric" });

// 19:30
export const formatTime = (iso: string) =>
  format(iso, { hour: "2-digit", minute: "2-digit", hour12: false }, "en-GB");

// 1st, 2nd, 3rd, 11th ...
export function ordinal(n: number): string {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] ?? suffixes[v] ?? suffixes[0]}`;
}
