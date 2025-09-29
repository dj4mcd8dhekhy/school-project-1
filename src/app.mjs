import {GeoLocation, getCityCoords} from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Movie from "./movie.mjs";

const citySelect = document.getElementById("citySelect");
const manualLatInput = document.getElementById("manualLat");
const manualLonInput = document.getElementById("manualLon");
const setManualBtn = document.getElementById("setManual");
const locationDisplay = document.querySelector(".location-name");

const geo = new GeoLocation();

// Clear old cached location for testing
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");
fallbackLogic();

// Function to display location
function displayLocation(lat, lon) {
  locationDisplay.textContent = `Latitude: ${lat}, Longitude: ${lon}`;
}

// Save to localStorage
function cacheLocation(lat, lon) {
  localStorage.setItem("cachedLat", lat);
  localStorage.setItem("cachedLon", lon);
}

// Try geolocation first
function fallbackLogic() {
  // Check if cached location exists
  const cachedLat = localStorage.getItem("cachedLat");
  const cachedLon = localStorage.getItem("cachedLon");

  if (cachedLat && cachedLon) {
    displayLocation(cachedLat, cachedLon);
    return;
  }

  // Try Geolocation API
  geo.getGeoLocation(
    (lat, lon) => {
      displayLocation(lat, lon);
      cacheLocation(lat, lon);
    },
    () => {
      console.log("Geolocation misslyckades — försöker med dropdown/manuell input.");
      tryDropdownOrManual();
    }
  );
}

// Try dropdown first, then manual input
function tryDropdownOrManual() {
  const selectedCity = citySelect.value;
  if (selectedCity) {
    const coords = getCityCoords(selectedCity);
    if (coords) {
      displayLocation(coords.latitude, coords.longitude);
      cacheLocation(coords.latitude, coords.longitude);
      return;
    }
  }

    // If no city selected, try manual input
    const manualLat = manualLatInput.value;
    const manualLon = manualLonInput.value;
    if (manualLat && manualLon) {
        displayLocation(manualLat, manualLon);
        cacheLocation(manualLat, manualLon);
        return;
  }

  locationDisplay.textContent = "Ingen plats tillgänglig";
}

// Event listener for dropdown
citySelect.addEventListener("change", () => {
  tryDropdownOrManual();
});

// Event listener for manual location button
setManualBtn.addEventListener("click", () => {
  tryDropdownOrManual();
});

// Run fallback logic on page load
fallbackLogic();



/* Dummy test-data
const weather = new Weather();

const symbolNumber = 2;

const icon = weather.getWeatherIcon(symbolNumber);
weather.updateUI(18, icon, "Partly cloudy");
*/
