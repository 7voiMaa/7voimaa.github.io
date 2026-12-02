import * as Astronomy from "astronomy-engine";
import { DateTime } from "luxon";
import { CHALDEAN_ORDER, WEEKDAY_RULERS, type PlanetId } from "./signs";

export const HOURS_ZONE = "Europe/Helsinki";
export const HELSINKI = { lat: 60.1699, lon: 24.9384, name: "Helsinki" };

const OBSERVER = new Astronomy.Observer(HELSINKI.lat, HELSINKI.lon, 0);

export type PlanetaryHour = {
  index: number; // 0–23, 0 = first hour after sunrise
  kind: "paiva" | "yo";
  ruler: PlanetId;
  start: Date;
  end: Date;
};

export type HoursOfDay = {
  iso: string;
  sunrise: Date;
  sunset: Date;
  nextSunrise: Date;
  dayRuler: PlanetId;
  hours: PlanetaryHour[];
};

function weekdayIndexHelsinki(iso: string): number {
  const dt = DateTime.fromISO(iso, { zone: HOURS_ZONE });
  return dt.weekday % 7; // 0 = Sunday, matching WEEKDAY_RULERS
}

function riseSetAfter(start: Date, direction: 1 | -1, limitDays = 2): Date | null {
  const t = Astronomy.SearchRiseSet(Astronomy.Body.Sun, OBSERVER, direction, start, limitDays);
  return t ? t.date : null;
}

export function hoursForIso(iso: string): HoursOfDay | null {
  const midnight = DateTime.fromISO(iso, { zone: HOURS_ZONE }).startOf("day").toJSDate();
  const searchFrom = new Date(midnight.getTime() - 6 * 3600 * 1000);
  const sunrise = riseSetAfter(searchFrom, 1, 3);
  if (!sunrise) return null;
  const sunset = riseSetAfter(sunrise, -1, 2);
  if (!sunset) return null;
  const nextSunrise = riseSetAfter(sunset, 1, 2);
  if (!nextSunrise) return null;
  // Keep the sunrise that belongs to this civil date in Helsinki; if we caught yesterday's, step forward.
  const dayStart = DateTime.fromISO(iso, { zone: HOURS_ZONE }).startOf("day");
  const dayEnd = dayStart.endOf("day");
  let rise = sunrise;
  let set = sunset;
  let next = nextSunrise;
  const riseLocal = DateTime.fromJSDate(rise, { zone: HOURS_ZONE });
  if (riseLocal < dayStart) {
    const r2 = riseSetAfter(new Date(rise.getTime() + 60_000), 1, 2);
    const s2 = r2 ? riseSetAfter(r2, -1, 2) : null;
    const n2 = s2 ? riseSetAfter(s2, 1, 2) : null;
    if (r2 && s2 && n2) {
      rise = r2;
      set = s2;
      next = n2;
    }
  }
  const riseOk = DateTime.fromJSDate(rise, { zone: HOURS_ZONE });
  if (riseOk < dayStart || riseOk > dayEnd) {
    // Midnight-sun or polar night should not happen in Helsinki, but stay safe.
    return null;
  }

  const dayRuler = WEEKDAY_RULERS[weekdayIndexHelsinki(iso)];
  const startIdx = CHALDEAN_ORDER.indexOf(dayRuler);
  const dayLen = set.getTime() - rise.getTime();
  const nightLen = next.getTime() - set.getTime();
  if (dayLen <= 0 || nightLen <= 0) return null;
  const daySlice = dayLen / 12;
  const nightSlice = nightLen / 12;
  const hours: PlanetaryHour[] = [];
  for (let i = 0; i < 12; i++) {
    hours.push({
      index: i,
      kind: "paiva",
      ruler: CHALDEAN_ORDER[(startIdx + i) % 7],
      start: new Date(rise.getTime() + i * daySlice),
      end: new Date(rise.getTime() + (i + 1) * daySlice),
    });
  }
  for (let i = 0; i < 12; i++) {
    hours.push({
      index: 12 + i,
      kind: "yo",
      ruler: CHALDEAN_ORDER[(startIdx + 12 + i) % 7],
      start: new Date(set.getTime() + i * nightSlice),
      end: new Date(set.getTime() + (i + 1) * nightSlice),
    });
  }
  return { iso, sunrise: rise, sunset: set, nextSunrise: next, dayRuler, hours };
}

export function hoursForOffset(offset = 0): HoursOfDay | null {
  const iso = DateTime.now().setZone(HOURS_ZONE).plus({ days: offset }).toISODate();
  return iso ? hoursForIso(iso) : null;
}

export function hourAt(at: Date, table?: HoursOfDay | null): PlanetaryHour | null {
  const iso = DateTime.fromJSDate(at, { zone: HOURS_ZONE }).toISODate();
  const day = table ?? (iso ? hoursForIso(iso) : null);
  if (!day) return null;
  if (at < day.hours[0].start) {
    const prevIso = DateTime.fromISO(day.iso, { zone: HOURS_ZONE }).minus({ days: 1 }).toISODate();
    const prev = prevIso ? hoursForIso(prevIso) : null;
    if (!prev) return null;
    return prev.hours.find((h) => at >= h.start && at < h.end) ?? prev.hours[23];
  }
  return day.hours.find((h) => at >= h.start && at < h.end) ?? null;
}

/** Next hour ruled by `planet` at or after `from` (includes a current hour). */
export function nextHourOf(planet: PlanetId, from: Date = new Date()): PlanetaryHour | null {
  for (let d = 0; d <= 8; d++) {
    const iso = DateTime.fromJSDate(from, { zone: HOURS_ZONE }).plus({ days: d }).toISODate();
    if (!iso) continue;
    const day = hoursForIso(iso);
    if (!day) continue;
    for (const h of day.hours) {
      if (h.ruler === planet && h.end > from) return h;
    }
  }
  return null;
}

/** Next first hour (sunrise hour) on this planet's weekday. */
export function nextPrincipalHour(planet: PlanetId, from: Date = new Date()): PlanetaryHour | null {
  for (let d = 0; d <= 8; d++) {
    const iso = DateTime.fromJSDate(from, { zone: HOURS_ZONE }).plus({ days: d }).toISODate();
    if (!iso) continue;
    const day = hoursForIso(iso);
    if (!day || day.dayRuler !== planet) continue;
    const first = day.hours[0];
    if (first.end > from) return first;
  }
  return null;
}

export function formatHm(at: Date): string {
  return DateTime.fromJSDate(at, { zone: HOURS_ZONE }).toFormat("HH.mm");
}

export function formatRange(start: Date, end: Date): string {
  return `${formatHm(start)}–${formatHm(end)}`;
}
