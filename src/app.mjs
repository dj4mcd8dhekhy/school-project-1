import { GeoLocation, getCityCoords } from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import MovieData, { Movie } from "./movie.mjs";

/** Initialization *************************************/

// Placeholder poster image URL
const FALLBACK_IMAGE = "https://placehold.co/400x600.png";

/** Geolocation setup */
const citySelect = document.getElementById("citySelect");
const manualLatInput = document.getElementById("manualLat");
const manualLonInput = document.getElementById("manualLon");
const setManualBtn = document.getElementById("setManual");
const locationDisplay = document.querySelector(".location-name");
const moviesContainer = document.querySelector(".movies-container");
let moodContainer = document.querySelector(".mood-container");
const weatherFallback = document.querySelector(".weather-fallback");
const emojis = document.querySelectorAll(".emoji");
const firstEmoji = moodContainer.querySelector(".emoji");
let movieSuggestions = [];
const geo = new GeoLocation();
let weather; // Global variable for weather

citySelect.addEventListener("change", tryDropdownOrManual);
setManualBtn.addEventListener("click", tryDropdownOrManual);

// Clear cached location (for testing)
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");

/** Weather setup */
// Event listener for when weather data is loaded
document.addEventListener("weather:loaded", (event) => {
  const currentWeather = event.detail.weather;
  const isWeatherBad = currentWeather.isWeatherBad();
  console.log("Bad weather:", isWeatherBad);

  if (isWeatherBad) {
    // Bad weather - show mood selector
    showSection(moodContainer);
    mood.startSelectionTimer(handleTimeout);
  } else {
    // Good weather - show go outside message
    showSection(weatherFallback);
  }
});
/** Weather setup END */

// Run fallback logic on page load
fallbackLogic();
/** Geolocation setup END */

/** Initial movie data setup */
const movieData = new MovieData();
const minimumMovieDataLength = 30;

// Wait for the data to be ready
await movieData.waitForData();

// Fetch more movies if needed
while (movieData.getMovieDataLength() < minimumMovieDataLength) {
  console.log(
    `Current movie count: ${movieData.getMovieDataLength()}, fetching more...`
  );
  await movieData.fetchMovies();
  await movieData.waitForData();
}
/** Initial movie data setup END */

/** Mood setup */
const mood = new Mood(movieData);

/** Mood setup END */

/** Timeout handler */
async function handleTimeout() {
  console.log("🎬 Timeout - genererar slumpmässiga filmer...");

  movieSuggestions = await mood.generateRandomMovies();

  resetMovieCardInfo();
  populateMovieCards(movieSuggestions);

  hideSection(moodContainer);
}

/** Emoji click handler */
emojis.forEach((emoji) => {
  emoji.addEventListener("click", async (event) => {
    const selectedMood = event.currentTarget.getAttribute("data-mood");
    console.log("Selected mood:", selectedMood);

    // Stoppa timer
    mood.stopSelectionTimer();

    // Hämta filmer baserat på valt humör
    movieSuggestions = await mood.generateMoviesByMood(selectedMood);

    // Visa filmer
    resetMovieCardInfo();
    populateMovieCards(movieSuggestions);

    // Dölj mood container
    hideSection(moodContainer);
  });
});
/** Mood/emoji setup END */

// Uncomment to write movie data to file
//movieData.writeToFile();

/** First two movie suggestions end */

/** Get movies button setup */
const getNewMoviesBtn = document.querySelector(".get-movies-btn");

getNewMoviesBtn.addEventListener("click", async () => {
  hideSection(getNewMoviesBtn);
  hideSection(moviesContainer);
  showSection(moodContainer, firstEmoji);
  mood.startSelectionTimer(handleTimeout);

  console.log(
    "Movie cards and get new movies button are hidden, mood container shown"
  );
});
/** Get movies button setup END */

/** Functions ******************************************/
function displayLocation(lat, lon) {
  lat = Number(lat);
  lon = Number(lon);
  locationDisplay.textContent = `Latitude: ${lat.toFixed(
    4
  )}, Longitude: ${lon.toFixed(4)}`;
}

