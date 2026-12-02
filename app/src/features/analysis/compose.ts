import type { AspectHit, NatalChart, SkySnapshot } from "../../lib/astro";
import { ASPECT_FI, HOUSE_SYSTEM_FI, describePlacement, formatZodiac, moonPhaseLabel } from "../../lib/astro";
import { birthDateNumbers } from "../../lib/numerology";
import {
  ARCHON_FI,
  CLASSICAL_SEVEN,
  DIGNITY_FI,
  DOMICILE_RULER,
  PLANET_FI,
  PLANET_METAL,
  type PlanetId,
} from "../../lib/signs";
import { content } from "../../content";
import { formatArchonPair } from "../../data/archon-pairs";

export type AnalysisBlock = {
  id: string;
  title: string;
  paragraphs: string[];
};

function aspectLine(h: AspectHit, natal = false): string {
  const left = natal ? `kauttakulkeva ${PLANET_FI[h.a]}` : PLANET_FI[h.a];
  const right = natal ? `syntymän ${PLANET_FI[h.b]}` : PLANET_FI[h.b];
  const app = h.applying ? "lähestyvä" : "etääntyvä";
  return `${left} ${ASPECT_FI[h.type]} ${right} (orbi ${h.orb.toFixed(1)}°, ${app})`;
}

function planetParagraph(chart: NatalChart, id: PlanetId): string {
  const c = content();
  const p = chart.byId[id];
  const ruler = DOMICILE_RULER[p.sign];
  const signText = c.interpretations.SIGN_TEXT[p.sign].body;
  const lens = c.interpretations.PLANET_LENS[id];
  const dig = p.dignity ? ` Perinteinen arvo tässä merkissä: ${DIGNITY_FI[p.dignity]}.` : " Merkissä ei ole klassista koti- tai ylennysarvoa eikä sen vastakohtia.";
  const house =
    p.house && c.interpretations.HOUSE_TEXT[p.house]
      ? ` ${c.interpretations.HOUSE_TEXT[p.house].title}: ${c.interpretations.HOUSE_TEXT[p.house].body}`
      : chart.timeUnknown
        ? " Huonetta ei merkitä, koska syntymäaika on tuntematon."
        : "";
  const owned =
    ruler === id
      ? ` ${PLANET_FI[id]} on omassa kotimerkissään.`
      : ` Merkkiä hallitsee perinteessä ${PLANET_FI[ruler]} — ${lens} kohtaaminen ${c.interpretations.PLANET_LENS[ruler]} kanssa.`;
  const retro = p.retrograde
    ? " Näennäinen liike on perääntyvä: suunta kääntyy sisään."
    : "";
  const aspects = chart.aspects
    .filter((a) => a.a === id || a.b === id)
    .filter((a) => CLASSICAL_SEVEN.includes(a.a) && CLASSICAL_SEVEN.includes(a.b))
    .slice(0, 4);
  const asp =
    aspects.length > 0
      ? " Aspektit: " + aspects.map((a) => aspectLine(a)).join("; ") + "."
      : " Ei tiukkoja major-aspekteja muihin klassisiin voimiin tällä orbisäännöllä.";
  return `${describePlacement(p)}. ${signText}${owned}${dig}${house}${retro}${asp}`;
}

