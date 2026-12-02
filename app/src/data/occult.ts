import type { PlanetId } from "../lib/signs";

export type OccultPlanet = {
  id: PlanetId;
  order: number;
  kamea: number[][];
  lineSum: number;
  totalSum: number;
  intelligence: string;
  intelligenceNote?: string;
  spirit: string;
  extraNames?: { label: string; name: string }[];
  metal: string;
  colour: string;
  weekdayIndex: number; // 0 = Sunday
  weekdayFi: string;
  incense: string;
  stones: string;
  ritual: { title: string; steps: string[] };
  meditation: { title: string; minutes: number; paragraphs: string[] };
};

function assertKamea(id: string, grid: number[][], line: number, total: number) {
  const n = grid.length;
  const nums = grid.flat();
  if (nums.length !== n * n) throw new Error(id + " size");
  if (new Set(nums).size !== n * n || Math.min(...nums) !== 1 || Math.max(...nums) !== n * n) {
    throw new Error(id + " unique 1..n²");
  }
  for (let i = 0; i < n; i++) {
    const row = grid[i]!.reduce((a, b) => a + b, 0);
    const col = grid.reduce((a, row) => a + row[i]!, 0);
    if (row !== line || col !== line) throw new Error(`${id} line ${i}`);
  }
  const d1 = grid.reduce((a, row, i) => a + row[i]!, 0);
  const d2 = grid.reduce((a, row, i) => a + row[n - 1 - i]!, 0);
  if (d1 !== line || d2 !== line) throw new Error(id + " diagonal");
  if (nums.reduce((a, b) => a + b, 0) !== total) throw new Error(id + " total");
}

const SATURN: number[][] = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];
const JUPITER: number[][] = [
  [4, 14, 15, 1],
  [9, 7, 6, 12],
  [5, 11, 10, 8],
  [16, 2, 3, 13],
];
const MARS: number[][] = [
  [11, 24, 7, 20, 3],
  [4, 12, 25, 8, 16],
  [17, 5, 13, 21, 9],
  [10, 18, 1, 14, 22],
  [23, 6, 19, 2, 15],
];
const SUN: number[][] = [
  [6, 32, 3, 34, 35, 1],
  [7, 11, 27, 28, 8, 30],
  [19, 14, 16, 15, 23, 24],
  [18, 20, 22, 21, 17, 13],
  [25, 29, 10, 9, 26, 12],
  [36, 5, 33, 4, 2, 31],
];
const VENUS: number[][] = [
  [22, 47, 16, 41, 10, 35, 4],
  [5, 23, 48, 17, 42, 11, 29],
  [30, 6, 24, 49, 18, 36, 12],
  [13, 31, 7, 25, 43, 19, 37],
  [38, 14, 32, 1, 26, 44, 20],
  [21, 39, 8, 33, 2, 27, 45],
  [46, 15, 40, 9, 34, 3, 28],
];
const MERCURY: number[][] = [
  [8, 58, 59, 5, 4, 62, 63, 1],
  [49, 15, 14, 52, 53, 11, 10, 56],
  [41, 23, 22, 44, 45, 19, 18, 48],
  [32, 34, 35, 29, 28, 38, 39, 25],
  [40, 26, 27, 37, 36, 30, 31, 33],
  [17, 47, 46, 20, 21, 43, 42, 24],
  [9, 55, 54, 12, 13, 51, 50, 16],
  [64, 2, 3, 61, 60, 6, 7, 57],
];
const MOON: number[][] = [
  [37, 78, 29, 70, 21, 62, 13, 54, 5],
  [6, 38, 79, 30, 71, 22, 63, 14, 46],
  [47, 7, 39, 80, 31, 72, 23, 55, 15],
  [16, 48, 8, 40, 81, 32, 64, 24, 56],
  [57, 17, 49, 9, 41, 73, 33, 65, 25],
  [26, 58, 18, 50, 1, 42, 74, 34, 66],
  [67, 27, 59, 10, 51, 2, 43, 75, 35],
  [36, 68, 19, 60, 11, 52, 3, 44, 76],
  [77, 28, 69, 20, 61, 12, 53, 4, 45],
];

