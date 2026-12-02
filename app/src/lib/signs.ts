import { elementColor, planetColor } from "./colors";

export const SIGN_NAMES = [
  "Oinas",
  "Härkä",
  "Kaksoset",
  "Rapu",
  "Leijona",
  "Neitsyt",
  "Vaaka",
  "Skorpioni",
  "Jousimies",
  "Kauris",
  "Vesimies",
  "Kalat",
] as const;

export type SignName = (typeof SIGN_NAMES)[number];

export const SIGN_GLYPH = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export const SIGN_ELEMENT: Record<SignName, keyof typeof elementColor> = {
  Oinas: "tuli",
  Härkä: "maa",
  Kaksoset: "ilma",
  Rapu: "vesi",
  Leijona: "tuli",
  Neitsyt: "maa",
  Vaaka: "ilma",
  Skorpioni: "vesi",
  Jousimies: "tuli",
  Kauris: "maa",
  Vesimies: "ilma",
  Kalat: "vesi",
};

export const SIGN_MODALITY: Record<SignName, "kardinaali" | "kiinteä" | "muuttuva"> = {
  Oinas: "kardinaali",
  Härkä: "kiinteä",
  Kaksoset: "muuttuva",
  Rapu: "kardinaali",
  Leijona: "kiinteä",
  Neitsyt: "muuttuva",
  Vaaka: "kardinaali",
  Skorpioni: "kiinteä",
  Jousimies: "muuttuva",
  Kauris: "kardinaali",
  Vesimies: "kiinteä",
  Kalat: "muuttuva",
};

/** Ptolemaic / Thema Mundi domicile rulers. Astrological tradition. */
export const DOMICILE_RULER: Record<SignName, PlanetId> = {
  Oinas: "mars",
  Härkä: "venus",
  Kaksoset: "mercury",
  Rapu: "moon",
  Leijona: "sun",
  Neitsyt: "mercury",
  Vaaka: "venus",
  Skorpioni: "mars",
  Jousimies: "jupiter",
  Kauris: "saturn",
  Vesimies: "saturn",
  Kalat: "jupiter",
};

/** Day (solar) vs night (lunar) domicile of the five planets. */
export const DOMICILE_SECT: Record<SignName, "paiva" | "yo" | "valo"> = {
  Leijona: "valo",
  Rapu: "valo",
  Oinas: "paiva",
  Skorpioni: "yo",
  Jousimies: "paiva",
  Kalat: "yo",
  Kauris: "paiva",
  Vesimies: "yo",
  Härkä: "yo",
  Vaaka: "paiva",
  Kaksoset: "paiva",
  Neitsyt: "yo",
};

export const PLANET_DOMICILES: Record<PlanetId, SignName[]> = {
  sun: ["Leijona"],
  moon: ["Rapu"],
  mercury: ["Kaksoset", "Neitsyt"],
  venus: ["Härkä", "Vaaka"],
  mars: ["Oinas", "Skorpioni"],
  jupiter: ["Jousimies", "Kalat"],
  saturn: ["Kauris", "Vesimies"],
  uranus: [],
  neptune: [],
  pluto: [],
};

/** Traditional exaltations (sign + degree). Ptolemy, Tetrabiblos I. */
export const EXALTATION: Partial<Record<PlanetId, { sign: SignName; degree: number }>> = {
  sun: { sign: "Oinas", degree: 19 },
  moon: { sign: "Härkä", degree: 3 },
  mercury: { sign: "Neitsyt", degree: 15 },
  venus: { sign: "Kalat", degree: 27 },
  mars: { sign: "Kauris", degree: 28 },
  jupiter: { sign: "Rapu", degree: 15 },
  saturn: { sign: "Vaaka", degree: 21 },
};

export const PLANET_IDS = [
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
] as const;

export type PlanetId = (typeof PLANET_IDS)[number];

