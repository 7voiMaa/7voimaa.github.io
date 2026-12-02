// Rakentaa sovelluksen selainversion polulle <base>/sovellus/ ja kopioi sen sivuston dist-kansioon.
// Ei kosketa Androidin buildia: ympäristömuuttujat SV_BASE ja SV_OUTDIR vaikuttavat vain tähän ajoon.
import { spawnSync } from "node:child_process";
import { rmSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
console.log("Sovellus valmis.");
