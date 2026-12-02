import type { NatalChart, Placement } from "../../lib/astro";
import {
  DOMICILE_RULER,
  PLANET_FI,
  PLANET_IDS,
  type PlanetId,
  type SignName,
  signOf,
} from "../../lib/signs";
import { PLANET_LENS } from "../../content/fi/interpretations";
import { HOUSES, SIGN_INESSIVE, SIGN_WAY } from "../../content/fi/houses";
import { archonFeminineGenitive, archonGenitive, formatArchonPair } from "../../data/archon-pairs";

export type PlacementCard = {
  id: PlanetId;
  /** "Saturnus Kauriissa 8. huoneessa" */
  headline: string;
  sign: SignName;
  house: number;
  /** voima / tapa / kenttä */
  power: string;
  way: string;
  field: string;
  paragraphs: string[];
};

export type HousePersonal = {
  n: number;
  cuspSign: SignName;
  ruler: PlanetId;
  rulerHeadline: string;
  rulerLine: string;
  archonPair: string | null;
  archonLine: string | null;
  placements: PlacementCard[];
  emptyLine: string | null;
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const houseEntry = (n: number) => HOUSES[n - 1];
const fieldIllative = (n: number) => houseEntry(n).inField.replace(/kentällä$/, "kenttään");

export function headlineOf(id: PlanetId, sign: SignName, house: number): string {
  return `${PLANET_FI[id]} ${SIGN_INESSIVE[sign]} ${house}. huoneessa`;
}

function placementCard(p: Placement, variant: number): PlacementCard | null {
  if (p.house == null) return null;
  const h = houseEntry(p.house);
  const lens = PLANET_LENS[p.id];
  const way = SIGN_WAY[p.sign];
  const t = variant % 3;
  const force =
    t === 0
      ? `${cap(lens)} voima toimii ${way} — ${h.inField}.`
      : t === 1
        ? `${cap(h.inField)} ${lens} voima toimii ${way}.`
        : `${cap(way)}: näin ${lens} voima liikkuu ${h.inField}.`;
  const paragraphs = [force];
  if (h.joy && h.joy.planet === p.id) {
    paragraphs.push(`${PLANET_FI[p.id]} on ilossaan: ${p.house}. huone on sen oma paikka.`);
  }
  const nm = PLANET_FI[p.id];
  if (p.dignity === "kotiarvo") paragraphs.push(`${nm} on kotiarvossaan: voima työskentelee vaivatta.`);
  else if (p.dignity === "ylennys") paragraphs.push(`${nm} on ylennyksessä: merkki antaa voimalle täyden arvon.`);
  else if (p.dignity === "vastakoti") paragraphs.push(`${nm} on vastakodissa: voima etenee työn kautta eikä vaivatta.`);
  else if (p.dignity === "lankeemus") paragraphs.push(`${nm} on lankeemuksen merkissä: voima hakee tukensa muualta kartasta.`);
  if (p.retrograde) {
    const r = variant % 3;
    paragraphs.push(
      r === 0
        ? `${PLANET_FI[p.id]} on perääntyvä: voima kääntyy ensin sisäänpäin ja palaa kenttään kypsyneenä.`
        : r === 1
          ? `Perääntyvä ${PLANET_FI[p.id]} käy kentän läpi vielä kerran ennen kuin se puhuu.`
          : `${PLANET_FI[p.id]} liikkuu perääntyen: se ei etene kentässä vaan palaa sen alkulähteelle.`
    );
  }
  return {
    id: p.id,
    headline: headlineOf(p.id, p.sign, p.house),
    sign: p.sign,
    house: p.house,
    power: PLANET_FI[p.id],
    way: p.sign,
    field: `${p.house}. huone`,
    paragraphs,
  };
}

/** Henkilökohtainen kytkentä yhdelle huoneelle. Palauttaa null, jos huoneita ei voi laskea. */
export function composeHousePersonal(chart: NatalChart, n: number): HousePersonal | null {
  if (!chart.houses) return null;
  const h = houseEntry(n);
  const cuspSign = signOf(chart.houses.cusps[n]);
  const ruler = DOMICILE_RULER[cuspSign];
  const rp = chart.byId[ruler];
  const rulerHouse = rp.house ?? n;
  const rulerHeadline = headlineOf(ruler, rp.sign, rulerHouse);

  let rulerLine: string;
  if (rulerHouse === n) {
    rulerLine = `${PLANET_FI[ruler]} hallitsee tämän huoneen kärkeä ja on kotonaan omassa kentässään: ${h.noun} palaa aina itseensä.`;
  } else {
    const v = n % 3;
    rulerLine =
      v === 0
        ? `Kärjessä on ${cuspSign}, joten ${h.noun} kulkee ${SIGN_WAY[cuspSign]}. Hallitsija ${PLANET_FI[ruler]} on ${SIGN_INESSIVE[rp.sign]} ${rulerHouse}. huoneessa, ja siksi ${h.noun} saa ohjauksensa ${houseEntry(rulerHouse).via}.`
        : v === 1
          ? `${PLANET_FI[ruler]} ${SIGN_INESSIVE[rp.sign]} ${rulerHouse}. huoneessa ohjaa tätä huonetta: ${h.noun} on yhteydessä ${houseEntry(rulerHouse).via}, ja kärjen merkki ${cuspSign} antaa sille tavan: ${SIGN_WAY[cuspSign]}.`
          : `${cap(h.noun)}: tavan antaa ${cuspSign}, voiman ${PLANET_FI[ruler]}, ja polku vie ${rulerHouse}. huoneeseen, ${fieldIllative(rulerHouse)}.`;
  }

  const pair = formatArchonPair(ruler);
  const mg = archonGenitive(ruler);
  const fg = archonFeminineGenitive(ruler);
  let archonLine: string | null = null;
  if (pair && fg) {
    const v = n % 3;
    archonLine =
      v === 0
        ? `${mg} ja ${fg} ote ulottuu tähän huoneeseen: ${h.grip}.`
        : v === 1
          ? `Huoneen ote tarttuu kohtaan, jossa ${h.grip}; hallitsijaan liittyy ${pair}.`
          : `Kun tämä huone tulee tietoisuuteen, ${mg} ja ${fg} ote hellittää kohdasta, jossa ${h.grip}.`;
  }

  const inHouse = PLANET_IDS.map((id) => chart.byId[id]).filter((p) => p.house === n);
  const placements = inHouse
    .map((p, i) => placementCard(p, n + PLANET_IDS.indexOf(p.id) + i))
    .filter((x): x is PlacementCard => x !== null);

  return {
    n,
    cuspSign,
    ruler,
    rulerHeadline,
    rulerLine,
    archonPair: pair,
    archonLine,
    placements,
    emptyLine:
      placements.length === 0
        ? n % 2 === 0
          ? `${cap(h.noun)} ei ole planeettojen hallussa: sen puolesta puhuvat kärjen merkki ${cuspSign} ja hallitsija ${PLANET_FI[ruler]}.`
          : `Huoneessa ei ole planeettoja; ${h.noun} kuuluu kärjen merkille (${cuspSign}) ja hallitsijalle (${PLANET_FI[ruler]}).`
        : null,
  };
}
