// Dates a visit can be requested for: tomorrow up to two weeks ahead, no Sundays.
// Holidays are not known here; the clinic calls back if the day is closed.
export const DAYS_AHEAD = 14;

function istToday(now: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

function addDays(ymd: string, n: number) {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function requestableDates(now = new Date()): string[] {
  const today = istToday(now);
  const out: string[] = [];
  for (let i = 1; i <= DAYS_AHEAD; i++) {
    const d = addDays(today, i);
    if (new Date(`${d}T00:00:00Z`).getUTCDay() !== 0) out.push(d);
  }
  return out;
}

export function dateLabel(ymd: string) {
  return new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", timeZone: "UTC",
  });
}
