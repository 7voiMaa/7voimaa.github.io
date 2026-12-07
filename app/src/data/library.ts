export type SourceKind = "primaariteksti" | "historiallinen tutkimus" | "nykyaikainen tulkinta";

export type LibraryEntry = {
  id: string;
  title: string;
  author: string;
  year?: string;
  kind: SourceKind;
  tags: string[];
  summary: string;
  note?: string;
};

export const SOURCE_KIND_FI: Record<SourceKind, string> = {
  primaariteksti: "Primaariteksti",
  "historiallinen tutkimus": "Historiallinen tutkimus",
  "nykyaikainen tulkinta": "Nykyaikainen tulkinta",
};

export const LIBRARY: LibraryEntry[] = [
  {
    id: "nhl",
    title: "The Nag Hammadi Library in English",
    author: "James M. Robinson (toim.)",
    year: "1977 (myöhemmät laitokset)",
    kind: "primaariteksti",
    tags: ["gnostilaisuus", "Nag Hammadi"],
    summary:
      "Englanninnoskooste Nag Hammadin koodekseista. Sisältää muun muassa Johanneksen apokryfin.",
  },
  {
    id: "apocryphon-john",
    title: "Johanneksen apokryfi (Apocryphon of John)",
    author: "tuntematon; käsikirjoitukset NHC II,1; III,1; IV,1 ja BG 8502,2",
    kind: "primaariteksti",
    tags: ["gnostilaisuus", "arkonit"],
    summary:
      "Kertomus luojahahmosta ja valloista. Käsikirjoitukset eivät ole identtisiä: seitsemän ja kahdentoista vallan nimet ja järjestys vaihtelevat. Pitkä versio (NHC II, IV) liittää seitsemään valtaan feminiiniset voimat (hyvyys, ennakkonäkemys, jumaluus, herruus, kuninkuus, kiivaus, ymmärrys); lyhyt versio (BG 8502, NHC III) poikkeaa nimissä ja järjestyksessä. Teksti ei esitä yhtä, yhtenäistä planeettamappingia, vaikka myöhemmät esoteeriset lukijat ovat yhdistäneet valtoja planeettoihin ja eläinrataan.",
  },
  {
    id: "origin-world",
    title: "Maailman synty (On the Origin of the World)",
    author: "tuntematon; NHC II,5 (rinnakkaiskatkelma XIII,2)",
    kind: "primaariteksti",
    tags: ["gnostilaisuus", "arkonit"],
    summary:
      "Kosmologinen kertomus, jossa esiintyy muun muassa Jaldabaoth ja Sabaoth. Hahmojen roolit eivät ole samat kuin kaikissa muissa Nag Hammadin teksteissä; Sabaothin \"kääntymys\" on tämän perinteen tunnusomaisia piirteitä.",
  },
  {
    id: "hypostasis",
    title: "Arkonien hypostaasi (Hypostasis of the Archons)",
    author: "tuntematon; NHC II,4",
    kind: "primaariteksti",
    tags: ["gnostilaisuus", "arkonit"],
    summary:
      "Kertomus arkonien vallasta ja sen rajoista. Nimet ja juoni risteävät Maailman synnyn kanssa, mutta tekstit eivät ole yksi ja sama järjestelmä.",
  },
  {
    id: "pistis-sophia",
    title: "Pistis Sofia (Pistis Sophia)",
    author: "tuntematon; säilynyt Askew-koodeksissa (British Library)",
    year: "todennäköisesti 200–300-luku; läntinen julkaisu 1800-luvulta",
    kind: "primaariteksti",
    tags: ["gnostilaisuus", "Sofia"],
    summary:
      "Koptilainen teos Pistis Sofian laskeutumisesta ja nostamisesta. Säilynyt Askew-koodeksissa.",
  },
  {
    id: "king-john",
    title: "The Secret Revelation of John",
    author: "Karen L. King",
    year: "2006",
    kind: "historiallinen tutkimus",
    tags: ["gnostilaisuus", "tutkimus"],
    summary:
      "Johanneksen apokryfin tutkimus ja käännös kontekstissaan. Hyödyllinen, kun haluaa erottaa käsikirjoitusversiot myöhemmistä yhtenäistävistä luennoista.",
  },
  {
    id: "williams",
    title: "Rethinking \"Gnosticism\": An Argument for Dismantling a Dubious Category",
    author: "Michael A. Williams",
    year: "1996",
    kind: "historiallinen tutkimus",
    tags: ["gnostilaisuus", "tutkimus"],
    summary:
      "Tutkimus gnostilaisuuden käsitteestä ja sen rajoista.",
  },
  {
    id: "tetrabiblos",
    title: "Tetrabiblos (Apotelesmatika)",
    author: "Claudius Ptolemaios",
    year: "100-luku",
    kind: "primaariteksti",
    tags: ["astrologia", "hellenismi"],
    summary:
      "Keskeinen antiikin astrologinen teos. Kotipaikat (domicilia) ja ylennykset esitetään tässä perinteessä. Eläinrata on trooppinen. Teos on astrologinen, ei tähtitieteellinen taulukko (Ptolemaioksen Almagest on eri teos).",
  },
  {
    id: "valens",
    title: "Anthologia",
    author: "Vettius Valens",
    year: "100-luku",
    kind: "primaariteksti",
    tags: ["astrologia", "hellenismi"],
    summary:
      "Laaja hellenistisen astrologian käsikirja, joka dokumentoi käytäntöjä (huoneet, sekti, arvot) läheltä ajan ammattilaisia. Säilyy kreikaksi; nykyaikaiset käännökset vaihtelevat.",
  },
  {
    id: "brennan",
    title: "Hellenistic Astrology: The Study of Fate and Fortune",
    author: "Chris Brennan",
    year: "2017",
    kind: "historiallinen tutkimus",
    tags: ["astrologia", "tutkimus"],
    summary:
      "Selkeä johdatus hellenistiseen astrologiaan, mukaan lukien kokomerkin huoneet, kotiarvot ja sekti. Nykyaikainen tutkimus, ei primaariteksti.",
  },
  {
    id: "corpus-hermeticum",
    title: "Corpus Hermeticum",
    author: "Hermetiset tutkielmat (erä aikakausina koottu)",
    year: "n. 100–300",
    kind: "primaariteksti",
    tags: ["hermetismi", "alkemia"],
    summary:
      "Filosofis-uskonnollisia dialogeja, joissa kosmos, mieli ja jumalallinen järjestys kietoutuvat. Ei ole yhtä alkemian käsikirjaa, vaikka myöhempi alkemia luki näitä tekstejä.",
  },
  {
    id: "agrippa",
    title: "De occulta philosophia libri tres (Three Books of Occult Philosophy)",
    author: "Heinrich Cornelius Agrippa",
    year: "1533",
    kind: "primaariteksti",
    tags: ["alkemia", "numerologia", "magia"],
    summary:
      "Renessanssin okkulttinen synteesi. Toisessa kirjassa esitetään planeettojen taikaneliöt (kameat) ja numeerisia vastaavuuksia. Agrippa kokoaa monia lähteitä; kaikki ei ole yhtä vanhaa perinnettä.",
  },
  {
    id: "principe",
    title: "The Secrets of Alchemy",
    author: "Lawrence M. Principe",
    year: "2012",
    kind: "historiallinen tutkimus",
    tags: ["alkemia", "tutkimus"],
    summary:
      "Historiallinen tutkimus alkemiasta laboratorio- ja symboliperinteenä. Auttaa erottamaan kemian historian myöhemmästä esoteerisesta tulkinnasta.",
  },
  {
    id: "thoth",
    title: "The Book of Thoth",
    author: "Aleister Crowley",
    year: "1944",
    kind: "nykyaikainen tulkinta",
    tags: ["tarot", "Golden Dawn"],
    summary:
      "Thoth-pakan kirja. Planeetta- ja värivastaavuudet nojaavat Golden Dawnin perinteeseen (esim. Liber 777:n asteikot). Tämä on 1900-luvun esoteerinen järjestelmä, ei antiikin astrologiaa.",
  },
  {
    id: "liber777",
    title: "Liber 777",
    author: "Aleister Crowley (Golden Dawn -tauluihin pohjaten)",
    year: "1909 / myöhemmät laitokset",
    kind: "nykyaikainen tulkinta",
    tags: ["tarot", "värit", "Golden Dawn"],
    summary:
      "Vastaavuustauluja (sephirot, planeetat, väriasteikot King & Queen scale). Traditiot ja sarakkeet eivät ole keskenään identtisiä; taulu on synteesi, ei \"luonnonlaki\".",
  },
  {
    id: "timaeus",
    title: "Timaios",
    author: "Platon",
    kind: "primaariteksti",
    tags: ["filosofia", "geometria"],
    summary:
      "Kosmologinen dialogi, jossa demiurgi järjestää maailman geometrisin rakentein. Tärkeä lateraalinen lähde myöhemmälle gnostilaiselle ja hermetiselle luojakuvastolle, mutta ei gnostilainen teksti itse.",
  },
];

export function searchLibrary(q: string): LibraryEntry[] {
  const s = q.trim().toLowerCase();
  if (!s) return LIBRARY;
  return LIBRARY.filter((e) =>
    [e.title, e.author, e.summary, ...e.tags].join(" ").toLowerCase().includes(s)
  );
}
