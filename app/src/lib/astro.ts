import * as Astronomy from "astronomy-engine";
import {
  type DignityKind,
  type PlanetId,
  type SignName,
  CLASSICAL_SEVEN,
  DIGNITY_FI,
  PLANET_FI,
  PLANET_IDS,
  SIGN_ELEMENT,
  SIGN_MODALITY,
  SIGN_NAMES,
  dignity,
  formatZodiac,
  signDegree,
  signIndex,
  signOf,
  wrap360,
} from "./signs";
import { localToUtc } from "./time";
import type { Place } from "./storage";

export type HouseSystem = "whole" | "equal" | "placidus";

export const HOUSE_SYSTEM_FI: Record<HouseSystem, string> = {
  whole: "Kokomerkkihuoneet",
  equal: "Yhtäläiset huoneet",
  placidus: "Placiduksen huoneet",
};


const BODY: Record<PlanetId, Astronomy.Body> = {
  sun: Astronomy.Body.Sun,
  moon: Astronomy.Body.Moon,
  mercury: Astronomy.Body.Mercury,
  venus: Astronomy.Body.Venus,
  mars: Astronomy.Body.Mars,
  jupiter: Astronomy.Body.Jupiter,
  saturn: Astronomy.Body.Saturn,
  uranus: Astronomy.Body.Uranus,
  neptune: Astronomy.Body.Neptune,
  pluto: Astronomy.Body.Pluto,
};

export function eclipticOfDate(planet: PlanetId, date: Date): { lon: number; lat: number } {
  const vec = Astronomy.GeoVector(BODY[planet], date, true);
  const ecl = Astronomy.Ecliptic(vec);
  return { lon: wrap360(ecl.elon), lat: ecl.elat };
}

export function longitudeSpeed(planet: PlanetId, date: Date, hours = 24): number {
  const a = eclipticOfDate(planet, date).lon;
  const b = eclipticOfDate(planet, new Date(date.getTime() + hours * 3600 * 1000)).lon;
  let d = wrap360(b - a);
  if (d > 180) d -= 360;
  return d / (hours / 24);
}

export function isRetrograde(planet: PlanetId, date: Date): boolean {
  if (planet === "sun" || planet === "moon") return false;
  return longitudeSpeed(planet, date) < 0;
}

function rad(d: number): number {
  return (d * Math.PI) / 180;
}
function deg(r: number): number {
  return (r * 180) / Math.PI;
}

export function gastHours(date: Date): number {
  return Astronomy.SiderealTime(date);
}

export function trueObliquity(date: Date): number {
  return Astronomy.e_tilt(Astronomy.MakeTime(date)).tobl;
}

/** Local apparent sidereal time in hours. */
export function lastHours(date: Date, lon: number): number {
  let h = gastHours(date) + lon / 15;
  h %= 24;
  if (h < 0) h += 24;
  return h;
}

export function midheaven(ramcDeg: number, epsDeg: number): number {
  const ramc = rad(ramcDeg);
  const eps = rad(epsDeg);
  return wrap360(deg(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps))));
}

export function ascendant(ramcDeg: number, epsDeg: number, latDeg: number): number {
  const ramc = rad(ramcDeg);
  const eps = rad(epsDeg);
  const lat = rad(latDeg);
  const y = Math.cos(ramc);
  const x = -(Math.sin(eps) * Math.tan(lat) + Math.cos(eps) * Math.sin(ramc));
  return wrap360(deg(Math.atan2(y, x)));
}

function eclipticToRaDec(lon: number, lat: number, eps: number): { ra: number; dec: number } {
  const L = rad(lon);
  const B = rad(lat);
  const e = rad(eps);
  const sinDec = Math.sin(B) * Math.cos(e) + Math.cos(B) * Math.sin(e) * Math.sin(L);
  const dec = Math.asin(Math.min(1, Math.max(-1, sinDec)));
  const y = Math.sin(L) * Math.cos(e) - Math.tan(B) * Math.sin(e);
  const x = Math.cos(L);
  return { ra: wrap360(deg(Math.atan2(y, x))), dec: deg(dec) };
}

function raOfEcliptic(lon: number, eps: number): number {
  return eclipticToRaDec(lon, 0, eps).ra;
}

function decOfEcliptic(lon: number, eps: number): number {
  return eclipticToRaDec(lon, 0, eps).dec;
}

