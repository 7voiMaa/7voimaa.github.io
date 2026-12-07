import type { NatalChart } from "../../lib/astro";
import { AYANAMSA_FI, formatDms, type SiderealChart, type SiderealRow } from "../../lib/sidereal";
import {
  CLASSICAL_SEVEN,
  DOMICILE_RULER,
  PLANET_FI,
  SIGN_ELEMENT,
  dignity,
  signDegree,
  type PlanetId,
  type SignName,
} from "../../lib/signs";
import { content } from "../../content";
import {
  ELEMENT_READING,
  PLANET_GEN,
  RETRO_GROUP_LINE,
  RETRO_LINE,
  SIDEREAL_DIGNITY_LINE,
  SIDEREAL_SIGN,
  SIGN_CASE,
} from "../../content/fi/sidereal";

export type SiderealBlock = { id: string; title: string; paragraphs: string[] };

type Element = keyof typeof ELEMENT_READING;

const NUM = ["nolla", "yksi", "kaksi", "kolme", "neljä", "viisi", "kuusi", "seitsemän"];

/** Viisi vaeltajaa valojen jälkeen, kaldealaisessa järjestyksessä Merkuriuksesta Saturnukseen. */
const WANDERERS: PlanetId[] = ["mercury", "venus", "mars", "jupiter", "saturn"];

