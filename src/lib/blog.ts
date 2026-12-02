import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./i18n";

/** Luonnokset näytetään vain, kun SHOW_DRAFTS=1 (paikallinen esikatselu). Julkaisussa ne jätetään pois. */
export const SHOW_DRAFTS = process.env.SHOW_DRAFTS === "1";

export async function getPosts(locale?: Locale): Promise<CollectionEntry<"blog">[]> {
  const all = await getCollection("blog", ({ data }) => {
    if (!SHOW_DRAFTS && data.draft) return false;
    if (locale && data.lang !== locale) return false;
    return true;
  });
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(d: Date, locale: Locale = "fi"): string {
  return new Intl.DateTimeFormat(locale === "fi" ? "fi-FI" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Helsinki",
  }).format(d);
}

/** @deprecated käytä formatDate */
export const fiDate = (d: Date) => formatDate(d, "fi");