function solveLongitudeForRa(targetRa: number, eps: number, guess: number): number {
  let lon = wrap360(guess);
  for (let i = 0; i < 40; i++) {
    const ra = raOfEcliptic(lon, eps);
    let diff = wrap360(targetRa - ra);
    if (diff > 180) diff -= 360;
    if (Math.abs(diff) < 0.0003) break;
    // dRA/dLon is typically close to cos(eps) or ~0.9–1.1; use small step
    lon = wrap360(lon + diff * 0.95);
  }
  return lon;
}

function semiDiurnalArc(dec: number, lat: number): number | null {
  const x = -Math.tan(rad(lat)) * Math.tan(rad(dec));
  if (x <= -1 || x >= 1) return null;
  return deg(Math.acos(x));
}

function placidusCusps(ramc: number, eps: number, lat: number, mc: number, asc: number): number[] | null {
  const cusps = new Array<number>(13).fill(0);
  cusps[10] = mc;
  cusps[4] = wrap360(mc + 180);
  cusps[1] = asc;
  cusps[7] = wrap360(asc + 180);

  const solve = (f: number, fromRamc: number, nocturnal: boolean, guess: number): number | null => {
    let lon = wrap360(guess);
    for (let i = 0; i < 50; i++) {
      const dec = decOfEcliptic(lon, eps);
      const ada = semiDiurnalArc(dec, lat);
      if (ada == null) return null;
      const arc = nocturnal ? 180 - ada : ada;
      const targetRa = wrap360(fromRamc + f * arc);
      const next = solveLongitudeForRa(targetRa, eps, lon);
      if (Math.abs(angDiff(next, lon)) < 0.001) return next;
      lon = next;
    }
    return lon;
  };

  const c11 = solve(1 / 3, ramc, false, wrap360(mc + 30));
  const c12 = solve(2 / 3, ramc, false, wrap360(mc + 60));
  const raIc = wrap360(ramc + 180);
  const c3 = solve(1 / 3, raIc, true, wrap360(mc + 180 + 30));
  const c2 = solve(2 / 3, raIc, true, wrap360(mc + 180 + 60));
  if (c11 == null || c12 == null || c2 == null || c3 == null) return null;

  cusps[11] = c11;
  cusps[12] = c12;
  cusps[2] = c2;
  cusps[3] = c3;
  cusps[5] = wrap360(c11 + 180);
  cusps[6] = wrap360(c12 + 180);
  cusps[8] = wrap360(c2 + 180);
  cusps[9] = wrap360(c3 + 180);
  return cusps;
}

export type HouseResult = {
  system: HouseSystem;
  requested: HouseSystem;
  cusps: number[]; // 1–12
  fallbackNote: string | null;
};

export function computeHouses(
  date: Date,
  lat: number,
  lon: number,
  system: HouseSystem
): { ramc: number; mc: number; asc: number; houses: HouseResult } {
  const eps = trueObliquity(date);
  const ramc = lastHours(date, lon) * 15;
  const mc = midheaven(ramc, eps);
  const asc = ascendant(ramc, eps, lat);

  if (system === "whole") {
    const start = signIndex(asc) * 30;
    const cusps = [0];
    for (let i = 1; i <= 12; i++) cusps[i] = wrap360(start + (i - 1) * 30);
    return {
      ramc,
      mc,
      asc,
      houses: { system: "whole", requested: "whole", cusps, fallbackNote: null },
    };
  }

  if (system === "equal") {
    const cusps = [0];
    for (let i = 1; i <= 12; i++) cusps[i] = wrap360(asc + (i - 1) * 30);
    return {
      ramc,
      mc,
      asc,
      houses: { system: "equal", requested: "equal", cusps, fallbackNote: null },
    };
  }

  const pl = placidusCusps(ramc, eps, lat, mc, asc);
  if (!pl) {
    const cusps = [0];
    for (let i = 1; i <= 12; i++) cusps[i] = wrap360(asc + (i - 1) * 30);
    return {
      ramc,
      mc,
      asc,
      houses: {
        system: "equal",
        requested: "placidus",
        cusps,
        fallbackNote:
          "Placiduksen huoneet eivät ole määriteltävissä tällä leveysasteella (napapiirin läheisyys). Käytössä ovat yhtäläiset huoneet.",
      },
    };
  }
  return {
    ramc,
    mc,
    asc,
    houses: { system: "placidus", requested: "placidus", cusps: pl, fallbackNote: null },
  };
}