function cacheLocation(lat, lon) {
  localStorage.setItem("cachedLat", String(lat));
  localStorage.setItem("cachedLon", String(lon));
}

function tryDropdownOrManual() {
  const manualLat = manualLatInput.value;
  const manualLon = manualLonInput.value;

  if (manualLat && manualLon) {
    displayLocation(manualLat, manualLon);
    cacheLocation(manualLat, manualLon);
    weather = new Weather({
      latitude: Number(manualLat),
      longitude: Number(manualLon),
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
        longitude: coords.longitude,
      });
      return;
    }
  }

  locationDisplay.textContent = "Please select a city or enter coordinates.";
}

function fallbackLogic() {
  const cachedLat = parseFloat(localStorage.getItem("cachedLat"));
  const cachedLon = parseFloat(localStorage.getItem("cachedLon"));

  if (cachedLat && cachedLon) {
    displayLocation(cachedLat, cachedLon);
    weather = new Weather({
      latitude: cachedLat,
      longitude: cachedLon,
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

/** UI helpers ******************************************/
/** UI visibility helpers ******************************************/

/**
 * Hides a given section safely, preventing focus and assistive tech warnings.
 * @param {HTMLElement} element - The section element to hide.
 */
function hideSection(element) {
  if (!element) return;

  element.classList.add("hidden");
  element.setAttribute("aria-hidden", "true");
  element.inert = true; // gör den otillgänglig för fokus och skärmläsare

  // Om något inuti hade fokus → flytta bort det
  if (element.contains(document.activeElement)) {
    document.activeElement.blur();
  }

  console.log(`🔒 Hid section: ${element.className}`);
}

/**
 * Shows a given section and optionally moves focus to a child element.
 * @param {HTMLElement} element - The section element to show.
 * @param {HTMLElement} [focusTarget] - Optional element to focus when shown.
 */
function showSection(element, focusTarget) {
  if (!element) return;

  element.classList.remove("hidden");
  element.removeAttribute("aria-hidden");
  element.inert = false; // makes it active again

  if (focusTarget) {
    focusTarget.focus();
  }

  console.log(`👁️ Shown section: ${element.className}`);
}

function resetMovieCardInfo() {
  const movieCardInfoElements = document.querySelectorAll(
    ".movie-card span:not(:empty)"
  );
  movieCardInfoElements.forEach((element) => {
    element.textContent = "-";
  });

  const moviePosterElements = document.querySelectorAll(".movie-poster");
  moviePosterElements.forEach((element) => {
    element.src = FALLBACK_IMAGE;
  });
}

function populateMovieCards(movieSuggestions) {
  const titleElements = document.querySelectorAll(".movie-title");
  const yearElements = document.querySelectorAll(".movie-year");
  const runtimeElements = document.querySelectorAll(".movie-runtime");
  const genreElements = document.querySelectorAll(".movie-genre");
  const posterElements = document.querySelectorAll(".movie-poster");
  const plotElements = document.querySelectorAll(".movie-plot");
  const imdbRatingElements = document.querySelectorAll(".movie-rating");

  titleElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].title;
  });
  yearElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].year;
  });
  runtimeElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].runtime;
  });
  genreElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].genre;
  });
  posterElements.forEach((element, index) => {
    element.src = movieSuggestions[index].poster;
    element.onerror = () => {
      element.src = FALLBACK_IMAGE;
    };
  });
  plotElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].plot;
  });
  imdbRatingElements.forEach((element, index) => {
    element.textContent = movieSuggestions[index].imdbRating;
  });
  showSection(moviesContainer);
  showSection(getNewMoviesBtn);
  hideSection(moodContainer);
}

const getMoviesDespiteGoodWeatherBtn = document.querySelector(
  ".get-movies-despite-good-weather"
);
getMoviesDespiteGoodWeatherBtn.addEventListener("click", async () => {
  firstEmoji.focus();
  hideSection(weatherFallback);
  showSection(moodContainer, firstEmoji);
  mood.startSelectionTimer(handleTimeout);
});
