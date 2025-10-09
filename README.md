# 🎬 Mockbuster

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![SMHI API](https://img.shields.io/badge/API-SMHI-blue)
![OMDb API](https://img.shields.io/badge/API-OMDb-9cf)
![GitHub](https://img.shields.io/badge/VersionControl-GitHub-black?logo=github)

---

## 📝 Projektbeskrivning

**Mockbuster** är ett interaktivt webbprojekt som kombinerar väderdata från **SMHI:s öppna data** med filmrekommendationer från **OMDb API**. Beroende på vädret och användarens val av humör visas olika filmförslag.

💡 Kortfattat:

- Vi hämtar väderdata för användarens aktuella plats
- Vid **bra väder** → användaren uppmuntras att gå ut.
- Vid **dåligt väder** → användaren väljer sitt humör och får **två filmrekommendationer** som matchar känslan.

---

## 🖼️ Skärmdump

![Mockbuster Screenshot](./Misc/mockbuster_screenshot.png)

---

## 🛠️ Tekniker

- 💻 **HTML**, **JavaScript** och **CSS** för struktur, logik och design
- 🌦️ **SMHI:s öppna API (Snow1g)** för att hämta aktuell väderdata
- 🎬 **OMDb API** för att hämta filmdata baserat på humör och genre
- 💾 **LocalStorage** för att cacha data lokalt i webbläsaren
- 🔄 Vi arbetade i korta iterationer där varje uppgift skapades som en **Issue** i **GitHub**, med egna branches för utveckling och **Pull Requests** för granskning.

---

## 🌦️ API:er och licenser

**Väderdata:** [SMHI Open Data API – Snow1g](https://opendata-download-metfcst.smhi.se/)

> Källa: © SMHI (Swedish Meteorological and Hydrological Institute), licensierad under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

**Filmdata:** [OMDb API](https://www.omdbapi.com/)

> Gratis API för film- och seriedata baserat på IMDb.

---

## 👩‍💻 Deltagare

| Namn              | Roll       | GitHub                                                   |
| ----------------- | ---------- | -------------------------------------------------------- |
| Kim Säfsten       | Utvecklare | [@kimsafsten](https://github.com/kimsafsten)             |
| Edison Kardirsson | Utvecklare | [@EdisonKardirsson](https://github.com/EdisonKardirsson) |
| Erik Söderberg    | Utvecklare | [@erik-soederberg](https://github.com/erik-soederberg)   |
| John Kjellson     | Utvecklare | [@dj4mcd8dhekhy](https://github.com/dj4mcd8dhekhy)       |
| Love Brandon      | Utvecklare | [@Ewol](https://github.com/Ewol)                         |

---

## 🧠 Lessons Learned

Under projektets gång lärde vi oss:

- Att använda **GitHub-flöden**: planering via **Issues**, utveckling i **branches**, samt kodgranskning och sammanslagning via **Pull Requests**.
- Att bygga upp projektet enligt **Single Responsibility Principle** (en funktion – ett ansvar).
- Hur man kombinerar flera **asynkrona API-anrop** utan att blockera UI.
- Att använda **LocalStorage** för caching av väder- och filmdata.
- Hur viktigt det är att planera och strukturera arbetet.
- Att tänka på **licenser och datakällors användarvillkor** (SMHI CC BY 4.0).

---

## 🚀 Så kör du projektet lokalt

1. Klona repot:

   ```bash
   git clone https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers.git
   ```

1. Skapa en fil src/api-keys.mjs och lägg till din OMDb API-nyckel:

   ```js
   export const OMDB_API_KEY = "DIN_API_NYCKEL_HÄR";
   ```

1. Starta en lokal server (t.ex. med VSCode Live Server).
1. Öppna index.html i webbläsaren.

## 📸 Credits

Ikoner och emojis används i enlighet med Unicode-standard.
Projektet är utvecklat som en del av utbildningen och licensieras under MIT License.


## W3C

W3C HTML Resultatet ([W3C_HTML.pdf](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/blob/main/Misc/W3C_HTML_report.pdf))

![Skärmdump av resultatet](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/raw/main/Misc/W3C_HTML.png)

## W3C CSS

W3C CSS Resultatet ([W3C_CSS.pdf](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/blob/main/Misc/W3C_CSS_report.pdf))

![Skärmdump av resultatet](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/raw/main/Misc/W3C_CSS.png)

## Lighthouse

Lighthouse Resultatet ([Lighthouse_report.pdf](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/blob/main/Misc/Lighthouse_report.pdf))

![Skärmdump av resultatet](https://github.com/Medieinstitutet/sys25d-html-inl-3-quantum-leapers/raw/main/Misc/Lighthouse.png)