export function houseOf(lon: number, houses: HouseResult): number {
  if (houses.system === "whole") {
    const ascSign = signIndex(houses.cusps[1]);
    return ((signIndex(lon) - ascSign + 12) % 12) + 1;
  }
  const x = wrap360(lon);
  for (let i = 1; i <= 12; i++) {
    const a = houses.cusps[i];
    const b = houses.cusps[i === 12 ? 1 : i + 1];
    const span = wrap360(b - a);
    const d = wrap360(x - a);
    if (d < span || span === 0) return i;
  }
  return 1;
}

function angDiff(a: number, b: number): number {
  let d = wrap360(a - b);
  if (d > 180) d -= 360;
  return d;
}

export type AspectType = "conjunction" | "sextile" | "square" | "trine" | "opposition";

export const ASPECT_FI: Record<AspectType, string> = {
  conjunction: "konjunktio",
  sextile: "sekstiili",
  square: "neliö",
  trine: "kolmio",
  opposition: "oppositio",
};

export const ASPECT_GLYPH: Record<AspectType, string> = {
  conjunction: "☌",
  sextile: "⚹",
  square: "□",
  trine: "△",
  opposition: "☍",
};

const ASPECTS: { type: AspectType; angle: number; orb: number; orbLight: number }[] = [
  { type: "conjunction", angle: 0, orb: 8, orbLight: 10 },
  { type: "sextile", angle: 60, orb: 6, orbLight: 6 },
  { type: "square", angle: 90, orb: 7, orbLight: 8 },
  { type: "trine", angle: 120, orb: 8, orbLight: 9 },
  { type: "opposition", angle: 180, orb: 8, orbLight: 10 },
];

export type AspectHit = {
  a: PlanetId;
  b: PlanetId;
  type: AspectType;
  exact: number;
  orb: number;
  applying: boolean;
};

export function findAspects(positions: Record<PlanetId, { lon: number; speed: number }>, classicalOnly = false): AspectHit[] {
  const ids = classicalOnly ? CLASSICAL_SEVEN : [...PLANET_IDS];
  const hits: AspectHit[] = [];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const a = ids[i];
      const b = ids[j];
      const delta = Math.abs(angDiff(positions[a].lon, positions[b].lon));
      const light = a === "sun" || a === "moon" || b === "sun" || b === "moon";
      for (const asp of ASPECTS) {
        const orbLimit = light ? asp.orbLight : asp.orb;
        const orb = Math.abs(delta - asp.angle);
        if (orb <= orbLimit) {
          const future = Math.abs(angDiff(positions[a].lon + positions[a].speed, positions[b].lon + positions[b].speed));
          const futureOrb = Math.abs(future - asp.angle);
          hits.push({
            a,
            b,
            type: asp.type,
            exact: asp.angle,
            orb,
            applying: futureOrb < orb,
          });
        }
      }
    }
  }
  hits.sort((x, y) => x.orb - y.orb);
  return hits;
}

export function isAboveHorizon(lon: number, latEcl: number, date: Date, geoLat: number, geoLon: number): boolean {
  const eps = trueObliquity(date);
  const ramc = lastHours(date, geoLon) * 15;
  const { ra, dec } = eclipticToRaDec(lon, latEcl, eps);
  const ha = rad(angDiff(ramc, ra));
  const alt = Math.asin(
    Math.sin(rad(geoLat)) * Math.sin(rad(dec)) + Math.cos(rad(geoLat)) * Math.cos(rad(dec)) * Math.cos(ha)
  );
  return alt > 0;
}

export type Placement = {
  id: PlanetId;
  lon: number;
  lat: number;
  sign: SignName;
  deg: number;
  house: number | null;
  retrograde: boolean;
  speed: number;
  dignity: DignityKind;
};

export type ChartInput = {
  date: string;
  time: string;
  timeUnknown: boolean;
  place: Place;
  houseSystem: HouseSystem;
};

export type NatalChart = {
  utc: Date;
  input: ChartInput;
  timeUnknown: boolean;
  positions: Placement[];
  byId: Record<PlanetId, Placement>;
  asc: number | null;
  mc: number | null;
  houses: HouseResult | null;
  aspects: AspectHit[];
  dayChart: boolean | null;
  elements: Record<"tuli" | "maa" | "ilma" | "vesi", number>;
  modalities: Record<"kardinaali" | "kiinteä" | "muuttuva", number>;
  moonCuspWarning: boolean;
  houseFallback: string | null;
};

