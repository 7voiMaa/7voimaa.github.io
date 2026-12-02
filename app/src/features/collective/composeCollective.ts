import { DateTime } from "luxon";
import {
  type AspectHit,
  type AspectType,
  type IngressEvent,
  type SkySnapshot,
  type StationEvent,
  formatZodiac,
  ingressesBetween,
  moonPhaseLabel,
  snapshotSky,
  stationsBetween,
} from "../../lib/astro";
import {
  ARCHON_FI,
  CLASSICAL_SEVEN,
  PLANET_FI,
  SIGN_ELEMENT,
  WEEKDAY_RULERS,
  type PlanetId,
  type SignName,
} from "../../lib/signs";
import { archonGenitive, formatArchonPair } from "../../data/archon-pairs";

const ZONE = "Europe/Helsinki";

const WEEKDAY_FI = [
  "sunnuntai",
  "maanantai",
  "tiistai",
  "keskiviikko",
  "torstai",
  "perjantai",
  "lauantai",
];

const OUTER: PlanetId[] = ["uranus", "neptune", "pluto"];
const HARD: AspectType[] = ["square", "opposition"];
const SOFT: AspectType[] = ["trine", "sextile"];

const PLANET_GEN: Record<PlanetId, string> = {
  sun: "Auringon",
  moon: "Kuun",
  mercury: "Merkuriuksen",
  venus: "Venuksen",
  mars: "Marsin",
  jupiter: "Jupiterin",
  saturn: "Saturnuksen",
  uranus: "Uranuksen",
  neptune: "Neptunuksen",
  pluto: "Pluton",
};

const ASPECT_GEN: Record<AspectType, string> = {
  conjunction: "konjunktion",
  sextile: "sekstiilin",
  square: "neliön",
  trine: "kolmion",
  opposition: "opposition",
};

const ASPECT_INE: Record<AspectType, string> = {
  conjunction: "konjunktiossa",
  sextile: "sekstiilissä",
  square: "neliössä",
  trine: "kolmiossa",
  opposition: "oppositiossa",
};

function pairOrName(id: PlanetId): string {
  return formatArchonPair(id) ?? ARCHON_FI[id];
}

export type CollectiveReading = {
  at: Date;
  dateISO: string;
  isToday: boolean;
  weekdayFi: string;
  dateLabel: string;
  dayRuler: PlanetId;
  sunSign: SignName;
  moonSign: SignName;
  sunLine: string;
  moonLine: string;
  phase: string;
  phaseDeg: number;
  classicalAspects: AspectHit[];
  outerAspects: AspectHit[];
  retroClassical: PlanetId[];
  retroOuter: PlanetId[];
  ingresses: IngressEvent[];
  stations: StationEvent[];
  opportunities: string[];
  challenges: string[];
  overcoming: string[];
  ascent: string;
  disclaimer: string;
  observedNote: string;
};

type Choose = (items: string[], slot?: string) => string;


function slotSalt(slot: string): number {
  let h = 7;
  for (let i = 0; i < slot.length; i++) h = Math.imul(h, 31) + slot.charCodeAt(i);
  return h;
}

function makeChoose(dayNum: number): Choose {
  const used = new Set<string>();
  return (items: string[], slot?: string) => {
    if (!items.length) return "";
    const start = slot
      ? Math.abs(dayNum + slotSalt(slot)) % items.length
      : Math.abs(dayNum + used.size * 5) % items.length;
    for (let k = 0; k < items.length; k++) {
      const choice = items[(start + k) % items.length];
      if (!used.has(choice)) {
        used.add(choice);
        return choice;
      }
    }
    const choice = items[start];
    used.add(choice);
    return choice;
  };
}

function dayBounds(isoDate: string): { start: Date; end: Date; noon: Date } {
  const start = DateTime.fromISO(isoDate, { zone: ZONE }).startOf("day").toJSDate();
  const end = DateTime.fromISO(isoDate, { zone: ZONE }).endOf("day").toJSDate();
  const noon = DateTime.fromISO(isoDate, { zone: ZONE }).set({ hour: 12, minute: 0 }).toJSDate();
  return { start, end, noon };
}

