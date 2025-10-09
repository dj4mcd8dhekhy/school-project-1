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

<p align="center">
  <img src="(./Misc/mockbuster_screenshot.png)" alt="Skärmbild av webbsidan" width="70%">
</p>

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

## ✅ Validering och tillgänglighet

### 🧩 HTML- och CSS-validering

För att säkerställa att koden följer webbstandarder har både HTML- och CSS-filer validerats med **W3C:s valideringsverktyg**.

**HTML-validering:**  
Resultatet visar att sidan uppfyller HTML5-standard utan några kritiska fel. W3C HTML Resultatet ([W3C_HTML.pdf](./Misc/W3C_HTML_report.pdf))

<p align="center">
  <img src="(./Misc/W3C_HTML.png)" alt="Skärmbild av HTML-validering utan fel" width="70%">
</p>

**CSS-validering:**  
All CSS har granskats med W3C CSS Validator. Inga allvarliga fel hittades. W3C CSS Resultatet ([W3C_CSS.pdf](./Misc/W3C_CSS_report.pdf))

<p align="center">
  <img src="./Misc/W3C_CSS.png" alt="Skärmbild av CSS-validering" width="70%">
</p>

> 💬 _Felet gäller styling av header border och påverkar inte sidans funktionalitet._

---

### ♿ Tillgänglighetsgranskning

Sidan har testats med **Lighthouse** för att kontrollera tillgänglighet, kontrast och struktur.
Lighthouse Resultatet ([Lighthouse_report.pdf](./Misc/Lighthouse_report.pdf))

<p align="center">
  <img src="./Misc/Lighthouse.png" alt="Skärmbild av Lighthouse accessibility report med hög poäng" width="70%">
</p>

---

### 🧠 Sammanfattning

Validerings- och tillgänglighetstesterna visar att projektet:

- Följer HTML5 och CSS-standarder
- Uppfyller WCAG 2.1 AA-nivå för tillgänglighet
- Är användbart för både tangentbords- och skärmläsaranvändare

Projektet uppfyller därmed kraven för **ren kod, god semantik och hög tillgänglighet**.

## 👩‍💻 Deltagare

| Namn              | Roll       | GitHub                                                 |
| ----------------- | ---------- | ------------------------------------------------------ |
| Kim Säfsten       | Utvecklare | [@kimsafsten](https://github.com/kimsafsten)           |
| Edison Kardirsson | Utvecklare | [@EddieKardirsson](https://github.com/EddieKardirsson) |
| Erik Söderberg    | Utvecklare | [@erik-soederberg](https://github.com/erik-soederberg) |
| John Kjellson     | Utvecklare | [@dj4mcd8dhekhy](https://github.com/dj4mcd8dhekhy)     |
| Love Brandon      | Utvecklare | [@Ewol](https://github.com/Ewol)                       |

---

## 🧠 Lessons Learned

Under projektets gång lärde vi oss:

- Att använda **GitHub-flöden**: planering via **Issues**, utveckling i **branches**, samt kodgranskning och sammanslagning via **Pull Requests**.
- Att bygga upp projektet enligt **Single Responsibility Principle** (en funktion – ett ansvar).
- Hur man kombinerar flera **asynkrona API-anrop** utan att blockera UI.
- Att använda **LocalStorage** för caching av väder- och filmdata.
- Hur viktigt det är att planera och strukturera arbetet.
- Att tänka på **licenser och datakällors användarvillkor** (SMHI CC BY 4.0).
- Att applicera tidigare kunskaper från andra programmeringsspråk.
- Hur viktigt det är med extremt detaljerade issues.
- Att bra kommunikation i gruppen är viktigt samt hur det fungerar att arbeta med agila metoder som grupp.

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