export function computeChart(input: ChartInput): NatalChart {
  const utc = localToUtc(input.date, input.timeUnknown ? "12:00" : input.time, input.place.tz, input.place.lon);
  const houseData = input.timeUnknown
    ? null
    : computeHouses(utc, input.place.lat, input.place.lon, input.houseSystem);

  const byId = {} as Record<PlanetId, Placement>;
  const positions: Placement[] = [];
  const speeds = {} as Record<PlanetId, { lon: number; speed: number }>;

  for (const id of PLANET_IDS) {
    const { lon, lat } = eclipticOfDate(id, utc);
    const speed = longitudeSpeed(id, utc);
    const retro = isRetrograde(id, utc);
    const place: Placement = {
      id,
      lon,
      lat,
      sign: signOf(lon),
      deg: signDegree(lon),
      house: houseData ? houseOf(lon, houseData.houses) : null,
      retrograde: retro,
      speed,
      dignity: dignity(id, lon),
    };
    byId[id] = place;
    positions.push(place);
    speeds[id] = { lon, speed };
  }

  const sun = byId.sun;
  let dayChart: boolean | null = null;
  if (!input.timeUnknown && houseData) {
    dayChart = isAboveHorizon(sun.lon, sun.lat, utc, input.place.lat, input.place.lon);
  }

  const elements = { tuli: 0, maa: 0, ilma: 0, vesi: 0 };
  const modalities = { kardinaali: 0, kiinteä: 0, muuttuva: 0 };
  for (const id of CLASSICAL_SEVEN) {
    const p = byId[id];
    elements[SIGN_ELEMENT[p.sign]] += 1;
    modalities[SIGN_MODALITY[p.sign]] += 1;
  }

  const moonDeg = signDegree(byId.moon.lon);
  const moonCuspWarning = input.timeUnknown && (moonDeg < 7 || moonDeg > 23);

  return {
    utc,
    input,
    timeUnknown: input.timeUnknown,
    positions,
    byId,
    asc: houseData ? houseData.asc : null,
    mc: houseData ? houseData.mc : null,
    houses: houseData ? houseData.houses : null,
    aspects: findAspects(speeds, false),
    dayChart,
    elements,
    modalities,
    moonCuspWarning,
    houseFallback: houseData?.houses.fallbackNote ?? null,
  };
}

export type SkySnapshot = {
  at: Date;
  positions: Placement[];
  byId: Record<PlanetId, Placement>;
  aspects: AspectHit[];
  moonPhaseDeg: number;
};

export function snapshotSky(at: Date): SkySnapshot {
  const byId = {} as Record<PlanetId, Placement>;
  const positions: Placement[] = [];
  const speeds = {} as Record<PlanetId, { lon: number; speed: number }>;
  for (const id of PLANET_IDS) {
    const { lon, lat } = eclipticOfDate(id, at);
    const speed = longitudeSpeed(id, at);
    const place: Placement = {
      id,
      lon,
      lat,
      sign: signOf(lon),
      deg: signDegree(lon),
      house: null,
      retrograde: isRetrograde(id, at),
      speed,
      dignity: dignity(id, lon),
    };
    byId[id] = place;
    positions.push(place);
    speeds[id] = { lon, speed };
  }
  return {
    at,
    positions,
    byId,
    aspects: findAspects(speeds, false),
    moonPhaseDeg: Astronomy.MoonPhase(at),
  };
}

export function moonPhaseLabel(phaseDeg: number): string {
  const p = wrap360(phaseDeg);
  if (p < 15 || p >= 345) return "uusikuu";
  if (p < 75) return "kasvava sirppi";
  if (p < 105) return "ensimmäinen neljännes";
  if (p < 165) return "kasvava kuperakuu";
  if (p < 195) return "täysikuu";
  if (p < 255) return "vähenevä kuperakuu";
  if (p < 285) return "viimeinen neljännes";
  return "vähenevä sirppi";
}

export type SkyEvent = {
  at: Date;
  kind: string;
  title: string;
  detail: string;
  category: "tahtitieteellinen";
};

