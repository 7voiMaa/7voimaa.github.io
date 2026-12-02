import { DateTime } from "luxon";
import {
  cardById,
  planetTrump,
  signTrump,
  type MajorCard,
} from "../../data/tarot";
import {
  CLASSICAL_SEVEN,
  CHALDEAN_ORDER,
  WEEKDAY_RULERS,
  PLANET_FI,
  type PlanetId,
  type SignName,
} from "../../lib/signs";
import {
  snapshotSky,
  stationsBetween,
  ASPECT_FI,
  type AspectHit,
  type AspectType,
  type SkySnapshot,
  type StationEvent,
} from "../../lib/astro";

const ZONE = "Europe/Helsinki";
const TIGHT_ORB = 1;

const WEEKDAY_FI = ["sunnuntai", "maanantai", "tiistai", "keskiviikko", "torstai", "perjantai", "lauantai"];

export type DayReason =
  | { kind: "station"; planet: PlanetId; station: "retrograde" | "direct" }
  | { kind: "aspect"; a: PlanetId; b: PlanetId; type: AspectType; orb: number }
  | { kind: "moonSign"; sign: SignName };

export type DailyTarot = {
  iso: string;
  at: Date;
  isToday: boolean;
  weekdayFi: string;
  card: MajorCard;
  reason: DayReason;
  dayRuler: PlanetId;
  dayRulerCard: MajorCard;
  moonSign: SignName;
  sunSign: SignName;
  spread: {
    tietoisuus: MajorCard;
    ote: MajorCard;
    liukeneminen: MajorCard;
  };
};

export function dateFromOffset(offset: number): { iso: string; at: Date; isToday: boolean } {
  const iso = DateTime.now().setZone(ZONE).plus({ days: offset }).toISODate() ?? "";
  const at = DateTime.fromISO(iso, { zone: ZONE }).set({ hour: 12, minute: 0 }).toJSDate();
  return { iso, at, isToday: offset === 0 };
}

function dayBounds(iso: string): { start: Date; end: Date } {
  return {
    start: DateTime.fromISO(iso, { zone: ZONE }).startOf("day").toJSDate(),
    end: DateTime.fromISO(iso, { zone: ZONE }).endOf("day").toJSDate(),
  };
}

function fasterOf(hit: AspectHit, byId: SkySnapshot["byId"]): PlanetId {
  const sa = Math.abs(byId[hit.a].speed);
  const sb = Math.abs(byId[hit.b].speed);
  return sa >= sb ? hit.a : hit.b;
}

function classicalTightApplying(aspects: AspectHit[]): AspectHit[] {
  return aspects
    .filter(
      (h) =>
        h.applying &&
        h.orb < TIGHT_ORB &&
        CLASSICAL_SEVEN.includes(h.a) &&
        CLASSICAL_SEVEN.includes(h.b),
    )
    .slice()
    .sort((a, b) => a.orb - b.orb);
}

function uniqueCard(used: Set<number>, candidate: MajorCard | undefined): MajorCard | undefined {
  if (!candidate || used.has(candidate.id)) return undefined;
  return candidate;
}

function fallbackDissolve(used: Set<number>, sunSign: SignName): MajorCard {
  const sunCard = uniqueCard(used, signTrump(sunSign));
  if (sunCard) return sunCard;
  for (const id of CHALDEAN_ORDER) {
    const c = uniqueCard(used, planetTrump(id));
    if (c) return c;
  }
  // Last resort: first unused major. Still deterministic.
  for (let i = 0; i <= 21; i++) {
    if (!used.has(i)) return cardById(i);
  }
  return cardById(0);
}

export function deriveDailyTarot(offset = 0): DailyTarot {
  const { iso, at, isToday } = dateFromOffset(offset);
  const { start, end } = dayBounds(iso);
  const sky = snapshotSky(at);
  const dt = DateTime.fromISO(iso, { zone: ZONE }).setLocale("fi");
  const weekdayIndex = dt.weekday % 7;
  const dayRuler = WEEKDAY_RULERS[weekdayIndex];
  const dayRulerCard = planetTrump(dayRuler)!;
  const moonSign = sky.byId.moon.sign;
  const sunSign = sky.byId.sun.sign;

  const stations = stationsBetween(start, end, CLASSICAL_SEVEN).sort(
    (a, b) => a.at.getTime() - b.at.getTime(),
  );
  const tight = classicalTightApplying(sky.aspects);

  let card: MajorCard;
  let reason: DayReason;
  const station = stations[0] as StationEvent | undefined;
  if (station && planetTrump(station.planet)) {
    card = planetTrump(station.planet)!;
    reason = { kind: "station", planet: station.planet, station: station.kind };
  } else if (tight[0]) {
    const hit = tight[0];
    const focus = fasterOf(hit, sky.byId);
    card = planetTrump(focus)!;
    reason = { kind: "aspect", a: hit.a, b: hit.b, type: hit.type, orb: hit.orb };
  } else {
    card = signTrump(moonSign);
    reason = { kind: "moonSign", sign: moonSign };
  }

  const tietoisuus = dayRulerCard;
  let ote = signTrump(moonSign);
  if (ote.id === tietoisuus.id) ote = signTrump(sunSign);

  const used = new Set<number>([tietoisuus.id, ote.id]);
  let liukeneminen: MajorCard | undefined;
  for (const hit of tight) {
    const first = uniqueCard(used, planetTrump(fasterOf(hit, sky.byId)));
    if (first) {
      liukeneminen = first;
      break;
    }
    const other = hit.a === fasterOf(hit, sky.byId) ? hit.b : hit.a;
    const second = uniqueCard(used, planetTrump(other));
    if (second) {
      liukeneminen = second;
      break;
    }
  }
  if (!liukeneminen) liukeneminen = fallbackDissolve(used, sunSign);

  return {
    iso,
    at,
    isToday,
    weekdayFi: WEEKDAY_FI[weekdayIndex],
    card,
    reason,
    dayRuler,
    dayRulerCard,
    moonSign,
    sunSign,
    spread: { tietoisuus, ote, liukeneminen },
  };
}

export function formatReason(reason: DayReason): string {
  if (reason.kind === "station") {
    const verb = reason.station === "retrograde" ? "kääntyy perääntyväksi" : "kääntyy eteneväksi";
    return `${PLANET_FI[reason.planet]} ${verb}`;
  }
  if (reason.kind === "aspect") {
    return `Tiukka aspekti: ${PLANET_FI[reason.a]} ${ASPECT_FI[reason.type]} ${PLANET_FI[reason.b]}`;
  }
  return `Kuun merkki on ${reason.sign}`;
}

export function formatDayRulerLine(dayRuler: PlanetId, card: MajorCard): string {
  const planet = PLANET_FI[dayRuler];
  if (card.name === planet) return `Päivää hallitsee ${planet}`;
  return `Päivää hallitsee ${planet} — ${card.name}`;
}

export { PLANET_FI, ASPECT_FI };
