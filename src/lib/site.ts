/** Sivuston nimi, yhteystiedot ja lomake yhdessä paikassa — brändin vaihto myöhemmin vain tästä. */

export const brand = {
  name: "Seitsemän voimaa",
  taglineFi: "Astrologinen syväanalyysi",
  taglineEn: "Astrological deep analysis",
  author: "Karoliina Peippo",
  artName: "ZKP ART",
  artUrl: "",
  contactEmail: "***REMOVED***",
} as const;

/**
 * Palautelomake: Formward (EU, Ruotsi).
 * Vaihda `endpoint` lomakkeen osoitteeseen, kun tili on luotu (ks. JULKAISU.md).
 */
export const formConfig = {
  provider: "Formward",
  providerUrl: "https://formward.eu",
  docsUrl: "https://formward.eu/docs",
  endpoint: "https://forms.formward.eu/f/YOUR_FORM_ID",
  honeypotField: "_gotcha",
} as const;

export function formIsConfigured(): boolean {
  return !formConfig.endpoint.includes("YOUR_FORM_ID");
}


/** Korvaa tietosuojaselosteen {{CONTACT_EMAIL}} mailto-linkillä. */
export function injectContactEmail(html: string): string {
  const email = brand.contactEmail;
  return html.replaceAll("{{CONTACT_EMAIL}}", `<a href="mailto:${email}">${email}</a>`);
}

/**
 * Hakukonevarmennus (ks. JULKAISU.md, "Hakukoneet"). Tyhjä merkkijono = metatagia ei tulosteta.
 * Arvo on varmennuskoodi, ei koko tagi. Voi antaa myös ympäristömuuttujalla
 * GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION.
 */
export const searchVerification = {
  google: process.env.GOOGLE_SITE_VERIFICATION || "",
  bing: process.env.BING_SITE_VERIFICATION || "",
} as const;

/** Jakokuvat (public/): suomi ja englanti, 1200x630. Luodaan komennolla `node scripts/make-og.mjs`. */
export const ogImages = { fi: "og-kuva.png", en: "og-kuva-en.png" } as const;

export const LANG_STORAGE_KEY = "seitseman-voimaa-site:lang";
