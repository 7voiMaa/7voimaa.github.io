import type { PlanetId, SignName } from "../../lib/signs";

/** Merkkien taivutusmuodot luentatekstiä varten. */
export const SIGN_CASE: Record<SignName, { gen: string; iness: string; illat: string }> = {
  Oinas: { gen: "Oinaan", iness: "Oinaassa", illat: "Oinaaseen" },
  Härkä: { gen: "Härän", iness: "Härässä", illat: "Härkään" },
  Kaksoset: { gen: "Kaksosten", iness: "Kaksosissa", illat: "Kaksosiin" },
  Rapu: { gen: "Ravun", iness: "Ravussa", illat: "Rapuun" },
  Leijona: { gen: "Leijonan", iness: "Leijonassa", illat: "Leijonaan" },
  Neitsyt: { gen: "Neitsyen", iness: "Neitsyessä", illat: "Neitsyeen" },
  Vaaka: { gen: "Vaa'an", iness: "Vaa'assa", illat: "Vaakaan" },
  Skorpioni: { gen: "Skorpionin", iness: "Skorpionissa", illat: "Skorpioniin" },
  Jousimies: { gen: "Jousimiehen", iness: "Jousimiehessä", illat: "Jousimieheen" },
  Kauris: { gen: "Kauriin", iness: "Kauriissa", illat: "Kauriiseen" },
  Vesimies: { gen: "Vesimiehen", iness: "Vesimiehessä", illat: "Vesimieheen" },
  Kalat: { gen: "Kalojen", iness: "Kaloissa", illat: "Kaloihin" },
};

