/**
 * Generate the Seitsemän voimaa logo SVG and raster icons.
 * Heptagram ({7/3} and faint {7/2}) with the seven classical planet glyphs
 * in Chaldean order, antique-gold linework, sacred-geometry rings.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = "/workspace/seitseman-voimaa";
const CX = 512;
const CY = 512;

const COLORS = {
  saturn: "#7a78a0",
  jupiter: "#6e7ab8",
  mars: "#b85a4c",
  sun: "#d4af37",
  venus: "#6a9a74",
  mercury: "#c48a4a",
  moon: "#c5bdd4",
};

const CHALDEAN = ["saturn", "jupiter", "mars", "sun", "venus", "mercury", "moon"];

function pts(cx, cy, r, rot = -Math.PI / 2, n = 7) {
  return Array.from({ length: n }, (_, i) => {
    const a = rot + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

function starPath(points, step) {
  const n = points.length;
  let d = `M ${fmt(points[0][0])} ${fmt(points[0][1])}`;
  let i = 0;
  for (let k = 0; k < n; k++) {
    i = (i + step) % n;
    d += ` L ${fmt(points[i][0])} ${fmt(points[i][1])}`;
  }
  return d + " Z";
}

function polyPath(points) {
  return (
    points.map((p, i) => `${i ? "L" : "M"} ${fmt(p[0])} ${fmt(p[1])}`).join(" ") + " Z"
  );
}

function fmt(n) {
  return n.toFixed(2);
}

/** Planet glyphs as stroked (and occasionally filled) shapes in a local -50..50 box. */
function glyphMarkup(id, x, y, size, extraClass = "") {
  const s = size / 100;
  const t = `translate(${fmt(x)} ${fmt(y)}) scale(${s.toFixed(4)})`;
  const sw = 7.2;
  const common = `fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`;
  const color = COLORS[id];
  let inner = "";
  if (id === "sun") {
    inner = `
      <circle cx="0" cy="0" r="28" ${common} stroke="${color}"/>
      <circle cx="0" cy="0" r="8" fill="${color}" stroke="none"/>`;
  } else if (id === "moon") {
    inner = `
      <path d="M 12 -30 A 34 34 0 1 0 12 30 A 26 26 0 1 1 12 -30 Z" fill="${color}" stroke="${color}" stroke-width="2"/>`;
  } else if (id === "mercury") {
    inner = `
      <path d="M -24 -44 Q 0 -20 24 -44" ${common} stroke="${color}"/>
      <path d="M -24 -44 L -20 -36 M 24 -44 L 20 -36" ${common} stroke="${color}"/>
      <circle cx="0" cy="-2" r="18" ${common} stroke="${color}"/>
      <path d="M 0 16 L 0 46 M -16 32 L 16 32" ${common} stroke="${color}"/>`;
  } else if (id === "venus") {
    inner = `
      <circle cx="0" cy="-14" r="22" ${common} stroke="${color}"/>
      <path d="M 0 8 L 0 44 M -16 28 L 16 28" ${common} stroke="${color}"/>`;
  } else if (id === "mars") {
    inner = `
      <circle cx="-8" cy="10" r="22" ${common} stroke="${color}"/>
      <path d="M 8 -6 L 32 -30 M 14 -30 L 32 -30 L 32 -12" ${common} stroke="${color}"/>`;
  } else if (id === "jupiter") {
    inner = `
      <path d="M -30 -2 Q -28 -40 8 -40" ${common} stroke="${color}"/>
      <path d="M 6 -48 L 6 40 M -18 8 L 36 8" ${common} stroke="${color}"/>`;
  } else if (id === "saturn") {
    inner = `
      <path d="M -32 -10 L 12 -10 M -14 -32 L -14 8" ${common} stroke="${color}"/>
      <path d="M 4 -10 Q 6 42 38 32" ${common} stroke="${color}"/>`;
  }
  return `<g class="${extraClass}" transform="${t}">${inner}</g>`;
}

