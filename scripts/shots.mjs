// Kuvakaappaukset headless-Chromella. Edellyttää käynnissä olevaa esikatselua (npm run preview).
//   node scripts/shots.mjs            -> testikuvat kansioon screenshots/
//   node scripts/shots.mjs --app      -> sivuston esittelykuvat sovelluksesta kansioon public/kuvat/ (rakenna sen jälkeen uudelleen)
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let base = process.env.SITE_BASE ?? "/seitsemanvoimaa";
base = base.replace(/\/+$/, "");
const ORIGIN = process.env.ORIGIN || "http://127.0.0.1:4321";
const SITE = `${ORIGIN}${base}/`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const appMode = process.argv.includes("--app");

// Esimerkkiprofiili, vain kuvakaappauksia varten.
const store = {
  profiles: [{ id: "oma", name: "Esimerkkikartta", isOwn: true, date: "1988-06-15", time: "14:30", timeUnknown: false,
    place: { name: "Helsinki", country: "Suomi", lat: 60.1699, lon: 24.9384, tz: "Europe/Helsinki" } }],
  settings: { houseSystem: "whole", activeProfileId: "oma" },
};

const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome-stable", headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"] });
const errors = [];

async function newPage(w, h, dpr = 2) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  page.setDefaultTimeout(20000);
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("CONSOLE " + m.text()); });
  page.on("requestfailed", (r) => errors.push("REQFAIL " + r.url()));
  page.on("response", (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${r.url()}`); });
  return page;
}
async function seedApp(page) {
  await page.goto(`${SITE}sovellus/`, { waitUntil: "networkidle0" });
  await page.evaluate((d) => {
    sessionStorage.setItem("seitseman-voimaa:splash", "1");
    localStorage.setItem("seitseman-voimaa:v1", JSON.stringify(d));
  }, store);
}
async function openApp(page, hash, selector) {
  await page.goto(`${SITE}sovellus/#${hash}`, { waitUntil: "networkidle0" });
  await page.reload({ waitUntil: "networkidle0" });
  if (selector) await page.waitForSelector(selector);
  await wait(1200);
}
async function reveal(page, selector, block = "end") {
  await page.waitForSelector(selector);
  for (let i = 0; i < 4; i++) {
    await page.$eval(selector, (el, b) => el.scrollIntoView({ block: b, inline: "nearest" }), block);
    await wait(500);
  }
}

if (appMode) {
  const out = path.join(root, "public", "kuvat");
  await mkdir(out, { recursive: true });
  const page = await newPage(390, 844, 2);
  await seedApp(page);
  const shot = async (name) => page.screenshot({ path: path.join(out, name), type: "webp", quality: 84 });
  await openApp(page, "/");
  await shot("app-kollektiivi.webp");
  await openApp(page, "/kartta");
  await shot("app-kartta.webp");
  await openApp(page, "/huoneet", ".houses-page");
  await shot("app-huoneet.webp");
  await openApp(page, "/tarot/kortit");
  await shot("app-tarot.webp");
  await openApp(page, "/kammio/sinetti/saturn");
  await shot("app-kammio.webp");
  console.log("Sovelluskuvat tallennettu:", out);
} else {
  const out = path.join(root, "screenshots");
  await mkdir(out, { recursive: true });
  const slug = "huoneet-kaksitoista-todellisuuden-kenttaa";
  const targets = [
    ["etusivu", SITE],
    ["etusivu-en", `${SITE}en/`],
    ["tietoa", `${SITE}tietoa/`],
    ["blogi", `${SITE}blogi/`],
    ["blogikirjoitus", `${SITE}blogi/${slug}/`],
    ["tietosuoja", `${SITE}tietosuoja/`],
    ["palaute", `${SITE}palaute/`],
  ];
  for (const [vp, w, h] of [["mobiili", 390, 844], ["tyopoyta", 1440, 900]]) {
    const page = await newPage(w, h, vp === "mobiili" ? 2 : 1);
    for (const [name, url] of targets) {
      await page.goto(url, { waitUntil: "networkidle0" });
      await wait(400);
      await page.screenshot({ path: path.join(out, `${name}-${vp}.png`), type: "png" });
      if (name === "etusivu" || name === "blogikirjoitus") {
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } window.scrollTo(0, 0); document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
        await wait(1200);
        await page.screenshot({ path: path.join(out, `${name}-${vp}-koko.png`), type: "png", fullPage: true });
      }
    }
    await page.close();
  }
  // Sovellus alipolussa
  const page = await newPage(390, 844, 2);
  await seedApp(page);
  await openApp(page, "/");
  await page.screenshot({ path: path.join(out, "sovellus-kollektiivi-mobiili.png"), type: "png" });
  await openApp(page, "/tarot/kortit");
  await page.screenshot({ path: path.join(out, "sovellus-tarot-mobiili.png"), type: "png" });
  const imgs = await page.evaluate(() => [...document.querySelectorAll("img")].map((i) => [i.src, i.naturalWidth]));
  const bad = imgs.filter(([, w]) => w === 0);
  if (!imgs.length || bad.length) errors.push("Tarot-kuvat eivät latautuneet: " + JSON.stringify(bad));
  const fonts = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family); });
  console.log("Ladatut fontit sovelluksessa:", [...new Set(fonts)].join(", "));
  await openApp(page, "/huoneet", ".houses-page");
  await page.screenshot({ path: path.join(out, "sovellus-huoneet-mobiili.png"), type: "png" });
  const desk = await newPage(1440, 900, 1);
  await seedApp(desk);
  await openApp(desk, "/");
  await desk.screenshot({ path: path.join(out, "sovellus-tyopoyta.png"), type: "png" });

  const blog = await newPage(390, 844, 2);
  await blog.goto(`${SITE}blogi/${slug}/`, { waitUntil: "networkidle0" });
  await reveal(blog, ".explore-card", "center");
  await blog.screenshot({ path: path.join(out, "linkki-blogi-sovellus.png"), type: "png" });

  const foot = await newPage(390, 844, 2);
  await foot.goto(SITE, { waitUntil: "networkidle0" });
  await reveal(foot, "footer.site-footer", "end");
  await foot.screenshot({ path: path.join(out, "footer-mobiili.png"), type: "png" });
  const footDesk = await newPage(1440, 900, 1);
  await footDesk.goto(SITE, { waitUntil: "networkidle0" });
  await reveal(footDesk, "footer.site-footer", "end");
  await footDesk.screenshot({ path: path.join(out, "footer-tyopoyta.png"), type: "png" });

  const deeper = await newPage(390, 844, 2);
  await seedApp(deeper);
  await openApp(deeper, "/voimat/saturn", ".blog-deeper");
  await reveal(deeper, ".blog-deeper", "center");
  const hasLink = await deeper.evaluate(() => document.body.innerText.includes("Lue syvemmin"));
  if (!hasLink) errors.push("Saturnuksen sivulta puuttuu Lue syvemmin -linkki");
  await deeper.screenshot({ path: path.join(out, "linkki-sovellus-blogi.png"), type: "png" });

  console.log("Testikuvat tallennettu:", out);
}
await browser.close();
if (errors.length) { console.error("VIRHEET:\n" + [...new Set(errors)].join("\n")); process.exitCode = 1; } else console.log("Ei JS-/latausvirheitä.");
