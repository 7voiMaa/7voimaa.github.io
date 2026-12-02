/**
 * Maskuliiniset ja feminiiniset nimet seitsemälle vallalle.
 *
 * TÄTÄ TIEDOSTOA VOI MUOKATA. Jos haluat käyttää omia feminiinisiä nimiä,
 * muuta kohdassa PLANET_ARCHON_PAIRS kenttiä:
 *   feminineName, feminineGreek, feminineMeaningFi
 * (ja halutessasi masculineName). Lähdelistat AJ_LONG_SEVEN ja AJ_SHORT_SEVEN
 * dokumentoivat Johanneksen salaisen kirjan käsikirjoituspareja; niitä ei
 * kannata "korjata" planeettakarttaan sopiviksi.
 *
 * Lähde: Johanneksen apokryfi / Johanneksen salainen kirja (Apocryphon of John).
 * Lähde: Johanneksen apokryfi, Nag Hammadi.
 * Kaksi versiota: laajempi ja lyhyempi, joiden nimet ja järjestys poikkeavat.
 * Suomenkieliset merkitykset ovat käännöksiä, eivät itse koodeksien sanoja.
 *
 * Tärkeää:
 * - Jaldabaoth (Yaldabaoth / Jaltabaoth / Saklas / Samael) on tekstissä
 *   seitsemän vallan synnyttäjä, ei yksi seitsemästä.
 * - Oraios ei esiinny näissä seitsemän vallan listoissa.
 * - Teksti kutsuu seitsemää "viikon seitsenlukua" (hebdomad), mutta ei nimeä
 *   planeettoja. Planeettakytkentä kuuluu tämän teoksen synteesiin.
 * - Pleroman Pronoia (Barbelo) ei ole sama hahmo kuin seitsemän alemman vallan
 *   joukossa esiintyvä Pronoia-niminen voima.
 */
import type { PlanetId } from "../lib/signs";

export type AlignmentKind = "lahteen-pari" | "tulkinnallinen-kytkenta";

export type SourcePair = {
  order: number;
  masculine: string;
  feminineEn: string;
  feminineGreek?: string;
  feminineFi: string;
  notes?: string;
};

export type PlanetArchonPair = {
  id: PlanetId;
  masculineName: string;
  feminineName: string;
  /** Finnish genitive; store the form, do not concatenate "n". */
  masculineGen: string;
  feminineGen: string;
  feminineGreek?: string;
  feminineMeaningFi: string;
  alignment: AlignmentKind;
  /** Which source masculine this display pair follows, if any. */
  sourceMasculineLong?: string;
  noteFi: string;
};

/** Johanneksen apokryfi, laajempi versio. */
export const AJ_LONG_SEVEN: SourcePair[] = [
  {
    order: 1,
    masculine: "Athoth",
    feminineEn: "goodness",
    feminineGreek: "χρηστότης (Chrestotes)",
    feminineFi: "Hyvyys",
    notes: "Hyvyys ensimmäisen vallan, Athothin, kanssa.",
  },
  {
    order: 2,
    masculine: "Eloaio / Eloaiou",
    feminineEn: "foreknowledge / providence",
    feminineGreek: "πρόνοια (Pronoia)",
    feminineFi: "Pronoia (ennakkonäkemys, kaitselmus)",
    notes: "Pronoia toisen vallan, Eloaioksen, kanssa. Pleroman Pronoia (Barbelo) on eri taso.",
  },
  {
    order: 3,
    masculine: "Astaphaios / Astraphaio",
    feminineEn: "divinity",
    feminineGreek: "θεότης (Theotes)",
    feminineFi: "Jumaluus",
  },
  {
    order: 4,
    masculine: "Yao",
    feminineEn: "lordship",
    feminineGreek: "κυριότης (Kyriotes)",
    feminineFi: "Herruus",
  },
  {
    order: 5,
    masculine: "Sabaoth",
    feminineEn: "kingdom",
    feminineGreek: "βασιλεία (Basileia)",
    feminineFi: "Kuninkuus",
  },
  {
    order: 6,
    masculine: "Adonein / Adonin",
    feminineEn: "envy / jealousy / zeal",
    feminineGreek: "ζῆλος (Zelos)",
    feminineFi: "Kiivaus",
    notes: "Kiivaus kuudennen vallan kanssa. Nimi Adonein on sukua asulle Adonaios.",
  },
  {
    order: 7,
    masculine: "Sabbateon / Sabbede",
    feminineEn: "understanding",
    feminineGreek: "σύνεσις (Synesis)",
    feminineFi: "Ymmärrys",
    notes: "Ymmärrys seitsemännen vallan, Sabbateonin, kanssa. Lyhyemmässä versiossa seitsemäs on Sofia.",
  },
];

