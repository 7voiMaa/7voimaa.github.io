import type { PlanetId, SignName } from "../../lib/signs";

/**
 * Huoneet – 12 todellisuuden kenttää.
 * Hellenistiset nimet ovat vain tarkistettavia termejä (topos-nimitykset Valensin, Paulus Alexandrinuksen ja
 * Ptolemaioksen perinteestä). Alkemiset operaatiot, gnostilaiset lukutavat ja merkkivastaavuudet ovat tämän teoksen
 * lukutapoja ja merkitään omilla badgeillaan.
 */

export type HouseAngle = "kentron" | "epanaphora" | "apoklima";

export const ANGLE_INFO: Record<HouseAngle, { term: string; greek: string; fi: string }> = {
  kentron: { term: "kentron", greek: "κέντρον", fi: "kulmahuone" },
  epanaphora: { term: "epanaphora", greek: "ἐπαναφορά", fi: "seuraava huone" },
  apoklima: { term: "apoklima", greek: "ἀπόκλιμα", fi: "putoava huone" },
};

export type HouseEntry = {
  n: number;
  name: string;
  /** Vain varmistetut hellenistiset nimet. */
  greek?: { name: string; script: string; gloss: string };
  angle: HouseAngle;
  area: string;
  human: string;
  mind: string;
  cosmic: string;
  joy?: { planet: PlanetId; text: string };
  operation: { name: string; why: string };
  gnostic: string;
  question: string;
  /** Yksikön nominatiivi, käytetään henkilökohtaisessa synteesissä. */
  noun: string;
  /** "… kentällä" */
  inField: string;
  /** "… kautta" */
  via: string;
  /** Lyhyt kuvaus siitä, mihin ote tarttuu; käytetään hallitsijan arkonin yhteydessä. */
  grip: string;
};

export const SIGN_NOTE: Record<number, string> = {
  1: "Oinas on eläinradan ensimmäinen merkki, kevättasauksen tuli. Se vastaa ensimmäistä huonetta: alku ja ensimmäinen hengenveto.",
  2: "Härkä on kiinteä maa. Se vastaa varantoa: maa, joka kantaa ja pitää.",
  3: "Kaksoset, Merkuriuksen ilmakoti, vastaavat polkuja: kaksi tietä, kieli ja vaihto.",
  4: "Rapu, Kuun vesimerkki, vastaa juuria: kuori, koti ja muisti.",
  5: "Leijona, Auringon tuli, vastaa iloa: sydän, leikki ja hohde.",
  6: "Neitsyt, Merkuriuksen maamerkki, vastaa työtä: erottelu, taito ja huolto.",
  7: "Vaaka, Venuksen ilmamerkki, vastaa kohtaamista: punnitus ja toinen vaakakupissa.",
  8: "Skorpioni, Marsin kiinteä vesi, vastaa kynnystä: syvyys, kuolema ja uudistuminen.",
  9: "Jousimies, Jupiterin tuli, vastaa kaukonäköä: nuoli kohti merkitystä.",
  10: "Kauris, Saturnuksen maamerkki, vastaa tekoa: vuori ja vastuu.",
  11: "Vesimies, Saturnuksen ilmamerkki, vastaa yhteisöä: kokonaisuus ja yhteinen ihanne.",
  12: "Kalat, Jupiterin vesimerkki, vastaavat kätköä: raja liukenee ja kaikki yhdistyy.",
};

