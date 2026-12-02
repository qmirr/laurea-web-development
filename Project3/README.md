# Train Tracker 2.0

**Tekijä:** Amir Ahmed

## Projektisuunnitelma

### Projektin idea

Train Tracker 2.0 on verkkosovellus, jonka avulla käyttäjä voi tarkastella junien reaaliaikaisia tietoja eri rautatieasemilla. Sovellus on tarkoitettu kaikille, jotka haluavat seurata junien kulkua, aikatauluja ja mahdollisia myöhästymisiä.

Projekti perustuu aikaisemmin toteuttamaani Project2-sovellukseen. Tämän projektin tarkoituksena oli kehittää sovellusta hyödyntämällä ulkoisia JavaScript- ja UI-kirjastoja.

### Suunnitellut toiminnot

- Rautatieaseman valitseminen pudotusvalikosta.
- Junien reaaliaikaisten tietojen hakeminen jQuery AJAXin avulla.
- Junien etsiminen junan numeron tai lähijunatunnuksen perusteella.
- Junakorttien luominen ja näyttäminen jQueryn avulla.
- Aikataulujen ja mahdollisten myöhästymisten näyttäminen.
- Käyttöliittymän kehittäminen Bootstrap-kirjaston avulla.

### Rautalankamalli / luonnos

Projektissa hyödynnettiin Project2:n alkuperäistä rautalankamallia, koska sovelluksen perusrakenne säilyi samana. Ulkoasua päivitettiin Bootstrapilla ja junakortit järjestettiin suuremmilla näytöillä kahteen sarakkeeseen.

![Rautalankamalli](img/wireframe.png)

## Verkkolinkit

- **Julkaistu sovellus:** https://qmirr.github.io/laurea-web-development/Project3/
- **GitHub-repositorio:** https://github.com/qmirr/laurea-web-development/tree/main/Project3

## Tietoja sovelluksesta

**Train Tracker 2.0** on verkkosovellus, joka hakee junien reaaliaikaisia tietoja Digitrafficin avoimesta rajapinnasta.

Sovelluksessa voi valita neljä eri rautatieasemaa:

- Helsinki (HKI)
- Pasila (PSL)
- Tikkurila (TKL)
- Tampere (TPE)

Käyttäjä voi tarkastella valitun aseman junia ja etsiä tiettyä junaa numeron tai lähijunatunnuksen perusteella. Sovellus näyttää junien aikataulu- ja myöhästymistietoja.

Aikaisempaan projektiin verrattuna JavaScriptin DOM-skriptaus, tapahtumakuuntelijat ja rajapintakutsut on muutettu käyttämään jQuery-kirjastoa. Sovelluksen ulkoasua on kehitetty Bootstrapin ja oman CSS:n avulla.

## Teknologiat

- **HTML** – verkkosivun rakenteen luominen.
- **CSS** – sovelluksen värimaailma, ulkoasu ja responsiivinen asettelu.
- **JavaScript** – junien tietojen käsittely, suodattaminen ja aikataulujen muotoilu.
- **jQuery 3.7.1** – DOM-skriptaus, tapahtumakuuntelijat ja AJAX-kutsut.
- **Bootstrap 5.3.3** – käyttöliittymän lomake-elementit, painikkeet, varjostukset ja muut ulkoasun ominaisuudet.
- **Digitraffic Railway API** – junien reaaliaikaisten tietojen hakeminen.

## Sovelluksen käyttö

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Valitse haluamasi rautatieasema pudotusvalikosta.
3. Sovellus hakee ja näyttää valitun aseman junien tiedot.
4. Voit etsiä tiettyä junaa kirjoittamalla hakukenttään junan numeron tai lähijunatunnuksen.
5. SEARCH TRAINS -painikkeella voit hakea junien tiedot uudelleen.
6. Voit vaihtaa asemaa ja tarkastella muiden asemien junia.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa Project3-kansio.
3. Avaa `index.html` selaimessa.
4. Sovellus lataa ulkoiset kirjastot ja hakee junien tiedot Digitrafficin rajapinnasta.

Sovellus tarvitsee internetyhteyden toimiakseen.

## Kuvakaappaukset

### Sovelluksen käyttöliittymä

![Train Tracker 2.0](img/trainsc.png)

### Junien aikataulut

![Junien aikataulut](img/trainsc1.png)

## Tunnetut virheet / puutteet

Sovelluksessa on tällä hetkellä valittavana neljä rautatieasemaa. Asemavalikoimaa voisi laajentaa tulevaisuudessa.

Sovellus tarvitsee internetyhteyden ulkoisten kirjastojen lataamiseen ja junien tietojen hakemiseen. Sovelluksen toiminta riippuu myös Digitrafficin rajapinnan saatavuudesta.

## Työn jakautuminen

Tein projektin itsenäisesti.

## Oma arvio ja oppimisen reflektointi

- **Missä onnistuin?** Onnistuin kehittämään aikaisempaa Train Tracker -sovellusta hyödyntämällä jQueryä ja Bootstrappia. Sovelluksen ulkoasu on selkeä ja junien tiedot esitetään korteissa.

- **Mikä oli haastavaa?** Haastavinta oli tavallisen JavaScript-koodin muuttaminen käyttämään jQueryn toimintoja sekä Bootstrapin yhdistäminen aikaisempaan CSS-koodiin.

- **Mitä parantaisin, jos aikaa olisi enemmän?** Lisäisin uusia rautatieasemia, automaattisen aikataulutietojen päivityksen ja enemmän tietoja junista.

- **Mitä opin?** Opin, miten ulkoisia kirjastoja voidaan hyödyntää verkkosovelluksessa. Tutustuin jQueryn AJAX-kutsuihin, DOM-skriptaukseen ja tapahtumakuuntelijoihin sekä Bootstrapin tarjoamiin käyttöliittymäluokkiin.

- **Mikä jäi epäselväksi tai mistä haluaisin oppia lisää?** Haluaisin oppia lisää ulkoisten JavaScript-kirjastojen ominaisuuksista ja niiden hyödyntämisestä erilaisissa verkkosovelluksissa.

- **Oma arvio projektista:** 8/10 pistettä.

## Lähteet ja kiitokset

- Digitraffic – rautatieliikenteen avoin data: https://www.digitraffic.fi/rautatieliikenne/
- jQuery: https://jquery.com/
- Bootstrap: https://getbootstrap.com/
- Aikaisempi Project2-sovellus: https://github.com/qmirr/laurea-web-development/tree/main/Project2
- Käytetty tekoälytyökalu: ChatGPT.
  - **Miten työkalua käytettiin:** ChatGPT:tä hyödynnettiin aikaisemman sovelluksen JavaScript-koodin muuttamisessa jQuery-muotoon, AJAX-kutsujen ja DOM-skriptauksen toteuttamisessa, Bootstrapin lisäämisessä HTML-koodiin, CSS-ulkoasun kehittämisessä sekä README-dokumentaation laatimisessa.
  - **Miksi työkalua käytettiin:** Tekoälyä käytettiin tukena ulkoisten kirjastojen käyttöönotossa, koodin muokkaamisessa ja kirjastojen toimintojen ymmärtämisessä.