function alchemySuggestion(chart: NatalChart): string[] {
  const hard = chart.aspects.filter(
    (a) =>
      (a.type === "square" || a.type === "opposition") &&
      CLASSICAL_SEVEN.includes(a.a) &&
      CLASSICAL_SEVEN.includes(a.b)
  );
  const sat = chart.byId.saturn;
  const dignified = CLASSICAL_SEVEN.filter((id) => chart.byId[id].dignity === "kotiarvo" || chart.byId[id].dignity === "ylennys");
  const out: string[] = [];
  if (hard.length >= 3 || sat.dignity === "vastakoti" || sat.dignity === "lankeemus") {
    out.push(
      "Kartassa on runsaasti kitkaa tai Saturnus on rasitetussa arvossa. Symbolisesti tämä muistuttaa nigredoa: ensin on nähtävä, mikä on raskasta, ennen kuin sitä yritetään kirkastaa. Voimaa ei poisteta."
    );
  } else if (hard.length === 0 && dignified.length >= 2) {
    out.push(
      "Klassiset voimat ovat tässä kartassa suhteellisen sujuvissa yhteyksissä ja osa niistä omassa tai ylennetyssä merkissä. Tämä ei ole \"helppo elämä\" vaan muistutus, että sujuvuuskin vaatii tietoisuutta — albedo voi jäädä pesemättä, jos mikään ei hankaa."
    );
  } else {
    out.push(
      "Kartassa on sekä kitkaa että sujuvuutta. Solve et coagula: erota, mikä on vääristymää, ja kokoa voima uudelleen. Vaihe ei ole tuomio vaan työhypoteesi."
    );
  }
  const metals = CLASSICAL_SEVEN.map((id) => `${PLANET_FI[id]}–${PLANET_METAL[id]}`).join(", ");
  out.push(`Seitsemän metallia pysyvät kuvassa: ${metals}. Mikään niistä ei ole hylättäväksi tarkoitettu.`);
  return out;
}