function todayISO(): string {
  return DateTime.now().setZone(ZONE).toISODate() ?? "";
}

export function dateFromOffset(offset: number): { iso: string; at: Date; isToday: boolean } {
  const iso =
    DateTime.now().setZone(ZONE).plus({ days: offset }).toISODate() ?? todayISO();
  const at = DateTime.fromISO(iso, { zone: ZONE }).set({ hour: 12, minute: 0 }).toJSDate();
  return { iso, at, isToday: offset === 0 };
}

function sunClimate(sign: SignName, choose: Choose): string {
  const el = SIGN_ELEMENT[sign];
  const byEl: Record<string, string[]> = {
    tuli: [
      `Aurinko kulkee merkin ${sign} tulta. Päivän näkyvä sävy kallistuu rohkeuteen, suuntaan ja lämpöön.`,
      `Auringon merkin ${sign} alla aloite nousee pintaan. Tuli avaa tietä, mutta se voi myös kiirehtiä näyttäytymään.`,
      `Kollektiivinen päivänvalo asettuu merkin ${sign} tuleen: näkyväksi tuleminen on tänään helpompaa kuin eilen.`,
      `Merkissä ${sign} Aurinko lämmittää yhteistä ilmastoa. Kysymys on, palveleeko lämpö elämää vai pelkkää näkyvyyttä.`,
    ],
    maa: [
      `Aurinko kulkee merkin ${sign} maata. Päivässä on painoa, muotoa ja käytännön kieltä.`,
      `Auringon merkin ${sign} alla rakenne nousee esiin. Mahdollisuus on siinä, että muoto kannattelee eikä vain kangista.`,
      `Merkissä ${sign} päivänvalo etsii kestävyyttä: ruumista, työtä ja rajaa, joka pitää.`,
      `Kollektiivinen ilmasto saa merkin ${sign} maasta vakautta. Vakaus on lahja, kun se ei muutu jähmettymiseksi.`,
    ],
    ilma: [
      `Aurinko kulkee merkin ${sign} ilmaa. Päivä avaa tilaa puheelle, ajatukselle ja vaihdolle.`,
      `Auringon merkin ${sign} alla kirkas keskustelu on lähempänä — samoin pelkkä kaiku ilman sisältöä.`,
      `Merkissä ${sign} päivänvalo liikkuu yhteyksissä. Sana kantaa, jos se tarkoittaa sitä, minkä sanoo.`,
      `Kollektiivinen sävy on merkin ${sign} ilmaa: vaihto, verkosto, ajatus. Mahdollisuus on tarkkuus, ei pelkkä liike.`,
    ],
    vesi: [
      `Aurinko kulkee merkin ${sign} vettä. Päivässä painottuvat muisti, tunne ja näkymätön virta.`,
      `Auringon merkin ${sign} alla myötätunto on käsillä — samoin jaettu sumu, jos rajaa ei ole.`,
      `Merkissä ${sign} päivänvalo on syvempää kuin julkisivu. Rehellinen tunne riittää; sen ei tarvitse olla koko horisontti.`,
      `Kollektiivinen ilmasto saa merkin ${sign} vedestä syvyyttä. Syvyys ravitsee, kun se ei vedä pohjaan.`,
    ],
  };
  return choose(byEl[el], "sun");
}

