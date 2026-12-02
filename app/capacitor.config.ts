import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "fi.seitsemanvoimaa.app",
  appName: "Seitsemän voimaa",
  webDir: "dist",
  android: { allowMixedContent: false },
};

export default config;
