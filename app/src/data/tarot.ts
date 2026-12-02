import type { PlanetId, SignName } from "../lib/signs";

export type CorrespondenceKind = "planet" | "sign" | "element";

export type MajorCard = {
  id: number;
  slug: string;
  numeral: string;
  name: string;
  image: string;
  kind: CorrespondenceKind;
  correspondence: string;
  planetId?: PlanetId;
  sign?: SignName;
  element?: "ilma" | "vesi" | "tuli" | "maa";
  metal?: string;
  tradition: string;
  reading: string;
};

export const MAJOR_ARCANA: MajorCard[] = [
  {
    id: 0,
    slug: "narri",
    numeral: "0",
    name: "Narri",
    image: "/tarot/0-narri.webp",
    kind: "element",
    correspondence: "Ilma",
    element: "ilma",
    tradition:
      "Narri on avoimen tien kortti. Hän astuu tyhjään, eikä tyhjä ole hänelle uhka. Ruusu ja sauva riittävät, ja tuuli kantaa. Tämä on alku, joka ei vielä kurota tulosta.",
    reading:
      "Ilma kulkee, kun kämmen ei kourista. Narrin askel on luottamus siihen, että tie syntyy vasta kun siihen astutaan.",
  },
  {
    id: 1,
    slug: "maagikko",
    numeral: "I",
    name: "Maagikko",
    image: "/tarot/i-maagikko.webp",
    kind: "planet",
    correspondence: "Merkurius",
    planetId: "mercury",
    metal: "Elohopea",
    tradition:
      "Maagikko on tahdon ja kielen kortti. Yksi käsi nousee, toinen avautuu. Välineet ovat valmiina, ja työ alkaa kun kämmen ei purista niitä kiinni.",
    reading:
      "Elohopea pysyy, kun se saa virrata. Merkurius puhuu tässä merkkien, vaihdon ja tarkkuuden kieltä: sana saa muodon, kun sitä ei pidetä vankina.",
  },
  {
    id: 2,
    slug: "ylipapitar",
    numeral: "II",
    name: "Ylipapitar",
    image: "/tarot/ii-ylipapitar.webp",
    kind: "planet",
    correspondence: "Kuu",
    planetId: "moon",
    metal: "Hopea",
    tradition:
      "Ylipapitar on vastaanoton ja muistin kortti. Hän istuu verhon äärellä, ja vesi hänen edessään kantaa tähdet. Tieto tulee tässä hiljaisuudesta, ei selityksestä.",
    reading:
      "Kuu ei työnnä, se vastaanottaa. Tässä toinen puoli kuuntelee, ja sisin liike saa näkyä ilman että sitä pitää nimetä heti.",
  },
  {
    id: 3,
    slug: "keisarinna",
    numeral: "III",
    name: "Keisarinna",
    image: "/tarot/iii-keisarinna.webp",
    kind: "planet",
    correspondence: "Venus",
    planetId: "venus",
    metal: "Kupari",
    tradition:
      "Keisarinna on kasvun ja runsauden kortti. Vehnä kypsyy, ruusu avautuu, ja elämä saa muodon ilman kiirettä. Tämä on hoiva, joka kantaa hedelmää.",
    reading:
      "Venus yhdistää tässä kauneuden ja ravinnon. Se mikä saa kasvaa rauhassa, kypsyy omalla painollaan.",
  },
  {
    id: 4,
    slug: "keisari",
    numeral: "IV",
    name: "Keisari",
    image: "/tarot/iv-keisari.webp",
    kind: "sign",
    correspondence: "Oinas",
    sign: "Oinas",
    tradition:
      "Keisari on rakenteen ja hallinnan kortti. Valtaistuin pitää, raja erottaa, ja tahto saa muodon, jota voi kantaa. Tämä on järjestys, joka suojelee eikä vain kahlitse.",
    reading:
      "Oinaan tuli etsii suuntaa. Tässä voima tarvitsee muodon, jotta se ei hajoa, ja muodon, joka hengittää.",
  },
  {
    id: 5,
    slug: "ylipappi",
    numeral: "V",
    name: "Ylipappi",
    image: "/tarot/v-ylipappi.webp",
    kind: "sign",
    correspondence: "Härkä",
    sign: "Härkä",
    tradition:
      "Ylipappi on opetuksen ja liiton kortti. Avaimet ovat näkyvillä, ja perinne avaa oven sille, joka kuuntelee. Tämä on tie, jota on kuljettu ennenkin.",
    reading:
      "Härkä antaa opetukselle painon. Tieto, joka juurtuu, kantaa; tieto, joka vain toistetaan, jää kuoreksi.",
  },
  {
    id: 6,
    slug: "rakastavaiset",
    numeral: "VI",
    name: "Rakastavaiset",
    image: "/tarot/vi-rakastavaiset.webp",
    kind: "sign",
    correspondence: "Kaksoset",
    sign: "Kaksoset",
    tradition:
      "Rakastavaiset ovat valinnan ja liiton kortti. Kaksi seisoo vastakkain, ja kolmas valo on heidän yläpuolellaan. Tämä ei ole vain rakkautta, vaan tien valitsemista sydän avoinna.",
    reading:
      "Kaksosissa kohtaaminen vaatii molemmat äänet. Valinta on aito, kun kumpikaan puoli ei peitä toista.",
  },
  {
    id: 7,
    slug: "vaunut",
    numeral: "VII",
    name: "Vaunut",
    image: "/tarot/vii-vaunut.webp",
    kind: "sign",
    correspondence: "Rapu",
    sign: "Rapu",
    tradition:
      "Vaunut ovat tahdon ja suunnan kortti. Kaksi voimaa odottaa valjastettuina, ja kuljettaja pitää ne yhdessä. Voitto on tässä hallittua liikettä, ei pelkkää vauhtia.",
    reading:
      "Ravun vesi kantaa muistoa, ja vaunut vievät sen eteenpäin. Suunta syntyy, kun tunne ja tahto kulkevat samassa valjaissa.",
  },
  {
    id: 8,
    slug: "voima",
    numeral: "VIII",
    name: "Voima",
    image: "/tarot/viii-voima.webp",
    kind: "sign",
    correspondence: "Leijona",
    sign: "Leijona",
    tradition:
      "Voima on lempeän rohkeuden kortti. Käsi lepää leijonan otsalla, eikä kumpikaan alista toista. Todellinen voima ei tarvitse väkivaltaa.",
    reading:
      "Leijonan tuli kesyyntyy, kun sitä ei tukahduteta. Tässä rohkeus on yhteyttä: intohimo saa olla läsnä ilman että se hallitsee.",
  },
  {
    id: 9,
    slug: "erakko",
    numeral: "IX",
    name: "Erakko",
    image: "/tarot/ix-erakko.webp",
    kind: "sign",
    correspondence: "Neitsyt",
    sign: "Neitsyt",
    tradition:
      "Erakko on sisäisen valon kortti. Lyhty riittää, polku on kapea, ja hiljaisuus on työ. Viisaus etsitään yksin, jotta se voidaan tuoda takaisin.",
    reading:
      "Neitsyen tarkkuus kääntyy sisään. Tässä erottautuminen ei ole pakoa, vaan tilaa, jossa olennainen tulee näkyviin.",
  },
  {
    id: 10,
    slug: "onnenpyora",
    numeral: "X",
    name: "Onnenpyörä",
    image: "/tarot/x-onnenpyora.webp",
    kind: "planet",
    correspondence: "Jupiter",
    planetId: "jupiter",
    metal: "Tina",
    tradition:
      "Onnenpyörä on kiertokulun kortti. Mikä nousee, laskee, ja keskus pysyy. Onni ei ole palkinto vaan liike, jonka keskeltä voi katsoa.",
    reading:
      "Jupiter avaa tässä laajenemisen. Kierto ei vaadi takertumista huippuun eikä pelkoa pohjasta, kun keskus on tunnistettu.",
  },
  {
    id: 11,
    slug: "oikeus",
    numeral: "XI",
    name: "Oikeus",
    image: "/tarot/xi-oikeus.webp",
    kind: "sign",
    correspondence: "Vaaka",
    sign: "Vaaka",
    tradition:
      "Oikeus on tasapainon ja totuuden kortti. Vaaka punnitsee, miekka erottaa. Tämä on selkeys, joka ei kumarra puolta.",
    reading:
      "Vaa'an ilma vaatii rehellisyyttä molempiin suuntiin. Oikea mitta syntyy, kun molemmat kupit saavat olla näkyvissä.",
  },
  {
    id: 12,
    slug: "hirtetty",
    numeral: "XII",
    name: "Hirtetty",
    image: "/tarot/xii-hirtetty.webp",
    kind: "element",
    correspondence: "Vesi",
    element: "vesi",
    tradition:
      "Hirtetty on antautumisen kortti. Maailma kääntyy, ja rauha on ylösalaisin. Tämä ei ole rangaistus, vaan näköala, joka avautuu vasta kun ponnistelu taukoaa.",
    reading:
      "Vesi opettaa päästämään irti suunnan vaatimuksesta. Kun asento kääntyy, sama maisema näyttää toisen kasvonsa.",
  },
  {
    id: 13,
    slug: "kuolema",
    numeral: "XIII",
    name: "Kuolema",
    image: "/tarot/xiii-kuolema.webp",
    kind: "sign",
    correspondence: "Skorpioni",
    sign: "Skorpioni",
    tradition:
      "Kuolema on muutoksen kortti. Vanha muoto päättyy, ja kynnys avautuu. Tämä ei ole tuho vaan siirtymä: ruusu ja luotu nahka kertovat, että elämä jatkuu toisessa asussa.",
    reading:
      "Skorpioni tuntee lopun ja alun samassa pisteessä. Se mikä on valmista lähtemään, saa lähteä, jotta uusi muoto voi tulla.",
  },
  {
    id: 14,
    slug: "kohtuus",
    numeral: "XIV",
    name: "Kohtuus",
    image: "/tarot/xiv-kohtuus.webp",
    kind: "sign",
    correspondence: "Jousimies",
    sign: "Jousimies",
    tradition:
      "Kohtuus on sekoittamisen kortti. Yksi malja vuodatetaan toiseen, jalka vedessä, jalka kivellä. Tämä on taiteen mitta: kaksi virtaa, yksi liike.",
    reading:
      "Jousimiehen tuli löytää tässä tien, joka yhdistää. Alkemia on seos, joka ei katkaise kumpaakaan puolta.",
  },
  {
    id: 15,
    slug: "paholainen",
    numeral: "XV",
    name: "Paholainen",
    image: "/tarot/xv-paholainen.webp",
    kind: "sign",
    correspondence: "Kauris",
    sign: "Kauris",
    tradition:
      "Paholainen on sidoksen kortti. Ketju on näkyvillä, ja se on löysä. Kahle ei pidä, jos sen näkee. Tämä on kiusaus, halu ja voima, joka muuttuu vankilaksi vain kun sitä ei tunnisteta.",
    reading:
      "Kauris rakentaa muodon, joka voi myös kangistaa. Kun sidos tulee tietoisuuteen, ote irtoaa molempiin suuntiin ja kahle liukenee.",
  },
  {
    id: 16,
    slug: "torni",
    numeral: "XVI",
    name: "Torni",
    image: "/tarot/xvi-torni.webp",
    kind: "planet",
    correspondence: "Mars",
    planetId: "mars",
    metal: "Rauta",
    tradition:
      "Torni on paljastuksen kortti. Salama iskee, kruunu putoaa, ja rakenne, joka ei enää kanna, avautuu. Tämä on totuus, joka saapuu äkkiä.",
    reading:
      "Mars ei säästä kuorta. Se mikä oli pidetty pystyssä pelolla, saa kaatua, jotta ilma pääsee sisään.",
  },
  {
    id: 17,
    slug: "tahti",
    numeral: "XVII",
    name: "Tähti",
    image: "/tarot/xvii-tahti.webp",
    kind: "sign",
    correspondence: "Vesimies",
    sign: "Vesimies",
    tradition:
      "Tähti on toivon ja uudistuksen kortti. Vesi palaa maahan ja altaaseen, ja yksi suuri tähti palaa yläpuolella. Tämä on lupaus, joka seuraa myrskyä.",
    reading:
      "Vesimiehen ilma avaa taivaan. Tässä uudistus on hiljaista: vesi palautuu, ja valo riittää ilman että sitä pitää tavoitella.",
  },
  {
    id: 18,
    slug: "kuu",
    numeral: "XVIII",
    name: "Kuu",
    image: "/tarot/xviii-kuu.webp",
    kind: "sign",
    correspondence: "Kalat",
    sign: "Kalat",
    tradition:
      "Kuu on syvyyden ja polun kortti. Tie kulkee tornien välistä, ja altaasta nousee se, mikä oli pinnan alla. Tämä on unen, pelon ja näyn maa, jossa totuus saapuu kuvina.",
    reading:
      "Kalojen vesi ei vaadi, että kaikki on jo kirkasta. Polku kulkee silti, ja syvyys saa tulla nähdyksi ilman että sitä tarvitsee karkottaa.",
  },
  {
    id: 19,
    slug: "aurinko",
    numeral: "XIX",
    name: "Aurinko",
    image: "/tarot/xix-aurinko.webp",
    kind: "planet",
    correspondence: "Aurinko",
    planetId: "sun",
    metal: "Kulta",
    tradition:
      "Aurinko on kirkkauden ja ilon kortti. Valo ei peittele, ja elämä saa näkyä. Tämä on päivä, jossa kasvot voidaan nostaa ylös.",
    reading:
      "Kulta kypsyy lämmössä. Tässä näkyväiseksi tuleminen on lahja, ei suoritus, ja valo palvelee elämää.",
  },
  {
    id: 20,
    slug: "tuomio",
    numeral: "XX",
    name: "Tuomio",
    image: "/tarot/xx-tuomio.webp",
    kind: "element",
    correspondence: "Tuli",
    element: "tuli",
    tradition:
      "Tuomio on kutsun ja heräämisen kortti. Torvi soi, ja se mikä oli veden alla, nousee. Tämä on uusi aika, joka alkaa kuulemisesta.",
    reading:
      "Tuli kutsuu esiin. Herääminen ei ole tuomio rangaistuksena, vaan ääni, joka palauttaa siihen, mikä oli jo tiedossa.",
  },
  {
    id: 21,
    slug: "maailma",
    numeral: "XXI",
    name: "Maailma",
    image: "/tarot/xxi-maailma.webp",
    kind: "planet",
    correspondence: "Saturnus",
    planetId: "saturn",
    metal: "Lyijy",
    tradition:
      "Maailma on täyttymyksen kortti. Kehä sulkeutuu, tanssi on valmis, ja muoto on kokonainen. Tämä on päätös, joka avaa uuden kierroksen.",
    reading:
      "Saturnus antaa ajalle kehyksen. Tässä työ tulee valmiiksi, ja rakenne hengittää: kokonaisuus ei ole vankila vaan tanssin kehä.",
  },
];

