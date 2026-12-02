// Sivuston julkinen osoite — YKSI paikka. Käytössä vain paikallisissa rakennuksissa.
// GitHubin työnkulku antaa oikean osoitteen itse (SITE_URL, ks. .github/workflows/julkaise.yml),
// ja se vaihtuu automaattisesti, kun Pagesiin asetetaan oma domain (7voimaa.fi). Ks. JULKAISU.md.
export const DEFAULT_SITE = "https://7voimaa.github.io";

// Sovelluksen selainversion (/sovellus/) hakukonetiedot. Sovelluksen index.html syntyy sovelluksen omassa
// buildissa, joten scripts/build-app.mjs lisää nämä siihen rakennuksen jälkeen.
export const APP_SEO = {
  title: "Seitsemän voimaa · Syntymäkartta ja astrologinen syväanalyysi selaimessa",
  description:
    "Laske syntymäkartta ja lue se voimien, merkkien ja huoneiden kautta: astrologia, alkemia, hermetismi, gnostilainen symboliikka ja tarot. Toimii selaimessa ja puhelimessa.",
  author: "Karoliina Peippo",
  authorUrl: "",
};
