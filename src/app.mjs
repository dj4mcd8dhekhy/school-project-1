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
let weather; // Global variable for weather

/* Function to display location */
function displayLocation(lat, lon) {
  lat = Number(lat);
  lon = Number(lon);
  locationDisplay.textContent = `Latitude: ${lat.toFixed(4)}, Longitude: ${lon.toFixed(4)}`;
}

/* Save to localStorage */
function cacheLocation(lat, lon) {
  localStorage.setItem("cachedLat", String(lat));
  localStorage.setItem("cachedLon", String(lon));
}

/* Get fallback coordinates for a city */
function fallbackCityCoords(cityName) {
  const coords = getCityCoords(cityName);
  if (coords) return { latitude: coords.latitude, longitude: coords.longitude };
  return { latitude: 59.33, longitude: 18.07 }; // default fallback to Stockholm
}

/* --- Manual input overrides dropdown --- */
function tryDropdownOrManual() {
  const manualLat = manualLatInput.value;
  const manualLon = manualLonInput.value;

  if (manualLat && manualLon) {
    displayLocation(manualLat, manualLon);
    cacheLocation(manualLat, manualLon);
    weather = new Weather({
      latitude: Number(manualLat),
      longitude: Number(manualLon)
    });
    return;
  }

  const selectedCity = citySelect.value;
  if (selectedCity) {
    const coords = getCityCoords(selectedCity);
    if (coords) {
      displayLocation(coords.latitude, coords.longitude);
      cacheLocation(coords.latitude, coords.longitude);
      weather = new Weather({
        latitude: coords.latitude,
        longitude: coords.longitude
      });
      return;
    }
  }

  locationDisplay.textContent = "Please select a city or enter coordinates.";
}

/* --- Main fallback logic --- */
function fallbackLogic() {
  const cachedLat = parseFloat(localStorage.getItem("cachedLat"));
  const cachedLon = parseFloat(localStorage.getItem("cachedLon"));

  if (cachedLat && cachedLon) {
    displayLocation(cachedLat, cachedLon);
    weather = new Weather({
      latitude: cachedLat,
      longitude: cachedLon
    });
    return;
  }

  geo.getGeoLocation(
    (lat, lon) => {
      console.log("GeoLocation succeeded");
      displayLocation(lat, lon);
      cacheLocation(lat, lon);
      weather = new Weather({ latitude: lat, longitude: lon });
    },
    (errMsg) => {
      console.warn(errMsg);
      locationDisplay.textContent =
        "Geolocation unsuccessful, please choose a city or use the manual input.";
      tryDropdownOrManual();
    }
  );
}

/* Event listeners */
citySelect.addEventListener("change", tryDropdownOrManual);
setManualBtn.addEventListener("click", tryDropdownOrManual);

/* Run fallback logic on page load */
fallbackLogic();

/* End weather fallback logic */

/* Check weather and show appropriate section */
setTimeout(() => {
  if (weather) {
    const isWeatherBad = weather.isWeatherBad();
    console.log("Bad weather:", isWeatherBad);

    if (isWeatherBad) {
      // Bad weather - show mood selector
      const moodContainer = document.querySelector(".mood-container");
      moodContainer.classList.remove("hidden");
    } else {
      // Good weather - show go outside message
      const weatherFallback = document.querySelector(".weather-fallback");
      weatherFallback.classList.remove("hidden");
    }
  }
}, 1000);

/* --- Mood section --- */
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