assertKamea("saturn", SATURN, 15, 45);
assertKamea("jupiter", JUPITER, 34, 136);
assertKamea("mars", MARS, 65, 325);
assertKamea("sun", SUN, 111, 666);
assertKamea("venus", VENUS, 175, 1225);
assertKamea("mercury", MERCURY, 260, 2080);
assertKamea("moon", MOON, 369, 3321);

/** Chaldean / Agrippan order: Saturn first, as in Book II ch. 22. */
export const OCCULT_PLANETS: OccultPlanet[] = [
  {
    id: "saturn",
    order: 3,
    kamea: SATURN,
    lineSum: 15,
    totalSum: 45,
    intelligence: "Agiel",
    spirit: "Zazel",
    metal: "Lyijy",
    colour: "musta, tummanharmaa",
    weekdayIndex: 6,
    weekdayFi: "lauantai",
    incense: "myrha, styrax, sypressi",
    stones: "onyksi, musta jaspis, obsidiaani",
    ritual: {
      title: "Saturnuksen raja",
      steps: [
        "Valitse hiljainen paikka. Sytytä musta tai tummanharmaa kynttilä, ja pidä kädessäsi lyijyn sijaan vaikka sileää kiveä, joka painaa kämmentä.",
        "Sano ääneen, mitä rajaa tänään tarvitset: ajan, työn tai levon mittauksen. Saturnuksen hyve on kestävyys, ei rangaistus.",
        "Katso liekkiä, kunnes se on vain liekki. Anna Jaldabaothin ja Ymmärryksen tulla nähdyiksi samassa painossa, ilman että kumpikaan peittää toista.",
        "Kun kuvio on tunnistettu, hellitä ote. Anna myös sen hellittää sinusta. Paino saa jäädä kiveen, ei rintaan.",
        "Sammuta kynttilä yhdellä henkäyksellä. Kiitä rajaa, joka pitää, ja palaa päivään hitaasti.",
      ],
    },
    meditation: {
      title: "Lyijyn hiljaisuus",
      minutes: 5,
      paragraphs: [
        "Istu niin, että selkä löytää seinän tai tuolin. Anna käsien levätä. Tunne lattia.",
        "Hengitä sisään neljään, ulos kuuteen. Jokainen uloshengitys painuu alemmas, kuin lyijy etsisi omaa paikkaansa.",
        "Näe edessäsi tumma kuutio. Se ei vangitse. Se mittaa. Aika kulkee sen särmiä myöten.",
        "Jaldabaoth ja Ymmärrys nousevat tähän mittaan. Et karkota heitä. Annat heidän tulla näkyviin, ja kun näet, ote löystyy itsestään.",
        "Kuutio jää, mutta se on kehys. Sinä hengität kehyksen sisällä vapaasti. Avaa silmät, kun olet valmis.",
      ],
    },
  },
  {
    id: "jupiter",
    order: 4,
    kamea: JUPITER,
    lineSum: 34,
    totalSum: 136,
    intelligence: "Johphiel",
    spirit: "Hismael",
    metal: "Tina",
    colour: "sininen, purppura",
    weekdayIndex: 4,
    weekdayFi: "torstai",
    incense: "olibanum, setri, muskotti",
    stones: "ametisti, lapis lazuli, tina",
    ritual: {
      title: "Jupiterin avaruus",
      steps: [
        "Avaa ikkuna tai astu kynnykselle. Sytytä sininen tai purppura kynttilä. Jos sinulla on tinainen esine tai violetti kivi, aseta se liekin lähelle.",
        "Nimeä yksi asia, jonka haluat antaa kasvaa oikeuden ja anteliaisuuden suuntaan. Jupiterin hyve on laajeneminen, joka ei tukehduta.",
        "Hengitä niin, että rintakehä ehtii avautua. Kutsu voiman tilavuutta, ei ylenpalttisuutta.",
        "Anna Jaon ja Herruuden tulla tietoisuuteen kuin laaja taivas: hallinta, joka suojelee, ja ylpeys, joka voi myös paisua. Katso molempia, kunnes kumpikaan ei vaadi valtaistuinta.",
        "Kiitä avaruutta. Sammuta liekki ja jätä huone hieman avoimemmaksi kuin löysit sen.",
      ],
    },
    meditation: {
      title: "Laajan taivaan alla",
      minutes: 4,
      paragraphs: [
        "Istu suorana, hartiat alhaalla. Kuvittele otsan yläpuolelle avautuva sininen kansi.",
        "Jokaisella hengityksellä tila laajenee sentin verran. Ei räjähdä, vaan avautuu.",
        "Näe tammipuu, jonka oksat eivät kilpaile toistensa kanssa. Jupiter asuu tässä leveydessä.",
        "Herruus näyttää kasvonsa, ja Jao niiden rinnalla. Annat niiden olla näkyvissä. Laajuus ei tarvitse otetta, ja ote putoaa kuin liika viitta.",
        "Palaa huoneen kokoon. Säilytä yksi henkäys, joka on edellistä avarampi.",
      ],
    },
  },
  {
    id: "mars",
    order: 5,
    kamea: MARS,
    lineSum: 65,
    totalSum: 325,
    intelligence: "Graphiel",
    spirit: "Barzabel",
    metal: "Rauta",
    colour: "punainen",
    weekdayIndex: 2,
    weekdayFi: "tiistai",
    incense: "lohikäärmeenveri, pippuri, basilika",
    stones: "verikivi, granaatti, hematiitti",
    ritual: {
      title: "Marsin kirkas terä",
      steps: [
        "Seiso molemmat jalat maassa. Sytytä punainen kynttilä. Rautainen avain, naula tai pelkkä nyrkki, joka avautuu, riittää metalliksi.",
        "Sano, mihin rohkeutta tänään tarvitaan. Marssin hyve on suora teko, ei haava.",
        "Tunne lämpö kämmenissä. Älä suuntaa sitä ketään vastaan. Anna sen olla valmius.",
        "Sabaoth ja Kuninkuus astuvat tähän kuumuuteen. Näet vallan, joka osaa suojella, ja kiivauden, joka osaa myös iskeä. Pidä molemmat näkyvissä, kunnes terä jää teräksi eikä etsi kohdetta.",
        "Avaa nyrkki. Sammuta liekki päättäväisesti. Jätä huoneeseen selkeys, ei savua.",
      ],
    },
    meditation: {
      title: "Kipinä joka ei polta",
      minutes: 4,
      paragraphs: [
        "Seiso tai istu ryhdikkäästi. Tunne jalkapohjat. Purista kämmenet kerran ja avaa ne.",
        "Sisäänhengitys on kipinä rintalastan takana. Uloshengitys jää lämpimäksi, ei teräväksi.",
        "Näe rautainen lanka, joka kulkee selkärankaa pitkin. Se kannattaa, se ei sido.",
        "Kuninkuus ja Sabaoth tulevat tähän lankaan. Annat voimien näyttää muotonsa. Kun näet ne, otteen ei tarvitse jatkaa, ja kuumuus asettuu paikoilleen.",
        "Pudota hartiat. Säilytä valmius ilman taistelua.",
      ],
    },
  },
  {
    id: "sun",
    order: 6,
    kamea: SUN,
    lineSum: 111,
    totalSum: 666,
    intelligence: "Nachiel",
    spirit: "Sorath",
    metal: "Kulta",
    colour: "kulta, keltainen",
    weekdayIndex: 0,
    weekdayFi: "sunnuntai",
    incense: "olibanum, kaneli, sahrami",
    stones: "sitriini, meripihka, aurinkokivi",
    ritual: {
      title: "Auringon avoin kasvo",
      steps: [
        "Istu valon ääreen, ikkunan tai kultaisen tai keltaisen kynttilän luo. Kultasormus tai pelkkä lämmin kolikko käy metalliksi.",
        "Nimeä, mitä haluat tänään näyttää ilman peittämistä. Auringon hyve on näkyväiseksi tuleminen, joka palvelee elämää.",
        "Nosta kasvot kohti valoa. Silmät voivat olla kiinni. Anna lämmön osua otsaan.",
        "Adonaios ja Kiivaus tulevat tähän kirkkauteen. Näet loiston ja sen varjon, joka vaatii tulla nähdyksi yksin. Anna molempien seistä valossa, kunnes kumpikaan ei sokaise.",
        "Kiitä päivää. Sammuta kynttilä, jos käytit sellaista, ja kanna yksi lämmin henkäys mukanasi.",
      ],
    },
    meditation: {
      title: "Kullan kypsyminen",
      minutes: 4,
      paragraphs: [
        "Istu niin, että valo voi osua kasvoihin, vaikka se olisi vain huoneen lamppu.",
        "Hengitä kultaisena kehänä sydämen ympärillä. Kehä ei kiirehdi. Se kypsyy.",
        "Näe aurinko, joka ei ole hymynaama vaan vakava, antelias kiekko.",
        "Kiivaus astuu kiekkoon Adonaioksen kanssa. Annat niiden tulla tietoisuuteen. Kirkkaus ei tarvitse omistajaa, ja ote sulaa lämpöön.",
        "Avaa silmät hitaasti. Säilytä kasvojen avoimuus ilman suoritusta.",
      ],
    },
  },
  {
    id: "venus",
    order: 7,
    kamea: VENUS,
    lineSum: 175,
    totalSum: 1225,
    intelligence: "Hagiel",
    intelligenceNote: "Agrippa nimeää myös monikon Bne Seraphim.",
    spirit: "Kedemel",
    extraNames: [{ label: "Älyt, monikko", name: "Bne Seraphim" }],
    metal: "Kupari",
    colour: "vihreä",
    weekdayIndex: 5,
    weekdayFi: "perjantai",
    incense: "ruusu, bentsoe, santelipuu",
    stones: "smaragdi, malakiitti, ruusukvartsi",
    ritual: {
      title: "Venuksen puutarha",
      steps: [
        "Aseta eteesi vihreä kynttilä ja, jos on, ruusu, kupariesine tai vihreä kivi. Huone saa tuoksua, mutta pelkkä väri riittää.",
        "Sano, mitä sidettä tai kauneutta haluat hoitaa tänään ilman omistamista. Venuksen hyve on sopu, joka jättää toiselle tilan.",
        "Kosketa ranteella toista rannetta, kuin kuparinen lanka sulkeutuisi kevyesti.",
        "Eloaios ja Pronoia astuvat puutarhaan. Näet halun, joka sitoo, ja ennakoivan hoivan, joka avaa. Pidä molemmat silmissä, kunnes sidos on vain lanka, ei köysi.",
        "Kiitä kasvua. Sammuta liekki ja jätä pöydälle yksi kaunis, tarpeeton ele: järjestetty kukka, avoin ikkuna.",
      ],
    },
    meditation: {
      title: "Kuparin pehmeä lanka",
      minutes: 4,
      paragraphs: [
        "Istu pehmeästi. Anna leuan laskeutua hieman. Hengitä vatsaan.",
        "Kuvittele vihreä piha, jossa ei ole kiirettä. Ruusu avautuu omalla ajallaan.",
        "Tunne ranteissa ohut kuparilanka. Se yhdistää, se ei kiristä.",
        "Pronoia ja Eloaios kävelevät tässä puutarhassa. Annat heidän tulla näkyviin. Kun sidos on nähty, se ei enää kiedo, ja lanka jää vain langaksi.",
        "Palaa huoneeseen. Säilytä yksi pehmeä kohta hartioissa.",
      ],
    },
  },
  {
    id: "mercury",
    order: 8,
    kamea: MERCURY,
    lineSum: 260,
    totalSum: 2080,
    intelligence: "Tiriel",
    spirit: "Taphthartharath",
    metal: "Elohopea (perinteessä; tilalle messinki tai tina)",
    colour: "oranssi, kirjava, keltainen",
    weekdayIndex: 3,
    weekdayFi: "keskiviikko",
    incense: "mastiksi, laventeli, fenkoli",
    stones: "akaatti, opaali, kirjava kvartsi",
    ritual: {
      title: "Merkuriuksen avoin kämmen",
      steps: [
        "Istu pöydän ääreen. Sytytä keltainen tai oranssi kynttilä. Elohopeaa ei käytetä; tilalle riittää kynä, kolikko tai pieni kello.",
        "Nimeä yksi viesti, oppimisen kohta tai risteys, joka pyytää tarkkuutta. Merkuriuksen hyve on kieli, joka kulkee eikä takerru.",
        "Avaa kämmenet pöydälle. Kirjoita sana, jos haluat, ja jätä se kesken, jotta liike jää eläväksi.",
        "Oraios ja Hyvyys tulevat merkkien väliin. Näet vaihdon, joka voi myös sekoittaa, ja hyvyyden, joka tarkentaa. Katso molempia, kunnes sana on taas vain sana.",
        "Sulje vihko. Sammuta liekki. Vie yksi selvä lause päivään, ei enempää.",
      ],
    },
    meditation: {
      title: "Merkkien virta",
      minutes: 3,
      paragraphs: [
        "Istu kevyesti, silmät puoliummessa. Tunne hengitys sieraimissa, nopeana ja tarkkana.",
        "Kuvittele risteys, jossa tiet kohtaavat ilman törmäystä. Elohopea virtaa, kun kämmen on auki.",
        "Anna ajatusten kulkea kuin lintujen parvi: näet ne, et tartu yhteenkään.",
        "Hyvyys ja Oraios ilmestyvät parven keskelle. Annat niiden tulla tietoisuuteen. Kun merkit on tunnistettu, ote ei enää kiinnitä niitä, ja ne kulkevat läpi.",
        "Avaa silmät. Säilytä yksi tarkka, kevyt huomio.",
      ],
    },
  },
  {
    id: "moon",
    order: 9,
    kamea: MOON,
    lineSum: 369,
    totalSum: 3321,
    intelligence: "Malkah be-Tarshisim ve-ad Ruachoth Shechalim",
    intelligenceNote: "Agrippan kuun älyjen älyn koko nimi; lyhenne Malkah esiintyy myöhemmässä perinteessä.",
    spirit: "Hasmodai",
    extraNames: [
      { label: "Henkinen henki", name: "Schedbarschemoth Scharthathan" },
    ],
    metal: "Hopea",
    colour: "valkoinen, hopea, vaalea violetti",
    weekdayIndex: 1,
    weekdayFi: "maanantai",
    incense: "jasmiini, kamferi, valkoinen santeli",
    stones: "kuukivi, helmi, seleniitti",
    ritual: {
      title: "Kuun vastaanotto",
      steps: [
        "Himennä valo. Sytytä valkoinen tai hopeinen kynttilä. Hopeinen sormus, kulho vettä tai vaalea kivi riittää.",
        "Sano, mitä haluat tänään vastaanottaa ilman että täytät sitä heti merkityksellä. Kuun hyve on vastaanotto.",
        "Katso veden pintaa tai liekin heijastusta. Älä tulkitse heti. Anna kuvan tulla.",
        "Astafaios ja Jumaluus nousevat pintaan kuin kuun kiekko veteen. Näet vaiheen, joka täyttyy ja tyhjenee. Kun molemmat puolet ovat näkyvissä, ote irtoaa ja kuvajainen jää kuvajaiseksi.",
        "Kiitä yötä, vaikka olisi päivä. Sammuta liekki ja jätä vesi tai kivi paikalleen hetkeksi.",
      ],
    },
    meditation: {
      title: "Vuoksi ja luode",
      minutes: 5,
      paragraphs: [
        "Istu tai makaa. Anna silmien sulkeutua. Tunne ruumiin paino kuin vesi kantaisi.",
        "Hengitys on vuoksi ja luode. Älä säädä sitä. Se tietää mittansa.",
        "Näe hopeinen kiekko, joka ei vaadi kasvoja. Se vain heijastaa.",
        "Jumaluus ja Astafaios tulevat tähän heijastukseen. Annat niiden nousta tietoisuuteen. Kun pinta on nähty, sitä ei tarvitse pidellä, ja kiekko liukenee takaisin veteen.",
        "Palaa huoneen ääniin. Avaa silmät viimeisenä. Säilytä yksi pehmeä, vastaanottava kohta rinnassa.",
      ],
    },
  },
];

export const OCCULT_BY_ID: Record<PlanetId, OccultPlanet> = Object.fromEntries(
  OCCULT_PLANETS.map((p) => [p.id, p]),
) as Record<PlanetId, OccultPlanet>;
