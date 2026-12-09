/** Blogiaiheet ja niitä vastaavat sovelluspolut. Pidä synkassa sovelluksen src/lib/topics.ts kanssa. */

export const TOPIC_TYPES = ["planet", "sign", "house", "tarot", "archon", "aspect", "occult"] as const;
export type TopicType = (typeof TOPIC_TYPES)[number];
export type Topic = { type: TopicType; id?: string };

const PLANET_ALIASES: Record<string, string> = {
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

const PLANET_NAME: Record<string, { fi: string; en: string }> = {
  sun: { fi: "Aurinko", en: "the Sun" },
  moon: { fi: "Kuu", en: "the Moon" },
  mercury: { fi: "Merkurius", en: "Mercury" },
  venus: { fi: "Venus", en: "Venus" },
  mars: { fi: "Mars", en: "Mars" },
  jupiter: { fi: "Jupiter", en: "Jupiter" },
  saturn: { fi: "Saturnus", en: "Saturn" },
  uranus: { fi: "Uranus", en: "Uranus" },
  neptune: { fi: "Neptunus", en: "Neptune" },
  pluto: { fi: "Pluto", en: "Pluto" },
};

const SIGN_ALIASES: Record<string, string> = {
  oinas: "aries",
  aries: "aries",
  harka: "taurus",
  taurus: "taurus",
  kaksoset: "gemini",
  gemini: "gemini",
  rapu: "cancer",
  cancer: "cancer",
  leijona: "leo",
  leo: "leo",
  neitsyt: "virgo",
  virgo: "virgo",
  vaaka: "libra",
  libra: "libra",
  skorpioni: "scorpio",
  scorpio: "scorpio",
  jousimies: "sagittarius",
  sagittarius: "sagittarius",
  kauris: "capricorn",
  capricorn: "capricorn",
  vesimies: "aquarius",
  aquarius: "aquarius",
  kalat: "pisces",
  pisces: "pisces",
};

const SIGN_NAME: Record<string, { fi: string; en: string }> = {
  aries: { fi: "Oinas", en: "Aries" },
  taurus: { fi: "Härkä", en: "Taurus" },
  gemini: { fi: "Kaksoset", en: "Gemini" },
  cancer: { fi: "Rapu", en: "Cancer" },
  leo: { fi: "Leijona", en: "Leo" },
  virgo: { fi: "Neitsyt", en: "Virgo" },
  libra: { fi: "Vaaka", en: "Libra" },
  scorpio: { fi: "Skorpioni", en: "Scorpio" },
  sagittarius: { fi: "Jousimies", en: "Sagittarius" },
  capricorn: { fi: "Kauris", en: "Capricorn" },
  aquarius: { fi: "Vesimies", en: "Aquarius" },
  pisces: { fi: "Kalat", en: "Pisces" },
};

const ASPECT_ALIASES: Record<string, string> = {
  conjunction: "conjunction",
  konjunktio: "conjunction",
  sextile: "sextile",
  sekstiili: "sextile",
  square: "square",
  nelio: "square",
  trine: "trine",
  kolmio: "trine",
  opposition: "opposition",
  oppositio: "opposition",
};

function fold(s: string): string {
  return s.trim().toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/å/g, "a");
}

export function normalizeTopic(input: { type: string; id?: string | number }): Topic | null {
  const type = String(input.type || "").toLowerCase() as TopicType;
  if (!TOPIC_TYPES.includes(type)) return null;
  const raw = input.id === undefined || input.id === null || input.id === "" ? undefined : String(input.id).trim();
  if (type === "planet" || type === "archon") {
    if (!raw) return null;
    const id = PLANET_ALIASES[fold(raw)];
    return id ? { type, id } : null;
  }
  if (type === "occult") {
    if (!raw) return { type };
    const id = PLANET_ALIASES[fold(raw)];
    return id ? { type, id } : { type };
  }
  if (type === "sign") {
    if (!raw) return null;
    const id = SIGN_ALIASES[fold(raw)];
    return id ? { type, id } : null;
  }
  if (type === "house") {
    if (!raw) return { type };
    const n = Number(raw);
    return n >= 1 && n <= 12 ? { type, id: String(n) } : { type };
  }
  if (type === "aspect") {
    if (!raw) return null;
    const id = ASPECT_ALIASES[fold(raw)];
    return id ? { type, id } : null;
  }
  if (type === "tarot") {
    if (!raw) return { type };
    return { type, id: fold(raw).replace(/\s+/g, "-") };
  }
  return { type, id: raw ? fold(raw) : undefined };
}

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

