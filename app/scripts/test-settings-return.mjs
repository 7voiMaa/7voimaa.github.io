// Testaa, että asetukset palauttavat lähtösivulle tallennuksen jälkeen
// ja että syntymätiedot säilyvät myös selaimen takaisin-painikkeella.
// Käyttö:
//   APP_URL=http://127.0.0.1:4173/ OUT=.../screenshots/web node scripts/test-settings-return.mjs
//   APP_URL=http://127.0.0.1:4321/sovellus/ SITE_URL=http://127.0.0.1:4321/ OUT=.../screenshots/site node scripts/test-settings-return.mjs
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const APP = (process.env.APP_URL || "http://127.0.0.1:4173/").replace(/\/?$/, "/");
const SITE = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/?$/, "/") : null;
const out = process.env.OUT || path.resolve("screenshots/settings-return");
await mkdir(out, { recursive: true });

const DATE = "1988-06-15";
const TIME = "14:30";
const PLACE = "Helsinki";
const errs = [];
const ok = (c, m) => {
  console.log((c ? "OK   " : "VIRHE") + " " + m);
  if (!c) errs.push(m);
};

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
page.setDefaultTimeout(25000);
page.on("pageerror", (e) => {
  errs.push("PAGEERROR " + e.message);
  console.error("PAGEERROR", e.message);
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = async (name) => {
  const file = path.join(out, name);
  await page.screenshot({ path: file, type: "png" });
  return file;
};
const text = () => page.evaluate(() => document.body.innerText);
const hashOf = () => page.evaluate(() => location.hash);
const stored = () =>
  page.evaluate(() => {
    try {
      const raw = localStorage.getItem("seitseman-voimaa:v1");
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s.profiles?.find((p) => p.id === "oma") ?? null;
    } catch {
      return null;
    }
  });

async function skipSplashAndClear(url) {
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    sessionStorage.setItem("seitseman-voimaa:splash", "1");
    localStorage.removeItem("seitseman-voimaa:v1");
  });
  await page.reload({ waitUntil: "networkidle0" });
  await wait(400);
  const splash = await page.$(".splash");
  if (splash) {
    await splash.click();
    await wait(400);
  }
}

async function fillBirth({ date = DATE, time = TIME, place = PLACE, includeTime = true, includePlace = true } = {}) {
  await page.waitForSelector('input[type="date"]');
  await page.$eval(
    'input[type="date"]',
    (el, v) => {
      const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
      desc.set.call(el, v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    },
    date,
  );
  if (includeTime) {
    const timeInput = await page.$('input[type="time"]');
    if (timeInput) {
      await page.$eval(
        'input[type="time"]',
        (el, v) => {
          const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
          desc.set.call(el, v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        },
        time,
      );
    }
  }
  if (includePlace) {
    const search = await page.$('input[type="search"]');
    ok(!!search, "paikkahaku näkyy");
    await search.click({ clickCount: 3 });
    await search.type(place, { delay: 30 });
    await page.waitForFunction(
      (name) => [...document.querySelectorAll(".search-list li")].some((li) => li.textContent.includes(name)),
      { timeout: 8000 },
      place,
    );
    await page.evaluate((name) => {
      const li = [...document.querySelectorAll(".search-list li")].find((el) => el.textContent.includes(name));
      li?.click();
    }, place);
    await wait(200);
  }
}

async function openSettingsFrom(startHash, via) {
  await page.goto(APP + startHash, { waitUntil: "networkidle0" });
  await wait(500);
  if (via === "cta") {
    const clicked = await page.evaluate(() => {
      const btn = [...document.querySelectorAll("button")].find((b) =>
        /Avaa asetukset|Syötä syntymätiedot|Lisää syntymätiedot/i.test(b.textContent || ""),
      );
      if (!btn) return false;
      btn.click();
      return (btn.textContent || "").trim();
    });
    ok(!!clicked, `CTA asetuksiin (${startHash}): ${clicked || "ei löytynyt"}`);
  } else if (via === "gear") {
    await page.click('button.icon-btn[aria-label="Asetukset"]');
  }
  await wait(500);
}

// --- 1. Huoneet, tallennus palauttaa ja laskee huoneet ---
await skipSplashAndClear(APP + "#/huoneet");
ok((await text()).includes("Täytä syntymätiedot"), "Huoneet pyytää syntymätietoja ilman profiilia");
await shot("01-huoneet-ilman-profiilia.png");
await openSettingsFrom("#/huoneet", "cta");
const hashAfterOpen = await hashOf();
ok(
  hashAfterOpen.startsWith("#/asetukset") && hashAfterOpen.includes("seuraava"),
  "Huoneet-CTA vie asetuksiin seuraava-parametrilla: " + hashAfterOpen,
);
ok(/seuraava=%2Fhuoneet|seuraava=\/huoneet/.test(hashAfterOpen), "seuraava osoittaa /huoneet: " + hashAfterOpen);
await shot("02-huoneet-asetukset.png");
await fillBirth();
await shot("03-huoneet-lomake-taytettu.png");
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Tallenna");
  btn?.click();
});
await wait(800);
const afterSaveHash = await hashOf();
const afterSaveText = await text();
ok(afterSaveHash === "#/huoneet" || afterSaveHash.startsWith("#/huoneet"), "Tallennus palauttaa Huoneisiin: " + afterSaveHash);
ok(!afterSaveText.includes("Täytä syntymätiedot"), "Syntymätietokehotetta ei enää näy");
const houseSums = await page.$$eval(".house-sum", (els) => els.length);
ok(houseSums === 12, "Huoneet on laskettu kartalle (yhteenvedot: " + houseSums + ")");
const saved1 = await stored();
ok(saved1?.date === DATE, "Tallennettu päivä: " + (saved1?.date || "puuttuu"));
ok(saved1?.time === TIME, "Tallennettu aika: " + (saved1?.time || "puuttuu"));
ok(saved1?.place?.name?.includes(PLACE), "Tallennettu paikka: " + (saved1?.place?.name || "puuttuu"));
await shot("04-huoneet-tallennuksen-jalkeen.png");

