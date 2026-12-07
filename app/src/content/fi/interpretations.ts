import type { SignName, PlanetId } from "../../lib/signs";

export const SIGN_TEXT: Record<SignName, { element: string; modality: string; body: string }> = {
  Oinas: {
    element: "tuli",
    modality: "kardinaali",
    body: "Oinas aloittaa trooppisen vuoden kevättasauksesta. Se on Marsin päiväkotimerkki. Kysymys on lähdöstä, kynnyksestä ja suunnasta — ei pelkästä \"tarmosta\".",
  },
  Härkä: {
    element: "maa",
    modality: "kiinteä",
    body: "Härkä on Venuksen yökotimerkki ja Kuun ylennysmerkki. Se kysyy arvosta, kestosta ja siitä, mikä tulee ruumiiksi.",
  },
  Kaksoset: {
    element: "ilma",
    modality: "muuttuva",
    body: "Kaksoset ovat Merkuriuksen päiväkotimerkki. Kieli, jako, polut ja kaksinkertainen katse — ei pelkkä puheliaisuus.",
  },
  Rapu: {
    element: "vesi",
    modality: "kardinaali",
    body: "Rapu on Kuun ainoa kotimerkki ja Jupiterin ylennysmerkki. Thema Mundin kuunpuoleinen keskus. Suoja, muisti, alkuunpano vedessä.",
  },
  Leijona: {
    element: "tuli",
    modality: "kiinteä",
    body: "Leijona on Auringon ainoa kotimerkki, Thema Mundin aurinkopuolinen keskus. Näkyvyys, sydän ja se, mitä ei voi delegoida.",
  },
  Neitsyt: {
    element: "maa",
    modality: "muuttuva",
    body: "Neitsyt on Merkuriuksen yökotimerkki ja sen ylennysmerkki perinteessä. Erottelu, palvelu, tarkkuus, ruumiin järjestys.",
  },
  Vaaka: {
    element: "ilma",
    modality: "kardinaali",
    body: "Vaaka on Venuksen päiväkotimerkki ja Saturnuksen ylennysmerkki. Suhde, mitta, oikeuden kuva — ei vain diplomaattisuus.",
  },
  Skorpioni: {
    element: "vesi",
    modality: "kiinteä",
    body: "Skorpioni on Marsin yökotimerkki. Pluto liittyy merkin syvyyteen.",
  },
  Jousimies: {
    element: "tuli",
    modality: "muuttuva",
    body: "Jousimies on Jupiterin päiväkotimerkki. Suunta kohti merkitystä, matka, oppi — ja vaara julistaa kartta maailmaksi.",
  },
  Kauris: {
    element: "maa",
    modality: "kardinaali",
    body: "Kauris on Saturnuksen päiväkotimerkki ja Marsin ylennysmerkki. Aika, kynnys, rakenne, joka nousee hitaasti.",
  },
  Vesimies: {
    element: "ilma",
    modality: "kiinteä",
    body: "Vesimies on Saturnuksen yökotimerkki. Uranus liittyy merkin äkilliseen heräämiseen.",
  },
  Kalat: {
    element: "vesi",
    modality: "muuttuva",
    body: "Kalat ovat Jupiterin yökotimerkki ja Venuksen ylennysmerkki. Raja, joka vuotaa; myötätunto ja katoaminen asuvat lähellä toisiaan.",
  },
};

export const HOUSE_TEXT: Record<number, { title: string; body: string }> = {
  1: { title: "1. huone", body: "Nousun huone: tapa astua näkyviin, ruumiin ja elämän reuna. Ilman kellonaikaa tätä ei lasketa." },
  2: { title: "2. huone", body: "Resurssit, omistaminen, ääni joka tulee varannosta. Ei vain raha." },
  3: { title: "3. huone", body: "Läheiset polut, sisarukset, lyhyt viesti, naapuriston mieli." },
  4: { title: "4. huone", body: "Perusta, suku, koti, se mikä on merenpohjan puolella (IC)." },
  5: { title: "5. huone", body: "Luominen, leikki, riski, se mikä syntyy ilosta — ei vain \"lapset\"." },
  6: { title: "6. huone", body: "Työ, huolto, ruumiin rytmi, palvelus, arjen taito." },
  7: { title: "7. huone", body: "Toinen, sopimus, vastapuoli, laskeva merkki (Desc)." },
  8: { title: "8. huone", body: "Yhteinen, kätketty, kriisi, toisen varanto, muutos joka ei ole enää yksityistä." },
  9: { title: "9. huone", body: "Merkitys, matka, oppi, laki, se mikä avaa horisontin." },
  10: { title: "10. huone", body: "Keskitaivas (MC): näkyvä tehtävä, asema, teko maailmassa." },
  11: { title: "11. huone", body: "Yhteisö, liittolaiset, toivo, verkosto joka ei ole vielä koti." },
  12: { title: "12. huone", body: "Kätketty, vetäytyminen, raja-alue, se mikä edeltää nousua." },
};

export const ASPECT_TEXT: Record<string, string> = {
  conjunction: "Konjunktio yhdistää kaksi voimaa samaan paikkaan. Ne eivät ole \"sama asia\", mutta toimivat samassa kentässä.",
  sextile: "Sekstiili (60°) on perinteinen mahdollisuuden ja yhteistyön kulma — silta, joka vaatii käyttöä.",
  square: "Neliö (90°) on kitka ja työ. Se ei ole rangaistus, vaan paikka jossa voimat eivät voi sivuuttaa toisiaan.",
  trine: "Kolmio (120°) on sujuvuus ja sama elementti. Sujuvuus voi myös jättää tiedostamatta.",
  opposition: "Oppositio (180°) on akseli ja kohtaaminen. Toinen näkyy toisen kautta, ei välttämättä vihollisena.",
};

export const ELEMENT_TEXT: Record<string, string> = {
  tuli: "Tuli: suunta, näkyvyys, alku. Oinas, Leijona, Jousimies.",
  maa: "Maa: kestävyys, ruumis, muoto. Härkä, Neitsyt, Kauris.",
  ilma: "Ilma: suhde, ajatus, välitys. Kaksoset, Vaaka, Vesimies.",
  vesi: "Vesi: muisti, sidos, syvyys. Rapu, Skorpioni, Kalat.",
};

export const MODALITY_TEXT: Record<string, string> = {
  kardinaali: "Kardinaali (aloittava): Oinas, Rapu, Vaaka, Kauris.",
  kiinteä: "Kiinteä (ylläpitävä): Härkä, Leijona, Skorpioni, Vesimies.",
  muuttuva: "Muuttuva (sovittava): Kaksoset, Neitsyt, Jousimies, Kalat.",
};

/** Short, planet-specific tone used when composing natal text — not a generic trait label. */
export const PLANET_LENS: Record<PlanetId, string> = {
  sun: "tietoisuuden ja elämänvalon",
  moon: "rytmin, ruumiin ja vastaanottavuuden",
  mercury: "kielen, jaon ja ymmärryksen",
  venus: "arvon, sidoksen ja kauneuden",
  mars: "tahdon, leikkauksen ja elinvoiman",
  jupiter: "mittasuhteen, merkityksen ja laajenemisen",
  saturn: "ajan, rakenteen ja vastuun",
  uranus: "herätyksen ja särkymisen",
  neptune: "rajan liukenemisen",
  pluto: "syvyysmuutoksen",
};
