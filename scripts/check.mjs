// Tarkistaa rakennetun sivuston (dist): sisäiset linkit, assetit ja kielirajoitteet.
//   npm run build:preview && npm run check
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
let base = (process.env.SITE_BASE ?? "/seitsemanvoimaa").replace(/\/+$/, "");
const problems = [];
const htmlFiles = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f.startsWith(".")) continue;
    const p = path.join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) htmlFiles.push(p);
  }
})(root);

function resolveTarget(fromPage, ref) {
  const clean = ref.split("#")[0].split("?")[0];
  if (!clean) return null;
  let urlPath;
  if (clean.startsWith("/")) urlPath = clean;
  else {
    const pageUrl = "/" + path.relative(root, fromPage).replace(/index\.html$/, "");
    urlPath = new URL(clean, "http://x" + base + pageUrl).pathname;
  }
  if (base && !urlPath.startsWith(base + "/") && urlPath !== base) return { bad: `ulkopuolella base-polkua (${base})` };
  const rel = base ? urlPath.slice(base.length) : urlPath;
  let f = path.join(root, decodeURIComponent(rel));
  if (existsSync(f) && statSync(f).isDirectory()) f = path.join(f, "index.html");
  return existsSync(f) ? { ok: true } : { bad: "tiedostoa ei ole" };
}

function isEnglishPage(file) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  return rel === "en.html" || rel.startsWith("en/");
}

let links = 0;
for (const file of htmlFiles) {
  if (file.includes(`${path.sep}sovellus${path.sep}`)) continue; // sovellus tarkistetaan erikseen
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
    const r = resolveTarget(file, ref);
    links++;
    if (r?.bad) problems.push(`${path.relative(root, file)}: ${ref} -> ${r.bad}`);
  }
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  const fiOnly = [
    [/retrograd/i, "käytä sanaa perääntyvä"],
    [/taannehtiv/i, "käytä sanaa perääntyvä"],
    [/jää alas|jäävät alas/i, "arkonit eivät jää alas"],
    [/ravinto|resepti/i, "ravinto on poistettu"],
    [/Sofian tarina/i, "Sofian tarina on poistettu"],
  ];
  const allPages = [[/google-analytics|gtag|analytics\.js/i, "ei analytiikkaa"]];
  const checks = isEnglishPage(file) ? allPages : [...fiOnly, ...allPages];
  for (const [re, why] of checks) {
    if (re.test(text) || (why === "ei analytiikkaa" && re.test(html))) problems.push(`${path.relative(root, file)}: ${why} (${re})`);
  }
}
// Sovellus
const app = path.join(root, "sovellus", "index.html");
if (!existsSync(app)) problems.push("dist/sovellus/index.html puuttuu");
else {
  const html = readFileSync(app, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const r = resolveTarget(app, m[1]);
    links++;
    if (r?.bad) problems.push(`sovellus/index.html: ${m[1]} -> ${r.bad}`);
  }
  for (const f of ["manifest.webmanifest", "fonts/cormorant-medium.ttf", "tarot/i-maagikko.webp", "logo-mark.svg"])
    if (!existsSync(path.join(root, "sovellus", f))) problems.push("sovellus/" + f + " puuttuu");
}
for (const f of [
  "rss.xml", "404.html", "blogi/index.html", "tietoa/index.html", "sideerinen-astrologia/index.html", "tietosuoja/index.html", "palaute/index.html", "index.html",
  "en/index.html", "en/about/index.html", "en/sidereal-astrology/index.html", "en/blog/index.html", "en/privacy/index.html", "en/feedback/index.html", "en/rss.xml",
])
  if (!existsSync(path.join(root, f))) problems.push(f + " puuttuu");

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const prod = spawnSync("node", ["scripts/write-blog-index.mjs", "--check-production"], {
  cwd: siteRoot,
  encoding: "utf8",
  env: { ...process.env, SHOW_DRAFTS: "" },
});
if (prod.status !== 0) problems.push((prod.stdout || "") + (prod.stderr || "") || "tuotantokartan tarkistus epäonnistui");
else console.log((prod.stdout || "").trim());

console.log(`Tarkistettu ${htmlFiles.length} HTML-sivua, ${links} sisäistä viittausta.`);
if (problems.length) { console.error("ONGELMIA:\n" + problems.join("\n")); process.exit(1); }
console.log("Kaikki sisäiset linkit ja assetit ovat kunnossa.");