function moonClimate(sign: SignName, phase: string, choose: Choose): string {
  const phaseText: Record<string, string[]> = {
    uusikuu: [
      `Kuu on uusikuu merkissä ${sign}. Jaettu mieliala hakee vielä muotoa; kaikkea ei tarvitse näyttää.`,
      `Uusikuu merkin ${sign} alla kääntää tunteen sisään. Kuuntele, mikä haluaa syntyä, ennen kuin sitä julistat.`,
      `Hiljainen alku merkissä ${sign}: kylvö tapahtuu pimeässä, eikä versoa pidä kiskoa valoon liian varhain.`,
    ],
    "kasvava sirppi": [
      `Kasvava sirppi merkissä ${sign} on ensi askelten aika. Yhteinen tunne rohkaistuu, mutta on vielä hauras.`,
      `Kuu kasvavana sirppinä merkin ${sign} alla pyytää suojaa ilman piilottamista.`,
    ],
    "ensimmäinen neljännes": [
      `Ensimmäinen neljännes merkissä ${sign} tuo päätöksen sävyn: kasvava liike kohtaa ensimmäisen vastuksen.`,
      `Kuu ensimmäisessä neljänneksessä, merkin ${sign} alla, kysyy suuntaa — ei vain kiihdytystä.`,
    ],
    "kasvava kuperakuu": [
      `Kasvava kuperakuu merkissä ${sign} täyttää yhteistä tilaa. Voimaa on jo näkyvissä; tehtävä on kantaa sitä ilman paisuttelua.`,
      `Kuu pulppuaa merkin ${sign} alla. Sadon lupaus on olemassa, kypsymistä ei tarvitse esittää valmiina.`,
    ],
    täysikuu: [
      `Täysikuu merkissä ${sign} paljastaa ja täyttää. Jaetut tunteet nousevat pintaan; näkeminen on lahja, tuomio ei.`,
      `Täydenkuun valo merkin ${sign} alla tekee kypsän näkyväksi. Valaise, mutta älä käytä valoa paljastamisen väkivaltana.`,
      `Kuu on täysi merkin ${sign} kohdalla. Selkeys on käsillä — samoin ylivalotus, jos kaikkea ei tarvitse sanoa ääneen.`,
    ],
    "vähenevä kuperakuu": [
      `Vähenevä kuperakuu merkissä ${sign} kääntää jakamiseen. Anna eteenpäin se, mikä on jo kypsää.`,
      `Kuu vähenee merkin ${sign} alla. Sato korjataan, ei haalita.`,
    ],
    "viimeinen neljännes": [
      `Viimeinen neljännes merkissä ${sign} on irrotuksen ja arvioinnin vaihe. Päästä se, mikä ei enää kannattele yhteistä elämää.`,
      `Kuu viimeisessä neljänneksessä, merkin ${sign} alla, kysyy, mitä vielä kannattaa kantaa.`,
    ],
    "vähenevä sirppi": [
      `Vähenevä sirppi merkissä ${sign} hiljentää. Lepo, uni ja muistin puhdistus valmistavat seuraavaa kylvöä.`,
      `Kuu ohenee merkin ${sign} alla. Hiljaisuus ei ole tyhjyyttä, vaan tilaa.`,
    ],
  };
  const bank = phaseText[phase] ?? [
    `Kuu on merkissä ${sign}, vaiheessa ${phase}. Jaettu mieliala värittyy tämän merkin kielellä.`,
  ];
  return choose(bank, "moon");
}

