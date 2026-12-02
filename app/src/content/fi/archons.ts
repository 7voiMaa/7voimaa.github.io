import type { PlanetId } from "../../lib/signs";

export type ArchonEntry = {
  id: PlanetId;
  original: string;
  distortion: string;
  path: string;
  psyche: string;
  collective: string;
};

export const ARCHONS: ArchonEntry[] = [
  {
    id: "saturn",
    original: "Rakenne, aika, viisaus, vastuu.",
    distortion: "Ahtaus, pelko, jäykkyys, väärä ehdoton auktoriteetti.",
    path: "Tunnista, mikä raja kannattelee ja mikä raja kieltää hengityksen. Vastuuta ei tarvitse palvoa epäjumalana.",
    psyche: "Sisäinen tuomari voi suojella tai lamaannuttaa. Kysymys: kenen lakia kannat, ja onko se vielä elävä?",
    collective: "Institutsioonit, kalenterit, rangaistusjärjestelmät ja \"aina on tehty näin\" voivat olla joko muistia tai vankeutta.",
  },
  {
    id: "jupiter",
    original: "Laajeneminen, oikeudenmukaisuus, viisaus, anteliaisuus.",
    distortion: "Ylivalta, hierarkia, liiallinen auktoriteetti.",
    path: "Anna merkityksen avata tilaa, ei vallata sitä. Oikeus kuuntelee, dogma ei.",
    psyche: "Usko ja toivo voivat avata elämää tai vaatia, että kaikki mahtuu samaan kertomukseen.",
    collective: "Kirkot, yliopistot, oikeuslaitokset ja kasvun ideologiat — anteliaisuus muuttuu holhoukseksi, kun se ei siedä rajaa.",
  },
  {
    id: "mars",
    original: "Rohkeus, tahto, elinvoima.",
    distortion: "Väkivalta, aggressio, tuho.",
    path: "Suuntaa tuli. Leikkaus voi vapauttaa, mutta vain jos se palvelee elämää, ei voittoa.",
    psyche: "Viha kertoo usein rajasta. Ilman kuuntelua se etsii vihollisen.",
    collective: "Armeijat, kilpailu, kiihdyttävät media- ja talousrakenteet. Voima ilman mittaa syö yhteisen ruumiin.",
  },
  {
    id: "sun",
    original: "Tietoisuus, elämä, luova valo.",
    distortion: "Turhamaisuus, ylemmyys, ehdoton itsekeskeisyys.",
    path: "Loista olematta ainoa tähti. Keskinen valo ei vaadi muiden pimenemistä.",
    psyche: "Itsetunto ja narsismi asuvat lähellä. Erotin on, näetkö toisen valon.",
    collective: "Johtajuuden kultti, kansakunnan aurinko, brändi joka nielee kasvot.",
  },
  {
    id: "venus",
    original: "Rakkaus, kauneus, vetovoima, harmonia.",
    distortion: "Mustasukkaisuus, omistaminen, riippuvuus.",
    path: "Anna siteen olla vapaa. Kauneus, jota ei voi omistaa, jää eläväksi.",
    psyche: "Haluan ja tarvitsevan ero. Miellyttäminen voi olla rakkauden varjo.",
    collective: "Kauneusteollisuus, romanttiset pakot, omaisuuden kieli rakkauden paikalla.",
  },
  {
    id: "mercury",
    original: "Tieto, viestintä, ymmärrys.",
    distortion: "Manipulaatio, petos, pelkkä laskelmointi.",
    path: "Anna sanan tarkoittaa. Elohopea pysyy, kun kämmen avataan, ei kun sitä puristetaan.",
    psyche: "Ajatus voi yhdistää tai hajottaa. Valehtelu alkaa usein itselle selittämisestä.",
    collective: "Media, markkinat, algoritmit, byrokratian kieli. Viesti ilman vastuuta on vallan väline.",
  },
  {
    id: "moon",
    original: "Intuitio, vastaanottavuus, sisäinen viisaus.",
    distortion: "Tiedostamaton takertuminen, illuusio, passiivisuus.",
    path: "Tunne aalto olematta aalto. Muisti voi ravita tai sulkea oven.",
    psyche: "Tavat ja mielialat kantavat historiaa. Peili ei valehtele, mutta se voi sumentua.",
    collective: "Joukkotunne, koti-ikävä politiikkana, hoivan rakenteet jotka myös sitovat.",
  },
];
