import { defineConfig } from "astro/config";
import { DEFAULT_SITE } from "./site.config.mjs";

// Julkaisuosoite on konfiguroitavissa ympäristömuuttujilla (ks. JULKAISU.md):
//   SITE_URL   esim. https://7voimaa.github.io   (oma domain: https://7voimaa.fi); oletus tiedostosta site.config.mjs
//   SITE_BASE  esim. /seitsemanvoimaa                  (oma domain: /)
const site = process.env.SITE_URL || DEFAULT_SITE;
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