function logoSvg({ background = true, glow = true, wordmark = false, anim = false } = {}) {
  const R_OUTER = 302;
  const R_RING2 = 286;
  const R_STAR = 236;
  const R_HEPT = 236;
  const R_INNER = 92;
  const R_CORE = 28;
  const R_GLYPH = 268;

  const starPts = pts(CX, CY, R_STAR);
  const heptPts = pts(CX, CY, R_HEPT);
  const glyphPts = pts(CX, CY, R_GLYPH);
  const innerStarPts = pts(CX, CY, 70);
  const tickPtsOuter = pts(CX, CY, R_OUTER);
  const tickPtsInner = pts(CX, CY, R_OUTER - 14);

  const d73 = starPath(starPts, 3);
  const d72 = starPath(starPts, 2);
  const dHept = polyPath(heptPts);
  const dInner = starPath(innerStarPts, 3);

  const ticks = tickPtsOuter
    .map((p, i) => {
      const q = tickPtsInner[i];
      return `<line x1="${fmt(p[0])}" y1="${fmt(p[1])}" x2="${fmt(q[0])}" y2="${fmt(q[1])}" stroke="#c4a35a" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>`;
    })
    .join("\n");

  const midTicks = pts(CX, CY, (R_OUTER + R_RING2) / 2, -Math.PI / 2 + Math.PI / 7)
    .map((p) => {
      // short ticks at mid-angles — skip, already have vertex ticks
      return "";
    })
    .join("");

  const glyphs = CHALDEAN.map((id, i) =>
    glyphMarkup(id, glyphPts[i][0], glyphPts[i][1], 46, anim ? `splash-glyph g${i}` : "")
  ).join("\n");

  const bg = background
    ? `
    <rect width="1024" height="1024" fill="#0a0a0c"/>
    <circle cx="512" cy="512" r="500" fill="url(#bgRad)"/>
    `
    : "";

  const word = wordmark
    ? `
    <text x="512" y="980" text-anchor="middle" fill="#c4a35a" font-family="Georgia, 'Times New Roman', serif" font-size="44" letter-spacing="8">SEITSEMÄN VOIMAA</text>
    `
    : "";

  const pathClass73 = anim ? "splash-path gold-glow" : "";
  const circleClass = anim ? "splash-circle" : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" role="img" aria-label="Seitsemän voimaa">
  <defs>
    <radialGradient id="bgRad" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="#1a2744"/>
      <stop offset="42%" stop-color="#10101a"/>
      <stop offset="100%" stop-color="#0a0a0c"/>
    </radialGradient>
    <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8a7340"/>
      <stop offset="35%" stop-color="#e8d48a"/>
      <stop offset="50%" stop-color="#c4a35a"/>
      <stop offset="70%" stop-color="#f3e4b0"/>
      <stop offset="100%" stop-color="#8a7340"/>
    </linearGradient>
    <linearGradient id="goldSoft" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#8a7340"/>
      <stop offset="50%" stop-color="#d4c07a"/>
      <stop offset="100%" stop-color="#c4a35a"/>
    </linearGradient>
    <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3.5" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="glowSoft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  ${bg}
  <!-- faint outer halo -->
  <circle cx="512" cy="512" r="340" fill="none" stroke="#c4a35a" stroke-width="0.6" opacity="0.18"/>
  <circle cx="512" cy="512" r="${R_OUTER}" fill="none" stroke="url(#goldStroke)" stroke-width="1.35" opacity="0.85" class="${circleClass}" filter="${glow ? "url(#glow)" : "none"}"/>
  <circle cx="512" cy="512" r="${R_RING2}" fill="none" stroke="#c4a35a" stroke-width="0.7" opacity="0.45" class="${circleClass}"/>
  ${ticks}
  <!-- faint {7/2} -->
  <path d="${d72}" fill="none" stroke="#c4a35a" stroke-width="0.7" opacity="0.28"/>
  <!-- heptagon -->
  <path d="${dHept}" fill="none" stroke="#c4a35a" stroke-width="0.6" opacity="0.4"/>
  <!-- main {7/3} heptagram, slightly filled -->
  <path d="${d73}" fill="rgba(196,163,90,0.045)" stroke="url(#goldStroke)" stroke-width="2.15" stroke-linejoin="miter" stroke-miterlimit="8" class="${pathClass73}" pathLength="1" filter="${glow ? "url(#glow)" : "none"}"/>
  <circle cx="512" cy="512" r="${R_INNER}" fill="none" stroke="url(#goldSoft)" stroke-width="1.1" opacity="0.75" class="${circleClass}"/>
  <circle cx="512" cy="512" r="78" fill="none" stroke="#c4a35a" stroke-width="0.5" opacity="0.35"/>
  <path d="${dInner}" fill="none" stroke="#e8d48a" stroke-width="0.9" opacity="0.7"/>
  <circle cx="512" cy="512" r="${R_CORE}" fill="none" stroke="url(#goldStroke)" stroke-width="1.2" opacity="0.9"/>
  <circle cx="512" cy="512" r="6.5" fill="#e8d48a" stroke="none" filter="${glow ? "url(#glow)" : "none"}"/>
  ${glyphs}
  ${word}
</svg>`;
}

const outPublic = path.join(ROOT, "public");
const outPreview = path.join(ROOT, "screenshots");
await mkdir(outPublic, { recursive: true });
await mkdir(outPreview, { recursive: true });
await mkdir(path.join(ROOT, "src/assets"), { recursive: true });

const full = logoSvg({ background: true, glow: true, wordmark: false });
const preview = logoSvg({ background: true, glow: true, wordmark: true });
const mark = logoSvg({ background: false, glow: true, wordmark: false });

await writeFile(path.join(outPublic, "logo.svg"), full);
await writeFile(path.join(outPublic, "favicon.svg"), full);
await writeFile(path.join(outPublic, "logo-mark.svg"), mark);
await writeFile(path.join(ROOT, "src/assets/logo-preview.svg"), preview);
await writeFile("/tmp/logo-work/logo-full.svg", full);
await writeFile("/tmp/logo-work/logo-preview.svg", preview);
await writeFile("/tmp/logo-work/logo-mark.svg", mark);

console.log("SVG written");

async function raster(page, svgPath, pngPath, size, bg = null) {
  const svg = await (await import("node:fs/promises")).readFile(svgPath, "utf8");
  const bgCss = bg ? `background:${bg};` : "background:transparent;";
  const html = `<!doctype html><html><head><style>
    html,body{margin:0;${bgCss}width:${size}px;height:${size}px;overflow:hidden;}
    svg{width:${size}px;height:${size}px;display:block;}
  </style></head><body>${svg.replace(/^<\\?xml[^>]*>/, "")}</body></html>`;
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.screenshot({
    path: pngPath,
    type: "png",
    omitBackground: !bg,
    clip: { x: 0, y: 0, width: size, height: size },
  });
}

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();

// Preview (with wordmark) and web icons
await raster(page, "/tmp/logo-work/logo-preview.svg", path.join(outPreview, "00-logo.png"), 1024, "#0a0a0c");
await raster(page, "/tmp/logo-work/logo-full.svg", path.join(outPublic, "icon.png"), 512, "#0a0a0c");
await raster(page, "/tmp/logo-work/logo-full.svg", path.join(outPublic, "icon-192.png"), 192, "#0a0a0c");
await raster(page, "/tmp/logo-work/logo-full.svg", path.join(ROOT, "src/assets/logo-preview.png"), 1024, "#0a0a0c");

// Android adaptive foreground: transparent, 432 and 1080
const res = path.join(ROOT, "android/app/src/main/res");
await raster(page, "/tmp/logo-work/logo-mark.svg", path.join(res, "drawable-nodpi/ic_launcher_foreground.png"), 1080, null);

const densities = {
  "mipmap-mdpi": 48,
  "mipmap-hdpi": 72,
  "mipmap-xhdpi": 96,
  "mipmap-xxhdpi": 144,
  "mipmap-xxxhdpi": 192,
};
for (const [dir, size] of Object.entries(densities)) {
  const folder = path.join(res, dir);
  await raster(page, "/tmp/logo-work/logo-full.svg", path.join(folder, "ic_launcher.png"), size, "#0a0a0c");
  await raster(page, "/tmp/logo-work/logo-full.svg", path.join(folder, "ic_launcher_round.png"), size, "#0a0a0c");
  // legacy foreground (not used by adaptive v26, but keep consistent)
  await raster(page, "/tmp/logo-work/logo-mark.svg", path.join(folder, "ic_launcher_foreground.png"), Math.round(size * (108 / 72)), null);
}

// Native splash screens: dark field + logo. Portrait and landscape approximations.
const splashSpecs = [
  ["drawable/splash.png", 480, 480],
  ["drawable-port-mdpi/splash.png", 320, 480],
  ["drawable-port-hdpi/splash.png", 480, 800],
  ["drawable-port-xhdpi/splash.png", 720, 1280],
  ["drawable-port-xxhdpi/splash.png", 1080, 1920],
  ["drawable-port-xxxhdpi/splash.png", 1440, 2560],
  ["drawable-land-mdpi/splash.png", 480, 320],
  ["drawable-land-hdpi/splash.png", 800, 480],
  ["drawable-land-xhdpi/splash.png", 1280, 720],
  ["drawable-land-xxhdpi/splash.png", 1920, 1080],
  ["drawable-land-xxxhdpi/splash.png", 2560, 1440],
];

const fullSvg = await (await import("node:fs/promises")).readFile("/tmp/logo-work/logo-full.svg", "utf8");
const inner = fullSvg.replace(/^<\?xml[^>]*>/, "");

for (const [rel, w, h] of splashSpecs) {
  const logo = Math.round(Math.min(w, h) * 0.62);
  const html = `<!doctype html><html><head><style>
    html,body{margin:0;background:#0a0a0c;width:${w}px;height:${h}px;overflow:hidden;}
    .wrap{width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;background:
      radial-gradient(ellipse 60% 50% at 50% 46%, #1a2744 0%, #0a0a0c 70%);}
    svg{width:${logo}px;height:${logo}px;display:block;}
  </style></head><body><div class="wrap">${inner}</div></body></html>`;
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.screenshot({
    path: path.join(res, rel),
    type: "png",
    clip: { x: 0, y: 0, width: w, height: h },
  });
  console.log("splash", rel, w, h);
}

await browser.close();
console.log("raster icons written");
