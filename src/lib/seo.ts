/** Hakukoneoptimoinnin apurit: absoluuttiset osoitteet ja JSON-LD (schema.org). */
import { brand, ogImages } from "./site";
import { pageUrl, type Locale } from "./i18n";
import { url } from "./url";
import { copy } from "./copy";

/** Julkinen alkuperä (astro.config.mjs `site`), esim. https://7voimaa.github.io */
export function absUrl(path: string): string {
  return new URL(path, import.meta.env.SITE).href;
}

export function ogImageUrl(locale: Locale): string {
  return absUrl(url(ogImages[locale]));
}

/** Tiivistää JSON-LD:n script-tagiin sopivaksi (ei `</script>`-ongelmia). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const ids = () => ({
  site: absUrl(pageUrl("fi", "home")) + "#website",
  org: absUrl(pageUrl("fi", "home")) + "#organization",
  person: absUrl(pageUrl("fi", "home")) + "#karoliina-peippo",
});

const personRef = () => ({ "@type": "Person", "@id": ids().person, name: brand.author, url: absUrl(pageUrl("fi", "about")) });
const orgRef = () => ({ "@type": "Organization", "@id": ids().org, name: brand.name });

/** Etusivun tietorakenne: WebSite + Organization + Person. */
export function homeJsonLd(locale: Locale) {
  const t = copy[locale];
  const i = ids();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": i.site,
        url: absUrl(pageUrl("fi", "home")),
        name: brand.name,
        alternateName: "7voimaa",
        description: copy.fi.defaultDescription,
        inLanguage: ["fi", "en"],
        publisher: { "@id": i.org },
      },
      {
        "@type": "Organization",
        "@id": i.org,
        name: brand.name,
        url: absUrl(pageUrl("fi", "home")),
        logo: { "@type": "ImageObject", url: absUrl(url("icon.png")), width: 512, height: 512 },
        slogan: locale === "fi" ? brand.taglineFi : brand.taglineEn,
        description: t.defaultDescription,
        founder: { "@id": i.person },
      },
      {
        "@type": "Person",
        "@id": i.person,
        name: brand.author,
        url: absUrl(pageUrl("fi", "about")),
        worksFor: { "@id": i.org },
      },
    ],
  };
}

/** Blogikirjoitus: BlogPosting. */
export function postJsonLd(opts: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  pubDate: Date;
  updatedDate?: Date;
  tags?: string[];
}) {
  const { locale, title, description, path, pubDate, updatedDate, tags = [] } = opts;
  const link = absUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": link + "#post",
    mainEntityOfPage: { "@type": "WebPage", "@id": link },
    url: link,
    headline: title,
    description,
    datePublished: pubDate.toISOString(),
    dateModified: (updatedDate ?? pubDate).toISOString(),
    inLanguage: locale,
    image: ogImageUrl(locale),
    keywords: tags.length ? tags.join(", ") : undefined,
    author: personRef(),
    publisher: orgRef(),
    isPartOf: { "@type": "Blog", name: copy[locale].rssTitle, url: absUrl(pageUrl(locale, "blog")) },
  };
}