export const HOUSES: HouseEntry[] = [
  {
    n: 1,
    name: "Nousun huone",
    greek: { name: "Hōroskopos", script: "Ὡροσκόπος", gloss: "tuntien katsoja" },
    angle: "kentron",
    area: "Ruumis, ulkoinen olemus, elämän alku ja tapa astua näkyviin.",
    human:
      "Ensimmäinen huone on ruumis sellaisena kuin se maailmaan syntyi: ele, ääni, kasvot ja tapa ylittää kynnys. Se on persoonan reuna, pinta jonka läpi sisäinen elämä tulee näkyväksi ja jonka kautta maailma koskettaa sinua ensin.",
    mind:
      "Tässä tietoisuus herää tunteeksi ”minä olen”. Se on tietoisuuden ensimmäinen kasvo: tuntuu siltä, että on keskus ja että maailma alkaa silmien takaa. Huoneen työ on tehdä tuo tunne läpinäkyväksi, jotta sen voi nähdä tunteena eikä kaikkena.",
    cosmic:
      "Horisontin itäpiste on kohta, jossa taivas astuu näkyviin ja aika alkaa kulua. Hellenistiset astrologit kutsuivat sitä Hōroskoposiksi, tuntien katsojaksi, koska koko kartta mitataan siitä: yksi hetki, yksi paikka, yksi aukko ajan läpi. Mikrokosmoksessa sama aukko on ensimmäinen hengenveto.",
    joy: { planet: "mercury", text: "Merkurius iloitsee täällä: kieli ja ajatus asuvat pään tasolla, joka katsoo ensimmäisenä ulos." },
    operation: {
      name: "Calcinatio",
      why: "Calcinatio polttaa pois sen, mikä on pelkkää kuorta. Nousu on tuli, joka kokeilee heti, mikä persoonassa on kestävää ainetta ja mikä tuhkaa.",
    },
    gnostic:
      "Johanneksen apokryfissä sielu pukeutuu seitsemän vallan muovaamaan ruumiiseen, ja ensimmäinen puku on se, johon syntyy. Nousun huoneessa sielu saa nimensä, kasvonsa ja vaistonsa ja alkaa pitää niitä itsenään. Tunnistaminen alkaa sanasta ”minun”: kenen ääni puhuu, kun puhut itsesi puolesta? Kun kuori tunnistetaan kuoreksi, sen ote hellittää ja kuoresta tulee väline.",
    question: "Mikä osa kasvoistasi on opittu suoja, ja mikä katsoo suojan läpi?",
    noun: "persoonan nousu",
    inField: "ruumiin ja näkyviin astumisen kentällä",
    via: "ruumiin ja näkyviin astumisen kautta",
    grip: "persoona luulee rajaansa koko todellisuudeksi",
  },
  {
    n: 2,
    name: "Varannon huone",
    angle: "epanaphora",
    area: "Omaisuus, ansaitseminen, ruumiin voimavarat ja se, mihin ihminen nojaa pysyäkseen pystyssä.",
    human:
      "Toinen huone on se, mitä sinulla on käsissäsi: raha, esineet, taidot, vuosien mittaan kertynyt ruumiillinen varmuus. Täällä selviää, minkä ihminen sanoo omakseen ja millä hinnalla hän sen pitää.",
    mind:
      "Tietoisuus kysyy arvoa: mikä on tärkeää, kun mikään ei ole valmiina? Huoneeseen kuuluu sisäinen mittapuu, jolla kaikki muu punnitaan. Jos mittapuu on lainattu, koko elämä arvotetaan toisen vaa’alla.",
    cosmic:
      "Ensimmäinen huone on hengenveto, toinen on maa joka sen alle ilmestyy. Hermeettisessä järjestyksessä aine ei ole alempi vaan välttämätön paikka: henki tarvitsee kantajansa. Kosmisesti tässä muoto vakiintuu ja alkaa kantaa painoa.",
    operation: {
      name: "Coagulatio",
      why: "Coagulatio muuttaa liukuvan kiinteäksi. Toisessa huoneessa kyky muuttuu esineeksi, lupaus omaisuudeksi ja päivä ansioksi. Ilman koagulaatiota työ jää höyryksi.",
    },
    gnostic:
      "Seitsemän valtaa rakensivat Johanneksen apokryfissä sielun ruumiin osa osalta, ja jokaiselle osalle annettiin haltija ja nimi. Toisessa huoneessa kosketat tätä aineellista rakennetta, johon sielu on kiinnitetty. Arkonin ote tarttuu omistamisen pakkoon: hetkeen, jolloin varanto alkaa luvata pysyvyyttä, jota aine ei voi antaa. Kun lupaus nähdään lupauksena, omaisuus palaa välineeksi.",
    question: "Minkä menettämistä pelkäät eniten, ja mitä se kertoo siitä, mihin olet kiinnittänyt itsesi?",
    noun: "omistaminen",
    inField: "omistamisen ja arvon kentällä",
    via: "omistamisen ja arvon kautta",
    grip: "varanto alkaa luvata pysyvyyttä, jota aine ei voi antaa",
  },
  {
    n: 3,
    name: "Polkujen huone",
    greek: { name: "Thea", script: "Θεά", gloss: "jumalatar" },
    angle: "apoklima",
    area: "Sisarukset, lähipiiri, lyhyet matkat, puhe, kirjoitus ja arjen viestit.",
    human:
      "Kolmas huone on lähikulmien polku: naapuruus, sisarusten kanssa jaettu lapsuus, kadut joita kuljet päivittäin ja sanat joita lähetät ja vastaanotat. Se on ihmisen oma kieli sellaisena kuin sitä käytetään joka päivä.",
    mind:
      "Mieli liikkuu täällä ajatuksena, yhdistelmänä ja kysymyksenä. Se ei vielä tiedä vaan yhdistää: vetää langan kahden asian välille ja huomaa, että yhteys on olemassa.",
    cosmic:
      "Hellenistisessä perinteessä kolmas paikka on Thea, jumalatar. Se on Kuun ilon paikka, ja jumalatar asuu tässä lähietäisyydellä: yöllinen valo, joka seuraa kulkijaa tien yli. Makrokosmoksessa kyse on välittäjyydestä; sana on ylhäällä ja alhaalla kulkevien viestien arkinen muoto.",
    joy: { planet: "moon", text: "Kuu iloitsee täällä: heijastus, muisti ja tie kulkevat samassa vaihtuvassa valossa." },
    operation: {
      name: "Distillatio",
      why: "Distillatio nostaa nesteen höyryksi ja tiivistää sen uudelleen puhtaampana. Puhe tekee saman: sana nousee mielestä, laskeutuu toisen korvaan ja palaa tiivistyneenä takaisin. Jokainen kierros jättää jäännöksen pohjalle.",
    },
    gnostic:
      "Johanneksen apokryfi luettelee valtojen nimet yksi kerrallaan, ja nimeäminen on osa niiden paljastamista. Kolmannessa huoneessa kieli on arkonien lähin työkalu. Ote tulee lauseesta, joka toistuu niin usein, että se alkaa kuulostaa omalta ajatukselta. Kuultuna toistona lause menettää painonsa, ja tila vapautuu uudelle sanalle.",
    question: "Mikä lause kulkee sinussa niin tiheään, ettet enää kuule sitä lauseeksi?",
    noun: "puhe",
    inField: "sanan ja lähipolkujen kentällä",
    via: "sanan ja lähipolkujen kautta",
    grip: "toistuva lause alkaa kuulostaa totuudelta",
  },
  {
    n: 4,
    name: "Juurten huone",
    greek: { name: "Hypogeion", script: "Ὑπόγειον", gloss: "maanalainen" },
    angle: "kentron",
    area: "Koti, suku, isän ja äidin perintö, maaperä ja elämän loppu.",
    human:
      "Neljäs huone on pohja, jonka päällä muu elämä seisoo: lapsuuden koti, sukulinjat, vanhempien äänet ja paikka, jonne vetäydyt kun kukaan ei katso. Se on ihmisen yksityisin perusta ja samalla koko suvun muisti.",
    mind:
      "Tietoisuus vaipuu ajatuksen alle muistiin, tunnelmaan ja kehon vanhaan tietoon. Kaikki mitä ei ole koskaan sanottu on tallessa täällä ja vaikuttaa silti. Tämän huoneen kautta menneisyys ei ole menneisyyttä vaan pohjavettä.",
    cosmic:
      "Taivaanpohja (IC, lat. Imum Coeli) on taivaan alin piste: kohta, jossa aurinko on keskiyöllä syvimmillään. Hellenistinen nimi Hypogeion tarkoittaa maanalaista. Hermeettisesti tämä on keskitaivaan peilikuva; mitä ylhäällä näytetään, kasvaa täällä juurissa pimeässä.",
    operation: {
      name: "Solutio",
      why: "Solutio liuottaa kiinteän veteen. Juuret ovat jatkuvassa liuotuksessa: suvun kertomukset, kodin tunnelma ja pelot sekoittuvat toisiinsa, kunnes yksittäistä lankaa ei enää erota. Liuotus on kipeää, ja siinä uusi muoto tulee mahdolliseksi.",
    },
    gnostic:
      "Johanneksen apokryfissä alkuperä on kaksinkertainen: sielun ylhäinen juuri ja seitsemän vallan rakentama ruumis, joka kantaa syntyperäänsä mukanaan. Neljäs huone on tämä sedimentti. Suvun tavat, pelot ja uskomukset ovat perittyjä otteita, joita on kuljetettu kysymättä keneltäkään lupaa. Kun perintö nimetään perinnöksi, sen alta alkaa kuulua oma juurisi.",
    question: "Minkä suvun lauseen kuulet omana äänenäsi, vaikka se on sinulle annettu?",
    noun: "juurtuminen",
    inField: "juurten ja suvun muistin kentällä",
    via: "juurten ja suvun muistin kautta",
    grip: "peritty pelko esiintyy omana luonteena",
  },
  {
    n: 5,
    name: "Ilon huone",
    greek: { name: "Agathē Tychē", script: "Ἀγαθὴ Τύχη", gloss: "hyvä onni" },
    angle: "epanaphora",
    area: "Luominen, leikki, rakkaus, lapset ja se, mitä ihminen tekee ilon itsensä vuoksi.",
    human:
      "Viides huone on kaikki, mitä tehdään koska se on ilo: maalaaminen, leikki, rakastuminen, esiintyminen, lasten maailma ja se, mikä syntyy ilman käyttötarkoitusta. Täällä ihminen jättää jäljen, joka ei ole välttämätön mutta on hänen.",
    mind:
      "Läsnäolo on kuin kynttilän liekki: se ei tarkkaile vaan hohtaa. Mieli unohtaa itsensä tekemiseen. Huoneen tehtävä on muistuttaa, että sisäinen valo on kokemus eikä suoritus.",
    cosmic:
      "Hellenistinen nimi Agathē Tychē, hyvä onni, kertoo että kosmos antaa tässä paikassa lahjaksi. Se on Venuksen ilon paikka: sopusuhta, joka ei vaadi ansiota. Makrokosmoksessa tämä on kauneus, joka pitää maailman koossa ilman käskyä.",
    joy: { planet: "venus", text: "Venus iloitsee täällä: kauneus, mieltymys ja houkutus saavat tilaa ilman velvoitetta." },
    operation: {
      name: "Fermentatio",
      why: "Fermentatio herättää kuolleen aineen: pieni elävä siemen käynnistää massan, joka alkaa kohota. Ilo toimii samoin. Yksi todella elävä hetki nostaa koko päivän.",
    },
    gnostic:
      "Johanneksen apokryfissä vallat luovat ihmisen sen kuvan mukaan, jonka ovat nähneet vedessä heijastuvan; malli on lainattu, ei itse keksitty. Viidennessä huoneessa tämä jäljittelyn jälki näkyy luomisessa: halu esiintyä, tulla nähdyksi ja vahvistetuksi. Suosion jano muuttaa ilon suoritukseksi. Jano nähtynä käy takaisin ilon tilaksi, ja tekemisen alla palaa kuva, jonka mukaan sinut on tehty.",
    question: "Mitä tekisit tänään, jos kukaan ei koskaan näkisi sitä?",
    noun: "ilo",
    inField: "luomisen ja ilon kentällä",
    via: "luomisen ja ilon kautta",
    grip: "suosion jano muuttaa ilon suoritukseksi",
  },
  {
    n: 6,
    name: "Työn huone",
    greek: { name: "Kakē Tychē", script: "Κακὴ Τύχη", gloss: "huono onni" },
    angle: "apoklima",
    area: "Päivittäinen työ, ruumiin huolto, sairaus, palvelus, taito ja arjen järjestys.",
    human:
      "Kuudes huone on arki sellaisena kuin sitä tehdään: vuorokauden rytmi, työvälineet, ruumiin vaivat ja niiden hoito, taito joka kehittyy toistamalla. Täällä ihminen palvelee jotakin itseään suurempaa, olipa se ammatti, hoiva tai tapa.",
    mind:
      "Tarkkaavaisuus huomaa, mikä on vinossa, ja korjaa sen. Mieli oppii toistojen kautta, ja toisto muuttuu ajan mittaan taidoksi tai kahleeksi sen mukaan, tietääkö tekijä mitä tekee.",
    cosmic:
      "Hellenistinen nimi Kakē Tychē, huono onni, viittaa siihen, että tämä paikka kantaa kuormaa, jota ei voi sivuuttaa: sairautta, väsymystä, velvollisuutta. Se on Marsin ilon paikka, koska raskas työ tarvitsee leikkaavaa tahtoa. Kosmisesti tässä toteutuu se, että muoto tarvitsee ylläpitoa tai hajoaa.",
    joy: { planet: "mars", text: "Mars iloitsee täällä: tahto saa työkalun ja vaiva suunnan." },
    operation: {
      name: "Separatio",
      why: "Separatio erottaa jyvän akanoista ja nesteen sakasta. Työ tekee tätä joka päivä: mikä kuuluu, jää, ja mikä ei kuulu, putoaa pois. Hioutuva taito on pitkä erottelu.",
    },
    gnostic:
      "Johanneksen apokryfissä sielu ja ruumis ovat sidotut yhteen, ja sairaus ja kuolevaisuus kuuluvat ruumiin rakenteeseen. Kuudennessa huoneessa kosketat tätä rakennetta arjen huollossa: uni, kipu, vuoro, väsymys. Rutiini voi ottaa tekijän paikan ja tehdä työn hänen puolestaan. Rutiini nähtynä rutiiniksi antaa paikan takaisin tekijälle, ja työstä tulee valinta.",
    question: "Mikä tekemisessäsi on yhä valintaa, ja mikä on jo pelkkää jatkuvuutta?",
    noun: "työ",
    inField: "työn ja ruumiin huollon kentällä",
    via: "työn ja ruumiin huollon kautta",
    grip: "rutiini ottaa tekijän paikan",
  },
  {
    n: 7,
    name: "Kohtaamisen huone",
    greek: { name: "Dysis", script: "Δύσις", gloss: "lasku" },
    angle: "kentron",
    area: "Avioliitto, kumppanuus, avoin vastustaja, sopimukset ja jokainen toinen, joka katsoo takaisin.",
    human:
      "Seitsemäs huone on toinen ihminen: rakastettu, kumppani, kilpailija, asiakas, vihollinen ja kaikki, joiden kanssa tehdään sopimus. Tässä kohdassa et enää määrittele itseäsi yksin, vaan sinut määritellään vastakkain.",
    mind:
      "Peili löytyy täältä. Se, mitä et näe itsessäsi, tulee vastaan toisessa ihmisessä, usein ärsyttävänä tai ihailtavana. Huone opettaa, että oma kuva täydentyy vasta toisen katseessa.",
    cosmic:
      "Laskumerkki eli descendentti (DC) on läntinen horisonttipiste, jossa taivaankappaleet laskevat. Hellenistinen nimi Dysis tarkoittaa laskua. Akseli AC–DC on kaiken suhteen perusmuoto: minä ja toinen, yksi ja kaksi. Makrokosmoksessa polariteetti on luomisen mekanismi.",
    operation: {
      name: "Coniunctio",
      why: "Coniunctio yhdistää kaksi vastakkaista. Kumpikaan ei häviä: ne muodostavat kolmannen, jota kumpikaan ei voisi yksin olla. Seitsemäs huone on alkemian hääkammio.",
    },
    gnostic:
      "Johanneksen apokryfissä seitsemän valtaa esiintyvät pareittain, maskuliininen ja feminiininen nimi yhdessä: Jao ja Herruus, Sabaoth ja Kuninkuus. Seitsemännessä huoneessa tämä parillisuus siirtyy kahden ihmisen väliin. Ote tarttuu projektioon: toiselle annetaan se osa, jota itse ei hyväksytä, ja hänen odotetaan kantavan se. Kun projektio tunnistetaan, osa palaa omistajalleen ja suhde saa hengittää.",
    question: "Mitä toisessa ihmisessä on sellaista, jota kiellät itsessäsi?",
    noun: "kohtaaminen",
    inField: "kohtaamisen ja sopimuksen kentällä",
    via: "kohtaamisen ja sopimuksen kautta",
    grip: "projektio antaa toiselle sen osan, jota ei itse hyväksytä",
  },
  {
    n: 8,
    name: "Kynnyksen huone",
    angle: "epanaphora",
    area: "Kuolema, perintö, yhteinen raha, toisen resurssit, kriisi ja syvä muutos. Perinteisesti kuoleman paikka.",
    human:
      "Kahdeksas huone on se kohta elämässä, jossa omaa ei enää riitä: kuolema, perintö, yhteinen raha, toisen varannot, seksuaalisuus ja kriisit, jotka vievät mukanaan sen, kuka olit. Se on huone, jossa yksityinen elämä muuttuu jaetuksi ja palautumattomaksi.",
    mind:
      "Kohtaaminen sen kanssa, minkä tietoisuus on pitänyt poissa, tapahtuu täällä: pelon, halun ja vallan alkukuvat nousevat esiin. Mieli joutuu katsomaan sitä, mistä on kääntynyt pois, ja huomaa ettei katse tapa.",
    cosmic:
      "Seitsemännen jälkeen tuleva kahdeksas on kynnys: toisen kohtaamista seuraa se, mikä on yhteistä ja jonka kohtalo ei ole kenenkään yksin. Kokomerkkijärjestelmässä kahdeksas merkki on aversiossa nousevaan: se ei näe nousumerkkiä, ja sen asiat saapuvat ilman että ihminen on niitä valinnut. Makrokosmoksessa tämä on kuoleman ja uudelleen syntymisen portti, jonka läpi muoto purkautuu ja aine palaa kiertoon.",
    operation: {
      name: "Mortificatio",
      why: "Mortificatio on aineen kuolema: musta vaihe, jossa muoto menettää elämänsä, jotta ainesta voi tulla jotakin muuta. Kahdeksannessa huoneessa kuolema ei ole vertauskuva vaan kokemus: suhde päättyy, rooli kuolee, ruumis kohtaa rajansa. Alkemisti ei kierrä mustaa vaihetta; hän tietää, että valkoinen seuraa sitä.",
    },
    gnostic:
      "Johanneksen apokryfissä sielu pääsee irti seitsemän vallan alueesta tuntemalla alkuperänsä, ja tuntematon sielu palaa uuteen ruumiiseen. Nag Hammadin kirjoitus Kahdeksannen ja yhdeksännen puhe kuvaa nousua seitsemän sfäärin yli kahdeksanteen. Kahdeksas huone on siksi gnostilaisen kartan kynnyskohta: se on luku, joka ylittää seitsemän. Ote näkyy täällä tavassa pitää kiinni muodosta, joka on jo kuollut: suhteesta, roolista, kaunasta. Kun kiinnipitäminen nähdään, ote liukenee molemmin puolin: sinä et enää pidä muotoa, eikä muoto sinua.",
    question: "Mikä elämässäsi on jo kuollut, mutta sitä kannetaan yhä mukana?",
    noun: "kynnyksen ylitys",
    inField: "kynnyksen, kriisin ja yhteisen kentällä",
    via: "kynnyksen, kriisin ja yhteisen kautta",
    grip: "kuollut muoto pidetään elossa, koska luopuminen pelottaa",
  },
  {
    n: 9,
    name: "Kaukonäön huone",
    greek: { name: "Theos", script: "Θεός", gloss: "jumala" },
    angle: "apoklima",
    area: "Pitkät matkat, korkeampi opetus, uskonto, laki, filosofia ja ulkomaat.",
    human:
      "Yhdeksäs huone on horisontin takainen: pitkä matka, vieras kieli, opinto, uskonto, laki ja elämänkatsomus. Täällä ihminen kysyy, mitä kaikella on merkitystä, ja lähtee etsimään vastausta kauas siitä, mistä lähti.",
    mind:
      "Näky siirtää tietoisuuden yksittäisistä asioista kokonaisuuteen. Mieli ei enää kokoa tietoa vaan muodostaa kuvan siitä, mikä tiedot pitää koossa. Yhtäkkiä näkee, mihin kaikki viittaa.",
    cosmic:
      "Hellenistinen nimi Theos, jumala, merkitsee yhdeksännen olevan jumalallisen paikka. Makrokosmoksessa tämä on kokonaisuus, jonka osana jokainen yksittäinen tapahtuma saa merkityksensä.",
    joy: { planet: "sun", text: "Aurinko iloitsee täällä: tieto, joka valaisee, ja merkitys, joka näkyy kauas." },
    operation: {
      name: "Sublimatio",
      why: "Sublimatio nostaa kiinteän suoraan höyryksi ja ylös: aine ohittaa nestemäisen vaiheen. Näky on tällainen nousu, jossa kokemus ylittää vertailun ja avautuu korkealle. Vaarana on, ettei höyry enää palaa maahan.",
    },
    gnostic:
      "Sama Nag Hammadin kirjoitus jatkaa kahdeksannesta yhdeksänteen sfääriin. Yhdeksäs huone on gnostilaisessa kartassa tämä nousu: oppi, joka vapauttaa, ja oppi, joka vangitsee, näyttävät ulkoapäin samalta. Ote tarttuu varmuuteen, joka sulkee kysymisen. Kun varmuus tunnistetaan varmuudeksi, oppi muuttuu portaaksi, ja kysyminen jatkuu sen päällä.",
    question: "Mikä uskomuksesi on lakannut olemasta kysymys?",
    noun: "kaukonäkö",
    inField: "merkityksen ja kaukonäön kentällä",
    via: "merkityksen ja kaukonäön kautta",
    grip: "varmuus sulkee kysymisen",
  },
  {
    n: 10,
    name: "Tekojen huone",
    greek: { name: "Mesouranēma", script: "Μεσουράνημα", gloss: "keskitaivas" },
    angle: "kentron",
    area: "Ura, maine, asema, näkyvä tehtävä ja se, mitä maailma ihmisestä tietää.",
    human:
      "Kymmenes huone on teko, jonka muut näkevät: ammatti, kutsumus, asema, nimi. Se on kohta, jossa elämä tulee yleiseksi ja ihminen asettuu muiden silmien alle. Huone kysyy, mitä jätät maailmaan.",
    mind:
      "Vastuu siitä, mitä oma näkemys saa aikaan, ratkeaa täällä. Pelkkä sisäinen valo ei riitä, vaan sen on tultava näkyviin muodossa, joka kestää sekä kiitoksen että arvostelun.",
    cosmic:
      "Keskitaivas (MC, lat. Medium Coeli) on kohta, jossa aurinko on päivällä korkeimmillaan. Hellenistinen nimi Mesouranēma sanoo saman. Hermeettisesti tämä on pylväs, jonka juuri on taivaanpohjassa ja huippu taivaan kannessa; mitä juurissa tehdään, tulee täällä näkyviin.",
    operation: {
      name: "Projectio",
      why: "Projectio on alkemian loppuhetki: kivi heitetään epäjalon metallin päälle ja se muuttuu kullaksi. Kymmenes huone on tämä heitto: teko, jossa hiljaisuudessa tehty työ osuu maailmaan.",
    },
    gnostic:
      "Johanneksen apokryfissä Jaldabaoth julistaa: ”Minä olen Jumala, eikä toista ole.” Se on vallan peruslause, asema joka ei tunne mitään itsensä yläpuolella. Kymmennessä huoneessa tunnustus on valuuttaa. Ote kiinnittyy asemaan, joka alkaa pitää kantajaansa: nimi, titteli ja tehtävä korvaavat sen, kuka niitä kantaa. Asema nähtynä rooliksi päästää otteen, ja teko voi taas tulla sisältä.",
    question: "Kuka olet, kun titteliä ei ole?",
    noun: "teko",
    inField: "teon ja näkyvyyden kentällä",
    via: "teon ja näkyvyyden kautta",
    grip: "asema alkaa pitää kantajaansa",
  },
  {
    n: 11,
    name: "Liittolaisten huone",
    greek: { name: "Agathos Daimōn", script: "Ἀγαθὸς Δαίμων", gloss: "hyvä henki" },
    angle: "epanaphora",
    area: "Ystävät, yhteisöt, toiveet, tulevaisuuden hankkeet ja ne, joiden kanssa jaetaan päämäärä.",
    human:
      "Yhdestoista huone on yhteisö, jonka ihminen itse valitsee: ystävät, liittolaiset, ryhmät ja hankkeet, joiden puolesta ollaan valmiita työskentelemään. Se on toiveen huone: mitä pidät mahdollisena ja ketkä uskovat sen kanssasi.",
    mind:
      "Ajatus laajenee täällä yksilöstä yli: se on yhteinen ja vahvistuu kun se jaetaan. Mieli oppii, että tieto ei ole omaisuutta vaan liikettä ihmisten välillä.",
    cosmic:
      "Hellenistinen nimi Agathos Daimōn, hyvä henki, viittaa sielua ohjaavaan voimaan, joka tulee kohti kutsumatta. Se on Jupiterin ilon paikka: runsaus, joka jakautuu. Makrokosmoksessa tämä on taivaan antelias suunta, jossa jokainen kappale hyötyy siitä, että muut kiertävät.",
    joy: { planet: "jupiter", text: "Jupiter iloitsee täällä: runsaus kasvaa, kun se jaetaan monelle." },
    operation: {
      name: "Multiplicatio",
      why: "Multiplicatio moninkertaistaa kivin voiman: yksi osa muuttaa kymmenen, ne muuttavat sata. Ystävyys toimii näin. Mitä yksi on oppinut, siirtyy toiselle ja kasvaa matkalla.",
    },
    gnostic:
      "Johanneksen apokryfi päättyy käskyyn: kirjoita tämä muistiin ja anna se eteenpäin samaa henkeä oleville. Tieto kulkee ihmiseltä ihmiselle. Yhdennentoista huoneen ote on ryhmän yhdenmukaisuus, joka palkitsee samanmielisyyttä ja rankaisee eroa. Ryhmän painovoima tunnistettuna sallii olla jäsen kadottamatta itseään joukkoon.",
    question: "Missä ryhmässä saat olla oma itsesi, ja missä esität jäsentä?",
    noun: "yhteinen toive",
    inField: "ystävyyden ja yhteisen toiveen kentällä",
    via: "ystävyyden ja yhteisen toiveen kautta",
    grip: "joukon yhdenmukaisuus palkitsee samanmielisyyttä",
  },
  {
    n: 12,
    name: "Kätkön huone",
    greek: { name: "Kakos Daimōn", script: "Κακὸς Δαίμων", gloss: "paha henki" },
    angle: "apoklima",
    area: "Salaisuudet, eristyneisyys, sairaalat ja luostarit, piilevät viholliset ja se, mitä ihminen ei tunne itsessään.",
    human:
      "Kahdestoista huone on kaikki, mikä on jäänyt kätköön: yksinäisyys, uni, sairaalan ja luostarin hiljaisuus, salaiset pelot ja se osa elämää, jota ei kerrota. Se on ihmisen oma kellari, jonka ovea hän ei ole avannut.",
    mind:
      "Tiedostamaton puhuu täällä: uni, aavistus ja pelko käyttävät samaa kieltä, jonka mieli ymmärtää vasta kun ajatus hiljenee. Huone vaatii kuuntelemaan sitä, mitä ei haluttu kuulla.",
    cosmic:
      "Hellenistinen nimi Kakos Daimōn, paha henki, tarkoittaa sielua painavaa voimaa, joka seuraa takaa. Se on Saturnuksen ilon paikka: raja, joka pitää kätketyn kätkettynä. Kahdestoista merkki ei katso nousevaa merkkiä; hellenistinen sana on aversio, kasvojen kääntäminen pois. Hermeettisesti tämä on prima materia, muodoton perusta, josta mikä tahansa muoto vasta tulee.",
    joy: { planet: "saturn", text: "Saturnus iloitsee täällä: raja ja hiljaisuus saavat sisäänsä sen, minkä aika vielä kypsyttää." },
    operation: {
      name: "Putrefactio",
      why: "Putrefactio on hidas mätäneminen suljetussa astiassa: aine hajoaa, ja haju kertoo muutoksen olevan käynnissä. Kahdestoista huone on suljettu astia, jossa yksinäisyys, uni ja piilotettu pelko työskentelevät pimeässä, kunnes vapauttavat sen, mikä on alla.",
    },
    gnostic:
      "Johanneksen apokryfin lopussa Pronoia laskeutuu sielun vankilan sydämeen ja kutsuu nukkuvaa nousemaan unestaan ja muistamaan juurensa. Kahdestoista huone on tämä uni. Ote asuu piilossa olevassa: kaikki, mitä ei tunnisteta, ohjaa elämää nimettömänä. Kun uni tuodaan päivänvaloon sanoina, kuvina ja nimeinä, ote liukenee; se ei voi enää johtaa, kun sen tuntee.",
    question: "Mitä teet, ettet joutuisi kuulemaan omaa hiljaisuuttasi?",
    noun: "kätkeytyminen",
    inField: "kätkön ja unen kentällä",
    via: "kätkön ja unen kautta",
    grip: "tuntematon ohjaa elämää nimettömänä",
  },
];

