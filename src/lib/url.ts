/** Liittää polun sivuston base-polkuun (toimii sekä /seitsemanvoimaa/ -alipolussa että omalla domainilla). */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const p = path.replace(/^\/+/, "");
  return `${base}/${p}`;
}

/** Julkinen sovelluksen osoite (selainversio). Sovellus on toistaiseksi vain suomeksi. */
export const APP_URL = () => url("sovellus/");
