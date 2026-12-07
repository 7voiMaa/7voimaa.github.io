import { url } from "./url";

export const locales = ["fi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fi";

export const routes = {
  fi: {
    home: "",
    about: "tietoa/",
    blog: "blogi/",
    privacy: "tietosuoja/",
    feedback: "palaute/",
    sidereal: "sideerinen-astrologia/",
    rss: "rss.xml",
  },
  en: {
    home: "en/",
    about: "en/about/",
    blog: "en/blog/",
    privacy: "en/privacy/",
    feedback: "en/feedback/",
    sidereal: "en/sidereal-astrology/",
    rss: "en/rss.xml",
  },
} as const;

export type RouteId = keyof typeof routes.fi;

export function pageUrl(locale: Locale, route: RouteId, suffix = ""): string {
  return url(routes[locale][route] + suffix);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fi" ? "en" : "fi";
}

/** Kielenvaihdon kohde: blogikirjoitus vie toisen kielen blogilistaan, muuten vastaava sivu. */
export function localeSwitchUrl(locale: Locale, route: RouteId): string {
  return pageUrl(otherLocale(locale), route);
}

export function ogLocale(locale: Locale): string {
  return locale === "fi" ? "fi_FI" : "en_GB";
}

export function htmlLang(locale: Locale): string {
  return locale === "fi" ? "fi" : "en";
}
