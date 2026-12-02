/** Julkisen sivuston osoite APK-linkeille. Selainversiossa käytetään saman sivuston suhteellista polkua. */
export const publicSite = {
  /** Nykyinen osoite (GitHub Pages). Vaihdetaan https://7voimaa.fi, kun domain on käytössä (ks. JULKAISU.md). */
  origin: (import.meta.env.VITE_PUBLIC_SITE_ORIGIN as string | undefined) || "https://7voimaa.github.io",
  /**
   * Alipolku, kun sivusto on GitHub Pagesissa (esim. "/seitsemanvoimaa").
   * Omalla domainilla tyhjä merkkijono.
   */
  base: (import.meta.env.VITE_PUBLIC_SITE_BASE as string | undefined) ?? "",
} as const;
