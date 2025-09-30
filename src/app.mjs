import GeoLocation from "./geo-location.mjs";
import Weather from "./weather.mjs";
import Mood from "./mood.mjs";
import Movie from "./movie.mjs";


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