/** Luonnollinen merkkivastaavuus: n. huone – n. merkki (Oinas–1 …). Moderni vastaavuus. */
export const NATURAL_SIGN: SignName[] = [
  "Oinas",
  "Härkä",
  "Kaksoset",
  "Rapu",
  "Leijona",
  "Neitsyt",
  "Vaaka",
  "Skorpioni",
  "Jousimies",
  "Kauris",
  "Vesimies",
  "Kalat",
];

/** Sisäpaikallissijat (Kauriissa, Kaloissa ...). Talletettu muoto, ei yhdistelyä. */
export const SIGN_INESSIVE: Record<SignName, string> = {
  Oinas: "Oinaassa",
  Härkä: "Härässä",
  Kaksoset: "Kaksosissa",
  Rapu: "Ravussa",
  Leijona: "Leijonassa",
  Neitsyt: "Neitsyessä",
  Vaaka: "Vaa’assa",
  Skorpioni: "Skorpionissa",
  Jousimies: "Jousimiehessä",
  Kauris: "Kauriissa",
  Vesimies: "Vesimiehessä",
  Kalat: "Kaloissa",
};

/** Merkin tapa – adverbiaalinen fraasi, joka sopii lauseeseen "… voima toimii ___". */
export const SIGN_WAY: Record<SignName, string> = {
  Oinas: "suoraan, ensimmäisenä ja kärki edellä",
  Härkä: "hitaasti, ruumiin kautta ja kiinni pitäen",
  Kaksoset: "kahta tietä, sanoin ja vaihdoin",
  Rapu: "kuoren suojasta, muistin ja huolen kautta",
  Leijona: "keskipisteestä, sydämen lämmöllä ja näkyvästi",
  Neitsyt: "erotellen, hioen ja palvellen",
  Vaaka: "punniten ja toisen peilin kautta",
  Skorpioni: "syvyydestä, vaiten ja kaiken läpi",
  Jousimies: "nuolena ylös, kauas, tarkoitusta kohti",
  Kauris: "kerros kerrokselta, vastuun kantaen",
  Vesimies: "etäältä, kokonaisuutta katsoen ja rajoja rikkoen",
  Kalat: "rajattomana, muodosta toiseen liukuen",
};

