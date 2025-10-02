/* import the API key. NOTE: Since regular JavaScript without the node.js layer doesn't support env-files, we use
    api-keys.mjs instead. The api-keys.mjs file is on .gitignore, so it won't be pushed to GitHub.
    Add your own API key to the file. */
import {OMDB_API_KEY} from "./api-keys.mjs";

class Movie {
    constructor(title, year, runtime, genre, poster, plot, imdbRating) {
        this.title = title;
        this.year = year;
        this.runtime = runtime;
        this.genre = genre;
        this.poster = poster;   // URL to the poster image
        this.plot = plot;
        this.imdbRating = imdbRating;
    }
}

class MovieData {
    #apiKey = OMDB_API_KEY;     // API key for the OMDB API.
    #usedSearchQueries = [];    // Keep track of the search queries used.
    #filmIdList = [];           // array of film IDs fetched from the API.
    #movieData = {};              // Object to store the movie data fetched from the API.
    #dataReady;             // Flag a promise to indicate that the data is ready. (for async/await)
}

export default MovieData;
export { Movie }
