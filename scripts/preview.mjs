// Paikallinen esikatselu: palvelee dist-kansiota samassa alipolussa kuin GitHub Pages (SITE_BASE).
// Aja ensin: npm run build:preview   (sisältää luonnokset)  tai  npm run build  (vain julkaistut)
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
let base = process.env.SITE_BASE ?? "/seitsemanvoimaa";
if (!base.startsWith("/")) base = "/" + base;
base = base.replace(/\/+$/, "");
const port = Number(process.env.PORT || 4321);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ttf": "font/ttf", ".woff2": "font/woff2", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain" };

http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, "http://x");
    let p = decodeURIComponent(u.pathname);
    if (base && p === "/") { res.writeHead(302, { Location: base + "/" }); return res.end(); }
    if (base) {
      if (p === base) { res.writeHead(301, { Location: base + "/" }); return res.end(); }
      if (!p.startsWith(base + "/")) throw Object.assign(new Error("ei polun alla"), { code: "ENOENT" });
      p = p.slice(base.length);
    }
    let file = path.join(root, p);
    if (!file.startsWith(root)) throw Object.assign(new Error("kielletty"), { code: "ENOENT" });
    let st = await stat(file).catch(() => null);
    if (st?.isDirectory()) {
      if (!p.endsWith("/")) { res.writeHead(301, { Location: base + p + "/" }); return res.end(); }
      file = path.join(file, "index.html");
      st = await stat(file).catch(() => null);
    }
    if (!st) throw Object.assign(new Error("puuttuu"), { code: "ENOENT" });
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(await readFile(file));
  } catch {
    const nf = await readFile(path.join(root, "404.html")).catch(() => Buffer.from("404"));
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(nf);
  }
}).listen(port, "127.0.0.1", () => console.log(`Esikatselu: http://127.0.0.1:${port}${base}/`));
