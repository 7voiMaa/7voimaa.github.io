export const METHODOLOGY_SECTIONS = [
  {
    title: "Laskenta",
    body: "Planeettojen trooppiset, geosentriset ekliptiset pituudet lasketaan Astronomy Engine -kirjastolla (näennäinen paikka, aberraatio mukana). Eläinrata on trooppinen: 0° Oinasta on kevättasaus, ei tähtitaivaan tähdistö. Merkki ei siis ole sama asia kuin samanniminen tähdistö.",
  },
  {
    title: "Aika ja paikka",
    body: "Paikallinen syntymäaika muunnetaan UTC-ajaksi laitteen IANA-aikavyöhyketietokannan avulla (Luxon / Intl), jolloin historiallinen kesäaika on mukana niin pitkälle kuin tietokanta ulottuu. Ennen vakioaikavyöhykkeitä voit valita paikallisen keskiajan (LMT), joka lasketaan pituusasteesta. Hyvin vanhoissa päivämäärissä IANA-vyöhyke voi silti poiketa historiallisesta paikallisajasta.",
  },
  {
    title: "Huoneet",
    body: "Oletus on kokomerkki: nousumerkki on 1. huone kokonaan. Vaihtoehtoina yhtäläiset huoneet (30° noususta) ja Placiduksen huoneet. Placiduksen huoneita ei voi laskea kaikilla napapiirin läheisillä leveysasteilla; tällöin käytetään yhtäläisiä huoneita ja siitä kerrotaan. Ilman kellonaikaa nousua ja huoneita ei näytetä, ja keskipäivää käytetään vain planeettojen merkkien laskentaan. Huoneet-osio lukee kaksitoista paikkaa hellenistisen, hermeettisen, alkemiallisen ja gnostilaisen perinteen kautta; hellenistiset nimet ja planeettojen ilot ovat perinnettä, alkemialliset operaatiot ja gnostilainen luenta tämän teoksen kytkentöjä.",
  },
  {
    title: "Aspektit ja arvot",
    body: "Suuret aspektit: konjunktio, sekstiili, neliö, kolmio, oppositio, perinteisin orbein (valoja hieman leveämmin). Kotiarvo, ylennys, vastakoti ja lankeemus noudattavat ptolemaiolais-hellenististä kaavaa. Ulkoplaneettojen hallintoja ei aseteta klassisten merkkien päälle.",
  },
  {
    title: "Merkinnät",
    body: "Pienet merkit kertovat, millä äänellä teksti puhuu: Lähde, Havainto, Perinne, Myytti, Alkemia, Tulkinta tai Synteesi. Arkonien kertomus nojaa Johanneksen apokryfiin ja Nag Hammadiin.",
  },
  {
    title: "Päivän kortti",
    body: "Tarot-osion Päivän kortti ja kolmen kortin asetelma määräytyvät päivän taivaasta, eivät arvonnasta. Sama päivämäärä antaa aina saman tuloksen. Päivän kortti on ensisijaisesti Kuun trooppisen merkin iso arkana. Jos klassinen planeetta kääntyy sinä päivänä perääntyväksi tai eteneväksi, sen kortti astuu etusijalle. Muuten etusijan saa tiukin soveltuva aspekti, jonka orbi on alle yksi aste. Päivän hallitsija näkyy erillisenä tietona. Asetelman asemat ovat Tietoisuus (päivän hallitsija), Ote (Kuun merkin kortti, tai Auringon merkin kortti jos se olisi sama) ja Liukeneminen (tiukin soveltuva aspekti, muuten Auringon merkin kortti tai seuraava vapaa kaldealainen planeettakortti).",
  },
  {
    title: "Planeettataulut ja -tunnit",
    body: "Okkultisen kammion kameat noudattavat Agrippan De occulta philosophia -teoksen toisen kirjan 22. luvun tauluja. Rivin, sarakkeen ja lävistäjän summat ovat Saturnus 15, Jupiter 34, Mars 65, Aurinko 111, Venus 175, Merkurius 260 ja Kuu 369. Varhaisissa painoksissa esiintyy yksittäisiä painovirheitä; tässä käytetään aritmeettisesti eheää perinteen taulua. Agrippan planeettojen merkit ja sinetit on jätetty piirtämättä, jotta niitä ei keksittäisi. Älyjen ja henkien nimet noudattavat samaa perinnettä. Planeettatunnit lasketaan Helsingin auringonnoususta ja -laskusta: kaksitoista epätasaista päiväntuntia noususta laskuun ja kaksitoista yön tuntia seuraavaan nousuun. Ensimmäistä tuntia hallitsee viikonpäivän planeetta, sen jälkeen kaldealainen järjestys.",
  },
  {
    title: "Rajat",
    body: "Lähteisiin ei lisätä keksittyjä sivunumeroita.",
  },
];

export const GEOMETRY_TEXT: Record<string, string> = {
  cube: "Kuutio on Saturnuksen ja rajan muoto: kuusi tahkoa, mitattava tila. Alkemiallisessa kielessä se on myös kivi ja vankila, josta työ alkaa.",
  spiral: "Spiraali on paluun ja kasvun kuva — sama kulma, uusi säde. Se ei kuulu yhdelle planeetalle, mutta Merkuriuksen liike ja Kuun vaiheet on nähty kierteinä ajassa.",
  serpent: "Käärme on raja ja viisaus, kaduceuksen ja Sofian kertomusten jaettu eläin. Se kantaa sekä parannusta että kiusausta.",
  circle: "Ympyrä on Auringon ja kokonaisuuden kuva, ekliptikan ja horisontin ääriviiva. Keskus ja kehä edellyttävät toisiaan.",
  seven: "Seitsenkertainen kuvio, heptagrammi, kantaa seitsemää voimaa. Kaldealainen järjestys kulkee hitaimmasta nopeimpaan; viikonpäiväjärjestys kulkee toista tietä. Molemmat näytetään rinnakkain.",
  ouroboros: "Ouroboros, itseään syövä käärme, on kokonaisuuden ja paluun vertaus. Loppu palaa alkuun.",
};
