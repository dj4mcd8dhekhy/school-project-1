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

    #MOVIE_CACHE_KEY = "moviesData";               // Will be used to store the movie data in the cache.
    #QUERIED_SEARCH_CACHE_KEY = "usedQueries";      // Will be used to store the queried movie IDs in the cache.
    #CACHE_TTL_MS = 12 * 60 * 60 * 1000;           // 12-hour caching time.

    constructor() {
        this.fetchMovies();
    }

    async fetchMovies() {
        this.#dataReady = this.#generateRandomSearchQuery().then(async (searchUrl) => {
            if (searchUrl) {
                console.log("Querying OMDB API! ");
                return this.#fetchRandomMoviesBySearchQuery(searchUrl);
            } else {
                console.log("No available search queries remaining.");
                return Promise.resolve(); // Skip fetching
            }
        }).then(async () => {
            if (this.#filmIdList.length > 0) {
                return this.#fetchMovieDataFromArray();
            }
        })
    }

    async waitForData() {
        await this.#dataReady;
    }

    getRandomizedMovie(genre) {
        // Store the object values of #movieData in filteredMovies.
        let filteredMovies = Object.values(this.#movieData);

        // Filter the movies based on the genre, if genre is provided.
        if (genre) {
            filteredMovies = filteredMovies.filter(movie => movie.genre && movie.genre.toLowerCase().includes(genre.toLowerCase()));
        }
        // DEBUG: To see the filtered movies in the browser console, uncomment the following line:
        console.log("Filtered movies: ", filteredMovies);
        // Return a random movie from the filtered list.
        return filteredMovies[Math.floor(Math.random() * filteredMovies.length)] || null;
    }

    async #generateRandomSearchQuery(query, {type = "movie", page } = {}) {
        // if no query is provided, pick a random word from the most common movie search query words.
        if(!query) {
            query = this.#mostCommonMovieSearchQueryWords[this.#getRandomSearchQueryIndex()];

            // TODO: Caching logic to retrieve cached search queries here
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
                // TODO: Cache the used search queries here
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

    #getRandomSearchQueryIndex() {
        return Math.floor(Math.random() * this.#mostCommonMovieSearchQueryWords.length);
    }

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

    async #fetchMovieDataFromArray() {
        // TODO: retrieve cached movie data here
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
        // TODO: Add the #movieData object to the cache here
        this.#addToCache(this.#movieData, this.#MOVIE_CACHE_KEY);
        // DEBUG: To see the movie data in the browser console, uncomment the following line:
        console.log("Movie data fetched: ", this.#movieData);
    }

    async #initializeFilmData(imdbId) {
        const apiUrl = `https://www.omdbapi.com/?i=${imdbId}&apikey=${this.#apiKey}`;
        const apiResponse = await fetch(apiUrl)
            .then((data) => data.json())
            .catch((error) => {
                console.error("Error fetching movie data:", error);
                return null;
            });

        console.log("Generated URL: ", apiUrl);

        return apiResponse;
    }

    // We'll be using dynamic caching functions to be used for both used queries and film data.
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
