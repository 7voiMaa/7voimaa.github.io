import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Android (Capacitor) uses the default relative base "./".
// The browser build for the website sets SV_BASE (e.g. "/seitsemanvoimaa/sovellus/") via `npm run build:web`.
const base = process.env.SV_BASE || "./";
const outDir = process.env.SV_OUTDIR || "dist";

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir,
    sourcemap: false,
    assetsInlineLimit: 0,
  },
});
