import type { KnowledgeKind } from "../../lib/colors";
import type { PlanetId } from "../../lib/signs";

export type LabeledBlock = {
  title: string;
  kind: KnowledgeKind;
  body: string;
};

export type ColorRow = {
  tradition: string;
  kind: KnowledgeKind;
  text: string;
};

export type PlanetDoc = {
  id: PlanetId;
  archon?: string;
  metal: string;
  classical: boolean;
  blocks: LabeledBlock[];
  colors: ColorRow[];
};

export const PLANET_DOCS: PlanetDoc[] = [
  {
    id: "saturn",
    archon: "Jaldabaoth",
    metal: "lyijy",
    classical: true,
    colors: [
      {
        tradition: "Sovelluksen visuaalinen paletti",
        kind: "moderni",
        text: "Hillitty indigo ja musta hopeisella reunalla. Valittu tummaan käyttöliittymään; ei ole yksi historiallinen \"oikea\" väri.",
      },
      {
        tradition: "Yleinen nykyaikainen esoteerinen lista",
        kind: "moderni",
        text: "Musta, indigo, tumanharmaa. Lista vaihtelee oppikirjoittain.",
      },
      {
        tradition: "Golden Dawn / Liber 777 (King & Queen scale)",
        kind: "moderni",
        text: "Queen-asteikossa Saturnus on usein musta, King-asteikossa indigo. Thoth-tarot nojaa näihin tauluihin. Asteikot eivät ole identtisiä keskenään.",
      },
      {
        tradition: "Agrippa ja keskiaikaiset listat",
        kind: "astrologinen",
        text: "Saturnukseen liitetään usein mustaa, tummaa ja himmeää. Lähteet eivät käytä yhtä sävykoodia.",
      },
    ],
    blocks: [
      {
        title: "Myyttinen ja historiallinen tausta",
        kind: "historiallinen",
        body: "Kronos/Saturnus on antiikin ajan, sadon ja rajojen jumala, myöhemmin myös kulta-ajan ja sen menetyksen hahmo. Tähtitieteellisesti Saturnus on paljain silmin näkyvistä vaeltajista hitain ja kaukaisin. Antiikin kaldealainen järjestys asettaa sen seitsensarjan ääreen.",
      },
      {
        title: "Gnostilainen arkonivastaavuus",
        kind: "gnostilainen",
        body: "Johanneksen apokryfissä luojahahmo on Jaldabaoth, leijanakasvoinen valta, joka luulee olevansa ainoa jumala.",
      },
      {
        title: "Arkkityyppi",
        kind: "astrologinen",
        body: "Aika, rakenne, raja, vastuu, kypsyminen, paino. Hellenistisessä astrologiassa Saturnus on maleficus, mutta se merkitsee myös kestävyyttä ja mittaa — ei pelkkää onnettomuutta.",
      },
      {
        title: "Korkeampi / alkuperäinen ilmaus",
        kind: "moderni",
        body: "Rakenne, aika, viisaus, vastuu. Raja, joka tekee muodosta mahdollisen; lupaus, jonka voi pitää.",
      },
      {
        title: "Vääristymä / varjo",
        kind: "moderni",
        body: "Ahtaus, pelko, jäykkyys, väärä ehdoton auktoriteetti. Aika muuttuu vankilaksi, laki epäjumalaksi.",
      },
      {
        title: "Psykologinen tulkinta",
        kind: "moderni",
        body: "Saturnus voi näkyä itsekurina tai sisäänpäin kääntyvänä tuomarina. Kysymys ei ole \"oletko vakava\" vaan: missä rakenne kannattelee, ja missä se kieltää liikkeen?",
      },
      {
        title: "Symboliikka",
        kind: "astrologinen",
        body: "Sirppi, lyijy, lauantai, vanhuus, luu, musta kivi, raja. Hallitsee Kaurista ja Vesimiestä ptolemaiolaisessa kotihallinnassa.",
      },
      {
        title: "Metalli ja alkemia",
        kind: "alkemistinen",
        body: "Lyijy on Saturnuksen perinteinen metalli ja usein nigredon, mustumisen, lähtöaine. Alkemiallisesti lyijy ei ole hylättävä jäte vaan työn alku: se, mikä on raskasta, voi tulla tiedetyksi.",
      },
      {
        title: "Thoth-tarot",
        kind: "moderni",
        body: "Crowleyn The Book of Thoth (1944) ja Golden Dawn yhdistävät Saturnuksen korttiin XXI, Maailma / Universe, sekä Binahiin. Tämä on 1900-luvun järjestelmä.",
      },
      {
        title: "Pyhä geometria",
        kind: "alkemistinen",
        body: "Kuutio: vakaus, raja, kolmiulotteinen mitta. Saturnuksen hitauteen on liitetty neliö ja kuutio — muoto, joka pitää.",
      },
      {
        title: "Numerologia",
        kind: "astrologinen",
        body: "Agrippan taikaneliö on 3×3. Kaldealaisessa järjestyksessä Saturnus on ensimmäinen (hitain). Ne kuuluvat taikaneliöiden perinteeseen, eivät nimnumerologiaan.",
      },
    ],
  },
  {
    id: "jupiter",
    archon: "Jao",
    metal: "tina",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Hillitty sinivioletti." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Sininen, violetti, joskus merenvihreä." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "King-asteikossa usein violetti, Queen-asteikossa sininen. Sävyvalinnat vaihtelevat taulun sarakkeen mukaan." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Jupiteriin on liitetty sinistä, purppuraa ja \"seesteisiä\" värejä, ei yhtä standardisävyä." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Zeus/Jupiter on taivaan, oikeuden ja vieraanvaraisuuden jumala. Tähtitieteellisesti Jupiter on kirkkaimpia vaeltajia ja kiertää Auringon noin 12 vuodessa — yksi merkki vuodessa on karkea peukalosääntö, ei tarkka laki." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Johanneksen apokryfissä esiintyy nimi Yao, Jao. Hän kuuluu seitsemään valtaan." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Laajeneminen, oikeus, mittasuhde, lahja, merkitys, opettajuus. Beneficus perinteessä — mutta liika kasvu on myös perinteen tuntema vaara." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Laajeneminen, oikeudenmukaisuus, viisaus, anteliaisuus." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Ylivalta, hierarkia, liiallinen auktoriteetti, \"totuus\" joka ei kuuntele." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Missä etsit merkitystä, ja muuttuuko merkitys järjestelmäksi, jonka on oltava kaikille sama? Kysymys on suhteesta uskoon, lakiin ja yltäkylläisyyteen." },
      { title: "Symboliikka", kind: "astrologinen", body: "Salama, valtaistuin, torstai. Hallitsee Jousimiestä (päivä) ja Kaloja (yö)." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Tina. Alkemiallisesti Jupiter liitetään usein laajenemiseen ja \"kuninkaalliseen\" suhteellisuuteen, ei itse punaisen kiven väriin." },
      { title: "Thoth-tarot", kind: "moderni", body: "Crowley / Golden Dawn: X, Onnenpyörä (Fortune / Wheel of Fortune)." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Laajeneva ympyrä, taivaan holvi, 12:n ja 4:n risteys (vuosi, suunnat)." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 4×4." },
    ],
  },
  {
    id: "mars",
    archon: "Sabaoth",
    metal: "rauta",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Hillitty, murrettu punainen." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Punainen, scarlet, rauta." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "Queen-asteikossa punainen; King-asteikon sävyt vaihtelevat tauluissa (punainen / oranssinpunainen). Tarkista aina sarake, älä oleta yhtä väriä." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Marsin väri on perinteisesti punainen, tulen ja veren liitto." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Ares/Mars on sodan, mutta myös maanviljelyn ja suojelun jumala (roomalainen Mars ei ole vain kreikkalaisen Areen kopio). Tähtitieteellisesti Mars on punertava, ja sen näennäinen perääntyvä liike on ollut tarkkailijoille silmiinpistävä." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Nag Hammadin kertomuksissa Sabaoth on valta, joka voi kääntyä ja nousta." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Tahto, rohkeus, leikkaus, suunta, viha, elinvoima. Perinteinen maleficus yhdessä Saturnuksen kanssa, mutta eri tavalla: nopeus ja kuumuus, ei kylmä viive." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Rohkeus, tahto, elinvoima." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Väkivalta, aggressio, tuho, reaktivisuus ilman suuntaa." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Missä viha on raja ja missä se on automaatti? Mars kysyy tekoa, ei vain tunnetta." },
      { title: "Symboliikka", kind: "astrologinen", body: "Keihäs, kilpi, tiistai. Hallitsee Oinasta (päivä) ja Skorpionia (yö) klassisessa kaavassa." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Rauta. Tuli ja takominen: aine, joka herää kuumuudessa." },
      { title: "Thoth-tarot", kind: "moderni", body: "XVI, Torni (The Tower)." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Nuoli, suora viiva, kulma joka katkaisee ympyrän." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 5×5." },
    ],
  },
  {
    id: "sun",
    archon: "Adonaios",
    metal: "kulta",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Antiikkikulta ja hillitty keltainen." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Kulta, keltainen, oranssinkeltainen." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "Queen-asteikossa keltainen; King-asteikossa esiintyy mm. oranssia tai ruusukultaa sephiroista riippuen. Älä sekoita sephira- ja planeettasaraketta." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Auringon väri on kulta ja kirkas keltainen." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Helios, Sol, monen kulttuurin elämän valo. Tähtitieteellisesti Aurinko ei ole planeetta vaan tähti; astrologinen kieli kutsuu sitä silti yhdeksi seitsemästä valosta/vaeltajasta. Tropinen eläinrata kiinnitetään Auringon näennäiseen radan tasoon (ekliptikaan) ja kevättasaukseen." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Johanneksen apokryfissä Adonaios kuuluu seitsemään valtaan. Nimi kantaa herruuden sävyä (Adonai)." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Tietoisuus, elämä, keskus, näkyvyys, luova valo, tahdon sydän." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Tietoisuus, elämä, luova valo." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Turhamaisuus, ylemmyys, itsekeskeisyys, joka tekee muista pelkän heijastuksen." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Missä olet läsnä omana keskuksenasi, ja missä vaadit, että maailma kiertää sinua? Aurinko ei ole \"persoonallisuus\" yksin — se on kartan valo." },
      { title: "Symboliikka", kind: "astrologinen", body: "Kehä pisteellä, sunnuntai, kulta. Hallitsee yksin Leijonaa." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Kulta, työn päämäärän vertauskuva. Rubedo, punertava kypsyminen, ja Sol kuuluvat yhteen symbolisesti — ei kemiallisena ohjeena." },
      { title: "Thoth-tarot", kind: "moderni", body: "XIX, Aurinko (The Sun)." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Ympyrä, keskus, säteet. Valon lähde, jota muut kiertävät." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 6×6. Viikon ensimmäinen päivä monissa aurinkokalentereissa." },
    ],
  },
  {
    id: "venus",
    archon: "Eloaios",
    metal: "kupari",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Hillitty vihreä, salviaan vivahtava." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Vihreä; joskus vaaleanpunaista tai valkoista kauneuden symboleina." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "Queen-asteikossa vihreä; King-asteikossa meripihka tai smaragdin sävyjä esiintyy eri sarakkeissa." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Venukseen liitetään vihreää, valkoista ja \"miellyttäviä\" värejä." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Aphrodite/Venus, rakkauden, viehätysvoiman ja joskus sodankin (eräät lähi-idän edeltäjät) hahmo. Tähtitieteellisesti Venus on aamu- ja iltatähti, ei koskaan kauhana auringosta." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Johanneksen apokryfissä Eloaios kuuluu seitsemään valtaan." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Rakkaus, kauneus, sidos, harmonia, arvo, halu, taide." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Rakkaus, kauneus, vetovoima, harmonia." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Mustasukkaisuus, omistaminen, riippuvuus, miellyttäminen joka katoaa itseensä." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Mitä arvostat, ja voitko antaa arvon olla ilman haltuunottoa? Venus on suhde, ei pelkkä mieltymys." },
      { title: "Symboliikka", kind: "astrologinen", body: "Peili, perjantai, kupari, ruusu. Hallitsee Härkää (yö) ja Vaakaa (päivä)." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Kupari. Pehmeys ja kiilto, yhdistyminen, vihreät korroosion värit symbolisessa kielessä." },
      { title: "Thoth-tarot", kind: "moderni", body: "III, Keisarinna (The Empress)." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Pentagrammi ja viiden suhde esiintyvät Venuksen synodisissa kuvioissa tähtitieteellisenä kuviona ja esoteerisena symbolina." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 7×7." },
    ],
  },
  {
    id: "mercury",
    archon: "Oraios",
    metal: "elohopea",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Hillitty oranssi ja meripihka, hieman kirjava / irisoiva kiilto." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Oranssi, keltainen, kirjavat ja vaihtuvat sävyt — \"elohopea\" värinäkin." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "King-asteikossa keltainen, Queen-asteikossa oranssin ja violetin sävyjä esiintyy eri tauluissa. Merkurius on tietoisesti monivärinen monessa listassa." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Merkuriukseen liitetään sekoittuneita, vaihtuvia ja \"kirjavia\" värejä." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Hermes/Merkurius, sanansaattaja, rajojen ylittäjä, kauppiaiden ja varkaidenkin jumala. Tähtitieteellisesti Merkurius pysyy Auringon läheisyydessä ja vaihtaa usein näennäistä suuntaa." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Oraios kuuluu tämän teoksen seitsemään nimeen Merkuriuksen rinnalla." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Kieli, tieto, välitys, taito, jako, tulkinta, liike." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Tieto, viestintä, ymmärrys." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Manipulaatio, petos, pelkkä laskelmointi, sana joka ei enää tarkoita." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Miten ajattelet, ja kenen äänellä? Merkurius on väline: se voi yhdistää tai hämärtää." },
      { title: "Symboliikka", kind: "astrologinen", body: "Caduceus, keskiviikko, käärme ja sauva. Hallitsee Kaksosia (päivä) ja Neitsyttä (yö)." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Elohopea (mercurius): haihtuva, elävä, yhdistävä periaate. Solve et coagula edellyttää sekä henkeä että ruumista — elohopea on usein tuon välittäjän vertaus." },
      { title: "Thoth-tarot", kind: "moderni", body: "I, Magus / Magician." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Kahdeksikko, polut, käärme joka kulkee akselilla. Viestien verkko." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 8×8." },
    ],
  },
  {
    id: "moon",
    archon: "Astafaios",
    metal: "hopea",
    classical: true,
    colors: [
      { tradition: "Sovelluksen visuaalinen paletti", kind: "moderni", text: "Hopea, hieman violettiin taittuva." },
      { tradition: "Yleinen nykyaikainen lista", kind: "moderni", text: "Hopea, valkoinen, violetti." },
      { tradition: "Golden Dawn / Liber 777", kind: "moderni", text: "Queen-asteikossa hopea/valkoinen; King-asteikossa esiintyy myös sinistä tai indigoa taulun mukaan." },
      { tradition: "Agrippa ja perinteiset listat", kind: "astrologinen", text: "Kuu on hopea ja valkoinen, joskus \"vaihteleva\" kuten sen vaiheet." },
    ],
    blocks: [
      { title: "Myyttinen ja historiallinen tausta", kind: "historiallinen", body: "Selene, Luna, monen kulttuurin kuujumalattaret. Tähtitieteellisesti Kuu on Maan satelliitti, jonka vaiheet, pimennykset ja liike ovat tarkimmin paljain silmin seurattavia ilmiöitä. Kuu ei peräänny samassa mielessä kuin planeetat." },
      { title: "Gnostilainen arkonivastaavuus", kind: "gnostilainen", body: "Johanneksen apokryfissä Astafaios kuuluu seitsemään valtaan." },
      { title: "Arkkityyppi", kind: "astrologinen", body: "Rytmi, ruumis, muisti, vastaanottavuus, tapa, öinen mieli." },
      { title: "Korkeampi / alkuperäinen ilmaus", kind: "moderni", body: "Intuitio, vastaanottavuus, sisäinen viisaus." },
      { title: "Vääristymä / varjo", kind: "moderni", body: "Tiedostamaton takertuminen, illuusio, passiivisuus, mieli joka ei erota aaltoa merestä." },
      { title: "Psykologinen tulkinta", kind: "moderni", body: "Mikä sinussa reagoi ennen kuin ajattelet? Kuu ei ole \"tunteikkuus\" yleisesti vaan tapa, jolla elämä tulee lähelle." },
      { title: "Symboliikka", kind: "astrologinen", body: "Sirppi, maanantai, hopea, vesi. Hallitsee yksin Rapua." },
      { title: "Metalli ja alkemia", kind: "alkemistinen", body: "Hopea. Albedo, valkaiseminen, kuun valo. Vastapari kullalle, ei sen vihollinen." },
      { title: "Thoth-tarot", kind: "moderni", body: "II, High Priestess. Kortti XVIII, Kuu, liittyy kuunvaiheisiin ja illuusioon." },
      { title: "Pyhä geometria", kind: "alkemistinen", body: "Vaiheen ympyrä, sirppi, heijastus. Ympyrä, joka ei ole lähde vaan peili." },
      { title: "Numerologia", kind: "astrologinen", body: "Agrippan neliö 9×9." },
    ],
  },
];