// --- 2. Huoneet, takaisin-painike säilyttää päivän (myös osittaisen) ---
await skipSplashAndClear(APP + "#/huoneet");
await openSettingsFrom("#/huoneet", "gear");
const gearHash = await hashOf();
ok(
  gearHash.startsWith("#/asetukset") && /seuraava=/.test(gearHash),
  "Hammasratas Huoneista vie seuraava-parametrilla: " + gearHash,
);
await fillBirth({ includeTime: false, includePlace: false });
await wait(200);
const mid = await stored();
ok(mid?.date === DATE, "Päivä automaattitallennettu jo ennen takaisin-painiketta: " + (mid?.date || "puuttuu"));
await shot("05-huoneet-vain-paiva-ennen-takaisin.png");
await page.goBack();
await wait(600);
ok((await hashOf()).startsWith("#/huoneet"), "Takaisin palautti Huoneisiin: " + (await hashOf()));
const afterBack = await stored();
ok(afterBack?.date === DATE, "Takaisin-painike säilytti päivän: " + (afterBack?.date || "puuttuu"));
await openSettingsFrom("#/huoneet", "gear");
const dateVal = await page.$eval('input[type="date"]', (el) => el.value);
ok(dateVal === DATE, "Päivä näkyy lomakkeella paluun jälkeen: " + dateVal);
await shot("06-huoneet-takaisin-paiva-sailytetty.png");

// --- 3. Kartta, tallennus palauttaa ja näyttää kartan ---
await skipSplashAndClear(APP + "#/kartta");
ok(/syntymätiedot/i.test(await text()), "Kartta pyytää syntymätietoja ilman profiilia");
await shot("07-kartta-ilman-profiilia.png");
await openSettingsFrom("#/kartta", "cta");
const karttaHash = await hashOf();
ok(
  karttaHash.startsWith("#/asetukset") && /seuraava=/.test(karttaHash),
  "Kartta-CTA vie asetuksiin seuraava-parametrilla: " + karttaHash,
);
await fillBirth();
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Tallenna");
  btn?.click();
});
await wait(800);
const karttaAfter = await hashOf();
const karttaText = await text();
ok(karttaAfter === "#/kartta" || karttaAfter.startsWith("#/kartta"), "Tallennus palauttaa Karttaan: " + karttaAfter);
ok(!/Lisää syntymätiedot|Syötä syntymätiedot/.test(karttaText) || /sijainnit|aspekt/i.test(karttaText), "Kartta on laskettu");
await shot("08-kartta-tallennuksen-jalkeen.png");

// --- 4. Kartta, takaisin säilyttää päivän ---
await skipSplashAndClear(APP + "#/kartta");
await openSettingsFrom("#/kartta", "cta");
await fillBirth();
await page.goBack();
await wait(600);
const karttaBack = await stored();
ok(karttaBack?.date === DATE, "Kartalta takaisin säilytti päivän: " + (karttaBack?.date || "puuttuu"));
ok(karttaBack?.place?.name?.includes(PLACE), "Kartalta takaisin säilytti paikan");
await shot("09-kartta-takaisin-sailytetty.png");

