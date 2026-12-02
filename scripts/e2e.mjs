// Käyttäjäpolku: etusivu -> Avaa sovellus, Tietoa, Blogi -> kirjoitus -> sovellus (syvälinkki), kielenvaihto, palaute.
// Edellyttää npm run preview.
import puppeteer from "puppeteer-core";
const base = (process.env.SITE_BASE ?? "/seitsemanvoimaa").replace(/\/+$/, "");
const SITE = `${process.env.ORIGIN || "http://127.0.0.1:4321"}${base}/`;
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome-stable", headless: true, args: ["--no-sandbox"] });
const p = await b.newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
p.on("response", (r) => { if (r.status() >= 400) errs.push(r.status() + " " + r.url()); });
const ok = (c, m) => { console.log((c ? "OK   " : "VIRHE") + " " + m); if (!c) errs.push(m); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await p.goto(SITE, { waitUntil: "networkidle0" });
ok(!!(await p.$(".lang-switch")), "kielivalitsin näkyy etusivulla");
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), p.click("a.btn")]);
ok(p.url().endsWith(base + "/sovellus/"), "Avaa sovellus -> " + p.url());
await p.evaluate(() => sessionStorage.setItem("seitseman-voimaa:splash", "1")); await p.reload({ waitUntil: "networkidle0" });
ok(!!(await p.$(".app-shell")), "sovellus renderöityy");
await p.goto(SITE + "sovellus/#/tarot/kortit", { waitUntil: "networkidle0" }); await wait(800);
ok(await p.evaluate(() => [...document.images].some((i) => i.naturalWidth > 0)), "tarot-kuvat latautuvat alipolussa");
await p.goto(SITE + "sovellus/#/huoneet", { waitUntil: "networkidle0" }); await wait(800);
ok((await p.evaluate(() => document.body.innerText)).includes("Huoneet"), "hash-reititys /#/huoneet");
await p.goto(SITE, { waitUntil: "networkidle0" });
for (const [label, expect] of [["Tietoa", "/tietoa/"], ["Blogi", "/blogi/"], ["Tietosuoja", "/tietosuoja/"]]) {
  const link = await p.evaluateHandle((l) => [...document.querySelectorAll("nav.nav a")].find((a) => a.textContent === l), label);
  await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), link.click()]);
  ok(p.url().endsWith(base + expect), `valikko ${label} -> ${p.url()}`);
}
await p.goto(SITE + "blogi/", { waitUntil: "networkidle0" });
const houseCard = await p.$('a.post-card[href*="huoneet-kaksitoista"]');
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), houseCard.click()]);
ok((await p.title()).startsWith("Huoneet"), "blogikirjoitus avautuu: " + (await p.title()));
const appLink = await p.$('.explore-card a[href*="sovellus"]');
ok(!!appLink, "Tutki omalla kartallasi -kortti on kirjoituksen lopussa");
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), appLink.click()]);
ok(p.url().includes("/sovellus/#/huoneet"), "kirjoituksen linkki vie sovelluksen Huoneet-osioon: " + p.url());
const rss = await (await fetch(SITE + "rss.xml")).text();
ok(rss.includes("<item>") || rss.includes("<channel>"), "RSS-syöte vastaa");

await p.evaluate(() => sessionStorage.setItem("seitseman-voimaa:splash", "1"));
await p.goto(SITE + "sovellus/#/voimat/saturn", { waitUntil: "networkidle0" });
await p.reload({ waitUntil: "networkidle0" });
await wait(800);
const powerText = await p.evaluate(() => document.body.innerText);
ok(powerText.includes("Lue syvemmin") && powerText.includes("Saturnus: ajan ja rakenteen voima"), "Saturnuksen sivulla on Lue syvemmin -linkki luonnosartikkeliin");
await p.evaluate(() => localStorage.removeItem("seitseman-voimaa:v1"));
await p.goto(SITE + "sovellus/#/kartta/planeetta/saturn", { waitUntil: "networkidle0" });
await wait(600);
const need = await p.evaluate(() => document.body.innerText);
ok(need.includes("Saturnus") && need.includes("syntymätiedot"), "karttalinkki ilman profiilia kehottaa syöttämään syntymätiedot");

await p.goto(SITE, { waitUntil: "networkidle0" });
const art = await p.$("footer a.art-link");
const artInfo = art && await p.evaluate((a) => ({ text: a.textContent, href: a.getAttribute("href"), target: a.getAttribute("target"), rel: a.getAttribute("rel") }), art);
ok(!!artInfo && artInfo.text.includes("ZKP ART") && artInfo.target === "_blank" && (artInfo.rel || "").includes("noopener"), "footerssa on taidesivun linkki uuteen välilehteen: " + JSON.stringify(artInfo));

await p.goto(SITE, { waitUntil: "networkidle0" });
const enLink = await p.$('.lang-switch a[data-set-lang="en"]');
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), enLink.click()]);
ok(p.url().endsWith(base + "/en/"), "kielivalitsin EN -> " + p.url());
const enText = await p.evaluate(() => document.body.innerText);
ok(enText.includes("The app is currently in Finnish; English coming."), "englanninkielinen etusivu mainitsee suomenkielisen sovelluksen");
ok(!!(await p.$(".lang-switch")), "kielivalitsin näkyy englanninkielisellä etusivulla");
await p.goto(SITE + "en/feedback/", { waitUntil: "networkidle0" });
ok((await p.title()).includes("Feedback"), "englanninkielinen palaute: " + (await p.title()));
ok(!!(await p.$('form.feedback-form textarea[name="message"]')), "palautelomakkeessa on viestikenttä");
ok(!!(await p.$('form.feedback-form input[name="name"]')), "palautelomakkeessa on nimikenttä");
ok(!!(await p.$('form.feedback-form input[name="email"]')), "palautelomakkeessa on sähköpostikenttä");
ok(!!(await p.$('form.feedback-form input[name="_gotcha"]')), "palautelomakkeessa on honeypot");

await p.evaluate(() => localStorage.removeItem("seitseman-voimaa-site:lang"));
await p.goto(SITE + "palaute/", { waitUntil: "networkidle0" });
ok((await p.title()).includes("Palaute"), "suomenkielinen palaute: " + (await p.title()));
ok(!!(await p.$("form.feedback-form")), "palautelomake renderöityy suomeksi");

await b.close();
console.log(errs.length ? "VIRHEET:\n" + errs.join("\n") : "Ei virheitä.");
process.exitCode = errs.length ? 1 : 0;