export function topicCardCopy(topic: Topic, locale: "fi" | "en"): { title: string; lead: string; cta: string; label: string } {
  const fi = locale === "fi";
  return { ...baseCopy(topic, locale), label: topicLabel(topic, fi) };
}

function cap(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function topicLabel(topic: Topic, fi: boolean): string {
  if (topic.type === "planet" && topic.id && PLANET_NAME[topic.id]) return fi ? `${PLANET_NAME[topic.id].fi}: merkki ja huone` : `${cap(PLANET_NAME[topic.id].en)}: sign and house`;
  if (topic.type === "house" && topic.id) return fi ? `${topic.id}. huone` : `House ${topic.id}`;
  if (topic.type === "house") return fi ? "Kaksitoista huonetta" : "The twelve houses";
  if (topic.type === "sign" && topic.id && SIGN_NAME[topic.id]) return fi ? `Merkki ${SIGN_NAME[topic.id].fi}` : SIGN_NAME[topic.id].en;
  if (topic.type === "tarot") return fi ? "Tarot-kortti" : "Tarot card";
  if (topic.type === "archon") return fi ? "Valta ja muutospolku" : "Authority and path of change";
  if (topic.type === "occult") return fi ? "Okkultinen kammio" : "Occult chamber";
  return fi ? "Avaa sovellus" : "Open the app";
}

function baseCopy(topic: Topic, locale: "fi" | "en"): { title: string; lead: string; cta: string } {
  const cta = locale === "fi" ? "Tutki omalla kartallasi" : "Explore on your own chart";
  if (topic.type === "planet" && topic.id && PLANET_NAME[topic.id]) {
    const n = PLANET_NAME[topic.id];
    return locale === "fi"
      ? { title: cta, lead: `Avaa sovellus ja katso, missä merkissä ja huoneessa ${n.fi} sijaitsee kartallasi.`, cta }
      : { title: cta, lead: `Open the app and see in which sign and house ${n.en} stands in your chart.`, cta };
  }
  if (topic.type === "house" && topic.id) {
    return locale === "fi"
      ? { title: cta, lead: `Avaa sovellus ja katso ${topic.id}. huoneen kenttä omalla kartallasi.`, cta }
      : { title: cta, lead: `Open the app and look at the ${topic.id}th house on your own chart.`, cta };
  }
  if (topic.type === "house") {
    return locale === "fi"
      ? { title: cta, lead: "Avaa sovellus ja kulje kaksitoista huonetta omalla kartallasi.", cta }
      : { title: cta, lead: "Open the app and walk the twelve houses on your own chart.", cta };
  }
  if (topic.type === "sign" && topic.id && SIGN_NAME[topic.id]) {
    const n = SIGN_NAME[topic.id];
    return locale === "fi"
      ? { title: cta, lead: `Avaa sovellus ja katso, mitkä voimat toimivat merkin ${n.fi} kentässä kartallasi.`, cta }
      : { title: cta, lead: `Open the app and see which forces work through ${n.en} on your chart.`, cta };
  }
  if (topic.type === "tarot") {
    return locale === "fi"
      ? { title: cta, lead: "Avaa sovellus ja tutki tätä korttia.", cta }
      : { title: cta, lead: "Open the app and study this card.", cta };
  }
  if (topic.type === "archon") {
    return locale === "fi"
      ? { title: cta, lead: "Avaa sovellus ja lue tämän vallan alkuperäinen ilmaus, vääristymä ja muutospolku.", cta }
      : { title: cta, lead: "Open the app and read this authority's original expression, distortion and path of change.", cta };
  }
  if (topic.type === "occult") {
    return locale === "fi"
      ? { title: cta, lead: "Avaa okkultinen kammio sovelluksessa.", cta }
      : { title: cta, lead: "Open the occult chamber in the app.", cta };
  }
  return locale === "fi"
    ? { title: cta, lead: "Avaa sovellus ja tutki tätä aihetta omalla kartallasi.", cta }
    : { title: cta, lead: "Open the app and explore this subject on your own chart.", cta };
}