export function upcomingEvents(from: Date, months = 8): SkyEvent[] {
  const end = new Date(from.getTime() + months * 30.4 * 24 * 3600 * 1000);
  const events: SkyEvent[] = [];

  const year0 = from.getUTCFullYear();
  for (const year of [year0, year0 + 1]) {
    const s = Astronomy.Seasons(year);
    const items: [Date, string][] = [
      [s.mar_equinox.date, "Kevätpäiväntasaus"],
      [s.jun_solstice.date, "Kesäpäivänseisaus"],
      [s.sep_equinox.date, "Syyspäiväntasaus"],
      [s.dec_solstice.date, "Talvipäivänseisaus"],
    ];
    for (const [d, title] of items) {
      if (d >= from && d <= end) {
        events.push({
          at: d,
          kind: "season",
          title,
          detail: "Auringon ekliptinen pituus on 0°, 90°, 180° tai 270° (trooppinen eläinrata).",
          category: "tahtitieteellinen",
        });
      }
    }
  }

  let mq = Astronomy.SearchMoonQuarter(from);
  for (let i = 0; i < 40; i++) {
    const d = mq.time.date;
    if (d > end) break;
    const titles = ["Uusikuu", "Ensimmäinen neljännes", "Täysikuu", "Viimeinen neljännes"];
    events.push({
      at: d,
      kind: "moon",
      title: titles[mq.quarter] ?? "Kuun vaihe",
      detail: "Auringon ja Kuun geocentristen ekliptisten pituuksien erotus.",
      category: "tahtitieteellinen",
    });
    mq = Astronomy.NextMoonQuarter(mq);
  }

  try {
    let le = Astronomy.SearchLunarEclipse(from);
    for (let i = 0; i < 6; i++) {
      const d = le.peak.date;
      if (d > end) break;
      if (d >= from) {
        events.push({
          at: d,
          kind: "eclipse",
          title: `Kuunpimennys (${le.kind})`,
          detail: "Tähtitieteellinen kuunpimennys. Huippuhetki UTC-ajassa.",
          category: "tahtitieteellinen",
        });
      }
      le = Astronomy.NextLunarEclipse(le.peak);
    }
  } catch {
    /* ignore */
  }

  try {
    let se = Astronomy.SearchGlobalSolarEclipse(from);
    for (let i = 0; i < 6; i++) {
      const d = se.peak.date;
      if (d > end) break;
      if (d >= from) {
        events.push({
          at: d,
          kind: "eclipse",
          title: `Auringonpimennys (${se.kind})`,
          detail: "Maapallon näkemä auringonpimennys (globaali haku). Näkyvyys vaihtelee paikan mukaan.",
          category: "tahtitieteellinen",
        });
      }
      se = Astronomy.NextGlobalSolarEclipse(se.peak);
    }
  } catch {
    /* ignore */
  }

  // Retrograde stations: scan every 12 hours
  const stationPlanets: PlanetId[] = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"];
  for (const id of stationPlanets) {
    let t = new Date(from.getTime());
    let prev = longitudeSpeed(id, t, 12);
    t = new Date(t.getTime() + 12 * 3600 * 1000);
    while (t <= end) {
      const sp = longitudeSpeed(id, t, 12);
      if ((prev < 0 && sp >= 0) || (prev >= 0 && sp < 0)) {
        const start = sp < 0;
        events.push({
          at: new Date(t.getTime()),
          kind: "station",
          title: `${PLANET_FI[id]} ${start ? "kääntyy perääntyväksi" : "kääntyy eteneväksi"}`,
          detail:
            "Tähtitieteellinen asema: geosentrinen ekliptinen pituus pysähtyy ja vaihtaa suuntaa (näennäinen liike).",
          category: "tahtitieteellinen",
        });
      }
      prev = sp;
      t = new Date(t.getTime() + 12 * 3600 * 1000);
    }
  }

  events.sort((a, b) => a.at.getTime() - b.at.getTime());
  return events;
}

