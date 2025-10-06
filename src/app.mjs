import {GeoLocation, getCityCoords} from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import MovieData, {Movie} from "./movie.mjs";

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
  })
});


/* MovieData and Movie */

// Only instantiate the MovieData class once, it's a singleton class. (not sure how to specifically declare a singleton in vanilla JS)
const movieData = new MovieData();
const minimumMovieDataLength = 30;      // 30 movies seems to be a good number for the best variety of movies. Without impacting performance.

// wait for the data to be ready
await movieData.waitForData();

// fetch more movies if needed
while (movieData.getMovieDataLength() < minimumMovieDataLength) {
    console.log(`Current movie count: ${movieData.getMovieDataLength()}, fetching more...`);
    await movieData.fetchMovies();
    await movieData.waitForData();
}

console.log(`Movie data loaded successfully. Total movies: ${movieData.getMovieDataLength()}`);

const userMood = new Mood("confused");          // Insert user input for mood here
const movie1 = await getMovie(userMood);        // First movie suggestion for HTML output
const movie2 = await getMovie(userMood);        // Second movie suggestion for HTML output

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
    return movieData.getRandomizedMovie(genres[Math.floor(Math.random() * genres.length)]);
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
  movieCardInfoElements.forEach(element => {
    element.textContent = "-";
  });

  const moviePosterElements = document.querySelectorAll(".movie-poster");
  moviePosterElements.forEach(element => {
    element.src = "";
  });
}

/** 
 * Placeholder data structure. Replace with references to actual movie data.
 * 
 * @param {Array} movieInfoObjectsArray - Array with 2 objects
 * 
 * @property {Object} movieInfoObject - Object containing info for a movie
 * 
 * @property {string} movieInfoObject.title
 * @property {string} movieInfoObject.src - URL-path to picture
 * @property {string} movieInfoObject.year
 * @property {string} movieInfoObject.rating
 * @property {string} movieInfoObject.genre
 *   */
function populateMovieCards(movieInfoObjectsArray) {
  
  /** Get each pair of info element */
  const titleElements = document.querySelectorAll(".movie-title");
  const posterElements = document.querySelectorAll(".movie-poster");
  const yearElements = document.querySelectorAll(".movie-year");
  const ratingElements = document.querySelectorAll(".movie-rating");
  const genreElements = document.querySelectorAll(".movie-genre");

  /** Go through each pair of elements and set their content */
  titleElements.forEach((element, index) => {
    element.textContent = movieInfoObjectsArray[index].title;
  });
  posterElements.forEach(element => {
    element.src = movieInfoObjectsArray[index].src;
  });
  yearElements.forEach(element => {
    element.textContent = movieInfoObjectsArray[index].year;
  });
  ratingElements.forEach(element => {
    element.textContent = movieInfoObjectsArray[index].rating;
  });
  genreElements.forEach(element => {
    element.textContent = movieInfoObjectsArray[index].genre;
  });
}