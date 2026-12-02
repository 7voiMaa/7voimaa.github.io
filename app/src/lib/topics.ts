import { PLANET_IDS, SIGN_NAMES, type PlanetId, type SignName } from "./signs";
import type { AspectType } from "./astro";

export const TOPIC_TYPES = ["planet", "sign", "house", "tarot", "archon", "aspect", "occult"] as const;
export type TopicType = (typeof TOPIC_TYPES)[number];

export type Topic = { type: TopicType; id?: string };

const PLANET_ALIASES: Record<string, PlanetId> = {
  sun: "sun",
  aurinko: "sun",
  moon: "moon",
  kuu: "moon",
  mercury: "mercury",
  merkurius: "mercury",
  venus: "venus",
  mars: "mars",
  jupiter: "jupiter",
  saturn: "saturn",
  saturnus: "saturn",
  uranus: "uranus",
  neptune: "neptune",
  neptunus: "neptune",
  pluto: "pluto",
};

const SIGN_SLUGS: Record<SignName, string> = {
  Oinas: "aries",
  Härkä: "taurus",
  Kaksoset: "gemini",
  Rapu: "cancer",
  Leijona: "leo",
  Neitsyt: "virgo",
  Vaaka: "libra",
  Skorpioni: "scorpio",
  Jousimies: "sagittarius",
  Kauris: "capricorn",
  Vesimies: "aquarius",
  Kalat: "pisces",
};

const SIGN_ALIASES: Record<string, SignName> = Object.fromEntries([
  ...SIGN_NAMES.map((n) => [n.toLowerCase(), n] as const),
  ...Object.entries(SIGN_SLUGS).map(([name, slug]) => [slug, name as SignName] as const),
  ["härkä", "Härkä"],
  ["harka", "Härkä"],
]) as Record<string, SignName>;

const ASPECT_ALIASES: Record<string, AspectType> = {
  conjunction: "conjunction",
  konjunktio: "conjunction",
  sextile: "sextile",
  sekstiili: "sextile",
  square: "square",
  neliö: "square",
  nelio: "square",
  trine: "trine",
  kolmio: "trine",
  opposition: "opposition",
  oppositio: "opposition",
};

export function normalizePlanetId(raw: string | undefined): PlanetId | null {
  if (!raw) return null;
  const key = fold(raw);
  if ((PLANET_IDS as readonly string[]).includes(key)) return key as PlanetId;
  return PLANET_ALIASES[key] ?? null;
}

export function normalizeSignName(raw: string | undefined): SignName | null {
  if (!raw) return null;
  return SIGN_ALIASES[fold(raw)] ?? null;
}

export function signSlug(name: SignName): string {
  return SIGN_SLUGS[name];
}

export function normalizeHouseId(raw: string | number | undefined): number | null {
  if (raw === undefined || raw === null || raw === "") return null;
  const n = typeof raw === "number" ? raw : Number(String(raw).trim());
  return n >= 1 && n <= 12 ? n : null;
}

export function normalizeAspectId(raw: string | undefined): AspectType | null {
  if (!raw) return null;
  return ASPECT_ALIASES[fold(raw)] ?? null;
}

export function normalizeTopic(input: { type: string; id?: string | number }): Topic | null {
  const type = String(input.type || "").toLowerCase() as TopicType;
  if (!TOPIC_TYPES.includes(type)) return null;
  const raw = input.id === undefined || input.id === null ? undefined : String(input.id).trim();
  if (type === "planet" || type === "archon" || type === "occult") {
    const id = normalizePlanetId(raw);
    if (type === "occult" && !raw) return { type };
    if (!id && (type === "planet" || type === "archon")) return null;
    return id ? { type, id } : { type };
  }
  if (type === "sign") {
    const name = normalizeSignName(raw);
    return name ? { type, id: signSlug(name) } : null;
  }
  if (type === "house") {
    const n = normalizeHouseId(raw);
    return n ? { type, id: String(n) } : { type };
  }
  if (type === "aspect") {
    const id = normalizeAspectId(raw);
    return id ? { type, id } : null;
  }
  if (type === "tarot") {
    if (!raw) return { type };
    return { type, id: fold(raw).replace(/\s+/g, "-") };
  }
  return { type, id: raw ? fold(raw) : undefined };
}

/** Sovelluksen hash-polku (ilman #). */
export function appPathForTopic(topic: Topic): string {
  switch (topic.type) {
    case "planet":
      return topic.id ? `/kartta/planeetta/${topic.id}` : "/kartta";
    case "sign":
      return topic.id ? `/kartta/merkki/${topic.id}` : "/kartta";
    case "house":
      return topic.id ? `/huoneet/${topic.id}` : "/huoneet";
    case "tarot":
      return topic.id ? `/tarot/kortti/${topic.id}` : "/tarot";
    case "archon":
      return topic.id ? `/voimat/${topic.id}` : "/arkonit";
    case "aspect":
      return "/kartta";
    case "occult":
      return topic.id ? `/kammio/sinetti/${topic.id}` : "/kammio";
    default:
      return "/";
  }
}

export function topicKey(topic: Topic): string {
  return topic.id ? `${topic.type}:${topic.id}` : topic.type;
}

function fold(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/å/g, "a");
}
