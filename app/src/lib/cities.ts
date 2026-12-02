import raw from "../data/cities.json";

export type City = {
  id: string;
  name: string;
  nameSv: string | null;
  country: string;
  lat: number;
  lon: number;
  tz: string;
  group: string;
};

export const CITIES = raw as City[];

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/å/g, "a")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o");
}

export function searchCities(query: string, limit = 25): City[] {
  const q = norm(query.trim());
  if (q.length < 1) return [];
  const scored: { c: City; s: number }[] = [];
  for (const c of CITIES) {
    const n = norm(c.name);
    const sv = c.nameSv ? norm(c.nameSv) : "";
    const co = norm(c.country);
    let s = 0;
    if (n === q || sv === q) s = 100;
    else if (n.startsWith(q) || sv.startsWith(q)) s = 80;
    else if (n.includes(q) || sv.includes(q)) s = 50;
    else if (co.startsWith(q)) s = 20;
    if (s) {
      if (c.group === "Suomi") s += 5;
      scored.push({ c, s });
    }
  }
  scored.sort((a, b) => b.s - a.s || a.c.name.localeCompare(b.c.name, "fi"));
  return scored.slice(0, limit).map((x) => x.c);
}

export function formatPlace(c: { name: string; country?: string; lat: number; lon: number }): string {
  const hemiLat = c.lat >= 0 ? "N" : "S";
  const hemiLon = c.lon >= 0 ? "E" : "W";
  const loc = c.country ? `${c.name}, ${c.country}` : c.name;
  return `${loc} (${Math.abs(c.lat).toFixed(2)}°${hemiLat}, ${Math.abs(c.lon).toFixed(2)}°${hemiLon})`;
}
