// Luo jakokuvat (1200x630) public/og-kuva.png ja public/og-kuva-en.png.
//   node scripts/make-og.mjs
// Tulos commitoidaan repoon; skriptiä tarvitaan vain, jos ulkoasua halutaan muuttaa.
import puppeteer from "puppeteer-core";
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const font = (f) => readFileSync(path.join(root, "src/assets/fonts", f)).toString("base64");
const logo = readFileSync(path.join(root, "public/logo-mark.svg")).toString("base64");

const page = (tagline) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: C; src: url(data:font/ttf;base64,${font("cormorant-semibold.ttf")}); font-weight: 600; }
@font-face { font-family: C; src: url(data:font/ttf;base64,${font("cormorant-medium.ttf")}); font-weight: 500; }
@font-face { font-family: S; src: url(data:font/ttf;base64,${font("source-sans-regular.ttf")}); font-weight: 400; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; background: #070707; overflow: hidden; }
.card { position: relative; width: 1200px; height: 630px; overflow: hidden;
  background:
    radial-gradient(ellipse 52% 70% at 24% 50%, rgba(212,162,76,0.26), rgba(184,115,51,0.14) 45%, transparent 72%),
    radial-gradient(ellipse 60% 60% at 100% 110%, rgba(160,82,45,0.20), transparent 70%),
    radial-gradient(ellipse 50% 40% at 90% -10%, rgba(212,162,76,0.10), transparent 70%),
    #070707; }
.rays { position: absolute; inset: -30% -10%; background: conic-gradient(from 200deg at 24% 50%, transparent 0deg, rgba(212,162,76,0.08) 25deg, transparent 55deg, rgba(184,115,51,0.09) 100deg, transparent 135deg, rgba(160,82,45,0.08) 190deg, transparent 230deg, rgba(212,162,76,0.06) 280deg, transparent 320deg);
  mask-image: radial-gradient(ellipse 55% 70% at 24% 50%, #000 5%, transparent 75%); }
.frame { position: absolute; inset: 22px; border: 1px solid rgba(212,162,76,0.30); border-radius: 6px; }
.frame::after { content: ""; position: absolute; inset: 7px; border: 1px solid rgba(212,162,76,0.12); border-radius: 3px; }
.logo { position: absolute; left: 70px; top: 95px; width: 440px; height: 440px; border-radius: 50%; overflow: hidden;
  box-shadow: 0 0 80px 10px rgba(184,115,51,0.30), 0 0 0 1px rgba(212,162,76,0.35); }
.logo img { width: 100%; height: 100%; display: block; transform: scale(1.04); }
.text { position: absolute; left: 600px; right: 70px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; }
h1 { font-family: C, Georgia, serif; font-weight: 600; font-size: 104px; line-height: 1.02; letter-spacing: 0.01em;
  background: linear-gradient(100deg, #d4a24c 0%, #c08a3e 36%, #b87333 72%, #a0522d 100%); -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 18px rgba(184,115,51,0.35)); padding-bottom: 8px; }
.rule { width: 120px; height: 2px; margin: 26px 0 24px; background: linear-gradient(90deg, #d4a24c, rgba(160,82,45,0)); }
p { font-family: C, Georgia, serif; font-weight: 500; font-size: 42px; letter-spacing: 0.06em; color: #e8e2d6; }
small { display: block; margin-top: 30px; font-family: S, sans-serif; font-size: 23px; letter-spacing: 0.04em; color: #a89f90; }
</style></head><body><div class="card"><div class="rays"></div><div class="frame"></div>
<div class="logo"><img src="data:image/svg+xml;base64,${logo}"></div>
<div class="text"><h1>Seitsemän<br>voimaa</h1><div class="rule"></div><p>${tagline[0]}</p><small>${tagline[1]}</small></div></div></body></html>`;

const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome-stable", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
for (const [file, tag] of [
  ["og-kuva.png", ["Astrologinen syväanalyysi", "Planeetat · huoneet · alkemia · hermetismi"]],
  ["og-kuva-en.png", ["Astrological deep analysis", "Planets · houses · alchemy · hermeticism"]],
]) {
  const p = await browser.newPage();
  await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await p.setContent(page(tag), { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, "public", file), type: "png" });
  await p.close();
}
await browser.close();
mkdirSync(path.join(root, "screenshots"), { recursive: true });
copyFileSync(path.join(root, "public/og-kuva.png"), path.join(root, "screenshots/og-kuva.png"));
console.log("og-kuvat valmiit");