export const MODERN_DOCS: PlanetDoc[] = [
  {
    id: "uranus",
    metal: "—",
    classical: false,
    colors: [{ tradition: "Sovelluksen paletti", kind: "moderni", text: "Hillitty sinivihreä. Ei kuulu seitsemän klassisen värin kaavaan." }],
    blocks: [
      { title: "Tähtitieteellinen kerros", kind: "tahtitieteellinen", body: "Uranus löydettiin 1781 (William Herschel). Se ei kuulu paljain silmin seurattuun seitsenjärjestelmään." },
      { title: "Astrologinen kerros", kind: "astrologinen", body: "1800–1900-lukujen astrologia liitti Uranukseen vapautuksen, kapinan, äkillisen heräämisen ja sähkön." },
      { title: "Filosofinen muistiinpano", kind: "moderni", body: "Herääminen ja särkeminen voivat olla sama liike. Uranusta ei sijoiteta tässä sovelluksessa arkonirakenteeseen." },
    ],
  },
  {
    id: "neptune",
    metal: "—",
    classical: false,
    colors: [{ tradition: "Sovelluksen paletti", kind: "moderni", text: "Syvä merensininen." }],
    blocks: [
      { title: "Tähtitieteellinen kerros", kind: "tahtitieteellinen", body: "Neptunus löydettiin 1846. Se on näkymätön paljain silmin." },
      { title: "Astrologinen kerros", kind: "astrologinen", body: "Yhteys, mystiikka, rajojen liukeneminen, kuvitelma." },
      { title: "Filosofinen muistiinpano", kind: "moderni", body: "Ykseys voi olla myötätuntoa tai katoamista. Ei kuulu seitsemään arkoniin." },
    ],
  },
  {
    id: "pluto",
    metal: "—",
    classical: false,
    colors: [{ tradition: "Sovelluksen paletti", kind: "moderni", text: "Hillitty viininpunainen / umbra." }],
    blocks: [
      { title: "Tähtitieteellinen kerros", kind: "tahtitieteellinen", body: "Pluto löydettiin 1930. Kansainvälinen tähtitieteellinen unioni luokittelee sen kääpiöplaneetaksi (2006). Astrologiassa se säilyy usein symbolina, mutta luokitus on syytä merkitä." },
      { title: "Astrologinen kerros", kind: "astrologinen", body: "Kuolema, muutos, uusiutuminen, vallan syvyys." },
      { title: "Filosofinen muistiinpano", kind: "moderni", body: "Muutos ei ole sama kuin tuho. Plutoa ei insertoida seitsemän arkonin järjestelmään." },
    ],
  },
];

export function planetDoc(id: PlanetId): PlanetDoc | undefined {
  return PLANET_DOCS.find((p) => p.id === id) ?? MODERN_DOCS.find((p) => p.id === id);
}
