/**
 * Sideerisen laskurin tarkistus Swiss Ephemerikseä vasten.
 * Viitearvot on tuotettu Swiss Ephemeriksen swetest-ohjelmalla (Moshier-efemeridi), esim.
 *   swetest -b15.6.1988 -ut11:30 -sid1 -p0123456789 -fPl -head -house24.9384,60.1699,W
 *   swetest -b1.1.2026 -ut0 -ay1
 * Käyttö: npx tsx scripts/test-sidereal.ts
 */
import { computeChart } from "../src/lib/astro.ts";
import { ayanamsa, computeSidereal, formatDms, type AyanamsaId } from "../src/lib/sidereal.ts";
import { composeSidereal } from "../src/features/sidereal/composeSidereal.ts";
import { formatZodiac, PLANET_IDS } from "../src/lib/signs.ts";

let fails = 0;
const ok = (cond: boolean, msg: string) => {
  console.log((cond ? "OK    " : "VIRHE ") + msg);
  if (!cond) fails++;
};
const dms = (d: number, m: number, s: number) => d + m / 60 + s / 3600;
const angErr = (a: number, b: number) => {
  let d = Math.abs(a - b) % 360;
  if (d > 180) d = 360 - d;
  return d * 3600; // kaarisekunteina
};

// 1) Ayanamsa 1.1. klo 0 UT, swetest -ay1 (Lahiri) ja -ay0 (Fagan–Bradley)
const AY_REF: [number, number, number][] = [
  [1900, dms(22, 27, 55.3436), dms(23, 20, 54.891)],
  [1950, dms(23, 9, 28.1073), dms(24, 2, 27.6548)],
  [1975, dms(23, 30, 45.2078), dms(24, 23, 44.7553)],
  [1988, dms(23, 41, 23.1654), dms(24, 34, 22.7129)],
  [2000, dms(23, 51, 11.5326), dms(24, 44, 11.0801)],
  [2026, dms(24, 13, 18.5157), dms(25, 6, 18.0632)],
  [2050, dms(24, 33, 35.3787), dms(25, 26, 34.9263)],
  [2100, dms(25, 15, 18.6552), dms(26, 8, 18.2027)],
];
for (const [y, lah, fb] of AY_REF) {
  const d = new Date(Date.UTC(y, 0, 1));
  const l = ayanamsa(d, "lahiri");
  const f = ayanamsa(d, "fagan");
  ok(angErr(l, lah) < 3, `Lahiri ${y}: ${formatDms(l)} (SE ${formatDms(lah)}, ero ${angErr(l, lah).toFixed(2)}″)`);
  ok(angErr(f, fb) < 3, `Fagan–Bradley ${y}: ${formatDms(f)} (SE ${formatDms(fb)}, ero ${angErr(f, fb).toFixed(2)}″)`);
}

// 2) Viitekartat: swetest -sid1 / -sid0, sideeriset pituudet asteina
type Ref = {
  name: string;
  input: Parameters<typeof computeChart>[0];
  ayan: AyanamsaId;
  pos: Record<string, number>;
};
const REFS: Ref[] = [
  {
    name: "Helsinki 15.6.1988 14:30 (Lahiri)",
    input: { date: "1988-06-15", time: "14:30", timeUnknown: false, houseSystem: "whole", place: { name: "Helsinki", lat: 60.1699, lon: 24.9384, tz: "Europe/Helsinki" } },
    ayan: "lahiri",
    pos: { sun: 60.8750882, moon: 73.8216076, mercury: 57.3822732, venus: 56.9638841, mars: 321.2009757, jupiter: 29.0767566, saturn: 245.9206949, uranus: 245.5500852, neptune: 255.5138568, pluto: 196.3854653, asc: 163.3782624, mc: 76.7880757 },
  },
  {
    name: "Ruokolahti 2.11.1975 05:45 (Fagan–Bradley)",
    input: { date: "1975-11-02", time: "05:45", timeUnknown: false, houseSystem: "whole", place: { name: "Ruokolahti", lat: 61.3731, lon: 28.7569, tz: "Europe/Helsinki" } },
    ayan: "fagan",
    pos: { sun: 194.6906052, moon: 175.4051149, mercury: 178.9988315, venus: 148.2166289, mars: 68.1255619, jupiter: 352.74143, saturn: 98.4194724, uranus: 188.8104979, neptune: 225.9430387, pluto: 165.8606516, asc: 177.2586465, mc: 99.094445 },
  },
  {
    // Albert Einstein, Ulm 14.3.1879 11:30 LMT. Julkaistu vedalainen kartta: nousu Kaksoset, Kuu Skorpioni, Aurinko Kalat.
    name: "Einstein, Ulm 14.3.1879 11:30 LMT (Lahiri)",
    input: { date: "1879-03-14", time: "11:30", timeUnknown: false, houseSystem: "whole", place: { name: "Ulm", lat: 48.4, lon: 9.9833, tz: "LMT" } },
    ayan: "lahiri",
    pos: { sun: 331.3335468, moon: 232.352338, mercury: 340.9697366, venus: 354.810834, mars: 274.74001, jupiter: 305.3097901, saturn: 342.0155809, uranus: 129.1141479, neptune: 15.6979685, pluto: 32.5511159, asc: 79.4721743, mc: 320.6656376 },
  },
];

