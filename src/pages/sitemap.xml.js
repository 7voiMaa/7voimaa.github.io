// Sivukartta: julkiset sivut ja blogikirjoitukset kielipareineen (hreflang). Ei luonnoksia eikä 404-sivua.
import { getPosts } from "../lib/blog";
import { pageUrl } from "../lib/i18n";
import { absUrl } from "../lib/seo";
import { APP_URL } from "../lib/url";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const iso = (d) => d.toISOString().slice(0, 10);

export async function GET() {
  const entries = [];
  // Sivut, joilla on käännös kummallakin kielellä.
  for (const route of ["home", "about", "sidereal", "blog", "privacy", "feedback"]) {
    const fi = absUrl(pageUrl("fi", route));
    const en = absUrl(pageUrl("en", route));
    const alternates = [["fi", fi], ["en", en], ["x-default", fi]];
    entries.push({ loc: fi, alternates }, { loc: en, alternates });
  }
  entries.push({ loc: absUrl(APP_URL()) });
  // Blogikirjoitukset (vain julkaistut; luonnokset suodattaa getPosts).
  for (const post of await getPosts()) {
    entries.push({ loc: absUrl(pageUrl(post.data.lang, "blog", post.id + "/")), lastmod: iso(post.data.updatedDate ?? post.data.pubDate) });
  }
  const body = entries
    .map((e) => {
      const lines = [`    <loc>${esc(e.loc)}</loc>`];
      if (e.lastmod) lines.push(`    <lastmod>${e.lastmod}</lastmod>`);
      for (const [lang, href] of e.alternates ?? []) lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}" />`);
      return `  <url>\n${lines.join("\n")}\n  </url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