/** Johanneksen apokryfi, lyhyempi versio. */
export const AJ_SHORT_SEVEN: SourcePair[] = [
  {
    order: 1,
    masculine: "Yaoth / Iaoth / Aoth",
    feminineEn: "Pronoia",
    feminineGreek: "πρόνοια (Pronoia)",
    feminineFi: "Pronoia",
    notes: "Pronoia ensimmäisen vallan, Yaothin, kanssa.",
  },
  {
    order: 2,
    masculine: "Eloaios",
    feminineEn: "Divinity",
    feminineGreek: "θεότης (Theotes)",
    feminineFi: "Jumaluus",
  },
  {
    order: 3,
    masculine: "Astaphoios / Astaphaios",
    feminineEn: "Goodness / Christhood",
    feminineGreek: "χρηστότης (Chrestotes)",
    feminineFi: "Hyvyys / Kristus-hyvyys",
    notes: "Hyvyys tässä järjestyksessä. Kreikan χρηστός ja χριστός kantavat sanaleikkiä.",
  },
  {
    order: 4,
    masculine: "Yao",
    feminineEn: "Fire",
    feminineFi: "Tuli",
    notes: "Lyhyessä versiossa neljäs voima on Tuli, ei Herruus.",
  },
  {
    order: 5,
    masculine: "Sabaoth",
    feminineEn: "Kingship",
    feminineGreek: "βασιλεία (Basileia)",
    feminineFi: "Kuninkuus",
    notes: "Kasvojen listassa lyhyen version viides on Adonaios; voimien listassa viides pari on Kuninkuus–Sabaoth. Listat eivät ole identtiset edes saman version sisällä.",
  },
  {
    order: 6,
    masculine: "Adoni / Adonin",
    feminineEn: "Understanding",
    feminineGreek: "σύνεσις (Synesis)",
    feminineFi: "Ymmärrys",
  },
  {
    order: 7,
    masculine: "Sabbataios",
    feminineEn: "Sophia / Wisdom",
    feminineFi: "Sofia",
    notes: "Lyhyessä versiossa seitsemäs voima on Sofia, ei Ymmärrys.",
  },
];

/**
 * Sovelluksen planeetta-arkoni -pareihin liitetyt feminiiniset nimet.
 * Nimi täsmäytetään pitkän version listaan siellä, missä maskuliininen
 * nimi vastaa. Kaksi aukkoa (Jaldabaoth ei ole seitsemässä; Oraios puuttuu
 * listasta) merkitään tulkinnallisiksi. Tätä taulukkoa saa muuttaa.
 */
export const PLANET_ARCHON_PAIRS: Record<
  "saturn" | "jupiter" | "mars" | "sun" | "venus" | "mercury" | "moon",
  PlanetArchonPair
> = {
  venus: {
    id: "venus",
    masculineName: "Eloaios",
    feminineName: "Pronoia",
    masculineGen: "Eloaioksen",
    feminineGen: "Pronoian",
    feminineGreek: "πρόνοια",
    feminineMeaningFi: "ennakkonäkemys, kaitselmus",
    alignment: "lahteen-pari",
    sourceMasculineLong: "Eloaio / Eloaiou",
    noteFi:
      "Johanneksen apokryfissä Pronoia kuuluu Eloaioksen pariksi. Tämä alempi Pronoia on eri taso kuin pleroman Barbelo.",
  },
  moon: {
    id: "moon",
    masculineName: "Astafaios",
    feminineName: "Jumaluus",
    masculineGen: "Astafaioksen",
    feminineGen: "Jumaluuden",
    feminineGreek: "θεότης (Theotes)",
    feminineMeaningFi: "jumaluus",
    alignment: "lahteen-pari",
    sourceMasculineLong: "Astaphaios / Astraphaio",
    noteFi:
      "Johanneksen apokryfissä Jumaluus kuuluu Astafaioksen pariksi.",
  },
  jupiter: {
    id: "jupiter",
    masculineName: "Jao",
    feminineName: "Herruus",
    masculineGen: "Jaon",
    feminineGen: "Herruuden",
    feminineGreek: "κυριότης (Kyriotes)",
    feminineMeaningFi: "herruus, herruusvalta",
    alignment: "lahteen-pari",
    sourceMasculineLong: "Yao",
    noteFi:
      "Johanneksen apokryfissä Herruus kuuluu Jaon pariksi.",
  },
  mars: {
    id: "mars",
    masculineName: "Sabaoth",
    feminineName: "Kuninkuus",
    masculineGen: "Sabaothin",
    feminineGen: "Kuninkuuden",
    feminineGreek: "βασιλεία (Basileia)",
    feminineMeaningFi: "kuninkuus, valtakunta",
    alignment: "lahteen-pari",
    sourceMasculineLong: "Sabaoth",
    noteFi:
      "Johanneksen apokryfissä Kuninkuus kuuluu Sabaothin pariksi.",
  },
  sun: {
    id: "sun",
    masculineName: "Adonaios",
    feminineName: "Kiivaus",
    masculineGen: "Adonaioksen",
    feminineGen: "Kiivauden",
    feminineGreek: "ζῆλος (Zelos)",
    feminineMeaningFi: "kiivaus, kateus, into",
    alignment: "lahteen-pari",
    sourceMasculineLong: "Adonein / Adonin",
    noteFi:
      "Johanneksen apokryfissä Kiivaus kuuluu Adoneinin pariksi. Nimi on sukua asulle Adonaios.",
  },
  saturn: {
    id: "saturn",
    masculineName: "Jaldabaoth",
    feminineName: "Ymmärrys",
    masculineGen: "Jaldabaothin",
    feminineGen: "Ymmärryksen",
    feminineGreek: "σύνεσις (Synesis)",
    feminineMeaningFi: "ymmärrys",
    alignment: "tulkinnallinen-kytkenta",
    sourceMasculineLong: "Sabbateon / Sabbede",
    noteFi:
      "Jaldabaoth on Johanneksen apokryfissä seitsemän vallan synnyttäjä. Saturnukseen liittyy tässä Ymmärrys, Sabbateonin feminiininen voima.",
  },
  mercury: {
    id: "mercury",
    masculineName: "Oraios",
    feminineName: "Hyvyys",
    masculineGen: "Oraioksen",
    feminineGen: "Hyvyyden",
    feminineGreek: "χρηστότης (Chrestotes)",
    feminineMeaningFi: "hyvyys",
    alignment: "tulkinnallinen-kytkenta",
    sourceMasculineLong: "Athoth",
    noteFi:
      "Oraios ei esiinny Johanneksen apokryfin seitsemän vallan listoissa. Merkuriukseen liittyy tässä Hyvyys, Athothin pari.",
  },
};