export const MAJOR_BY_ID: Record<number, MajorCard> = Object.fromEntries(
  MAJOR_ARCANA.map((c) => [c.id, c]),
) as Record<number, MajorCard>;

export const MAJOR_BY_SLUG: Record<string, MajorCard> = Object.fromEntries(
  MAJOR_ARCANA.map((c) => [c.slug, c]),
);

export const SIGN_TRUMP_ID: Record<SignName, number> = {
  Oinas: 4,
  Härkä: 5,
  Kaksoset: 6,
  Rapu: 7,
  Leijona: 8,
  Neitsyt: 9,
  Vaaka: 11,
  Skorpioni: 13,
  Jousimies: 14,
  Kauris: 15,
  Vesimies: 17,
  Kalat: 18,
};

export const PLANET_TRUMP_ID: Partial<Record<PlanetId, number>> = {
  mercury: 1,
  moon: 2,
  venus: 3,
  jupiter: 10,
  mars: 16,
  sun: 19,
  saturn: 21,
};

export function cardById(id: number): MajorCard {
  const c = MAJOR_BY_ID[id];
  if (!c) throw new Error("Unknown tarot id " + id);
  return c;
}

export function cardFromSlugOrId(key: string): MajorCard | undefined {
  if (MAJOR_BY_SLUG[key]) return MAJOR_BY_SLUG[key];
  const n = Number(key);
  if (Number.isInteger(n) && MAJOR_BY_ID[n]) return MAJOR_BY_ID[n];
  const upper = key.toUpperCase();
  return MAJOR_ARCANA.find((c) => c.numeral === upper || c.numeral === key);
}

export function planetTrump(id: PlanetId): MajorCard | undefined {
  const n = PLANET_TRUMP_ID[id];
  return n === undefined ? undefined : cardById(n);
}

export function signTrump(sign: SignName): MajorCard {
  return cardById(SIGN_TRUMP_ID[sign]);
}
