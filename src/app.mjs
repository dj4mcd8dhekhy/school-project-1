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
const geo = new GeoLocation();
let weather; // Global variable for weather

citySelect.addEventListener("change", tryDropdownOrManual);
setManualBtn.addEventListener("click", tryDropdownOrManual);

// Clear cached location (for testing)
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");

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
const moodContainer = document.querySelector(".mood-container");
const weatherFallback = document.querySelector(".weather-fallback");
const emojis = document.querySelectorAll(".emoji");
let movieSuggestions = [];
/** Mood setup END */

/** Weather setup */
setTimeout(() => {
  if (weather) {
    const isWeatherBad = weather.isWeatherBad();
    console.log("Bad weather:", isWeatherBad);

    if (isWeatherBad) {
      // Bad weather - show mood selector
      moodContainer = document.querySelector(".mood-container");
      moodContainer.classList.remove("hidden");
      mood.startSelectionTimer(handleTimeout);
    } else {
      // Good weather - show go outside message
      weatherFallback = document.querySelector(".weather-fallback");
      weatherFallback.classList.remove("hidden");
    }
  }
}, 1000);
/** Weather setup END */

/** Timeout handler */
async function handleTimeout() {
  console.log("🎬 Timeout - genererar slumpmässiga filmer...");

  movieSuggestions = await mood.generateRandomMovies();

  resetMovieCardInfo();
  populateMovieCards(movieSuggestions);

  moodContainer.classList.add("hidden");
}

/** Emoji click handler */
emojis.forEach((emoji) => {
  emoji.addEventListener("click", async (event) => {
    const selectedMood = event.target.getAttribute("data-mood");
    console.log("Selected mood:", selectedMood);

    // Stoppa timer
    mood.stopSelectionTimer();

    // Hämta filmer baserat på valt humör
    movieSuggestions = await mood.generateMoviesByMood(selectedMood);

    // Visa filmer
    resetMovieCardInfo();
    populateMovieCards(movieSuggestions);

    // Dölj mood container
    moodContainer.classList.add("hidden");
  });
});
/** Mood/emoji setup END */

/** Get movies button setup */
const getMoviesBtn = document.querySelector(".get-movies-btn");

getMoviesBtn.addEventListener("click", async () => {
  getMoviesBtn.classList.add("hidden");

  const movie1 = await mood.getMovieByMood("CONFUSED");
  let movie2 = await mood.getMovieByMood("CONFUSED");

  while (movie1.title === movie2.title) {
    movie2 = await mood.getMovieByMood("CONFUSED");
  }

  movieSuggestions.splice(0, 2, movie1, movie2);
  resetMovieCardInfo();
  populateMovieCards(movieSuggestions);
  moodContainer = document.querySelector(".mood-container");
  moodContainer.classList.remove("hidden");
  mood.startSelectionTimer(handleTimeout);

  console.log("Reset completed, mood container shown");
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
function resetMovieCardInfo() {
  const movieCardInfoElements = document.querySelectorAll(".movie-card span:not(:empty)");
  movieCardInfoElements.forEach((element) => { element.textContent = "-"; });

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
      element.onerror = () => { element.src = FALLBACK_IMAGE; };
  });
  plotElements.forEach((element, index) => { element.textContent = movieSuggestions[index].plot; });
  imdbRatingElements.forEach((element, index) => { element.textContent = movieSuggestions[index].imdbRating; });

  const getMoviesBtn = document.querySelector(".get-movies-btn");
  getMoviesBtn.classList.remove("hidden");
}