export const PLANET_GEN: Record<PlanetId, string> = {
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

/**
 * Merkkien luenta sideerisessä kehyksessä. Teemat nojaavat sovelluksen merkkiteksteihin
 * (SIGN_TEXT): Oinaan lähtö ja kynnys, Härän arvo ja kesto, Kaksosten kieli ja jako jne.
 * law: lause, joka sopii sanan "jossa" jälkeen tai kaksoispisteen perään.
 */
export const SIDEREAL_SIGN: Record<SignName, { law: string; sun: string; moon: string; asc: string }> = {
  Oinas: {
    law: "liike alkaa ennen kuin reitti on valmis, ja rohkeus mitataan siinä, mitä uskaltaa aloittaa",
    sun: "Aurinko on Oinaassa ylennyksessään, ja tietoisuus toimii aloittajana. Valo syttyy liikkeessä, ja minuus kirkastuu, kun ihminen ottaa ensimmäisen askeleen ja kantaa sen seuraukset.",
    moon: "Kuu Oinaassa reagoi nopeasti ja suoraan. Tunne syttyy ja sammuu pian, ja turva löytyy liikkeestä eikä odottamisesta.",
    asc: "Oinas nousussa tuo ihmisen esiin suoraan ja lupaa kysymättä. Ensivaikutelma on liike: kynnys ylitetään ennen kuin muut ovat ehtineet katsoa sitä.",
  },
  Härkä: {
    law: "arvo punnitaan kestossa, ja se mikä on totta, saa ruumiin ja muodon",
    sun: "Aurinko Härässä hakee valolleen pysyvän muodon. Tietoisuus kypsyy hitaasti ja luottaa siihen, mikä kestää käsissä ja aisteissa.",
    moon: "Kuu on Härässä ylennyksessään. Tunne-elämä hakee vakautta, kosketusta ja rytmiä, ja kerran annettu kiintymys pysyy.",
    asc: "Härkä nousussa antaa olemukselle painon ja rauhan. Läsnäolo tuntuu jo ennen kuin ihminen sanoo mitään.",
  },
  Kaksoset: {
    law: "ajatus jakautuu kahdeksi, kulkee polkuja pitkin ja palaa takaisin sanana",
    sun: "Aurinko Kaksosissa valaisee kielen ja yhteyksien kautta. Tietoisuus liikkuu kahden näkökulman välillä ja kirkastuu, kun asia saa nimen.",
    moon: "Kuu Kaksosissa käsittelee tunteet puhumalla ja ajattelemalla. Mieli kaipaa virikettä, ja levottomuus asettuu, kun kokemus muuttuu sanoiksi.",
    asc: "Kaksoset nousussa tekevät olemuksesta liikkuvan ja uteliaan. Ihminen kohtaa maailman kysymyksen kautta ja katsoo kahdella silmällä yhtä aikaa.",
  },
  Rapu: {
    law: "suoja ja muisti kantavat elämää, ja vesi säilyttää sen, mitä on rakastettu",
    sun: "Aurinko Ravussa loistaa suojan ja muistin kautta. Tietoisuus rakentuu siitä, mitä se vaalii, ja voima näkyy siinä, minkä se ottaa hoitaakseen.",
    moon: "Kuu on Ravussa kotimerkissään. Tunne-elämä on syvä ja muistava, ja turva syntyy kodista, suvusta ja omasta piiristä.",
    asc: "Rapu nousussa antaa olemukselle pehmeän pinnan ja suojaavan kuoren. Ihminen avautuu varovasti ja vasta sille, minkä tunnistaa omakseen.",
  },
  Leijona: {
    law: "sydän tulee näkyviin, eikä sen valoa voi siirtää kenellekään toiselle",
    sun: "Aurinko on Leijonassa kotimerkissään. Tietoisuus säteilee keskeltä, ja elämänvoima kysyy, uskaltaako ihminen olla näkyvä omalla nimellään.",
    moon: "Kuu Leijonassa tarvitsee tulla nähdyksi. Tunteet ovat lämpimiä ja ylpeitä, ja sydän rauhoittuu, kun sen antama valo otetaan vastaan.",
    asc: "Leijona nousussa tekee olemuksesta arvokkaan ja lämpimän. Ihminen kokoaa katseet ympärilleen, ja hänen tehtävänsä on kantaa se tietoisesti.",
  },
  Neitsyt: {
    law: "erottelu tuo järjestyksen, ja tarkka palvelus tekee hengestä käytäntöä",
    sun: "Aurinko Neitsyessä valaisee erottelun ja taidon kautta. Tietoisuus kirkastuu työssä, joka tehdään huolella, ja tarkkuudesta tulee palvelus.",
    moon: "Kuu Neitsyessä hoitaa tunteensa järjestyksen kautta. Arjen rytmi ja ruumiin hyvinvointi ovat sille turvaa, ja huoli asettuu, kun asiat saavat paikkansa.",
    asc: "Neitsyt nousussa antaa olemukselle hillityn tarkkuuden. Ihminen huomaa sen, minkä muut ohittavat, ja tekee sen näkymättä.",
  },
  Vaaka: {
    law: "voima kulkee suhteen läpi, ja mitta ja oikeus punnitaan kahden välillä",
    sun: "Aurinko on Vaa'assa lankeemuksessaan, ja siksi sen valo löytää itsensä toisen kautta. Tietoisuus kirkastuu suhteessa, mitassa ja oikeuden kuvassa.",
    moon: "Kuu Vaa'assa hakee tasapainoa ja kauneutta. Tunne-elämä virittyy toisiin, ja levollisuus syntyy, kun suhde on reilu ja mittasuhteet kohdallaan.",
    asc: "Vaaka nousussa tekee olemuksesta sovittelevan ja sulavan. Jo ensikohtaamisessa ihminen punnitsee, mikä on kohtuullista.",
  },
  Skorpioni: {
    law: "voima painuu syvälle, ja kätketty nousee lopulta pintaan",
    sun: "Aurinko Skorpionissa loistaa syvyydestä. Tietoisuus ei tyydy pintaan, vaan kulkee kätkettyyn ja uudistuu siellä, missä jokin päättyy.",
    moon: "Kuu on Skorpionissa lankeemuksessaan. Tunteet ovat voimakkaita ja kätkettyjä, ja luottamus annetaan vasta, kun syvyys on kohdattu.",
    asc: "Skorpioni nousussa antaa olemukselle tiiviin ja pidättyvän läsnäolon. Ihminen näkee toisen läpi ennen kuin paljastaa itsestään mitään.",
  },
  Jousimies: {
    law: "tuli suuntautuu kohti merkitystä, ja matka avaa horisontin",
    sun: "Aurinko Jousimiehessä valaisee kohti merkitystä. Tietoisuus kasvaa matkassa ja opissa, ja sen haaste on muistaa, ettei oma näky ole koko maailma.",
    moon: "Kuu Jousimiehessä tarvitsee tilaa ja kaukaisuutta. Mieli rauhoittuu, kun elämällä on suunta ja tunteelle löytyy laajempi merkitys.",
    asc: "Jousimies nousussa tekee olemuksesta avoimen ja eteenpäin katsovan. Siinä on matka, kysymys ja luottamus siihen, että tie jatkuu.",
  },
  Kauris: {
    law: "aika rakentaa hitaasti, ja kestävä muoto syntyy vastuusta",
    sun: "Aurinko Kauriissa rakentaa valolleen rungon. Tietoisuus kypsyy ajan ja vastuun kautta, ja voima nousee hitaasti mutta pysyvästi.",
    moon: "Kuu on Kauriissa vastakodissaan. Tunteet kulkevat pidättyvästi ja vastuun kautta, ja turva rakentuu siitä, minkä ihminen jaksaa kantaa omin voimin.",
    asc: "Kauris nousussa antaa olemukselle vakavuuden ja ryhdin. Ihminen etenee harkiten, ja hänen arvovaltansa kasvaa vuosien myötä.",
  },
  Vesimies: {
    law: "rakenne avautuu yhteiselle, ja oivallus herää äkkiä kuin salama",
    sun: "Aurinko on Vesimiehessä vastakodissaan, ja sen valo palvelee yhteistä enemmän kuin omaa nimeä. Tietoisuus kirkastuu ajatuksessa, joka katsoo kauas.",
    moon: "Kuu Vesimiehessä katsoo tunteitaan etäältä. Mieli tarvitsee vapautta ja ystävyyttä, ja turva syntyy yhteisöstä, jossa saa olla oma itsensä.",
    asc: "Vesimies nousussa tekee olemuksesta omaperäisen ja hieman etäisen. Ihminen kantaa mukanaan jotakin, mikä kuuluu vasta tulevaan.",
  },
  Kalat: {
    law: "raja ohenee, ja myötätunto ja katoaminen asuvat lähellä toisiaan",
    sun: "Aurinko Kaloissa loistaa rajan ohentuessa. Tietoisuus aistii kokonaisuuden, ja sen tehtävä on pysyä läsnä silloinkin, kun kaikki virtaa.",
    moon: "Kuu Kaloissa on herkkä ja myötätuntoinen. Mieli imee ympäristön tunnelmat, ja rauha löytyy hiljaisuudesta, unista ja kuvista.",
    asc: "Kalat nousussa antavat olemukselle unenomaisen ja vastaanottavan pinnan. Ihmisen läsnäolo tuntuu toisissa ennen kuin he ymmärtävät sitä.",
  },
};

/** Sideerisen kartan arvo siirtyneelle voimalle. {S} = merkki, {on} = on/ovat, {Pg} = planeetan genetiivi, {In} = merkin inessiivi, {P} = planeetta. */
export const SIDEREAL_DIGNITY_LINE = {
  kotiarvo: ["{S} {on} {Pg} oma koti, ja voima toimii täydellä painollaan.", "{In} {P} on kotonaan ja puhuu omalla äänellään."],
  ylennys: ["{S} {on} {Pg} ylennysmerkki, ja voima kohoaa parhaimpaansa.", "{In} {P} on ylennyksessään ja kantaa itsensä korkealla."],
  vastakoti: ["{S} {on} {Pg} vastakoti, joten voima toimii vieraalla maalla ja oppii sen kielen.", "{In} {P} on vastakodissaan ja joutuu etsimään tapansa uudelleen."],
  lankeemus: ["{S} {on} {Pg} lankeemus: voima toimii hiljempaa ja vaatii tietoista kantamista.", "{In} {P} on lankeemuksessaan, ja sen työ tehdään syvemmällä kuin pinnalla näkyy."],
} as const;

/** Perääntyvyyden huomautukset yhdelle voimalle. {P} = planeetta, {Pg} = genetiivi. Jokainen kuvaa eri puolta. */
export const RETRO_LINE = [
  "Perääntyvänä {P} kääntää liikkeensä sisäänpäin.",
  "{Pg} perääntyvä liike palaa ensin menneeseen, ennen kuin voima etenee.",
  "Perääntyvyys antaa {Pg} voimalle hitaamman, harkitsevan rytmin.",
];

/** Usean perääntyvän voiman yhteinen huomautus samassa merkissä. {L} = luettelo, {all} = molemmat/kaikki. */
export const RETRO_GROUP_LINE = [
  "{L} ovat {all} perääntyviä, joten niiden työ tapahtuu ensin sisällä.",
  "{L} ovat perääntyviä, ja niiden voima palaa ensin menneeseen ennen kuin se etenee.",
  "Perääntyvyys hidastaa {L} rytmiä ja tekee työstä harkitsevampaa.",
];

export const ELEMENT_READING: Record<"tuli" | "maa" | "ilma" | "vesi", { nom: string; iness: string; gen: string; themes: string; gives: string }> = {
  tuli: { nom: "tuli", iness: "tulessa", gen: "tulen", themes: "suunta, näkyvyys ja alku", gives: "suunnan, näkyvyyden ja alun" },
  maa: { nom: "maa", iness: "maassa", gen: "maan", themes: "kestävyys, ruumis ja muoto", gives: "kestävyyden, ruumiin ja muodon" },
  ilma: { nom: "ilma", iness: "ilmassa", gen: "ilman", themes: "suhde, ajatus ja välitys", gives: "suhteen, ajatuksen ja välityksen" },
  vesi: { nom: "vesi", iness: "vedessä", gen: "veden", themes: "muisti, sidos ja syvyys", gives: "muistin, sidoksen ja syvyyden" },
};