function rulerOpportunity(id: PlanetId, choose: Choose): string {
  const name = PLANET_FI[id];
  const by: Record<string, string[]> = {
    sun: [
      `Päivää hallitsee Aurinko. Yhteinen näkyväksi tuleminen on vahvempaa: lämpö, keskus ja rehellinen läsnäolo ovat käsillä.`,
      `Auringon hallitsemana päivänä valo haluaa jakautua. Mahdollisuus on loistaa olematta ainoa lähde.`,
      `Hallitsijana Aurinko avaa tilaa elinvoimalle. Keskus pitää, kun se ei vaadi muiden pimenemistä.`,
    ],
    moon: [
      `Päivää hallitsee Kuu. Vastaanottavuus, muisti ja hoiva nousevat yhteiseen ilmastoon.`,
      `Kuun hallitsemana päivänä mieliala on tarkka mittari. Mahdollisuus on kuunnella sitä ilman että siitä tulee koko kartta.`,
      `Hallitsijana Kuu avaa oven pehmeydelle. Hoiva ravitsee, kun se ei sidota.`,
    ],
    mercury: [
      `Päivää hallitsee Merkurius. Sana, vaihto ja tunnistaminen ovat tänään terävämpiä välineitä.`,
      `Merkuriuksen hallitsemana päivänä ajatus liikkuu nopeasti. Mahdollisuus on tarkkuus: sanoa se, minkä tarkoittaa.`,
      `Hallitsijana Merkurius avaa kätten ja kielten vaihtoa. Elohopea pysyy, kun sitä ei yritä puristaa.`,
    ],
    venus: [
      `Päivää hallitsee Venus. Side, kauneus ja arvostus saavat lisäpainoa yhteisessä ilmastossa.`,
      `Venuksen hallitsemana päivänä veto ja sopu ovat käsillä. Mahdollisuus on yhteys, jota ei tarvitse omistaa.`,
      `Hallitsijana Venus avaa tilaa miellyvyydelle ja taiteelle. Kauneus elää, kun sitä ei vangita.`,
    ],
    mars: [
      `Päivää hallitsee Mars. Suunta, rohkeus ja leikkausvoima ovat tänään lähempänä pintaa.`,
      `Marsin hallitsemana päivänä energia haluaa teon. Mahdollisuus on tuli, joka suojelee eikä hallitse.`,
      `Hallitsijana Mars avaa tien rohkeudelle. Isku palvelee, kun sillä on suunta eikä pelkkä voitto.`,
    ],
    jupiter: [
      `Päivää hallitsee Jupiter. Merkitys, avaruus ja luottamus voivat laajentaa yhteistä horisonttia.`,
      `Jupiterin hallitsemana päivänä oppi ja toivo ovat käsillä. Mahdollisuus on tila, joka avautuu eikä valtaa.`,
      `Hallitsijana Jupiter avaa näköalaa. Oikeudenmukaisuus kantaa, kun se myös kuuntelee.`,
    ],
    saturn: [
      `Päivää hallitsee Saturnus. Raja, kypsyys ja kestävä muoto saavat lisäpainoa.`,
      `Saturnuksen hallitsemana päivänä rakenne nousee esiin. Mahdollisuus on laki, joka kannattelee hengitystä.`,
      `Hallitsijana Saturnus avaa oven kärsivällisyydelle. Muuri suojaa, kun se ei kiellä elämää.`,
    ],
  };
  return choose(by[id] ?? [`Päivää hallitsee ${name}.`], "ruler-opp");
}