export type HouseIntroBlock = {
  id: string;
  title: string;
  tag: "astrologinen" | "historiallinen" | "alkemistinen" | "gnostilainen" | "synteesi" | "moderni";
  paragraphs: string[];
};

export const HOUSES_INTRO: HouseIntroBlock[] = [
  {
    id: "periaate",
    title: "Voima, tapa, kenttä",
    tag: "synteesi",
    paragraphs: [
      "Planeetta kertoo, mikä voima toimii. Merkki kertoo, millä tavalla voima toimii. Huone kertoo, missä todellisuuden osassa voima ilmenee. Kolme kerrosta muodostavat yhden lauseen, ja jokaisen kerroksen vaihtaminen kirjoittaa lauseen uudelleen.",
      "Saturnus Kauriissa 8. huoneessa: Saturnus on voima, aika, raja ja rakenne, se mikä muotoilee ja vaatii vastuun. Kauris on tapa, kerros kerrokselta ja vuorta nousten, ilman oikoteitä. 8. huone on kenttä, kynnys, jossa yksityinen omistus päättyy ja yhteinen, kätketty ja kuolevainen alkaa. Yhdessä: ajan ja rakenteen periaate työskentelee siellä, missä yksi muoto kuolee ja toinen otetaan vastaan. Kriisit, perinnöt ja yhteiset sidokset kohdataan hitaasti, vastuulla ja kestävästi.",
      "Mars Kauriissa 8. huoneessa on toinen voima. Saturnus Kaloissa 8. huoneessa on toinen tapa. Saturnus Kauriissa 2. huoneessa on toinen kenttä. Kartta ei luettele ominaisuuksia vaan näyttää, mitkä voimat toimivat, millä tavalla ne liikkuvat ja minne ne ulottuvat.",
    ],
  },
  {
    id: "paikat",
    title: "Taivaan paikat",
    tag: "astrologinen",
    paragraphs: [
      "Hellenistinen nimi huoneelle on topos, paikka. Paikat ovat kiinni horisontissa ja meridiaanissa, ja eläinradan merkit kiertävät niiden läpi noin vuorokaudessa. Siksi syntymän tarkka hetki ja paikka ratkaisevat: ne kertovat, mikä osa eläinradasta sattui nousemaan, huipentumaan ja laskemaan.",
      "Planeetat ja merkit liikkuvat, huoneet pysyvät. Ne ovat taivaan maantiedettä: horisontin alla 1.–6. huone, yläpuolella 7.–12. huone. Huoneet 1–6 ovat yksityisen elämän puoli, huoneet 7–12 kohtaamisen ja näkyvyyden puoli.",
    ],
  },
  {
    id: "risti",
    title: "Neljä kulmaa, risti",
    tag: "astrologinen",
    paragraphs: [
      "Nousumerkki eli askendentti (AC) on itäinen horisonttipiste: kohta, jossa taivas nousee ja ihminen astuu näkyviin. Se avaa 1. huoneen. Taivaanpohja (IC, lat. Imum Coeli) on taivaan alin piste ja neljännen huoneen kärki. Laskumerkki eli descendentti (DC) on läntinen horisonttipiste, seitsemännen huoneen kärki. Keskitaivas (MC, lat. Medium Coeli) on kymmenennen huoneen kärki.",
      "Kulmat muodostavat ristin. Vaaka-akseli AC–DC on minän ja toisen akseli. Pystyakseli IC–MC on juuren ja teon akseli. Risti on koko kartan kehys: kaikki muu ripustuu siihen.",
    ],
  },
  {
    id: "kulmat",
    title: "Kulmat, seuraavat ja putoavat",
    tag: "astrologinen",
    paragraphs: [
      "Kentron, κέντρον, tarkoittaa naulaa tai keskipistettä. Kulmahuoneet 1, 4, 7 ja 10 ovat paikkoja, joiden voimaa ei voi sivuuttaa: tässä asiat ilmenevät ja astuvat tekoon.",
      "Epanaphora, ἐπαναφορά, on kulman jälkeen nouseva paikka. Seuraavat huoneet 2, 5, 8 ja 11 keräävät, vahvistavat ja kantavat kulmassa alkanutta.",
      "Apoklima, ἀπόκλιμα, on kulmasta poispäin kallistuva paikka. Putoavat huoneet 3, 6, 9 ja 12 vetävät voimaa sisään: näkemykseksi, työksi, merkitykseksi ja kätkön työksi.",
    ],
  },
  {
    id: "ylhaalla",
    title: "Niin ylhäällä, niin alhaalla",
    tag: "synteesi",
    paragraphs: [
      "Hermeettinen perusajatus, smaragditaulun ”se mikä on alhaalla, on kuin se mikä on ylhäällä”, tekee huoneista mikrokosmoksen ja makrokosmoksen yhteisen järjestyksen. Sama kaksitoista paikkaa jakaa taivaan ja ihmisen kokemuksen.",
      "Huoneiden polku kulkee ruumiista (1) varannon, kielen, juurten, ilon ja työn kautta toiseen (7), kynnykselle (8), näkyyn (9), tekoon (10), yhteisöön (11) ja kätköön (12). Kierros päättyy siihen, mistä se alkaa: näkymättömästä, joka odottaa uutta nousua.",
    ],
  },
  {
    id: "ilot",
    title: "Planeettojen ilot",
    tag: "historiallinen",
    paragraphs: [
      "Hellenistinen perinne antaa seitsemälle klassiselle planeetalle oman ilon huoneen: Merkurius iloitsee 1. huoneessa, Kuu 3., Venus 5., Mars 6., Aurinko 9., Jupiter 11. ja Saturnus 12. huoneessa.",
      "Planeetta, joka on ilon huoneessaan, toimii kuin kotonaan kentässä. Huoneet 2, 4, 7, 8 ja 10 ovat ilman omaa planeettaansa: niiden voima tulee kärjen merkistä ja hallitsijasta.",
    ],
  },
  {
    id: "gnostinen",
    title: "Gnostilainen lukutapa",
    tag: "gnostilainen",
    paragraphs: [
      "Johanneksen apokryfissä seitsemän valtaa rakentavat ihmisen ruumiin ja sielun ja asettuvat sen osiksi. Sielu kulkee näiden valtojen alueen läpi, ja jokainen ote on opittu kokemuksesta.",
      "Huoneet ovat paikkoja, joissa otteet tulevat näkyviin. Arkonit tulevat tietoisuuteen, jotta voimme irrottaa otteen niistä ja ne meistä. Ne liukenevat. Jokaisen huoneen kohdalla kysymys on sama: mihin tässä kentässä on tarrattu, ja mitä tapahtuu, kun katse osuu siihen.",
    ],
  },
  {
    id: "alkemia",
    title: "Alkemiallinen lukutapa",
    tag: "alkemistinen",
    paragraphs: [
      "Kartta on laboratorio. Planeetat ovat aineita ja voimia, merkit niiden tulta ja tapaa, huoneet astioita ja paikkoja, joissa työ tapahtuu. Jokaiseen huoneeseen on liitetty yksi alkemiallinen operaatio: calcinatio, coagulatio, distillatio, solutio, fermentatio, separatio, coniunctio, mortificatio, sublimatio, projectio, multiplicatio ja putrefactio.",
      "Kaksitoista operaatiota kulkevat kierroksen ympäri: kuumennus, kiinteytys, tislaus, liuotus, käyminen, erottelu, liitto, kuolema, nousu, heitto, moninkertaistuminen ja mätäneminen. Jokainen huone on astia, jossa yksi niistä on käynnissä.",
    ],
  },
];
