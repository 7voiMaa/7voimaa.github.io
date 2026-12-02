import { fi } from "./fi";
import type { Locale, Messages } from "./types";

const catalogs: Record<string, Messages> = { fi };

let current: Locale = "fi";

export function getLocale(): Locale {
  return current;
}

/** Reserved for future language packs. */
export function setLocale(locale: Locale): void {
  if (catalogs[locale]) current = locale;
}

export function t(): Messages {
  return catalogs[current] ?? fi;
}

export type { Locale, Messages };