function rulerChallenge(id: PlanetId, choose: Choose): string {
  const arch = archonGenitive(id);
  const by: Record<string, string[]> = {
    sun: [
      `Auringon varjo on ehdoton itsekeskeisyys — ${arch} kuvio, jossa valo vaatii olla ainoa.`,
      `Hallitsijan haaste Auringossa: näkyvyys voi muuttua vaatimukseksi, että muut himmenevät.`,
      `Kun Aurinko hallitsee, ylpeys nousee helposti. Kysy, palveleeko keskus yhteistä elämää vai vain itseään.`,
    ],
    moon: [
      `Kuun varjo on takertuminen — ${arch} kuvio, jossa hoiva sulkee oven.`,
      `Hallitsijan haaste Kuussa: mieliala voi täyttää koko tilan ja muisti muuttua vankilaksi.`,
      `Kun Kuu hallitsee, aalto nousee. Vaara ei ole tunne itse, vaan se, että tunteesta tehdään talo.`,
    ],
    mercury: [
      `Merkuriuksen varjo on kiero puhe — ${arch} kuvio, jossa sana kääntyy välineeksi.`,
      `Hallitsijan haaste Merkuriuksessa: nopeus voi ohittaa totuuden, ja vaihto muuttua kikkailuksi.`,
      `Kun Merkurius hallitsee, puhe lisääntyy. Kysy, tarkoittaako sana sitä, minkä se näyttää tarkoittavan.`,
    ],
    venus: [
      `Venuksen varjo on omistava side — ${arch} kuvio, jossa kauneus haluaa lukita kohteensa.`,
      `Hallitsijan haaste Venuksessa: veto voi muuttua mustasukkaisuudeksi ja sopu miellyttämisen pakoksi.`,
      `Kun Venus hallitsee, side tiukkenee. Vaara on siinä, että rakkaus mitataan hallinnalla.`,
    ],
    mars: [
      `Marsin varjo on väkivalta ilman suuntaa — ${arch} kuvio, jossa tuli palvelee vain voittoa.`,
      `Hallitsijan haaste Marsissa: rohkeus voi kovettua iskuksi, ja leikkaus muuttua haavoittamiseksi.`,
      `Kun Mars hallitsee, kiire tekoon kasvaa. Kysy, suojeleeko tuli elämää vai etsiikö se vihollista.`,
    ],
    jupiter: [
      `Jupiterin varjo on dogma, joka valtaa tilan — ${arch} kuvio, jossa merkitys ei enää kuuntele.`,
      `Hallitsijan haaste Jupiterissa: avaruus voi paisua ylemmyydeksi ja toivo valmiiksi opiksi.`,
      `Kun Jupiter hallitsee, näköala laajenee. Vaara on siinä, että laajeneminen peittää alleen toisen äänen.`,
    ],
    saturn: [
      `Saturnuksen varjo on raja, joka kieltää hengityksen — ${arch} pelko ja väärä auktoriteetti.`,
      `Hallitsijan haaste Saturnuksessa: kypsyys voi jähmettyä kieltämiseksi, ja rakenne muuttua häkiksi.`,
      `Kun Saturnus hallitsee, muuri nousee. Kysy, ketä se palvelee.`,
    ],
  };
  return choose(by[id] ?? [`${PLANET_FI[id]} hallitsijana tuo myös varjonsa.`], "ruler-ch");
}

function aspectOpportunity(h: AspectHit, choose: Choose): string | null {
  if (!SOFT.includes(h.type) && !(h.type === "conjunction" && h.orb <= 6)) return null;
  const a = PLANET_FI[h.a];
  const b = PLANET_FI[h.b];
  const ine = ASPECT_INE[h.type];
  const gen = ASPECT_GEN[h.type];
  return choose([
    `${a} ja ${b} ovat ${ine} (orbi ${h.orb.toFixed(1)}°). Voimat voivat tukea toisiaan, jos kumpaakaan ei käytetä toisen peittämiseen.`,
    `${a} muodostaa ${gen} voimaan ${b}. Yhteys on sujuva; sen voi käyttää yhteistyöhön eikä sulavaan sokeuteen.`,
    `Pehmeä kulma: ${a} ${ine} voimaan ${b}. Liike avautuu, kun molemmat saavat tilaa.`,
    `${gen} sävy ${a}–${b} tarjoaa tänään helpomman sillan. Sujuvaa voi käyttää, kun sitä ei nielaista ajattelematta.`,
  ], "aspect-opp");
}

function aspectChallenge(h: AspectHit, choose: Choose): string | null {
  if (!HARD.includes(h.type)) return null;
  const a = PLANET_FI[h.a];
  const b = PLANET_FI[h.b];
  const ine = ASPECT_INE[h.type];
  const gen = ASPECT_GEN[h.type];
  return choose([
    `${a} ja ${b} ovat ${ine} (orbi ${h.orb.toFixed(1)}°). Kitka kahden voiman välillä on peili.`,
    `${a} muodostaa ${gen} voimaan ${b}. Jännite pyytää valintaa: kummankin voiman ilmaus voi jäädä elämään, jos kumpaakaan ei palvota varjostaan.`,
    `Kova kulma: ${a} ${ine} voimaan ${b}. Hankaus paljastaa kahden voiman rajan.`,
    `${gen} jännite ${a}–${b} ei ole taivaan tuomio. Se on kohta, jossa kaksi voimaa pyytävät tulla nähdyiksi yhtä aikaa.`,
  ], "aspect-ch");
}

