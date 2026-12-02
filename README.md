# Seitsemän voimaa – verkkosivusto

Astro-pohjainen staattinen sivusto: etusivu, Tietoa, blogi (markdown), palaute, tietosuoja ja sovelluksen selainversio polussa `/sovellus/`. Sivut ovat suomeksi (`/`) ja englanniksi (`/en/`).

```
astro.config.mjs            base/site ympäristömuuttujista (SITE_URL, SITE_BASE), i18n
src/lib/site.ts             brändinimi, yhteystiedot ja palautelomakkeen päätepiste
src/lib/i18n.ts             kielet ja reitit (fi / en)
src/lib/copy.ts             sivujen tekstit molemmilla kielillä
src/pages/                  suomenkieliset sivut; src/pages/en/ englanninkieliset
src/content/blog/*.md       blogikirjoitukset, kielikohtaisia (ks. UUSI-BLOGIKIRJOITUS.md)
src/layouts/Base.astro      yhteinen pohja (valikko, kielivalitsin, alatunniste)
src/styles/global.css       ilme: musta pohja, okra–kupari hehku
src/data/tietosuoja-lahde.html   tietosuojaselosteen sisältö (kopio play-release/privacy/tietosuoja.html)
public/                     logo, ikonit, kuvat/ (sovelluskuvat, tarot)
app/                        sovelluksen lähdekoodi (npm run sync-app)
scripts/                    build-app, preview, check, shots, e2e, sync-app
.github/workflows/julkaise.yml   GitHub Pages -julkaisu
JULKAISU.md                 julkaisun vaiheet ja lomakkeen aktivointi
```