for (const ref of REFS) {
  const chart = computeChart(ref.input);
  const sid = computeSidereal(chart, ref.ayan);
  console.log(`\n${ref.name} · ayanamsa ${formatDms(sid.ayanamsa)}`);
  let maxErr = 0;
  for (const key of [...PLANET_IDS, "asc", "mc"] as const) {
    const row = sid.byKey[key]!;
    const err = angErr(row.siderealLon, ref.pos[key]);
    maxErr = Math.max(maxErr, err);
    const limit = key === "asc" || key === "mc" ? 60 : 30;
    ok(
      err < limit && Math.floor(row.siderealLon / 30) === Math.floor(ref.pos[key] / 30),
      `${key.padEnd(8)} ${formatZodiac(row.siderealLon).padEnd(16)} SE ${formatZodiac(ref.pos[key]).padEnd(16)} ero ${err.toFixed(1)}″${row.changed ? "  ◆ trooppisesti " + row.tropicalSign : ""}`
    );
  }
  console.log(`  suurin ero ${maxErr.toFixed(1)}″`);
}

// 3) Einsteinin julkaistu vedalainen kartta
{
  const sid = computeSidereal(computeChart(REFS[2].input), "lahiri");
  ok(sid.byKey.asc!.siderealSign === "Kaksoset", "Einstein: sideerinen nousu Kaksoset");
  ok(sid.byKey.moon!.siderealSign === "Skorpioni", "Einstein: sideerinen Kuu Skorpioni");
  ok(sid.byKey.sun!.siderealSign === "Kalat", "Einstein: sideerinen Aurinko Kalat");
}

// 4) Analyysi: ei kiellettyjä sanoja, ei toistuvia lauseita, ei englantia
const BAD: [string, RegExp][] = [
  ["retrograde", /retrograd|taannehti/i],
  ["jää alas", /jää(?:vät)?\s+alas/i],
  ["englanti", /\b(the|and|sign|house|retro|ascendant|chart)\b/i],
  ["tropinen", /tropi[ns]/i],
  ["varauslause", /ei välttämättä|saattaa olla|voi olla että|tekoäly/i],
];
for (const ref of REFS) {
  const chart = computeChart(ref.input);
  for (const ay of ["lahiri", "fagan"] as AyanamsaId[]) {
    const text = composeSidereal(chart, computeSidereal(chart, ay)).flatMap((b) => [b.title, ...b.paragraphs]);
    const joined = text.join("\n");
    for (const [label, re] of BAD) ok(!re.test(joined), `${ref.name} / ${ay}: ei ${label}`);
    const sentences = joined.split(/(?<=[.:])\s+/).map((x) => x.trim()).filter((x) => x.length > 25);
    const dup = sentences.filter((x, i) => sentences.indexOf(x) !== i);
    ok(dup.length === 0, `${ref.name} / ${ay}: ei toistuvia lauseita${dup.length ? " → " + dup.join(" | ") : ""}`);
  }
}

// Perääntyvyyden sisäänpäin-ajatus ei toistu samassa tekstissä
for (const ref of REFS) {
  const chart = computeChart(ref.input);
  for (const ay of ["lahiri", "fagan"] as AyanamsaId[]) {
    const joined = composeSidereal(chart, computeSidereal(chart, ay)).flatMap((b) => b.paragraphs).join(" ");
    const n = (joined.match(/sisäänpäin|ensin sisällä/g) ?? []).length;
    ok(n <= 1, `${ref.name} / ${ay}: sisäänpäin-ajatus enintään kerran (${n})`);
  }
}

// Kaikkien merkkien ja aikojen läpikäynti: koostaja ei kaadu eikä tuota undefined-tekstiä
{
  let bad = 0;
  for (let m = 0; m < 24; m++) {
    for (const unknown of [false, true]) {
      const date = `19${String(50 + m * 2).padStart(2, "0")}-${String((m % 12) + 1).padStart(2, "0")}-1${m % 9}`;
      const chart = computeChart({ date, time: `${String((m * 5) % 24).padStart(2, "0")}:15`, timeUnknown: unknown, houseSystem: "whole", place: { name: "Oulu", lat: 65.0121, lon: 25.4651, tz: "Europe/Helsinki" } });
      const txt = composeSidereal(chart, computeSidereal(chart, "lahiri")).flatMap((b) => b.paragraphs).join(" ");
      if (/undefined|NaN|null/.test(txt)) bad++;
    }
  }
  ok(bad === 0, "48 satunnaiskarttaa: ei undefined/NaN-tekstiä");
}

console.log(fails ? `\n${fails} virhettä` : "\nKaikki tarkistukset läpäisty.");
process.exit(fails ? 1 : 0);