function retroText(id: PlanetId, choose: Choose): string {
  const name = PLANET_FI[id];
  const gen = PLANET_GEN[id];
  return choose([
    `${name} on perääntyvä. ${gen} teema kääntyy sisään: tarkista, älä jähmety.`,
    `${name} kulkee perääntyvänä. Ulkoinen vauhti hidastuu; sisäinen työ tämän voiman kohdalla terävöityy.`,
    `${name} on perääntyvä. ${gen} ilmaus pyytää tarkistuskierrosta, ei häpeää.`,
  ], "retro");
}

function ingressText(ev: IngressEvent, choose: Choose): string {
  const name = PLANET_FI[ev.planet];
  return choose([
    `${name} siirtyy tänään merkkiin ${ev.toSign}. Voiman sävy vaihtaa rekisteriä.`,
    `Merkinvaihdos: ${name} astuu merkkiin ${ev.toSign}. Uusi maisema tälle voimälle, ei uusi luonne koko päivälle.`,
  ], "ingress");
}

function overcomeFor(id: PlanetId, choose: Choose): string {
  const by: Record<string, string[]> = {
    sun: [
      `Auringon haaste pehmenee, kun valo jää yhteiseksi: loista, mutta älä vaadi muita pimenemään.`,
      `Keskinen tuli palvelee, kun se lämmittää eikä polta ympäriltään tilaa.`,
      `Älä sammuta Aurinkoa. Anna sen loistaa ilman, että sen täytyy olla ainoa.`,
    ],
    moon: [
      `Kuun varjoa ei väistetä pakenemalla tunnetta. Anna aallon tulla, mutta älä rakenna siitä taloa.`,
      `Vastaanottavuus pysyy elävänä, kun muisti ravitsee eikä lukitse ovea.`,
      `Älä kuivata Kuuta. Tunne, ja jätä tilaa sille, että tunne myös lähtee.`,
    ],
    mercury: [
      `Merkuriuksen haaste väistyy, kun sana tarkoittaa sitä, mitä se näyttää tarkoittavan.`,
      `Elohopea pysyy, kun kämmen avataan — ei kun sitä puristetaan.`,
      `Puhu vähemmän, tarkoita enemmän. Silloin merkurinen liike ei kiemurtele.`,
    ],
    venus: [
      `Venuksen haaste pehmenee siteellä, jota ei omisteta.`,
      `Kauneus jää eläväksi, kun sitä ei yritä vallata.`,
      `Pidä yhteys, päästä ote. Se mikä on todella sidottu, ei vaadi lukkoa.`,
    ],
    mars: [
      `Marsin tuli palvelee, kun se leikkaa elämän puolesta, ei voiton.`,
      `Rohkeus pysyy, kun suunta on kirkas eikä isku ole päämäärä.`,
      `Älä sammuta tulta. Käännä se, ja kysy, mitä se suojelisi.`,
    ],
    jupiter: [
      `Jupiterin haaste väistyy, kun merkitys avaa tilaa eikä valtaa sitä.`,
      `Oikeudenmukaisuus, joka kuuntelee, kantaa pidemmälle kuin dogma, joka tietää valmiiksi.`,
      `Laajenna, mutta jätä ovi auki myös sille, mikä ei mahdu oppiin.`,
    ],
    saturn: [
      `Saturnuksen raja kannattelee, kun se ei kiellä hengitystä.`,
      `Kypsä rakenne syntyy erottamalla laki, joka elää, laista, joka vain kieltää.`,
      `Älä romuta muuria. Kysy ensin, suojaako se kasvua vai pelkoa.`,
    ],
  };
  return choose(by[id] ?? [`Kannata ${PLANET_FI[id]}-voimaa, älä sen varjoa.`], `overcome-${id}`);
}

