/** Resolve a public-folder path ("/tarot/x.webp") against Vite's base, so it works under a sub-path. */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "./";
  return base.replace(/\/?$/, "/") + path.replace(/^\//, "");
}
