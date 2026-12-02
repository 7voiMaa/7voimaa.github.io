// Hakukonetarkistus rakennetulle sivustolle (dist): otsikot, kuvaukset, h1, alt-tekstit, lang,
// JSON-LD (parsitaan), sivukartta, robots.txt ja jakokuva. Ajetaan osana `npm run check`.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const problems = [];
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f.startsWith(".") || f === "_astro") continue;
    const p = path.join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) files.push(p);
  }
})(root);

const rel = (f) => path.relative(root, f).split(path.sep).join("/");
const meta = (html, re) => (html.match(re) || [])[1];
const decode = (s) => (s ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&#39;/g, "'");

const home = readFileSync(path.join(root, "index.html"), "utf8");
const origin = new URL(meta(home, /<link rel="canonical" href="([^"]+)"/)).origin;
const pageUrls = new Map(); // dist-tiedosto -> osoite
const noindex = new Set();
let ldCount = 0;

for (const file of files) {
  const r = rel(file);
  const html = readFileSync(file, "utf8");
  const isApp = r === "sovellus/index.html";
  const isNotFound = r === "404.html";
  const robots = meta(html, /<meta name="robots" content="([^"]+)"/);
  if (robots && /noindex/.test(robots)) noindex.add(r);
  const url = isApp ? `${origin}${meta(html, /<link rel="canonical" href="https?:\/\/[^/]+([^"]*)"/)}` : null;

  if (!/<html lang="(fi|en)"/.test(html)) problems.push(`${r}: html lang puuttuu`);
  if (/<html lang="fi"/.test(html) === r.startsWith("en/")) problems.push(`${r}: html lang ei vastaa kieltä`);
  const title = decode(meta(html, /<title>([\s\S]*?)<\/title>/));
  if (!title || title.length > 90) problems.push(`${r}: otsikko puuttuu tai on liian pitkä (${title.length})`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${r}: h1-otsikoita ${h1s}, pitäisi olla 1`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) problems.push(`${r}: kuvalta puuttuu alt (${m[0].slice(0, 60)})`);

  if (!isNotFound) {
    const desc = decode(meta(html, /<meta name="description" content="([^"]*)"/));
    if (!desc) problems.push(`${r}: description puuttuu`);
    else if (desc.length < 50 || desc.length > 175) problems.push(`${r}: description-pituus ${desc.length} (tavoite 50–175)`);
    const canon = meta(html, /<link rel="canonical" href="([^"]+)"/);
    if (!canon || !canon.startsWith(origin + "/")) problems.push(`${r}: canonical puuttuu tai väärä alkuperä (${canon})`);
    else pageUrls.set(r, canon);
    for (const [k, re] of [
      ["og:title", /<meta property="og:title"/], ["og:description", /<meta property="og:description"/],
      ["og:site_name", /<meta property="og:site_name"/], ["og:url", /<meta property="og:url"/],
      ["twitter:card summary_large_image", /<meta name="twitter:card" content="summary_large_image"/],
      ["og:image", /<meta property="og:image" content="https?:\/\//],
    ]) if (!re.test(html)) problems.push(`${r}: ${k} puuttuu`);
    const og = meta(html, /<meta property="og:image" content="([^"]+)"/);
    if (og && og.startsWith(origin)) {
      const f = path.join(root, new URL(og).pathname.replace(/^\/+/, ""));
      if (!existsSync(f)) problems.push(`${r}: og:image-tiedostoa ei ole (${og})`);
    }
  }

  // JSON-LD
  const ld = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { ld.push(JSON.parse(m[1])); ldCount++; } catch (e) { problems.push(`${r}: JSON-LD ei jäsenny (${e.message})`); }
  }
  const types = ld.flatMap((d) => (d["@graph"] ? d["@graph"] : [d])).map((d) => d["@type"]);
  const need = (t) => { if (!types.includes(t)) problems.push(`${r}: JSON-LD ${t} puuttuu`); };
  if (r === "index.html" || r === "en/index.html") { need("WebSite"); need("Organization"); need("Person"); }
  if (isApp) need("WebApplication");
  if (/^(en\/)?blog(i)?\/[^/]+\/index\.html$/.test(r)) {
    need("BlogPosting");
    const post = ld.find((d) => d["@type"] === "BlogPosting");
    if (post) for (const k of ["headline", "datePublished", "author", "inLanguage"]) if (!post[k]) problems.push(`${r}: BlogPosting.${k} puuttuu`);
    if (!/<meta property="og:type" content="article"/.test(html)) problems.push(`${r}: og:type ei ole article`);
    if (!/<meta property="article:published_time"/.test(html)) problems.push(`${r}: article:published_time puuttuu`);
  }
  if (isApp) pageUrls.set(r, url);
}

// robots.txt ja sivukartta
const robotsTxt = existsSync(path.join(root, "robots.txt")) ? readFileSync(path.join(root, "robots.txt"), "utf8") : "";
if (!/^User-agent: \*/m.test(robotsTxt) || !/^Allow: \//m.test(robotsTxt)) problems.push("robots.txt: User-agent/Allow puuttuu");
if (!robotsTxt.includes(`Sitemap: ${origin}/sitemap.xml`)) problems.push("robots.txt: Sitemap-rivi puuttuu tai väärä");
const sm = existsSync(path.join(root, "sitemap.xml")) ? readFileSync(path.join(root, "sitemap.xml"), "utf8") : "";
if (!sm) problems.push("sitemap.xml puuttuu");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length && !/<\/urlset>/.test(sm)) problems.push("sitemap.xml: päättyy väärin");
for (const loc of locs) {
  const u = new URL(loc);
  if (u.origin !== origin) problems.push(`sitemap: väärä alkuperä ${loc}`);
  const f = path.join(root, decodeURIComponent(u.pathname).replace(/^\/+/, ""), "index.html");
  if (!existsSync(f)) problems.push(`sitemap: sivua ei ole ${loc}`);
  else if (noindex.has(rel(f))) problems.push(`sitemap: noindex-sivu ${loc}`);
  if (/404/.test(loc)) problems.push(`sitemap: 404 mukana ${loc}`);
}
for (const [r, canon] of pageUrls) {
  if (noindex.has(r)) continue;
  if (!locs.includes(canon)) problems.push(`sitemap: puuttuu ${canon}`);
}

// Jakokuvat: PNG 1200x630
for (const f of ["og-kuva.png", "og-kuva-en.png"]) {
  const p = path.join(root, f);
  if (!existsSync(p)) { problems.push(`${f} puuttuu`); continue; }
  const b = readFileSync(p);
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  if (w !== 1200 || h !== 630) problems.push(`${f}: koko ${w}x${h}, pitäisi olla 1200x630`);
}

console.log(`SEO: ${files.length} sivua, ${ldCount} JSON-LD-lohkoa, ${locs.length} osoitetta sivukartassa, alkuperä ${origin}.`);
if (problems.length) { console.error("SEO-ONGELMIA:\n" + problems.join("\n")); process.exit(1); }
console.log("SEO-tarkistus kunnossa.");
