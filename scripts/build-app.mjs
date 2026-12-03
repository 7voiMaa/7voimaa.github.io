// Rakentaa sovelluksen selainversion polulle <base>/sovellus/ ja kopioi sen sivuston dist-kansioon.
// Ei kosketa Androidin buildia: ympäristömuuttujat SV_BASE ja SV_OUTDIR vaikuttavat vain tähän ajoon.
import { spawnSync } from "node:child_process";
import { rmSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_SITE, APP_SEO } from "../site.config.mjs";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Oletus: repon sisällä oleva kopio app/ (päivitys: npm run sync-app). Voi ohittaa: APP_DIR=/polku/sovellukseen
const localApp = path.join(siteRoot, "app");
const appDir = process.env.APP_DIR || (existsSync(path.join(localApp, "package.json")) ? localApp : path.resolve(siteRoot, "../seitseman-voimaa"));
let base = process.env.SITE_BASE ?? "/seitsemanvoimaa";
if (!base.startsWith("/")) base = "/" + base;
base = base.replace(/\/+$/, "");
const appBase = `${base}/sovellus/`;
const outDir = path.join(siteRoot, "dist", "sovellus");

if (!existsSync(path.join(appDir, "package.json"))) {
  console.error(`Sovelluksen kansiota ei löydy: ${appDir} (aseta APP_DIR)`);
  process.exit(1);
}
if (!existsSync(path.join(appDir, "node_modules"))) {
  console.log("Asennetaan sovelluksen riippuvuudet…");
  const r = spawnSync("npm", ["ci"], { cwd: appDir, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
rmSync(outDir, { recursive: true, force: true });
mkdirSync(path.dirname(outDir), { recursive: true });
const indexOut = path.join(appDir, "src", "data", "blog-index.json");
const idx = spawnSync("node", ["scripts/write-blog-index.mjs", indexOut], { cwd: siteRoot, stdio: "inherit", env: process.env });
if (idx.status !== 0) process.exit(idx.status ?? 1);

console.log(`Rakennetaan sovellus: base=${appBase} -> ${outDir}`);
const r = spawnSync("npm", ["run", "build:web"], {
  cwd: appDir,
  stdio: "inherit",
  env: { ...process.env, SV_BASE: appBase, SV_OUTDIR: outDir },
});
if (r.status !== 0) process.exit(r.status ?? 1);

// Hakukonetiedot sovelluksen index.html:ään (sovelluksen oma index.html ei tunne sivuston osoitetta).
{
  const origin = (process.env.SITE_URL || DEFAULT_SITE).replace(/\/+$/, "");
  const appUrl = `${origin}${appBase}`;
  const iconUrl = `${origin}${base}/icon.png`;
  const ogUrl = `${origin}${base}/og-kuva.png`;
  const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Seitsemän voimaa",
    url: appUrl,
    description: APP_SEO.description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any (web browser), Android",
    browserRequirements: "Requires JavaScript",
    inLanguage: "fi",
    image: iconUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    author: { "@type": "Person", "@id": `${origin}${base}/#karoliina-peippo`, name: APP_SEO.author, url: `${origin}${base}/tietoa/` },
  };
  const head = [
    `<meta name="description" content="${esc(APP_SEO.description)}" />`,
    `<link rel="canonical" href="${esc(appUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Seitsemän voimaa" />`,
    `<meta property="og:url" content="${esc(appUrl)}" />`,
    `<meta property="og:locale" content="fi_FI" />`,
    `<meta property="og:title" content="${esc(APP_SEO.title)}" />`,
    `<meta property="og:description" content="${esc(APP_SEO.description)}" />`,
    `<meta property="og:image" content="${esc(ogUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(APP_SEO.title)}" />`,
    `<meta name="twitter:description" content="${esc(APP_SEO.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogUrl)}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
  const noscript = `<noscript><h1>Seitsemän voimaa</h1><p>${esc(APP_SEO.description)}</p><p>Sovellus tarvitsee JavaScriptin.</p></noscript>`;
  const indexFile = path.join(outDir, "index.html");
  let html = readFileSync(indexFile, "utf8");
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(APP_SEO.title)}</title>`);
  html = html.replace("</head>", `    ${head}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript}`);
  writeFileSync(indexFile, html);
  console.log("Sovelluksen hakukonetiedot lisätty:", indexFile);
}
console.log("Sovellus valmis.");
