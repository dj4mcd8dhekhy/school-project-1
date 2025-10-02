import { GeoLocation, getCityCoords } from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import Movie from "./movie.mjs";

/* Start weather fallback logic */

const citySelect = document.getElementById("citySelect");
const manualLatInput = document.getElementById("manualLat");
const manualLonInput = document.getElementById("manualLon");
const setManualBtn = document.getElementById("setManual");
const locationDisplay = document.querySelector(".location-name");
const geo = new GeoLocation();

/* Clear old cached location for testing remove when finished */
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");

/* Function to display location */
function displayLocation(lat, lon) {
  lat = Number(lat);
  lon = Number(lon);
  locationDisplay.textContent = `Latitude: ${Number(lat).toFixed(
    4
  )}, Longitude: ${Number(lon).toFixed(4)}`;
}

/* Save to localStorage */
function cacheLocation(lat, lon) {
  localStorage.setItem("cachedLat", String(lat));
  localStorage.setItem("cachedLon", String(lon));
}

/* Try geolocation first */
function fallbackLogic() {
  /* Check if cached location exists */
  const cachedLat = parseFloat(localStorage.getItem("cachedLat"));
  const cachedLon = parseFloat(localStorage.getItem("cachedLon"));

  if (cachedLat && cachedLon) {
    displayLocation(cachedLat, cachedLon);
    return;
  }

  /* Try Geolocation API */
  geo.getGeoLocation(
    (lat, lon) => {
      displayLocation(lat, lon);
      cacheLocation(lat, lon);
    },
    () => {
      console.log(
        "Geolocation unsuccessful, please choose a city or use the manual input."
      );
      locationDisplay.textContent =
        "Geolocation unsuccessful, please choose a city or use the manual input.";
      tryDropdownOrManual();
    }
  );
}

/* --- Manual input overrides dropdown --- */
function tryDropdownOrManual() {
  const manualLat = manualLatInput.value;
  const manualLon = manualLonInput.value;

  /* Manual input takes priority */
  if (manualLat && manualLon) {
    displayLocation(manualLat, manualLon);
    cacheLocation(manualLat, manualLon);
    return;
  }

  /* If no manual input, check dropdown */
  const selectedCity = citySelect.value;
  if (selectedCity) {
    const coords = getCityCoords(selectedCity);
    if (coords) {
      displayLocation(coords.latitude, coords.longitude);
      cacheLocation(coords.latitude, coords.longitude);
      return;
    }
  }

  locationDisplay.textContent = "Please select a city or enter coordinates.";
}

/* Event listeners */
citySelect.addEventListener("change", tryDropdownOrManual);
setManualBtn.addEventListener("click", tryDropdownOrManual);

/* Run fallback logic on page load */
fallbackLogic();

/* End weather fallback logic */

/* Actionsuggestion based on weather */

const weather = new Weather({ longitude: 18.0038, latitude: 59.605 });

// Getting the weather and checking if it's bad or not
let isWeatherBad = false;
setTimeout(() => {
  isWeatherBad = weather.isWeatherBad();
  console.log("Bad weather", isWeatherBad);

  // Based on weatherresult show moods or good weather suggesstion

  if (isWeatherBad) {
    // Bad weather suggestion
    // Moods
    const weatherContainerElement = document.querySelector(".mood-container");
    weatherContainerElement.classList.remove("hidden");
  } else {
    // Good weather suggestion
    const weatherFallbackElement = document.querySelector(".weather-fallback");
    weatherFallbackElement.classList.remove("hidden");
  }
}, 500);

/* End actionsuggestion based on weather */

// Getting the user's mood and finding out corresponding movie genres
const mood = new Mood();
const emojis = document.querySelectorAll(".emoji");
emojis.forEach((emoji) => {
  emoji.addEventListener("click", (event) => {
    const selectedMood = event.target.getAttribute("data-mood");
    console.log("Selected mood:", selectedMood);
    const genres = mood.getGenresFromMood(selectedMood);
    console.log("Genres for mood:", genres);
  });
});

/* Dummy test-data
const weather = new Weather();

const symbolNumber = 2;

const icon = weather.getWeatherIcon(symbolNumber);
weather.updateUI(18, icon, "Partly cloudy");
*/