export function composeAnalysis(chart: NatalChart, sky: SkySnapshot, transitHits: AspectHit[] = []): AnalysisBlock[] {
  const c = content();
  const blocks: AnalysisBlock[] = [];
  const sun = chart.byId.sun;
  const moon = chart.byId.moon;
  const over: string[] = [];
  over.push(
    `Tämä analyysi on koostettu sijainneista, ei yleislauseista. Aurinko on ${formatZodiac(sun.lon)}, Kuu ${formatZodiac(moon.lon)}.`
  );
  if (chart.timeUnknown) {
    over.push(
      "Syntymäaika on tuntematon: nousua, huoneita ja päivä/yö-sektitystä ei käytetä. Laskenta käyttää keskipäivää merkkien osalta. Kuu liikkuu noin 13° vuorokaudessa, joten merkinrajan lähellä tulos on epävarma."
    );
    if (chart.moonCuspWarning) over.push("Kuu on merkinrajan läheisyydessä: merkkipäätelmä on erityisen ehdollinen.");
  } else {
    over.push(
      `Nousu on ${formatZodiac(chart.asc!)} ja keskitaivas ${formatZodiac(chart.mc!)}. Kartta on ${chart.dayChart ? "päiväkartta (Aurinko horisontin yläpuolella)" : "yökartta (Aurinko horisontin alapuolella)"} — hellenistinen sekti perustuu tähän eroon.`
    );
    if (chart.houseFallback) over.push(chart.houseFallback);
    over.push(`Huonejärjestelmä: ${chart.houses ? HOUSE_SYSTEM_FI[chart.houses.system] : "—"}.`);
  }
  const el = chart.elements;
  const mo = chart.modalities;
  over.push(
    `Klassisten seitsemän voiman elementit: tuli ${el.tuli}, maa ${el.maa}, ilma ${el.ilma}, vesi ${el.vesi}. Modaliteetit: kardinaali ${mo.kardinaali}, kiinteä ${mo.kiinteä}, muuttuva ${mo.muuttuva}. Tämä on laskennallinen jakauma, ei luonnekuvaus.`
  );
  blocks.push({ id: "overview", title: "Yleiskuva", paragraphs: over });

  const powerParas = CLASSICAL_SEVEN.map((id) => planetParagraph(chart, id));
  blocks.push({ id: "powers", title: "Seitsemän voimaa kartassa", paragraphs: powerParas });

  const archonParas: string[] = [
    "Nämä polut ovat arkkityyppejä. Maskuliininen ja feminiininen nimi kuuluvat yhteen: liitto, ei toisen tuhoaminen. Kysy, missä tunnistat liikkeen.",
  ];
  for (const a of c.archons) {
    const p = chart.byId[a.id];
    const tense = chart.aspects.filter(
      (h) =>
        (h.a === a.id || h.b === a.id) &&
        (h.type === "square" || h.type === "opposition") &&
        CLASSICAL_SEVEN.includes(h.a) &&
        CLASSICAL_SEVEN.includes(h.b)
    );
    const hook =
      tense.length > 0
        ? ` ${PLANET_FI[a.id]} on kitkassa: ${tense.slice(0, 2).map((h) => aspectLine(h)).join("; ")}.`
        : "";
    archonParas.push(
      `${PLANET_FI[a.id]} / ${formatArchonPair(a.id) ?? ARCHON_FI[a.id]} (${formatZodiac(p.lon)}). Alkuperäinen ilmaus: ${a.original} Vääristymä: ${a.distortion} Muutospolku: ${a.path}${hook}`
    );
  }
  blocks.push({ id: "archons", title: "Arkkityypit ja muutospolut", paragraphs: archonParas });

  blocks.push({ id: "alchemy", title: "Alkeminen ehdotus", paragraphs: alchemySuggestion(chart) });

  const nums: string[] = [];
  const iso = chart.input.date;
  const bn = birthDateNumbers(iso);
  nums.push(
    `Syntymäpäivän numeroiden summa on ${bn.digitSum}, pythagoralaisella redusoinnilla (mestariluvut 11, 22, 33 säilyttäen) ${bn.lifePathPyth}.`
  );
  nums.push(
    `Päivän luku on ${bn.dayNumber}. Kaldealainen planeettajärjestys ja Agrippan neliöt ovat eri perinne kuin nim- tai päivämääränumerologia; niitä ei yhdistetä tässä yhdeksi \"kohtaloluvuksi\".`
  );
  blocks.push({ id: "numerology", title: "Numerologiset jäljet", paragraphs: nums });

  const trans: string[] = [
    `Tähtitieteellinen tilanne nyt: Kuu on ${formatZodiac(sky.byId.moon.lon)}, vaihe: ${moonPhaseLabel(sky.moonPhaseDeg)}. Perääntyvät: ${CLASSICAL_SEVEN.filter((id) => sky.byId[id].retrograde).map((id) => PLANET_FI[id]).join(", ") || "ei klassisia planeettoja"}.`,
  ];
  if (transitHits.length) {
    trans.push("Kauttakulut syntymäkarttaan:");
    trans.push(
      ...transitHits
        .filter((h) => CLASSICAL_SEVEN.includes(h.a) || CLASSICAL_SEVEN.includes(h.b))
        .slice(0, 8)
        .map((h) => aspectLine(h, true) + ".")
    );
  } else {
    trans.push("Tällä orbisäännöllä ei ole juuri nyt tiukkoja major-kauttakulkuja klassisiin syntymävoimiin, tai lista koostetaan näkymässä erikseen.");
  }
  blocks.push({ id: "transits", title: "Kauttakulut nyt", paragraphs: trans });

  const qs = [
    `Missä ${PLANET_FI[sun.id]} merkissä ${sun.sign} (hallitsija ${PLANET_FI[DOMICILE_RULER[sun.sign]]}) kutsuu sinua olemaan näkyvä olematta ainoa valo?`,
    `Miten ${PLANET_FI[moon.id]} merkissä ${moon.sign} hoitaa ja sitoo — ja mistä voisit irrottaa otteen rikkomatta hoivaa?`,
    "Mikä seitsemästä voimasta on kartassasi rasitettu, ja mitä tapahtuisi, jos et yrittäisi tuhota sitä vaan tunnistaa sen vääristymän?",
    "Missä yhteisessä rakenteessa (työ, suku, kieli, laki) tunnistat saman liikkeen kuin omassa psyykessäsi?",
  ];
  if (chart.asc) {
    qs.push(`Nousu ${formatZodiac(chart.asc)} on tapa tulla näkyviin. Onko se kilpi, kutsu vai tapa, jota et ole valinnut?`);
  }
  blocks.push({ id: "questions", title: "Kysymyksiä tutkittavaksi", paragraphs: qs });

  return blocks;
}

export function analysisToText(title: string, blocks: AnalysisBlock[]): string {
  const parts = [title, ""];
  for (const b of blocks) {
    parts.push(b.title, "");
    for (const p of b.paragraphs) parts.push(p, "");
  }
  return parts.join("\n");
}

