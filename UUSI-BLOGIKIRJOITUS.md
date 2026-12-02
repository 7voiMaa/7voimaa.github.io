# Uuden blogikirjoituksen lisääminen

Blogikirjoitus on yksi tekstitiedosto kansiossa `src/content/blog/`. Tiedoston nimestä tulee osoite:
`src/content/blog/arkonit-ja-otteet.md` → `…/blogi/arkonit-ja-otteet/`. Käytä nimessä pieniä kirjaimia, ei ääkkösiä, väliviivat sanojen välissä.

Kirjoitukset ovat kielikohtaisia. Suomenkielinen näkyy vain suomen blogissa ja etusivulla, englanninkielinen vain `/en/blog/`-polussa.

## 1. Luo tiedosto

Kopioi `src/content/blog/huoneet-kaksitoista-todellisuuden-kenttaa.md` pohjaksi tai luo uusi tiedosto tähän muotoon:

```markdown
---
title: "Kirjoituksen otsikko"
description: "Ingressi: yksi tai kaksi lausetta. Näkyy listauksessa, etusivulla ja RSS-syötteessä."
pubDate: 2026-12-10
tags: ["huoneet", "alkemia"]
lang: fi
draft: true
---

Tähän teksti tavallisena tekstinä.

## Väliotsikko

Kappale. **Lihavointi**, *kursiivi* ja [linkki](https://esimerkki.fi).

> Lainaus tai oivallus, joka nostetaan esiin.

- luettelo
- toinen kohta

[Avaa sovellus →](../../sovellus/#/tarot)
```

- `pubDate` on päivämäärä muodossa `VVVV-KK-PP`.
- `lang: fi` tai `lang: en`. Englanninkielinen kirjoitus ilmestyy osoitteeseen `…/en/blog/tiedoston-nimi/`.
- Linkki sovelluksen osioon suomenkielisestä kirjoituksesta: `../../sovellus/#/huoneet`, `#/tarot`, `#/kammio`, `#/arkonit`, `#/kartta`, `#/analyysi`. Englanninkielisestä kirjoituksesta polku on `../../../sovellus/#/huoneet`.
- Kuvan voi lisätä tallentamalla sen kansioon `public/kuvat/` ja kirjoittamalla `![Kuvaus](../../kuvat/kuvan-nimi.webp)`.

- `topics` muodostaa kaksisuuntaisen linkin sovellukseen (ks. alla). Ilman sitä korttia ja "Lue syvemmin" -linkkiä ei tule.

## Aihekenttä (yhteys sovellukseen)

Kun kirjoituksella on `topics`, sen loppuun tulee kortti **Tutki omalla kartallasi**, joka avaa sovelluksen suoraan oikeaan kohtaan. Julkaistun kirjoituksen jälkeen sama aihe saa sovellukseen linkin **Lue syvemmin**. Luonnokset (`draft: true`) eivät tule julkiseen artikkelikarttaan.

```markdown
---
title: "Saturnus: ajan ja rakenteen voima"
description: "Saturnus on aika, raja ja rakenne."
pubDate: 2026-12-10
lang: fi
topics:
  - type: planet
    id: saturn
draft: true
---
```

Sallitut tyypit ja tunnisteet:

| type | id | Sovelluksen polku |
| --- | --- | --- |
| `planet` | `sun`, `moon`, `mercury`, `venus`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto` (myös suomeksi: `saturnus`, `aurinko`, `kuu`) | `#/kartta/planeetta/saturn` |
| `sign` | `aries` … `pisces` tai suomeksi (`kauris`, `oinas` …) | `#/kartta/merkki/capricorn` |
| `house` | `1`–`12`, tai ilman id:tä koko Huoneet-osio | `#/huoneet/8` tai `#/huoneet` |
| `tarot` | kortin slug, esim. `maagikko`, `narri` | `#/tarot/kortti/maagikko` |
| `archon` | sama kuin planeetan id | `#/voimat/saturn` |
| `aspect` | `conjunction`, `sextile`, `square`, `trine`, `opposition` (myös `konjunktio`, `kolmio` …) | `#/kartta` |
| `occult` | planeetan id, tai ilman id:tä kammion etusivu | `#/kammio/sinetti/saturn` |

Yhdessä kirjoituksessa voi olla useita aiheita; jokaisesta tulee oma painike. Manuaalista markdown-linkkiä sovellukseen ei enää tarvita, jos `topics` on merkitty.


## 2. Luonnos ja julkaisu

- `draft: true` = luonnos. Näkyy vain paikallisessa esikatselussa (`npm run build:preview`, sitten `npm run preview`), ei julkisella sivulla.
- Kun kirjoitus on valmis, poista rivi `draft: true`. Seuraava push julkaisee sen etusivulle, blogilistaan ja RSS-syötteeseen.

## 3. Esikatselu ja julkaisu

```bash
npm run build:preview && npm run preview     # katso kirjoitus osoitteessa http://127.0.0.1:4321/seitsemanvoimaa/blogi/ (englanti: .../en/blog/)
```

Kun GitHub on käytössä, tallenna tiedosto repoon (GitHubin selaimessa: `src/content/blog/` → Add file → Create new file → Commit).
Sivusto rakentuu ja päivittyy automaattisesti minuutissa tai kahdessa.

## Tekstin äänestä

Vahva, opettava ääni: väitä selvästi, älä pehmennä lauseita itseäsi kyseenalaistavilla varauksilla. Retrogradista sana on *perääntyvä*.
Gnostilaisissa lähteissä nimetään vain Johanneksen apokryfi ja Nag Hammadi. Arkonit eivät jää alas vaan tulevat tietoisuuteen ja liukenevat.
`npm run check` hälyttää suomenkielisillä sivuilla, jos kielletyt sanat (retrograd, taannehtiva, jää alas, ravinto, Sofian tarina) pääsevät tekstiin. Englannin sivuilla *retrograde* on oikea termi.

## Vinkki: lähetä teksti minulle

Voit myös lähettää kirjoituksen tekstinä tai sanelemalla, ja se muotoillaan tähän tiedostomuotoon.