export const PAIR_INTRO_FI = {
  title: "Feminiiniset vastineet",
  lede: "Johanneksen apokryfissä seitsemään valtaan liittyvät feminiiniset voimat. Teksti antaa vallalle kaksi nimeä, maskuliinisen ja feminiinisen, ja niillä on sama arvo.",
  androgyny:
    "Nämä feminiiniset nimet ovat voimia — hyvyys, ennakkonäkemys, jumaluus, herruus, kuninkuus, kiivaus, ymmärrys — eivät sivuhenkilöitä. Niillä on sama arvo kuin maskuliinisilla nimillä.",
  planetsNote:
    "Johanneksen apokryfi puhuu viikon seitsenluvusta. Planeettakytkentä on tämän teoksen synteesi. Merkintä kertoo, missä nimi kuuluu lähteen pariin ja missä kytkentä on tulkintaa.",
  yaldabaothNote:
    "Jaldabaoth ei ole yksi seitsemästä vaan niiden synnyttäjä. Oraios ei esiinny näissä listoissa. Niiden kohdalla näytettävä feminiininen nimi on merkitty tulkinnalliseksi.",
  pronoiaNote:
    "Pleroman Pronoia (Barbelo, kaiken ennakkonäkemys) on eri hahmo kuin seitsemän alemman vallan joukossa esiintyvä Pronoia-niminen voima. Sama sana, eri taso.",
  alchemyUnion:
    "Pari luetaan syzygiana: voiman maskuliininen ja feminiininen ilmaus kuuluvat yhteen. Vääristymä alkaa, kun toinen puoli palvoo itseään ja toinen vaiennetaan. Muutospolku on liitto, ei toisen tuhoaminen.",
};

export type ClassicalArchonId = keyof typeof PLANET_ARCHON_PAIRS;

export function isClassicalArchonId(id: string): id is ClassicalArchonId {
  return id in PLANET_ARCHON_PAIRS;
}

export function getArchonPair(id: PlanetId): PlanetArchonPair | null {
  if (!isClassicalArchonId(id)) return null;
  return PLANET_ARCHON_PAIRS[id];
}

/** Tasavahva näyttönimi: "Jao ↔ Herruus". */
export function formatArchonPair(id: PlanetId): string | null {
  const p = getArchonPair(id);
  if (!p) return null;
  return `${p.masculineName} ↔ ${p.feminineName}`;
}

export function formatPlanetArchonLine(id: PlanetId, planetFi: string): string {
  const pair = formatArchonPair(id);
  return pair ? `${planetFi} / ${pair}` : planetFi;
}

/** Finnish genitive of the masculine archon name (stored form, not a concatenated "n"). */
export function archonGenitive(id: PlanetId): string {
  const p = getArchonPair(id);
  return p?.masculineGen ?? id;
}

export function archonFeminineGenitive(id: PlanetId): string | null {
  return getArchonPair(id)?.feminineGen ?? null;
}
