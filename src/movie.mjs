/* import the API key. NOTE: Since regular JavaScript without the node.js layer doesn't support env-files, we use
    api-keys.mjs instead. The api-keys.mjs file is on .gitignore, so it won't be pushed to GitHub.
    Add your own API key to the file. */
import {OMDB_API_KEY} from "./api-keys.mjs";
import backupMovies from "./data/backup-movies.mjs";

/** This class represents a movie. It has properties for the title, year, runtime, genre, poster, plot, and IMDB rating.
 * MovieData is the "backend" part, Movie is the "frontend" part. Use this class for the output to the HTML page.
 * @class Movie
 * @author Edison Kardirsson
 * @property {string} title - The title of the movie.
 * @property {number} year - The year the movie was released.
 * @property {string} runtime - The runtime of the movie in minutes.
 * @property {string} genre - The genre of the movie.
 * @property {string} poster - The URL to the poster image of the movie.
 * @property {string} plot - A brief description of the movie.
 * @property {number} imdbRating - The IMDB rating of the movie. This is a number between 0 and 10.
 * @property {constructor} constructor - The constructor function for the Movie class. */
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

/** This class is responsible for fetching and managing movie data from the OMDB API.
 *  It uses the OMDB API to fetch movie data based on a random search query.
 *  It also provides methods to get a random movie and to wait for the data to be ready.
 *  The class is designed to be used as a singleton to ensure that only one instance of the class is created.
 *  The class uses caching to store the fetched movie data and the search queries used.
 *  It also provides methods to add and retrieve data from the cache.
 *  @class MovieData
 *  @author Edison Kardirsson
 *  @property {string} apiKey - The API key for the OMDB API will be stored here.
 *  @property {string[]} usedSearchQueries - An array of the search queries already used.
 *  @property {string[]} filmIdList - An array of the film IDs fetched from the API.
 *  @property {Object} movieData - An object collection that stores the movie data fetched from the API.
 *  @property {Promise<void>} dataReady - A promise that resolves when the data is ready.
 *  @property {string} MOVIE_CACHE_KEY - The key used to store the movie data in the cache.
 *  @property {string} QUERIED_SEARCH_CACHE_KEY - The key used to store the queried movie IDs in the cache.
 *  @property {number} CACHE_TTL_MS - The time-to-live (TTL) in milliseconds for the cached data.
 *  @property {string[]} mostCommonMovieSearchQueryWords - An array of the most common movie search query words.
 *  @property {constructor} constructor - The constructor function for the MovieData class.
 *  @property {method} fetchMovies - Base function that handles the internal logical flow and structure of the class.
 *  @property {method} waitForData - A function to wait for the data to be ready.
 *  @property {method} getMovieDataLength - A function to return the number of movies in the movieData object.
 *  @property {method} getRandomizedMovie - A function to return a random movie from the movieData object.
 *  @property {method} #generateRandomSearchQuery - A function to generate a random search query.
 *  @property {method} #getRandomSearchQueryIndex - A function to generate a random index for a word from the most common movie search query words.
 *  @property {method} #fetchRandomMoviesBySearchQuery - A function to fetch movies based on a random search query.
 *  @property {method} #fetchMovieDataFromArray - A function to fetch movie data from the API.
 *  @property {method} #initializeFilmData - A function to initialize the movie data by fetching the movie data from the API.
 *  @property {method} #addToCache - A function to add data to the cache.
 *  @property {method} #retrieveFromCache - A function to retrieve data from the cache. */
class MovieData {
    #apiKey = OMDB_API_KEY;     // API key for the OMDB API.
    #usedSearchQueries = [];    // Keep track of the search queries used.
    #filmIdList = [];           // array of film IDs fetched from the API.
    #movieData = {};              // Object to store the movie data fetched from the API.
    #dataReady;             // Flag a promise to indicate that the data is ready. (for async/await)

    #MOVIE_CACHE_KEY = "moviesData";               // Will be used to store the movie data in the cache.
    #QUERIED_SEARCH_CACHE_KEY = "usedQueries";      // Will be used to store the queried movie IDs in the cache.
    #CACHE_TTL_MS = 12 * 60 * 60 * 1000;           // 12-hour caching time.

    /** A parameterless constructor that initializes the MovieData class. It kicks off the process of fetching movies.*/
    constructor() {
        this.fetchMovies();
    }

