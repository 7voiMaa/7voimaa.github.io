import { defineConfig } from "astro/config";

// Julkaisuosoite on konfiguroitavissa ympäristömuuttujilla (ks. JULKAISU.md):
//   SITE_URL   esim. https://kayttajanimi.github.io   (oma domain: https://seitsemanvoimaa.fi)
//   SITE_BASE  esim. /seitsemanvoimaa                  (oma domain: /)
const site = process.env.SITE_URL || "https://kayttajanimi.github.io";
let base = process.env.SITE_BASE ?? "/seitsemanvoimaa";
if (!base.startsWith("/")) base = "/" + base;
base = base.replace(/\/+$/, "") || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: "fi",
    locales: ["fi", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