export const CLASSICAL_SEVEN: PlanetId[] = [
  "saturn",
  "jupiter",
  "mars",
  "sun",
  "venus",
  "mercury",
  "moon",
];

export const CHALDEAN_ORDER: PlanetId[] = [
  "saturn",
  "jupiter",
  "mars",
  "sun",
  "venus",
  "mercury",
  "moon",
];

/** Weekday rulers, Sunday first. */
export const WEEKDAY_RULERS: PlanetId[] = [
  "sun",
  "moon",
  "mars",
  "mercury",
  "jupiter",
  "venus",
  "saturn",
];

export const PLANET_FI: Record<PlanetId, string> = {
  sun: "Aurinko",
  moon: "Kuu",
  mercury: "Merkurius",
  venus: "Venus",
  mars: "Mars",
  jupiter: "Jupiter",
  saturn: "Saturnus",
  uranus: "Uranus",
  neptune: "Neptunus",
  pluto: "Pluto",
};

export const PLANET_GLYPH: Record<PlanetId, string> = {
  sun: "☉",
  moon: "☽",
  mercury: "☿",
  venus: "♀",
  mars: "♂",
  jupiter: "♃",
  saturn: "♄",
  uranus: "♅",
  neptune: "♆",
  pluto: "♇",
};

export const ARCHON_FI: Record<string, string> = {
  saturn: "Jaldabaoth",
  jupiter: "Jao",
  mars: "Sabaoth",
  sun: "Adonaios",
  venus: "Eloaios",
  mercury: "Oraios",
  moon: "Astafaios",
};

export const PLANET_METAL: Record<string, string> = {
  saturn: "lyijy",
  jupiter: "tina",
  mars: "rauta",
  sun: "kulta",
  venus: "kupari",
  mercury: "elohopea",
  moon: "hopea",
};

export function signIndex(lon: number): number {
  return Math.floor(wrap360(lon) / 30);
}

export function signOf(lon: number): SignName {
  return SIGN_NAMES[signIndex(lon)];
}

export function signDegree(lon: number): number {
  return wrap360(lon) % 30;
}

export function wrap360(x: number): number {
  const r = x % 360;
  return r < 0 ? r + 360 : r;
}

export function formatZodiac(lon: number): string {
  const d = signDegree(lon);
  const deg = Math.floor(d);
  const min = Math.floor((d - deg) * 60);
  return `${deg}°${String(min).padStart(2, "0")}′ ${signOf(lon)}`;
}

export function oppositeSign(sign: SignName): SignName {
  return SIGN_NAMES[(SIGN_NAMES.indexOf(sign) + 6) % 12];
}

export function colorForSign(sign: SignName): string {
  const ruler = DOMICILE_RULER[sign];
  return planetColor[ruler];
}

export function colorForPlanet(id: PlanetId): string {
  return planetColor[id];
}

export function elementOf(lon: number): keyof typeof elementColor {
  return SIGN_ELEMENT[signOf(lon)];
}

export type DignityKind = "kotiarvo" | "ylennys" | "vastakoti" | "lankeemus" | null;

export function dignity(planet: PlanetId, lon: number): DignityKind {
  const sign = signOf(lon);
  if (PLANET_DOMICILES[planet]?.includes(sign)) return "kotiarvo";
  const ex = EXALTATION[planet];
  if (ex && ex.sign === sign) return "ylennys";
  const domiciles = PLANET_DOMICILES[planet];
  if (domiciles?.some((s) => oppositeSign(s) === sign)) return "vastakoti";
  if (ex && oppositeSign(ex.sign) === sign) return "lankeemus";
  return null;
}

export const DIGNITY_FI: Record<Exclude<DignityKind, null>, string> = {
  kotiarvo: "kotiarvo (domicilium)",
  ylennys: "ylennys (exaltatio)",
  vastakoti: "vastakoti (detrimentum)",
  lankeemus: "lankeemus (casus)",
};
