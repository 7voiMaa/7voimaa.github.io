# Julkaisu GitHub Pagesiin

Sivusto on staattinen: etusivu, Tietoa, blogi, palaute, tietosuoja ja sovelluksen selainversio (`/sovellus/`) samassa paikassa. Suomenkieliset sivut ovat juuressa, englanninkieliset polussa `/en/`.
Julkaisu on ilmainen.

## Nykyinen julkaisu

Sivusto on julkaistu GitHub Pagesiin käyttäjäsivuna:

- Repo: https://github.com/7voiMaa/7voimaa.github.io (julkinen, haara `main`)
- Sivusto: https://7voimaa.github.io/ (juuressa, ei alipolkua)
- Sovellus: https://7voimaa.github.io/sovellus/
- Tietosuojaseloste (Google Playhin): https://7voimaa.github.io/tietosuoja/
- Englanti: https://7voimaa.github.io/en/

Pages: Settings → Pages → Source = **GitHub Actions**. Työnkulku `.github/workflows/julkaise.yml` ajautuu jokaisesta pushista `main`-haaraan (n. 1–2 min).
Osoite ja alipolku haetaan automaattisesti (`actions/configure-pages`), joten mitään ei tarvitse muuttaa koodiin.
Salaisuudet (keystoret, `.env`, APK/AAB) on estetty `.gitignore`:lla eivätkä ne kuulu repoon.

Päivitys: muokkaa tiedostoja, `git add -A && git commit -m "..." && git push`.

## Palautelomakkeen aktivointi (Formward)

Lomake on valmiina sivuilla (`/palaute/` ja `/en/feedback/`), mutta viestit eivät lähde perille ennen kuin päätepiste on vaihdettu.

Valitsin Formwardin, koska se on ilmainen pienelle liikenteelle (50 lähetystä kuukaudessa), toimii staattisella sivulla ilman omaa palvelinta, ja säilyttää lähetykset EU:ssa (palvelimet Ruotsissa, DPA jokaisella tilillä). Vertailussa Web3Formsilla on suurempi ilmainen kiintiö (250/kk), mutta palvelimet ovat Yhdysvalloissa; Formspreen ilmaisessa tilissä on 50 lähetystä ja tietoja käsitellään Yhdysvalloissa.

Näin aktivoit lomakkeen:

1. Luo ilmainen tili osoitteessa https://formward.eu sillä sähköpostilla, jota luet.
2. Luo uusi lomake (New form) ja aseta ilmoitussähköposti. Vahvista osoite, jos Formward sitä pyytää.
3. Hyväksy tietojenkäsittelysopimus (DPA) Formwardin hallintanäkymässä.
4. Kopioi lomakkeen päätepiste, muotoa `https://forms.formward.eu/f/<formId>`.
5. Korvaa tiedostossa `src/lib/site.ts` kentän `formConfig.endpoint` arvo `https://forms.formward.eu/f/YOUR_FORM_ID` tällä osoitteella.
6. Julkaise sivusto uudelleen. Kokeile lähettää testi viesti palautesivulta.

Brändinimi vaihdetaan myöhemmin vain tiedostosta `src/lib/site.ts` (`brand.name`). Älä vaihda sitä vielä.

## Luonnokset

Kirjoitukset, joissa on frontmatterissa `draft: true`, **eivät tule julkiseen sivustoon**. Julkaise poistamalla se rivi
(tai vaihtamalla `draft: false`). Ensimmäinen esimerkkikirjoitus on luonnos, kunnes se hyväksytään.

## Oma domain myöhemmin (7voimaa.fi)