function ascentParagraph(ruler: PlanetId, choose: Choose): string {
  const pair = pairOrName(ruler);
  const gen = PLANET_GEN[ruler];
  const name = PLANET_FI[ruler];
  return choose([
    `Tänään hallitsija on ${name} (${pair}). Päivän säie voi paljastaa, missä ote puristaa — ja missä se voi irrota ilman että voima itse katoaa.`,
    `Nousu kulkee tänään ${gen} kautta (${pair}). Voimaa ei tarvitse tuhota, jotta liike vapautuisi; riittää nähdä, missä kuvio pitää otteessaan.`,
    `Kollektiivinen tie jatkuu ${gen} merkeissä (${pair}). Alkuperäinen ilmaus saa jäädä; kuori ei vaadi kantajaa, kun se on tunnistettu.`,
    `Päivän peili on ${name} (${pair}). Missä tämä voima on elävä, sitä kannattaa. Missä se puristaa, sitä voi katsoa, kunnes ote hellittää.`,
  ], "ascent");
}

export function composeCollective(at: Date, iso: string, isToday: boolean): CollectiveReading {
  const sky: SkySnapshot = snapshotSky(at);
  const { start, end } = dayBounds(iso);
  const dt = DateTime.fromJSDate(at, { zone: ZONE }).setLocale("fi");
  const weekdayIndex = dt.weekday % 7;
  const dayRuler = WEEKDAY_RULERS[weekdayIndex];
  const dayNum = Math.floor(dt.toMillis() / 86_400_000);
  const choose = makeChoose(dayNum);

  const classicalAspects = sky.aspects
    .filter((h) => CLASSICAL_SEVEN.includes(h.a) && CLASSICAL_SEVEN.includes(h.b))
    .slice();
  const outerAspects = sky.aspects
    .filter((h) => OUTER.includes(h.a) || OUTER.includes(h.b))
    .slice(0, 8);

  const retroClassical = CLASSICAL_SEVEN.filter((id) => sky.byId[id].retrograde);
  const retroOuter = OUTER.filter((id) => sky.byId[id].retrograde);

  const ingresses = ingressesBetween(start, end);
  const stations = stationsBetween(start, end);

  const sun = sky.byId.sun;
  const moon = sky.byId.moon;
  const phase = moonPhaseLabel(sky.moonPhaseDeg);

  const tight = (list: AspectHit[], maxOrb = 4) => list.filter((h) => h.orb <= maxOrb);
  const softs = tight(
    classicalAspects.filter((h) => SOFT.includes(h.type) || (h.type === "conjunction" && h.orb <= 6)),
    5
  );
  const hards = tight(classicalAspects.filter((h) => HARD.includes(h.type)), 5);

  const opportunities: string[] = [];
  opportunities.push(sunClimate(sun.sign, choose));
  opportunities.push(moonClimate(moon.sign, phase, choose));
  opportunities.push(rulerOpportunity(dayRuler, choose));
  if (softs[0]) {
    const t = aspectOpportunity(softs[0], choose);
    if (t) opportunities.push(t);
  }
  const classicalIngress = ingresses.filter((e) => CLASSICAL_SEVEN.includes(e.planet));
  if (opportunities.length < 4 && classicalIngress[0]) {
    opportunities.push(ingressText(classicalIngress[0], choose));
  }

  const challenges: string[] = [];
  challenges.push(rulerChallenge(dayRuler, choose));
  if (hards[0]) {
    const t = aspectChallenge(hards[0], choose);
    if (t) challenges.push(t);
  }
  if (challenges.length < 3 && retroClassical[0] && retroClassical[0] !== dayRuler) {
    challenges.push(retroText(retroClassical[0], choose));
  }
  const classicalStations = stations.filter((s) => CLASSICAL_SEVEN.includes(s.planet));
  if (challenges.length < 3 && classicalStations[0]) {
    const st = classicalStations[0];
    const turn = st.kind === "retrograde" ? "kääntyy perääntyväksi" : "kääntyy eteneväksi";
    challenges.push(
      choose([
        `${PLANET_FI[st.planet]} ${turn} tämän vuorokauden aikana. Pysähdys on kynnys: suunta vaihtaa merkitystä.`,
        `Asema: ${PLANET_FI[st.planet]} ${turn} tänään. Voiman tempo vaihtuu; sitä ei tarvitse tulkita rangaistukseksi.`,
      ], "station")
    );
  }
  if (hards.length === 0 && retroClassical.length === 0 && challenges.length < 3) {
    challenges.push(
      choose([
        "Tiukkoja kovia aspekteja ei tällä mittapuulla ole, eikä perääntyviä klassisia planeettoja. Haaste voi silti olla hiljainen: sujuvuuskin voi tuudittaa.",
        "Taivas on tänään kitkaton tällä mittapuulla. Pehmeä päivä ei poista varjoa; se vain tekee siitä vähemmän äänekkään.",
      ], "quiet")
    );
  }

  const focusPlanets: PlanetId[] = [];
  if (!focusPlanets.includes(dayRuler)) focusPlanets.push(dayRuler);
  for (const h of hards) {
    if (!focusPlanets.includes(h.a)) focusPlanets.push(h.a);
    if (!focusPlanets.includes(h.b)) focusPlanets.push(h.b);
  }
  for (const id of retroClassical) if (!focusPlanets.includes(id)) focusPlanets.push(id);

  const overcoming: string[] = [];
  overcoming.push(
    choose([
      "Haastetta ei voiteta tuhoamalla voimaa. Erota varjo, kannata ilmaus.",
      "Älä palvo vääristymää äläkä hävitä voimaa. Tie kulkee tunnistamisen kautta.",
      "Voima saa jäädä. Varjo pyytää tulla nähdyksi, ei kruunatuksi.",
    ], "opener")
  );
  for (const id of focusPlanets.filter((p) => CLASSICAL_SEVEN.includes(p)).slice(0, 2)) {
    overcoming.push(overcomeFor(id, choose));
  }
  overcoming.push(
    choose([
      "Pysähdy, ennen kuin toistat vanhaa kuviota. Kysy, kenen lakia, kenen tulta, kenen sanaa kannat.",
      "Ennen reagointia: yksi henkäys. Sitten valitse liike, joka palvelee elämää eikä pelkoa.",
      "Jos kuvio on tuttu, se ei ole vielä tosi. Katso sitä kerran tietoisesti, ja vasta sitten toimi.",
      "Ruumis, puhe ja raja ovat tänään alttareita. Syö, puhu ja lepää niin, ettei varjo saa niistä välinettä.",
    ], "closer")
  );

  const ascent = ascentParagraph(dayRuler, choose);

  const uniq = (xs: string[]) => [...new Set(xs)];

  return {
    at,
    dateISO: iso,
    isToday,
    weekdayFi: WEEKDAY_FI[weekdayIndex],
    dateLabel: dt.toFormat("d.M.yyyy"),
    dayRuler,
    sunSign: sun.sign,
    moonSign: moon.sign,
    sunLine: formatZodiac(sun.lon),
    moonLine: formatZodiac(moon.lon),
    phase,
    phaseDeg: sky.moonPhaseDeg,
    classicalAspects,
    outerAspects,
    retroClassical,
    retroOuter,
    ingresses,
    stations,
    opportunities: uniq(opportunities).slice(0, 4),
    challenges: uniq(challenges).slice(0, 3),
    overcoming: uniq(overcoming).slice(0, 4),
    ascent,
    disclaimer: "",
    observedNote:
      "Auringon ja Kuun merkit, vaihe, perääntyvät planeetat, merkinvaihdokset ja kulmat ovat tähtitieteellisiä sijainteja. Viikonpäivän hallitsija seuraa kaldealaista viikkohallintaa.",
  };
}


export { WEEKDAY_FI, ZONE };
