import * as Astronomy from "astronomy-engine";
import type { NatalChart } from "./astro";
import { type PlanetId, type SignName, PLANET_IDS, signDegree, signOf, wrap360 } from "./signs";

export type AyanamsaId = "lahiri" | "fagan";

export const AYANAMSA_FI: Record<AyanamsaId, string> = {
  lahiri: "Lahiri",
  fagan: "Fagan–Bradley",
};

/**
 * Ayanamsan lähtöarvot samoin kuin Swiss Ephemeriksessä (SE_SIDM_LAHIRI, SE_SIDM_FAGAN_BRADLEY):
 * juliaaninen päivä t0 ja ayanamsa t0:ssa asteina (keskipäiväntasauksesta).
 */
const AYANAMSA_EPOCH: Record<AyanamsaId, { jd: number; deg: number }> = {
  // Lahiri: Intian kalenterikomitea 1955, 21.3.1956 / 23°15′00.658″ – Swiss Ephemeriksen korjattu arvo.
  lahiri: { jd: 2435553.5, deg: 23.250182778 - 0.004658035 },
  // Fagan–Bradley: SVP 1950.0 = 24°02′31.36″.
  fagan: { jd: 2433282.42346, deg: 24.042044444 },
};

const J2000 = 2451545.0;

/** IAU 2006 -yleisprekessio pituudessa p_A kaarisekunteina, T juliaanisina vuosisatoina J2000:sta (TT). */
function generalPrecessionArcsec(T: number): number {
  return (
    ((((-0.0000000383 * T - 0.000023857) * T + 0.00007964) * T + 1.1054348) * T + 5028.796195) * T
  );
}

/** Keskimääräinen ayanamsa (ilman nutaatiota) asteina annetulla JD(TT)-hetkellä. */
export function meanAyanamsa(jdTT: number, id: AyanamsaId): number {
  const ep = AYANAMSA_EPOCH[id];
  const T = (jdTT - J2000) / 36525;
  const T0 = (ep.jd - J2000) / 36525;
  return ep.deg + (generalPrecessionArcsec(T) - generalPrecessionArcsec(T0)) / 3600;
}

/**
 * Tosi ayanamsa asteina: keskimääräinen ayanamsa + nutaatio pituudessa (Δψ).
 * Sovelluksen trooppiset pituudet ovat todellisesta kevätpisteestä (astronomy-engine, ECT),
 * joten sideerinen pituus = trooppinen − tosi ayanamsa.
 */
export function ayanamsa(date: Date, id: AyanamsaId): number {
  const time = Astronomy.MakeTime(date);
  const jdTT = time.tt + J2000;
  const dpsi = Astronomy.e_tilt(time).dpsi; // kaarisekunteja
  return meanAyanamsa(jdTT, id) + dpsi / 3600;
}

export function toSidereal(tropicalLon: number, ayan: number): number {
  return wrap360(tropicalLon - ayan);
}

export type SiderealKey = PlanetId | "asc" | "mc";

export type SiderealRow = {
  key: SiderealKey;
  tropicalLon: number;
  siderealLon: number;
  tropicalSign: SignName;
  siderealSign: SignName;
  siderealDeg: number;
  changed: boolean;
  retrograde: boolean;
};

export type SiderealChart = {
  ayanamsaId: AyanamsaId;
  ayanamsa: number;
  rows: SiderealRow[];
  byKey: Partial<Record<SiderealKey, SiderealRow>>;
};

function row(key: SiderealKey, tropicalLon: number, ayan: number, retrograde: boolean): SiderealRow {
  const s = toSidereal(tropicalLon, ayan);
  const tropicalSign = signOf(tropicalLon);
  const siderealSign = signOf(s);
  return {
    key,
    tropicalLon,
    siderealLon: s,
    tropicalSign,
    siderealSign,
    siderealDeg: signDegree(s),
    changed: tropicalSign !== siderealSign,
    retrograde,
  };
}

export function computeSidereal(chart: NatalChart, id: AyanamsaId): SiderealChart {
  const ayan = ayanamsa(chart.utc, id);
  const rows: SiderealRow[] = [];
  for (const pid of PLANET_IDS) {
    const p = chart.byId[pid];
    rows.push(row(pid, p.lon, ayan, p.retrograde));
  }
  if (chart.asc != null) rows.push(row("asc", chart.asc, ayan, false));
  if (chart.mc != null) rows.push(row("mc", chart.mc, ayan, false));
  const byKey: Partial<Record<SiderealKey, SiderealRow>> = {};
  for (const r of rows) byKey[r.key] = r;
  return { ayanamsaId: id, ayanamsa: ayan, rows, byKey };
}

/** Asteet muotoon 24°13′18″. */
export function formatDms(deg: number): string {
  const total = Math.round(deg * 3600);
  const d = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${d}°${String(m).padStart(2, "0")}′${String(s).padStart(2, "0")}″`;
}
