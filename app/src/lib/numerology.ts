import type { PlanetId } from "./signs";

/** Agrippa, Three Books of Occult Philosophy II: magic squares (kameas). */
export const AGRIPPA_SQUARE: Record<string, { n: number; planet: PlanetId; label: string }> = {
  saturn: { n: 3, planet: "saturn", label: "Saturnuksen neliö (3×3)" },
  jupiter: { n: 4, planet: "jupiter", label: "Jupiterin neliö (4×4)" },
  mars: { n: 5, planet: "mars", label: "Marsin neliö (5×5)" },
  sun: { n: 6, planet: "sun", label: "Auringon neliö (6×6)" },
  venus: { n: 7, planet: "venus", label: "Venuksen neliö (7×7)" },
  mercury: { n: 8, planet: "mercury", label: "Merkuriuksen neliö (8×8)" },
  moon: { n: 9, planet: "moon", label: "Kuun neliö (9×9)" },
};

export function magicSquare(n: number): number[][] {
  if (n % 2 === 1) return oddMagic(n);
  if (n % 4 === 0) return doublyEvenMagic(n);
  return singlyEvenMagic(n);
}

function oddMagic(n: number): number[][] {
  const a = Array.from({ length: n }, () => Array<number>(n).fill(0));
  let y = 0;
  let x = Math.floor(n / 2);
  for (let k = 1; k <= n * n; k++) {
    a[y][x] = k;
    const ny = (y - 1 + n) % n;
    const nx = (x + 1) % n;
    if (a[ny][nx]) y = (y + 1) % n;
    else {
      y = ny;
      x = nx;
    }
  }
  return a;
}

function doublyEvenMagic(n: number): number[][] {
  const a = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => i * n + j + 1)
  );
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const cond = (i % 4 === j % 4) || (i % 4) + (j % 4) === 3;
      if (cond) a[i][j] = n * n + 1 - a[i][j];
    }
  }
  return a;
}

function singlyEvenMagic(n: number): number[][] {
  // Strachey method for n = 4k+2
  const k = n / 2;
  const q = oddMagic(k);
  const a = Array.from({ length: n }, () => Array<number>(n).fill(0));
  const add = [0, 2 * k * k, 3 * k * k, k * k];
  const quad = (qi: number, qj: number, offset: number) => {
    for (let i = 0; i < k; i++)
      for (let j = 0; j < k; j++) a[qi * k + i][qj * k + j] = q[i][j] + offset;
  };
  quad(0, 0, add[0]);
  quad(1, 1, add[1]);
  quad(1, 0, add[2]);
  quad(0, 1, add[3]);
  const m = (k - 1) / 2;
  for (let i = 0; i < k; i++) {
    for (let j = 0; j < m; j++) swap(a, i, j, i + k, j);
    for (let j = n - m + 1; j < n; j++) swap(a, i, j, i + k, j);
  }
  swap(a, m, 0, m + k, 0);
  swap(a, m, m, m + k, m);
  return a;
}

function swap(a: number[][], r1: number, c1: number, r2: number, c2: number) {
  const t = a[r1][c1];
  a[r1][c1] = a[r2][c2];
  a[r2][c2] = t;
}

/** Pythagorean (standard Western) letter values, A=1 … I=9, J=1 … */
export const PYTHAGOREAN: Record<string, number> = {};
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch, i) => {
  PYTHAGOREAN[ch] = (i % 9) + 1;
});
// Finnish letters often mapped in modern practice (not ancient): Å/Ä=1, Ö=6 as variants of A/O — we label this as modern convenience.
PYTHAGOREAN["Å"] = 1;
PYTHAGOREAN["Ä"] = 1;
PYTHAGOREAN["Ö"] = 6;

/** Chaldean name system (modern popular table; not the astronomical Chaldean order). */
export const CHALDEAN_LETTERS: Record<string, number> = {};
const chaldeanMap: [string, number][] = [
  ["A I J Q Y", 1],
  ["B K R", 2],
  ["C G L S", 3],
  ["D M T", 4],
  ["E H N X", 5],
  ["U V W", 6],
  ["O Z", 7],
  ["F P", 8],
];
for (const [letters, n] of chaldeanMap) {
  for (const ch of letters.split(" ")) if (ch) CHALDEAN_LETTERS[ch] = n;
}
CHALDEAN_LETTERS["Å"] = 1;
CHALDEAN_LETTERS["Ä"] = 1;
CHALDEAN_LETTERS["Ö"] = 7;

export function reduceDigit(n: number, keepMasters: boolean): number {
  while (n > 9 && !(keepMasters && (n === 11 || n === 22 || n === 33))) {
    n = String(n)
      .split("")
      .reduce((s, d) => s + Number(d), 0);
  }
  return n;
}

export function nameNumber(name: string, system: "pythagorean" | "chaldean"): { total: number; reduced: number } {
  const table = system === "pythagorean" ? PYTHAGOREAN : CHALDEAN_LETTERS;
  let total = 0;
  for (const ch of name.toUpperCase()) {
    if (table[ch]) total += table[ch];
  }
  return { total, reduced: reduceDigit(total, system === "pythagorean") };
}

/** Destiny / birth-date number: sum of day, month, year digits. */
export function birthDateNumbers(isoDate: string): {
  lifePathPyth: number;
  dayNumber: number;
  digitSum: number;
} {
  const digits = isoDate.replaceAll("-", "");
  const digitSum = digits.split("").reduce((s, d) => s + Number(d), 0);
  const d = Number(isoDate.split("-")[2]);
  return {
    lifePathPyth: reduceDigit(digitSum, true),
    dayNumber: d,
    digitSum,
  };
}

export const PLANET_NUMBERS_NOTE: { system: string; values: string; kind: string }[] = [
  {
    system: "Agrippa, taikaneliöt (kameat)",
    values: "Saturnus 3, Jupiter 4, Mars 5, Aurinko 6, Venus 7, Merkurius 8, Kuu 9 (neliön sivu).",
    kind: "astrologinen",
  },
  {
    system: "Kaldealainen planeettajärjestys (hitaimmasta nopeimpaan)",
    values: "Saturnus, Jupiter, Mars, Aurinko, Venus, Merkurius, Kuu — tämä on tähtitieteellis-historiallinen järjestys, ei nimnumerologiaa.",
    kind: "historiallinen",
  },
  {
    system: "Pythagoralainen nimnumerologia (nykyaikainen läntinen käytäntö)",
    values: "Kirjaimet 1–9 kiertäen. Mestariluvut 11, 22, 33 jätetään usein redusoimatta. Ei ole antiikin Pythagoraan oma järjestelmä sellaisenaan.",
    kind: "moderni",
  },
  {
    system: "Kaldealainen nimnumerologia (nykyaikainen taulukko)",
    values: "Eri kirjainarvot kuin pythagoralaisessa järjestelmässä; luku 9 yleensä jätetään kirjaimista. Nimi on perinteeseen viittaava, ei identtinen kaldealaisen astronomian kanssa.",
    kind: "moderni",
  },
];