// --- 5. Syvälinkki planeettaan (blogin 'Lue syvemmin' / Tutki omalla kartallasi) ---
await skipSplashAndClear(APP + "#/kartta/planeetta/mars");
ok(/Mars/i.test(await text()), "Planeettalinkki ilman profiilia mainitsee Marsin");
await shot("10-blogi-mars-ilman-profiilia.png");
await openSettingsFrom("#/kartta/planeetta/mars", "cta");
const marsHash = await hashOf();
ok(
  marsHash.startsWith("#/asetukset") && /seuraava=/.test(marsHash) && /kartta|planeetta|mars/i.test(decodeURIComponent(marsHash)),
  "Mars-linkki vie asetuksiin paluulla planeettasivulle: " + marsHash,
);
await fillBirth();
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Tallenna");
  btn?.click();
});
await wait(800);
const marsAfter = await hashOf();
ok(
  marsAfter === "#/kartta/planeetta/mars",
  "Tallennus palauttaa Mars-sivulle: " + marsAfter,
);
await shot("11-blogi-mars-tallennuksen-jalkeen.png");

// --- 6. Syvälinkki huoneeseen 8 ---
await skipSplashAndClear(APP + "#/huoneet/8");
await openSettingsFrom("#/huoneet/8", "cta");
const h8Hash = await hashOf();
ok(
  h8Hash.startsWith("#/asetukset") && /huoneet/.test(decodeURIComponent(h8Hash)),
  "Huone 8 vie asetuksiin paluulla /huoneet/8: " + h8Hash,
);
await fillBirth();
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Tallenna");
  btn?.click();
});
await wait(800);
const h8After = await hashOf();
ok(h8After === "#/huoneet/8" || h8After.startsWith("#/huoneet/8"), "Tallennus palauttaa huoneeseen 8: " + h8After);
ok(!(await text()).includes("Täytä syntymätiedot"), "Huone 8: kartta näkyy paluun jälkeen");
await shot("12-blogi-huone-8-tallennuksen-jalkeen.png");

// --- 7. Blogisivun Tutki omalla kartallasi -linkki, jos SITE_URL on annettu ---
if (SITE) {
  await page.evaluate(() => {
    sessionStorage.setItem("seitseman-voimaa:splash", "1");
    localStorage.removeItem("seitseman-voimaa:v1");
  });
  const blogUrl = SITE + "blogi/voima-tapa-ja-kentta-miten-astrologista-karttaa-luetaan/";
  await page.goto(blogUrl, { waitUntil: "networkidle0" });
  await wait(400);
  const explore = await page.$('.explore-card a[href*="sovellus"]');
  ok(!!explore, "Blogikirjoituksessa on Tutki omalla kartallasi -linkki");
  await shot("13-blogi-tutki-kartallasi.png");
  if (explore) {
    const href = await page.evaluate((a) => a.getAttribute("href"), explore);
    ok(/sovellus\/#\/(kartta|huoneet)/.test(href || ""), "Blogilinkki vie sovelluksen aiheeseen: " + href);
    await Promise.all([page.waitForNavigation({ waitUntil: "networkidle0" }), explore.click()]);
    await wait(600);
    const splash = await page.$(".splash");
    if (splash) {
      await splash.click();
      await wait(400);
    }
    await shot("14-blogi-linkki-sovelluksessa.png");
    const landed = await hashOf();
    ok(/#\/(kartta|huoneet)/.test(landed), "Blogilinkki avasi sovelluksen aihesivun: " + landed);
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll("button")].find((b) =>
        /Avaa asetukset|Syötä syntymätiedot|Lisää syntymätiedot/i.test(b.textContent || ""),
      );
      btn?.click();
    });
    await wait(500);
    const fromBlog = await hashOf();
    ok(
      fromBlog.startsWith("#/asetukset") && /seuraava=/.test(fromBlog),
      "Blogilinkiltä asetuksiin seuraava-parametrilla: " + fromBlog,
    );
    await fillBirth();
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Tallenna");
      btn?.click();
    });
    await wait(800);
    const backFromBlog = await hashOf();
    ok(/#\/(kartta|huoneet)/.test(backFromBlog), "Tallennus palauttaa blogin aihesivulle: " + backFromBlog);
    await shot("15-blogi-paluu-aiheeseen.png");
  }
}

await browser.close();
console.log(errs.length ? "VIRHEET:\n" + errs.join("\n") : "Ei virheitä.");
console.log("Kuvakaappaukset: " + out);
process.exitCode = errs.length ? 1 : 0;