export function natalTransits(natal: NatalChart, sky: SkySnapshot): AspectHit[] {
  // Compare transiting planets to natal positions (natal speed treated as 0)
  const hits: AspectHit[] = [];
  for (const t of PLANET_IDS) {
    for (const n of PLANET_IDS) {
      const tl = sky.byId[t].lon;
      const nl = natal.byId[n].lon;
      const delta = Math.abs(angDiff(tl, nl));
      const light = t === "sun" || t === "moon" || n === "sun" || n === "moon";
      for (const asp of ASPECTS) {
        const orbLimit = light ? asp.orbLight : asp.orb;
        const orb = Math.abs(delta - asp.angle);
        if (orb <= orbLimit) {
          const future = Math.abs(angDiff(tl + sky.byId[t].speed, nl) - asp.angle);
          hits.push({
            a: t,
            b: n,
            type: asp.type,
            exact: asp.angle,
            orb,
            applying: future < orb,
          });
        }
      }
    }
  }
  hits.sort((a, b) => a.orb - b.orb);
  return hits;
}

export function describePlacement(p: Placement): string {
  const dig = p.dignity ? `, ${DIGNITY_FI[p.dignity]}` : "";
  const retro = p.retrograde ? ", perääntyvä" : "";
  const house = p.house ? `, ${p.house}. huone` : "";
  return `${PLANET_FI[p.id]} ${formatZodiac(p.lon)}${house}${dig}${retro}`;
}


export type IngressEvent = {
  planet: PlanetId;
  fromSign: SignName;
  toSign: SignName;
  at: Date;
};

function refineIngress(planet: PlanetId, start: Date, end: Date, prevSign: number): Date {
  let a = start.getTime();
  let b = end.getTime();
  for (let i = 0; i < 24; i++) {
    const mid = (a + b) / 2;
    const s = signIndex(eclipticOfDate(planet, new Date(mid)).lon);
    if (s === prevSign) a = mid;
    else b = mid;
  }
  return new Date(b);
}

/** Sign ingresses between two instants (inclusive of the window). */
export function ingressesBetween(start: Date, end: Date, planets: PlanetId[] = [...PLANET_IDS]): IngressEvent[] {
  const events: IngressEvent[] = [];
  for (const id of planets) {
    const stepMs = id === "moon" ? 90 * 60 * 1000 : 8 * 3600 * 1000;
    let tPrev = start.getTime();
    let prevSign = signIndex(eclipticOfDate(id, start).lon);
    let t = tPrev;
    while (t < end.getTime()) {
      t = Math.min(t + stepMs, end.getTime());
      const s = signIndex(eclipticOfDate(id, new Date(t)).lon);
      if (s !== prevSign) {
        const at = refineIngress(id, new Date(tPrev), new Date(t), prevSign);
        events.push({
          planet: id,
          fromSign: SIGN_NAMES[prevSign],
          toSign: SIGN_NAMES[s],
          at,
        });
        prevSign = s;
      }
      tPrev = t;
    }
  }
  events.sort((a, b) => a.at.getTime() - b.at.getTime());
  return events;
}

export type StationEvent = {
  planet: PlanetId;
  at: Date;
  kind: "retrograde" | "direct";
};

/** Apparent stations (geocentric longitude speed changing sign) in a window. */
export function stationsBetween(start: Date, end: Date, planets: PlanetId[] = [...PLANET_IDS]): StationEvent[] {
  const events: StationEvent[] = [];
  for (const id of planets) {
    if (id === "sun" || id === "moon") continue;
    const stepMs = 6 * 3600 * 1000;
    let prev = longitudeSpeed(id, start);
    let tPrev = start.getTime();
    for (let t = tPrev + stepMs; t <= end.getTime() + stepMs; t += stepMs) {
      const at = new Date(Math.min(t, end.getTime()));
      const sp = longitudeSpeed(id, at);
      if ((prev < 0 && sp >= 0) || (prev >= 0 && sp < 0)) {
        let a = tPrev;
        let b = at.getTime();
        for (let i = 0; i < 18; i++) {
          const mid = (a + b) / 2;
          const sm = longitudeSpeed(id, new Date(mid));
          if ((prev < 0 && sm < 0) || (prev >= 0 && sm >= 0)) a = mid;
          else b = mid;
        }
        const when = new Date(b);
        if (when.getTime() >= start.getTime() && when.getTime() <= end.getTime()) {
          events.push({ planet: id, at: when, kind: sp < 0 || (sp === 0 && prev > 0) ? "retrograde" : "direct" });
        }
      }
      prev = sp;
      tPrev = at.getTime();
    }
  }
  events.sort((a, b) => a.at.getTime() - b.at.getTime());
  return events;
}

export { formatZodiac, signOf, SIGN_NAMES };
