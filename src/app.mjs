import { GeoLocation, getCityCoords } from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import MovieData, { Movie } from "./movie.mjs";

/* Start weather fallback logic */
const citySelect = document.getElementById("citySelect");
const manualLatInput = document.getElementById("manualLat");
const manualLonInput = document.getElementById("manualLon");
const setManualBtn = document.getElementById("setManual");
const locationDisplay = document.querySelector(".location-name");
const geo = new GeoLocation();
let weather; // Global variable for weather

/* Clear old cached location for testing remove when finished */
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");

/* Function to display location */
function displayLocation(lat, lon) {
  lat = Number(lat);
  lon = Number(lon);
  locationDisplay.textContent = `Latitude: ${lat.toFixed(
    4
  )}, Longitude: ${lon.toFixed(4)}`;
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

/* --- Main fallback logic --- */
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

/* MovieData and Movie */

// Only instantiate the MovieData class once, it's a singleton class. (not sure how to specifically declare a singleton in vanilla JS)
const movieData = new MovieData();
const minimumMovieDataLength = 30; // 30 movies seems to be a good number for the best variety of movies. Without impacting performance.

// wait for the data to be ready
await movieData.waitForData();

// fetch more movies if needed
while (movieData.getMovieDataLength() < minimumMovieDataLength) {
  console.log(
    `Current movie count: ${movieData.getMovieDataLength()}, fetching more...`
  );
  await movieData.fetchMovies();
  await movieData.waitForData();
}

console.log(
  `Movie data loaded successfully. Total movies: ${movieData.getMovieDataLength()}`
);

const userMood = new Mood("confused"); // Insert user input for mood here
const movie1 = await getMovie(userMood); // First movie suggestion for HTML output
const movie2 = await getMovie(userMood); // Second movie suggestion for HTML output

console.log("Function test, movie 1: ", movie1);
console.log("Function test, movie 2: ", movie2);

/** Get a random movie based on the user's mood. Set a movie class instance with this function.
 * @param {Mood} mood - Instance of the Mood class as input
 * @returns {Movie} - Instance of the Movie class
 */
async function getMovie(mood) {
  let genres = mood.getGenresFromMood(mood);
  return await movieData.waitForData().then(() => {
    let randomMovie = getRandomizedMovie(genres);
    while (randomMovie === null) {
      genres = mood.getGenresFromMood(mood);
      randomMovie = getRandomizedMovie(genres);
    }
    console.log("Random movie:", randomMovie);
    return new Movie(
      randomMovie.title,
      randomMovie.year,
      randomMovie.runtime,
      randomMovie.genre,
      randomMovie.poster,
      randomMovie.plot,
      randomMovie.imdbRating
    );
  });
}

/** Get a random movie data based on the user's mood.
 * @param {Array} genres - Array of genres
 * @returns {Movie} - Instance of the Movie class
 */
function getRandomizedMovie(genres) {
  return movieData.getRandomizedMovie(
    genres[Math.floor(Math.random() * genres.length)]
  );
}

/* End MovieData and Movie */

// Placeholder poster image URL, use this if the movie suggestion has no working image url.
const FALLBACK_IMAGE = "https://placehold.co/400x600.png";
console.log("Fallback image URL:", FALLBACK_IMAGE);

/* Dummy test-data
const weather = new Weather();

// Dummy test-data
// const weather = new Weather();

// const symbolNumber = 2;

// const icon = weather.getWeatherIcon(symbolNumber);
// weather.updateUI(18, icon, "Partly cloudy");
*/

/* Clear previous movies before rendering new ones */
function newMovies() {
  resetMovieCardInfo();

  const movieInfoObjectsArray = fetchMovieData(); // Placeholder

  // Placeholder - If movie data was successfully fetched
  if (movieInfoObjectsArray) {
    populateMovieCards(movieInfoObjectsArray);
  }
}

/** Clears movie card info by replacing with a dash (-).
 *
 *  This is to prevent a card from being hidden by CSS,
 *  which is the case when the page has loaded and no script to
 *  fetch movie data has been run yet.
 *
 *  First it goes through all ´span´ elements, and then the posters/images.
 */
function resetMovieCardInfo() {
  const movieCardInfoElements = document.querySelectorAll(".movie-card span:not(:empty)");
  movieCardInfoElements.forEach((element) => { element.textContent = "-"; });

  const moviePosterElements = document.querySelectorAll(".movie-poster");
  moviePosterElements.forEach((element) => { element.src = ""; });
}

// Connecting button to fetch and display new movies
const getNewMoviesBtn = document.getElementById("get-movies-btn");

/**
 * Placeholder data structure. Replace with references to actual movie data.
 *
 * @param {Object[]} movieSuggestions - Array with 2 objects
 *
 * @property {Object} movieInfoObject - Object containing info for a movie
 *
 * @property {string} movieInfoObject.title
 * @property {string} movieInfoObject.src - URL-path to picture
 * @property {string} movieInfoObject.year
 * @property {string} movieInfoObject.rating
 * @property {string} movieInfoObject.genre
 *   */
function populateMovieCards(movieSuggestions) {
  
  /** Get each pair of info element */
  const titleElements = document.querySelectorAll(".movie-title");
  const yearElements = document.querySelectorAll(".movie-year");
  const runtimeElements = document.querySelectorAll(".movie-runtime");
  const genreElements = document.querySelectorAll(".movie-genre");
  const posterElements = document.querySelectorAll(".movie-poster");
  const plotElements = document.querySelectorAll(".movie-plot");
  const imdbRatingElements = document.querySelectorAll(".movie-rating");

  /** Go through each pair of elements and set their content */
  titleElements.forEach((element, index) => { element.textContent = movieSuggestions[index].title; });
  yearElements.forEach((element, index) => { element.textContent = movieSuggestions[index].year; });
  runtimeElements.forEach((element, index) => { element.textContent = movieSuggestions[index].runtime; });
  genreElements.forEach((element, index) => { element.textContent = movieSuggestions[index].genre; });
  posterElements.forEach((element, index) => { element.src = movieSuggestions[index].poster; });
  plotElements.forEach((element, index) => { element.textContent = movieSuggestions[index].plot; });
  imdbRatingElements.forEach((element, index) => { element.textContent = movieSuggestions[index].imdbRating; });

  getNewMoviesBtn.classList.remove("hidden");
}
// Button to remove all renderd movies and show mood container again

getNewMoviesBtn.addEventListener("click", () => {
  const moviesContainer = document.querySelector(".movies-container");
  moviesContainer.innerHTML = "";
  moviesContainer.classList.add("hidden");
  const moodContainer = document.querySelector(".mood-container");
  moodContainer.classList.remove("hidden");
  console.log("Reset completed, mood container shown");
  getNewMoviesBtn.classList.add("hidden");
});