1. Varaa `7voimaa.fi` (esim. Zoner, Louhi, Domainkeskus).
2. Nimipalveluun (DNS):
   - neljä A-tietuetta apex-nimelle (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - valinnaisesti AAAA-tietueet IPv6:lle: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` → CNAME `7voimaa.github.io`
3. Repo → Settings → Pages → *Custom domain*: `7voimaa.fi` (tai `gh api -X PUT repos/7voiMaa/7voimaa.github.io/pages -f cname=7voimaa.fi`). GitHub luo samalla CNAME-tiedoston julkaisuun. Halutessasi lisää tiedosto `public/CNAME` (sisältö `7voimaa.fi`), jotta se säilyy jokaisessa julkaisussa.
4. Kun DNS on päivittynyt, ota *Enforce HTTPS* käyttöön.
5. Työnkulku huomaa oman domainin ja rakentaa sivuston juurelle (`/`). Sovellus löytyy silloin osoitteesta `https://7voimaa.fi/sovellus/`.
6. **Vaihda APK:n "Lue syvemmin" -linkkien alkuperä.** Selainversio käyttää suhteellisia linkkejä ja toimii sellaisenaan. APK:ssa alkuperä on nyt `https://7voimaa.github.io`. Vaihda se kahdessa paikassa:
   - `scripts/write-blog-index.mjs`: oletusarvo `APK_SITE_ORIGIN` (tai aseta ympäristömuuttuja `APK_SITE_ORIGIN=https://7voimaa.fi` sivuston buildissa)
   - `app/src/lib/siteConfig.ts`: oletusarvo `origin` (tai `VITE_PUBLIC_SITE_ORIGIN=https://7voimaa.fi` sovelluksen buildissa)
   Rakenna sitten uusi APK/AAB (`npm run build` sovelluskansiossa) ja päivitä se Play Consoleen.
7. Päivitä tietosuojaselosteen osoite Play Consoleen uuteen osoitteeseen.

## Hakukoneet (SEO)

Mitä sivustolla on valmiina: otsikko ja kuvaus jokaisella sivulla, canonical, hreflang (fi/en/x-default), Open Graph ja Twitter-kortti (`summary_large_image`) 1200×630 jakokuvalla, `robots.txt`, `sitemap.xml` (julkiset sivut kielipareineen + julkaistut kirjoitukset; ei luonnoksia eikä 404-sivua), noindex luonnoksille ja 404:lle sekä JSON-LD (etusivulla WebSite + Organization + Person, sovelluksella WebApplication, kirjoituksilla BlogPosting). Kirjoitukset saavat lisäksi `og:type=article` ja `article:published_time`.

`npm run check` ajaa myös `scripts/check-seo.mjs`:n: yksi h1 per sivu, alt-tekstit, lang, kuvausten pituus, JSON-LD:n jäsentyminen, sivukartan ja robots.txt:n oikeellisuus sekä jakokuvan koko.

**Sivuston osoite on yksi asetus.** GitHubin työnkulku hakee osoitteen Pagesilta (`SITE_URL`), joten kun Pagesiin asetetaan oma domain (`7voimaa.fi`, ks. yllä), sivukartta, canonical-osoitteet, jakokuvien osoitteet ja JSON-LD vaihtuvat itsestään seuraavassa julkaisussa. Paikallisten rakennusten oletus on `DEFAULT_SITE` tiedostossa `site.config.mjs` (nyt `https://7voimaa.github.io`); vaihda se vasta, jos haluat sen myös paikalliseen rakennukseen.

**Domainin vaihdon jälkeen:** lisää uusi sivusto (`https://7voimaa.fi`) Search Consoleen ja Bingiin erikseen ja lähetä sivukartta uudelleen. Vanhan osoitteen (`7voimaa.github.io`) GitHub ohjaa uuteen automaattisesti (301), kun oma domain on asetettu.

### Jakokuvan päivitys

Kuvat ovat `public/og-kuva.png` (suomi) ja `public/og-kuva-en.png` (englanti). Ne luodaan skriptillä `node scripts/make-og.mjs` (tarvitsee Chromen). Skripti on ainoa paikka, jossa kuvan tekstit ja värit ovat; aja se uudelleen, jos tagline tai ulkoasu muuttuu.

### Search Console -vahvistus (Google)

1. Avaa https://search.google.com/search-console ja valitse *Lisää resurssi* → **URL-etuliite** → `https://7voimaa.github.io/` (domainin vaihdon jälkeen `https://7voimaa.fi/`).
2. Valitse vahvistustavaksi **HTML-tunniste**. Google näyttää rivin `<meta name="google-site-verification" content="KOODI" />`. Kopioi vain `KOODI`.
3. Liitä koodi tiedostoon `src/lib/site.ts`: `searchVerification.google` (tyhjä merkkijono = tagia ei tulosteta). Vaihtoehtoisesti aseta työnkulun ympäristömuuttuja `GOOGLE_SITE_VERIFICATION`.
4. Julkaise (push `main`-haaraan), odota työnkulun valmistumista ja paina Search Consolessa *Vahvista*.
5. Valikosta *Sivukartat* → lisää `sitemap.xml` ja *Lähetä*. Etusivun voi pyytää indeksoitavaksi kohdasta *URL-tarkistus* → *Pyydä indeksointia*.

### Bing Webmaster Tools

1. Avaa https://www.bing.com/webmasters ja kirjaudu. Valitse *Lisää sivusto*.
2. Helpoin tapa: **Tuo Google Search Consolesta**, jolloin vahvistusta ei tarvita.
3. Muuten valitse vahvistustavaksi **HTML-metatunniste**, kopioi `content`-arvo ja liitä se kohtaan `searchVerification.bing` (`src/lib/site.ts`, tai `BING_SITE_VERIFICATION`). Julkaise ja vahvista.
4. Lähetä sivukartta `https://7voimaa.github.io/sitemap.xml` (oman domainin jälkeen uusi osoite).

Indeksoituminen kestää tavallisesti muutamasta päivästä pariin viikkoon. Uusi sivusto nousee hauissa vasta, kun siihen on linkkejä muualta: lisää osoite taidesivulle (Google Sites), Instagramiin ja mahdollisiin profiileihin.

## Paikallinen rakennus ja esikatselu

```bash
npm ci                    # kerran
npm run build:preview     # sivusto (luonnokset mukana) + sovelluksen selainversio -> dist/
npm run preview           # http://127.0.0.1:4321/seitsemanvoimaa/ (tai SITE_BASE=/ ja osoite http://127.0.0.1:4321/)
npm run check             # linkit, assetit, kielirajoitteet ja hakukonetarkistus (SEO)
npm run shots             # kuvakaappaukset kansioon screenshots/ (esikatselun ollessa käynnissä)
npm run e2e               # käyttäjäpolun testi (esikatselun ollessa käynnissä)
npm run build             # julkinen versio ilman luonnoksia (sama, jonka GitHub rakentaa)
```

Toisella osoitteella rakennus: `SITE_URL=https://seitsemanvoimaa.fi SITE_BASE=/ npm run build` (esikatselu/tarkistus samalla `SITE_BASE`-arvolla).

## Sovelluksen päivittäminen sivustolle

Sovelluksen lähdekoodi on kopioituna kansiossa `app/`. Kun sovellukseen tulee uusi versio, aja:

```bash
npm run sync-app          # kopioi /workspace/seitseman-voimaa -> app/ (ilman Androidia ja APK-tiedostoja)
```

ja vie muutokset repoon. Selainversio rakennetaan polkuun `/sovellus/` ympäristömuuttujilla `SV_BASE` ja `SV_OUTDIR`;
Androidin oma build (`npm run build` sovelluskansiossa) käyttää edelleen oletuksenaan suhteellista polkua `./` eikä muutu.

## Huomioita

- Selainversio tallentaa syntymätiedot vain käyttäjän selaimeen (localStorage). Sivusto ei käytä evästeitä. Käyntitilastot kerätään nimettömästi GoatCounter-palvelulla, eikä henkilötietoja tai IP-osoitteita tallenneta. Kielivalinta tallentuu samoin paikallisesti, eikä sitä lähetetä minnekään.
- Sähköpostiosoitetta ei näytetä sivustolla. Tietosuojaselosteen yhteydenotot ohjataan palautelomakkeeseen (`{{FEEDBACK_URL}}`). Lomake näyttää toistaiseksi ilmoituksen, että palautelaatikko avataan pian.
- Selainversion voi lisätä puhelimen kotinäytölle (PWA-manifesti mukana, ei offline-välimuistia).