function listFi(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ja ${items[items.length - 1]}`;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function keyName(key: SiderealRow["key"]): string {
  if (key === "asc") return "nousumerkki";
  if (key === "mc") return "keskitaivas";
  return PLANET_FI[key];
}

/** Kuka merkissä jo on: nimi ja genetiivi viittausta varten. */
type Holder = { name: string; gen: string };

const HOLDER_ASC: Holder = { name: "nousumerkki", gen: "nousumerkin" };
const HOLDER_MC: Holder = { name: "keskitaivas", gen: "keskitaivaan" };
const holderOf = (id: PlanetId): Holder => ({ name: PLANET_FI[id], gen: PLANET_GEN[id] });

function fill(tpl: string, id: PlanetId, sign: SignName): string {
  return tpl
    .replace("{S}", sign)
    .replace("{on}", sign === "Kalat" || sign === "Kaksoset" ? "ovat" : "on")
    .replace("{Pg}", PLANET_GEN[id])
    .replace("{In}", SIGN_CASE[sign].iness)
    .replace("{P}", PLANET_FI[id]);
}

export function composeSidereal(chart: NatalChart, sid: SiderealChart): SiderealBlock[] {
  const c = content();
  const blocks: SiderealBlock[] = [];
  const sun = sid.byKey.sun!;
  const moon = sid.byKey.moon!;
  const asc = sid.byKey.asc;
  const mc = sid.byKey.mc;

  const holders = new Map<SignName, Holder>();
  const lawDone = new Set<SignName>();
  const claim = (sign: SignName, h: Holder) => {
    if (!holders.has(sign)) holders.set(sign, h);
  };
  claim(sun.siderealSign, holderOf("sun"));
  claim(moon.siderealSign, holderOf("moon"));

  // 1. Kehys
  blocks.push({
    id: "frame",
    title: "Kehys",
    paragraphs: [
      `Sideerinen kartta mittaa planeetat kiinteisiin tähtiin. Syntymähetkelläsi ${AYANAMSA_FI[sid.ayanamsaId]}n ayanamsa oli ${formatDms(sid.ayanamsa)}, ja jokainen sijainti on siirretty saman kulman verran taaksepäin.`,
      "Seitsemän voimaa lukee pääkarttasi trooppisesta eläinradasta. Tämä luenta on oma kehyksensä: merkit, hallitsijat ja painotukset luetaan siinä alusta loppuun sideerisestä kartasta.",
    ],
  });

  // 2. Valot
  const lights: string[] = [SIDEREAL_SIGN[sun.siderealSign].sun];
  if (moon.siderealSign === sun.siderealSign) {
    lights.push(`Myös ${SIDEREAL_SIGN[moon.siderealSign].moon} Valot kulkevat samassa merkissä ja puhuvat samalla äänellä.`);
  } else {
    lights.push(SIDEREAL_SIGN[moon.siderealSign].moon);
  }
  const md = signDegree(moon.siderealLon);
  if (chart.timeUnknown && (md < 7 || md > 23)) {
    lights.push("Kuu on lähellä merkin rajaa, ja ilman kellonaikaa sen merkki jää avoimeksi.");
  }
  blocks.push({ id: "lights", title: "Aurinko ja Kuu", paragraphs: lights });

  // 3. Nousu ja keskitaivas
  if (asc && mc) {
    const angles: string[] = [];
    const ruler = DOMICILE_RULER[asc.siderealSign];
    const rulerRow = sid.byKey[ruler]!;
    const rulerLine =
      rulerRow.siderealSign === asc.siderealSign
        ? `Merkin hallitsija ${PLANET_FI[ruler]} on itse nousumerkissä ja vahvistaa sitä.`
        : `Merkin hallitsija ${PLANET_FI[ruler]} on ${SIGN_CASE[rulerRow.siderealSign].iness}, ja sinne nousun voima ohjautuu.`;
    angles.push(`Nousumerkki eli askendentti (AC) on kartan itäinen kynnys. ${SIDEREAL_SIGN[asc.siderealSign].asc} ${rulerLine}`);
    claim(asc.siderealSign, HOLDER_ASC);

    const mcHolder = holders.get(mc.siderealSign);
    let mcLine: string;
    if (mcHolder) {
      mcLine = `Samassa merkissä on ${mcHolder === HOLDER_ASC ? "myös nousumerkki" : mcHolder.name}, joten näkyvä tehtävä nousee samasta lähteestä.`;
    } else {
      mcLine = `Tässä merkissä ${SIDEREAL_SIGN[mc.siderealSign].law}.`;
      lawDone.add(mc.siderealSign);
      claim(mc.siderealSign, HOLDER_MC);
    }
    angles.push(`Keskitaivas (MC, lat. Medium Coeli) on ${SIGN_CASE[mc.siderealSign].iness}. Kartan korkein kohta kertoo näkyvästä tehtävästä. ${mcLine}`);
    blocks.push({ id: "angles", title: "Nousu ja keskitaivas", paragraphs: angles });
  } else {
    blocks.push({
      id: "angles",
      title: "Nousu ja keskitaivas",
      paragraphs: ["Syntymäaika puuttuu, joten nousumerkkiä ja keskitaivasta ei lasketa. Luenta nojaa valoihin ja planeettoihin."],
    });
  }

  // 4. Siirtyneet voimat, ryhmiteltynä sideerisen merkin mukaan
  const moved = sid.rows.filter((r) => r.changed);
  const movedParas: string[] = [];
  if (moved.length === 0) {
    movedParas.push(
      "Kartassasi yksikään sijainti ei vaihda merkkiä. Sideerinen luenta seuraa samoja merkkejä, ja asteluvut kertovat, kuinka lähellä merkin alkua kukin voima on."
    );
  } else {
    const names = moved.map((r) => keyName(r.key));
    movedParas.push(
      `Kehyksen vaihtuessa toiseen merkkiin ${moved.length === 1 ? "siirtyy" : "siirtyvät"} ${listFi(names)}.`
    );
    const groups = new Map<SignName, PlanetId[]>();
    for (const id of WANDERERS) {
      const r = sid.byKey[id]!;
      if (!r.changed) continue;
      groups.set(r.siderealSign, [...(groups.get(r.siderealSign) ?? []), id]);
    }
    let gi = 0;
    let dIndex = 0;
    let rIndex = 0;
    for (const [sign, ids] of groups) {
      const sc = SIGN_CASE[sign];
      const law = SIDEREAL_SIGN[sign].law;
      const holder = holders.get(sign);
      const who = listFi(ids.map((id) => PLANET_FI[id]));
      const verb = ids.length === 1 ? "siirtyy" : "siirtyvät";
      let line: string;
      let inessFirst = false;
      if (holder && lawDone.has(sign)) {
        line =
          ids.length === 1
            ? `${who} ${verb} ${sc.illat}, samaan merkkiin kuin ${holder.name}, ja ${c.interpretations.PLANET_LENS[ids[0]]} voima yhtyy ${holder.gen} työhön.`
            : `${who} ${verb} ${sc.illat}, samaan merkkiin kuin ${holder.name}, ja merkin kenttä tihenee.`;
      } else if (holder) {
        line = `${who} ${verb} ${sc.illat}, samaan merkkiin kuin ${holder.name}. Siellä ${law}.`;
      } else if (ids.length > 1) {
        line = `${who} ${verb} ${sc.illat}, jossa ${law}.`;
      } else {
        const id = ids[0];
        const lens = c.interpretations.PLANET_LENS[id];
        if (gi % 3 === 0) {
          line = `${PLANET_FI[id]} ${verb} ${sc.illat}. Siellä ${lens} voima toimii ${sc.gen} lain mukaan: ${law}.`;
        } else if (gi % 3 === 1) {
          line = `${PLANET_GEN[id]} sideerinen paikka on ${sc.iness}, jossa ${law}.`;
        } else {
          line = `${sc.iness} ${PLANET_FI[id]} kantaa ${lens} voimaa: ${law}.`;
          inessFirst = true;
        }
      }
      lawDone.add(sign);
      claim(sign, holderOf(ids[0]));
      for (const id of ids) {
        const dig = dignity(id, sid.byKey[id]!.siderealLon);
        if (dig) {
          const v = inessFirst ? 0 : dIndex % 2;
          line += " " + fill(SIDEREAL_DIGNITY_LINE[dig][v], id, sign);
          dIndex++;
        }
      }
      const retro = ids.filter((id) => sid.byKey[id]!.retrograde);
      if (retro.length === 1) {
        line += " " + fill(RETRO_LINE[rIndex % RETRO_LINE.length], retro[0], sign);
        rIndex++;
      } else if (retro.length > 1) {
        line +=
          " " +
          RETRO_GROUP_LINE[rIndex % RETRO_GROUP_LINE.length]
            .replace("{L}", listFi(retro.map((id) => PLANET_FI[id])))
            .replace("{all}", retro.length === 2 ? "molemmat" : "kaikki");
        rIndex++;
      }
      movedParas.push(line);
      gi++;
    }
    const stay = WANDERERS.filter((id) => !sid.byKey[id]!.changed);
    if (stay.length > 0 && groups.size > 0) {
      movedParas.push(
        stay.length === 1
          ? `${PLANET_FI[stay[0]]} pysyy merkissään.`
          : `${cap(listFi(stay.map((id) => PLANET_FI[id])))} pysyvät merkeissään.`
      );
    }
  }
  blocks.push({ id: "moved", title: "Siirtyneet voimat", paragraphs: movedParas });

  // 5. Painopiste: seitsemän voiman elementit sideerisessä kartassa
  const counts: Record<Element, number> = { tuli: 0, maa: 0, ilma: 0, vesi: 0 };
  for (const id of CLASSICAL_SEVEN) counts[SIGN_ELEMENT[sid.byKey[id]!.siderealSign]] += 1;
  const order = (Object.keys(counts) as Element[]).sort((a, b) => counts[b] - counts[a]);
  const top = counts[order[0]];
  const tied = order.filter((e) => counts[e] === top);
  const weight: string[] = [];
  if (tied.length > 1) {
    weight.push(
      `Seitsemän voiman painopiste jakautuu ${listFi(tied.map((e) => ELEMENT_READING[e].gen))} kesken, ${tied.length === 2 ? "kumpaankin" : "kuhunkin"} ${NUM[top]}. ${tied
        .map((e, i) => (i === 0 ? `${cap(ELEMENT_READING[e].nom)} antaa ${ELEMENT_READING[e].gives}` : `${ELEMENT_READING[e].nom} ${ELEMENT_READING[e].gives}`))
        .join(", ")}.`
    );
  } else {
    const e = order[0];
    weight.push(
      `Seitsemästä voimasta ${NUM[top]} on sideerisesti ${ELEMENT_READING[e].iness}. Kartan painopiste on siis ${ELEMENT_READING[e].gen} alueella: ${ELEMENT_READING[e].themes}.`
    );
  }
  const missing = order.filter((e) => counts[e] === 0);
  if (missing.length === 1) {
    weight.push(`${cap(ELEMENT_READING[missing[0]].gen)} elementti puuttuu seitsemän joukosta, ja sen laatu on haettava tietoisesti.`);
  } else if (missing.length > 1) {
    weight.push(
      `${cap(listFi(missing.map((e) => ELEMENT_READING[e].gen)))} elementit puuttuvat seitsemän joukosta, ja niiden laatu on haettava tietoisesti.`
    );
  }
  blocks.push({ id: "weight", title: "Painopiste", paragraphs: weight });

  return blocks;
}
