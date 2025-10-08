import { GeoLocation, getCityCoords } from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import MovieData from "./movie.mjs";

/** Initialization *************************************/

// Placeholder poster image URL, use this if the movie suggestion has no working image url.
const FALLBACK_IMAGE = "https://placehold.co/400x600.png";

/** Geolocation setup */

/* Start weather fallback logic */
const citySelect = document.getElementById("citySelect");
const manualLatInput = document.getElementById("manualLat");
const manualLonInput = document.getElementById("manualLon");
const setManualBtn = document.getElementById("setManual");
const locationDisplay = document.querySelector(".location-name");
const geo = new GeoLocation();
let weather; // Global variable for weather

/* Event listeners */
citySelect.addEventListener("change", tryDropdownOrManual);
setManualBtn.addEventListener("click", tryDropdownOrManual);

/* Clear old cached location for testing remove when finished */
localStorage.removeItem("cachedLat");
localStorage.removeItem("cachedLon");

/* Run fallback logic on page load */
fallbackLogic();

/** Geolocation setup END */

/** Initial movie data setup */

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

/** Initial movie data setup END */

/** Mood setup */

const mood = new Mood(movieData); // Skicka movieData till Mood-konstruktorn
const moodContainer = document.querySelector(".mood-container");
const weatherFallback = document.querySelector(".weather-fallback");
const emojis = document.querySelectorAll(".emoji");

let movieSuggestions = []; // Stores suggestions

/** Mood setup END */

/** Weather setup */
/* Check weather and show appropriate section */
setTimeout(() => {
  if (weather) {
    const isWeatherBad = weather.isWeatherBad();
    console.log("Bad weather:", isWeatherBad);

    if (isWeatherBad) {
      // Bad weather - show mood selector
      moodContainer.classList.remove("hidden");
      // Starta timern när mood-container visas
      mood.startSelectionTimer(handleTimeout);
    } else {
      // Good weather - show go outside message
      weatherFallback.classList.remove("hidden");
    }
  }
}, 1000);

/** Weather setup END */

/** Timeout handler - körs om ingen emoji väljs inom 30 sekunder */
async function handleTimeout() {
  console.log("🎬 Timeout - genererar slumpmässiga filmer...");

  // Generera slumpmässiga filmer via Mood-klassen
  movieSuggestions = await mood.generateRandomMovies();

  // Visa filmerna
  resetMovieCardInfo();
  populateMovieCards(movieSuggestions);

  // Dölj mood container
  moodContainer.classList.add("hidden");
}

/** Initial movie data setup END */

/** Mood/emoji setup */

let genres = [];
const userMood = new Mood();
let selectedMood;

const emojis = document.querySelectorAll(".emoji");
emojis.forEach((emoji) => {
    emoji.addEventListener("click", (event) => {
        selectedMood = event.currentTarget.getAttribute("data-mood");
        console.log("Selected mood:", selectedMood);
        genres = userMood.getGenresFromMood(selectedMood);
        console.log("Genres for mood:", genres);
    });
});

/** Mood/emoji setup END */

    const selectedMood = event.target.getAttribute("data-mood");
    console.log("Selected mood:", selectedMood);

let movie1 = await getMovie(userMood); // First movie suggestion for HTML output
let movie2 = await getMovie(userMood); // Second movie suggestion for HTML output
while (movie1.title === movie2.title) {
    movie2 = await getMovie(userMood);        // EDGE CASE: If the first movie is the same as the second, get a new movie.
}

    // Visa filmerna
    resetMovieCardInfo();
    populateMovieCards(movieSuggestions);

    // Dölj mood container
    moodContainer.classList.add("hidden");
  });
});

/** Mood/emoji setup END */

/** Get movies button setup */

// Button to remove all rendered movies and show mood container again

// Connecting button to fetch and display new movies
const getMoviesBtn = document.querySelector(".get-movies-btn");

getMoviesBtn.addEventListener("click", async () => {
  getMoviesBtn.classList.add("hidden");
  movie1 = await getMovie(userMood);
  movie2 = await getMovie(userMood);
  movieSuggestions.splice(0, 2, movie1, movie2);
  resetMovieCardInfo();
  populateMovieCards(movieSuggestions);

  moodContainer.classList.remove("hidden");

  // Starta timern igen när mood-container visas
  mood.startSelectionTimer(handleTimeout);

  console.log("Reset completed, mood container shown");
});

/** Get movies button setup END */

/** Initialization END *********************************/

/** Functions ******************************************/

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

/* End weather fallback logic */





/* MovieData and Movie */

/** Get a random movie based on the user's mood. Set a movie class instance with this function.
 * @param {Mood} mood - Instance of the Mood class as input
 * @returns {Movie} - Instance of the Movie class
 */
async function getMovie() {
  genres = userMood.getGenresFromMood(selectedMood);
  return await movieData.waitForData().then(() => {
    let randomMovie = getRandomizedMovie(genres);
    while (randomMovie === null) {
      genres = userMood.getGenresFromMood(selectedMood);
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


/** Clears movie card info by replacing with a dash (-).
 *
 *  This is to prevent a card from being hidden by CSS,
 *  which is the case when the page has loaded and no script to
 *  fetch movie data has been run yet.
 *
 *  First it goes through all ´span´ elements, and then the posters/images.
 */
function resetMovieCardInfo() {
  const movieCardInfoElements = document.querySelectorAll(
    ".movie-card span:not(:empty)"
  );
  movieCardInfoElements.forEach((element) => {
    element.textContent = "-";
  });

  const moviePosterElements = document.querySelectorAll(".movie-poster");
  moviePosterElements.forEach((element) => { element.src = FALLBACK_IMAGE; });
}

/** Populates movie cards with info from an array with two objects
 * @param {Object[]} movieSuggestions - Array with 2 objects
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

  const getMoviesBtn = document.querySelector(".get-movies-btn");
  getMoviesBtn.classList.remove("hidden");
}