    /** The base function to handle the internal logical flow. It will generate a random search query, fetch the movies based on the search query, and then fetch the movie data.
     * Call this method to fetch more movies.
     * @public
     * @returns {Promise<void>} - A promise that resolves when the movies are fetched.*/
    async fetchMovies() {
        this.#dataReady = this.#generateRandomSearchQuery().then(async (searchUrl) => {
            if (searchUrl) {
                return this.#fetchRandomMoviesBySearchQuery(searchUrl);
            } else {
                return Promise.resolve(); // Skip fetching
            }
        }).then(async () => {
            if (this.#filmIdList.length > 0) {
                return this.#fetchMovieDataFromArray();
            }
        }).catch(async (error) => {
            console.error("Error fetching from API, loading backup data:", error);
            return this.#getMovieDataFromFile();
        });
    }

    /** Waits for the data to be ready.
     * @public
     * @returns {Promise<void>} - A promise that resolves when the data is ready.*/
    async waitForData() {
        await this.#dataReady;
    }

    /** Returns the number of movies in the #movieData object collection. To be used as a condition in a loop or if-statement.
     * @public
     * @returns {number} - The number of movies in the #movieData object collection.*/
    getMovieDataLength() {
        return Object.keys(this.#movieData).length;
    }

    /** Returns a random movie from the #movieData object collection. It filters the movies based on the genre if provided.
     *  Then it randomly selects a movie from the filtered list.
     * @public
     * @param {string} genre - The genre of the movie to return. If not provided, a random movie from the #movieData object will be returned.
     * @returns {Movie|null} - A random movie object or null if no movie is found. */
    getRandomizedMovie(genre) {
        // Store the object values of #movieData in filteredMovies.
        let filteredMovies = Object.values(this.#movieData);
        console.log("Chosen genre: ", genre);

        // Filter the movies based on the genre, if genre is provided.
        if (genre) {
            filteredMovies = filteredMovies.filter(movie => movie.genre && movie.genre.toLowerCase().includes(genre.toLowerCase()));
        }
        // DEBUG: To see the filtered movies in the browser console, uncomment the following line:
        console.log("Filtered movies: ", filteredMovies);
        // Return a random movie from the filtered list.
        return filteredMovies[Math.floor(Math.random() * filteredMovies.length)] || null;
    }

    // Extra function to write the movie data to a JSON file. Only to generate a list of backup movies in case the API is down.
    // This will be used only once so we can have some backup movie data instead of manually having to write it all down.
    writeToFile() {
        const data = JSON.stringify(this.#movieData, null, 2);
        const fileContent = `${data}`;

        const blob = new Blob([fileContent], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "backup-movies.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }


    /** Fetches movie data from a JSON file. Used to load backup movie data in case the API is down or internet is down.
     * @public
     * @returns {Promise<Object>} - A promise that resolves to the movie data object. */
    async #getMovieDataFromFile() {
        try {
            console.log("Loading backup data from file...");
            this.#movieData = backupMovies;
            console.log("Backup data loaded successfully.", this.#movieData);
            return this.#movieData;
        } catch (error) {
            throw new Error("Failed to load backup movie data")
        }
    }

    /** Generates a random search query from the most common movie search query words. The search query is used to generate a search URL.
     *  That will be used to fetch movies from the OMDB API.
     * @private
     * @param {string} query - The search query to use. If not provided, a random word from the most common movie search query words is used.
     * @param {Object} options - Additional options for the search query.
     * @param {string} options.type - The type of film to search for. Default is "movie".
     * @param {number} options.page - The page number for the search results. If not provided, the default value will be 1 (first page).
     * @returns {Promise<string>} - A promise that resolves to the generated search URL or null if no query is available. */
    async #generateRandomSearchQuery(query, {type = "movie", page } = {}) {
        // if no query is provided, pick a random word from the most common movie search query words.
        if(!query) {
            query = this.#mostCommonMovieSearchQueryWords[this.#getRandomSearchQueryIndex()];

            // Caching logic to retrieve cached search queries
            const retrievedQueries = this.#retrieveFromCache(this.#QUERIED_SEARCH_CACHE_KEY, this.#CACHE_TTL_MS);
            if (retrievedQueries)
                this.#usedSearchQueries = retrievedQueries;

            // Check if the query has been used before. If so, generate a new query.
            if (this.#usedSearchQueries.includes(query)) {
                // If the query has been used before, first set a local variable that is the length of #mostCommonMovieSearchQueryWords.
                const commonSearchQueryLength = this.#mostCommonMovieSearchQueryWords.length;
                // Check if the #usedSearchQueries array length is less than #mostCommonMovieSearchQueryWords.length.
                if (this.#usedSearchQueries.length < commonSearchQueryLength) {
                    // if it is, then regenerate a new query until we find one that hasn't been used before.
                    while (this.#usedSearchQueries.includes(query)) {
                        query = this.#mostCommonMovieSearchQueryWords[this.#getRandomSearchQueryIndex()];
                    }
                } else {
                    // if the #usedSearchQueries is equal or greater than #mostCommonFilmSearchQueryWords.length, return an empty string
                    return null;
                }
            }
            else {
                // if the query hasn't been used before, add it to the #usedSearchQueries array.
                this.#usedSearchQueries.push(query);
                // DEBUG: To see the used search queries in the browser console, uncomment the following line:
                console.log("Used search queries: ", this.#usedSearchQueries);
                // Caching the used search queries here
                this.#addToCache(this.#usedSearchQueries, this.#QUERIED_SEARCH_CACHE_KEY);
            }

            // generate a search query URL
            const params = new URLSearchParams({s:query, apikey:this.#apiKey});

            // add type and page parameters if provided
            if (type) params.set("type", type);
            if (page) params.set("page", String(page));

            // generate the search URL
            const searchUrl = `https://www.omdbapi.com/?${params.toString()}`;
            // DEBUG: To see the generated URL in the browser console, uncomment the following line:
            console.log("Search URL: ", searchUrl);

            return searchUrl;   // the return value is passed to the #fetchRandomMoviesBySearchQuery function.
        }
    }

    /** Generates a random index for a word from the most common movie search query words.
     * @private
     * @returns {number} - A random index for a word from the most common movie search query words. */
    #getRandomSearchQueryIndex() {
        return Math.floor(Math.random() * this.#mostCommonMovieSearchQueryWords.length);
    }

    /** Fetches movies based on a random search query with a URL calling the OMDB API. It will store the movie IDs in #filmIdList.
     * @private
     * @param {string} searchUrl - The URL of the search query.
     * @returns {Promise<void>} - A promise that resolves when the movies are fetched. */
    async #fetchRandomMoviesBySearchQuery(searchUrl) {
        // Fetch the data from the API to get a list of movies.
        const apiRequest = await fetch(searchUrl)
            .then((data) => data.json());

        // store the search results
        const searchResults = apiRequest.Search;

        // add the imdbID from each of the search results
        for (const movie of searchResults) {
            this.#filmIdList.push(movie.imdbID);
            console.log("Movie title: ", movie.Title, " IMDB ID: ", movie.imdbID);
        }

        // DEBUG: To see the list of film IDs in the browser console, uncomment the following line:
        console.log("Film ID list: ", this.#filmIdList);
    }

    /** This function will loop through the #filmIdList array and fetch the movie data for each film ID, by calling the #initializeFilmData function.
     *  It will store the movie data in the #movieData object.
     * @private
     * @returns {Promise<void>} - A promise that resolves when the movie data is fetched. */
    async #fetchMovieDataFromArray() {
        // Retrieve cached movie data
        const cachedFilmData = this.#retrieveFromCache(this.#MOVIE_CACHE_KEY, this.#CACHE_TTL_MS);
        // if cachedFilmData exists, set the #movieData object with the cached data.
        if (cachedFilmData) {
            // DEBUG: To see the cached movie data in the browser console, uncomment the following line:
            console.log("Cached movie data found.");
            this.#movieData = cachedFilmData;
        }

        // loop through #filmIdList and fetch the data for each movie
        for (const filmId of this.#filmIdList) {
            // for each filmId, initialize the movie data by fetching the data from the API.
            const fetchedMovieData = await this.#initializeFilmData(filmId);
            // Store the fetched movie data in the #movieData object. With the selected properties included in the Film class
            this.#movieData[filmId] = {
                title: fetchedMovieData.Title,
                year: fetchedMovieData.Year,
                runtime: fetchedMovieData.Runtime,
                genre: fetchedMovieData.Genre,
                poster: fetchedMovieData.Poster,
                plot: fetchedMovieData.Plot,
                imdbRating: fetchedMovieData.imdbRating
            };
        }
        // Add the #movieData object to the cache
        this.#addToCache(this.#movieData, this.#MOVIE_CACHE_KEY);
        // DEBUG: To see the movie data in the browser console, uncomment the following line:
        console.log("Movie data fetched: ", this.#movieData);
    }

    /** Initializes the movie data by fetching the movie data from the API.
     * @private
     * @param {string} imdbId - The IMDB ID of the movie.
     * @returns {Promise<Object>} - A promise that resolves to the movie data. */
    async #initializeFilmData(imdbId) {
        const apiUrl = `https://www.omdbapi.com/?i=${imdbId}&apikey=${this.#apiKey}`;
        const apiResponse = await fetch(apiUrl)
            .then((data) => data.json())
            .catch((error) => {
                console.error("Error fetching movie data:", error);
                return null;
            });

        // DEBUG: To see the generated URL in the browser console, uncomment the following line:
        console.log("Generated URL: ", apiUrl);

        return apiResponse;
    }

    /** Adds data to the cache.
     * @private
     * @param {Object} data - The data to be stored in the cache.
     * @param {string} cacheKey - The key used to store the data in the cache. */
    #addToCache(data, cacheKey) {
        try {
            localStorage.setItem(cacheKey, JSON.stringify( {
                data: data,
                timestamp: Date.now()
            }));
        } catch (error) {
            console.error("Error adding data to cache:", error);
        }
    }

    /** Retrieves data from the cache.
     * @private
     * @param {string} cacheKey - The key used to store the data in the cache.
     * @param {number} cacheTtlMs - The time-to-live (TTL) in milliseconds for the cached data.
     * @returns {Object|null} - The cached data or null if not found or expired. */
    #retrieveFromCache(cacheKey, cacheTtlMs) {
        try {
            const cachedData = localStorage.getItem(cacheKey);
            if (!cachedData) return null;

            const parsed = JSON.parse(cachedData);
            const isExpired = Date.now() - parsed.timestamp > cacheTtlMs;

            return isExpired ? null : parsed.data;
        } catch (error) {
            console.error("Error retrieving data from cache:", error);
            return null;
        }
    }

    /**
     * List of most common movie search query words. This list is used to generate random search queries.*/
    #mostCommonMovieSearchQueryWords = [
        "all", "action", "adventure", "animation", "biography", "comedy", "crime",
        "documentary", "drama", "family", "fantasy", "film-noir", "history",
        "horror", "music", "musical", "mystery", "romance", "sci-fi",
        "sport", "thriller", "war", "western",
        "hero", "villain", "antihero", "detective", "killer", "monster",
        "vampire", "zombie", "robot", "superhero", "alien", "ninja",
        "samurai", "cop", "gangster", "spy", "soldier", "family",
        "father", "mother", "daughter", "son", "friend", "lover",
        "best", "top", "new", "latest", "popular", "classic", "old",
        "famous", "award", "oscar", "trending", "blockbuster", "underrated",
        "cult", /*"indie",*/ "foreign", "english", "hollywood", "viking",
        "animated", "live-action", "remake", "sequel", "prequel", "series",
        "year", "decade", "60s", "70s", "80s", "90s", "2000s", "modern", "future",
        "medieval", "ancient", "historical", "post-apocalyptic", "dystopian",
        "sci-fi", "space", "time travel", "war", "world war", "cold war",
        "high school", "college", "summer", "christmas", "halloween",
        "based on book", "true story", "biopic", "adaptation", "remake",
        "reboot", "franchise", "trilogy", "series", "spin-off", "retro",
        "independent", "low budget", "blockbuster", "box office", "soundtrack",
        "score", "cinematography", "director", "actor", "actress", "cast",
        "love", "romantic", "friendship", "betrayal", "revenge", "murder",
        "crime", "heist", "escape", "survival", "adventure", "journey",
        "quest", "battle", "fight", "chase", "mystery", "thriller",
        "horror", "comedy", "satire", "parody", "spoof", "drama", "science",
        "fiction", "documentary", "biography", "autobiography", "memoir", "dystopian"
    ];
}

export default MovieData;
export { Movie }
