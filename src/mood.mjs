/**
 * Mood class handles user mood selection, timer functionality for automatic fallback,
 * and generates movie recommendations based on selected or randomly assigned moods.
 */
class Mood {
  /**
   * Creates a Mood instance with movie genre mappings and timer configuration.
   * @param {MovieData} movieData - Instance of MovieData class for accessing movie information
   */
  constructor(movieData) {
    // Defining movie genres associated with different moods
    const HAPPY = ["comedy", "animation", "adventure", "family", "musical"];
    const SAD = ["drama", "romance", "biography", "music"];
    const SCARED = ["horror", "thriller", "mystery", "crime"];
    const COOL = ["action", "sci-fi", "fantasy", "western", "sport"];
    const CONFUSED = [...HAPPY, ...SAD, ...SCARED, ...COOL];

    // Freezing the genres to prevent modification
    this.MoodGenres = Object.freeze({
      HAPPY,
      SAD,
      SCARED,
      COOL,
      CONFUSED
    });

    this.movieData = movieData;
    this.selectionTimer = null;
    this.TIMEOUT_MS = 30000; // 30 seconds
    this.timeOutCallBack = null;
  }

  /**
   * Gets movie genres associated with a specific mood.
   * Returns two randomly selected genres from the mood's genre list.
   * @param {string} mood - The mood string (HAPPY, SAD, SCARED, COOL, or CONFUSED)
   * @returns {string[]} Array of two randomly selected genre strings
   */
  getGenresFromMood(mood) {
    let genres = [];
    switch (mood) {
      case "HAPPY":
        genres = this.MoodGenres.HAPPY;
        break;
      case "SAD":
        genres = this.MoodGenres.SAD;
        break;
      case "SCARED":
        genres = this.MoodGenres.SCARED;
        break;
      case "COOL":
        genres = this.MoodGenres.COOL;
        break;
      case "CONFUSED":
      default:
        genres = this.MoodGenres.CONFUSED;
        break;
    }
    // Randomly select two genres from the list
    return genres.sort(() => 0.5 - Math.random()).slice(0, 2);
  }

  /**
   * TIMER/FALLBACK: Starts a 30-second timer for mood selection.
   * If the user doesn't select an emoji within the timeout period,
   * the callback function is executed to generate random movies automatically.
   * @param {Function} onTimeOutCallBack - Callback function executed when timer expires (generates random movies)
   */
  startSelectionTimer(onTimeOutCallBack) {
    this.timeOutCallBack = onTimeOutCallBack;

    this.selectionTimer = setTimeout(() => {
      console.log(
        "⏱️ Mood selection timeout - ingen emoji vald inom",
        this.TIMEOUT_MS / 1000,
        "sekunder"
      );

      if (this.timeOutCallBack) {
        this.timeOutCallBack();
      }
    }, this.TIMEOUT_MS);

    console.log(
      "⏱️ Timer startad - användaren har",
      this.TIMEOUT_MS / 1000,
      "sekunder att välja"
    );
  }

  /**
   * TIMER: Stops the mood selection timer when user clicks on an emoji icon.
   * Prevents the automatic fallback to random movies.
   */
  stopSelectionTimer() {
    if (this.selectionTimer) {
      clearTimeout(this.selectionTimer);
      this.selectionTimer = null;
      console.log("⏱️ Timer stoppad - användaren valde emoji i tid");
    }
  }

  /**
   * FALLBACK: Selects a random mood from available options (HAPPY, SAD, SCARED, COOL).
   * Used as fallback when timer expires without user interaction.
   * @returns {string[]} Array of two randomly selected genres from the random mood
   */
  getRandomGenre() {
    const allMoods = ["HAPPY", "SAD", "SCARED", "COOL"];
    const randomMood = allMoods[Math.floor(Math.random() * allMoods.length)];

    console.log("🎲 Random mood vald:", randomMood);

    // Use randomMood as parameter
    return this.getGenresFromMood(randomMood);
  }

  /**
   * Gets a random movie from the movie data based on provided genres.
   * @param {string[]} genres - Array of genre strings to select from
   * @returns {Object} Random movie object matching one of the provided genres
   * @private
   */
  getRandomizedMovie(genres) {
    return this.movieData.getRandomizedMovie(
      genres[Math.floor(Math.random() * genres.length)]
    );
  }

  /**
   * Generates a random movie instance based on a specified mood.
   * Retries if no movie is found for the selected genres.
   * @param {string} moodString - The mood string (HAPPY, SAD, SCARED, COOL, CONFUSED)
   * @returns {Promise<Movie>} Promise resolving to a Movie instance
   * @private
   */
  async getMovieByMood(moodString) {
    const genres = this.getGenresFromMood(moodString);

    await this.movieData.waitForData();

    let randomMovie = this.getRandomizedMovie(genres);
    while (randomMovie === null) {
      const newGenres = this.getGenresFromMood(moodString);
      randomMovie = this.getRandomizedMovie(newGenres);
    }

    console.log("Random movie:", randomMovie);

    // Dynamic import of movie.mjs
    const { Movie } = await import("./movie.mjs");

    return new Movie(
      randomMovie.title,
      randomMovie.year,
      randomMovie.runtime,
      randomMovie.genre,
      randomMovie.poster,
      randomMovie.plot,
      randomMovie.imdbRating
    );
  }

  /**
   * FALLBACK/TIMER: Generates 2 random movies from all available genres.
   * Used when the timer expires without user mood selection.
   * Ensures the two movies are different.
   * @returns {Promise<Movie[]>} Promise resolving to array of 2 different Movie instances
   */
  async generateRandomMovies() {
    console.log("🎬 Genererar 2 slumpmässiga filmer...");

    const movie1 = await this.getMovieByMood("CONFUSED");
    let movie2 = await this.getMovieByMood("CONFUSED");

    // Säkerställ att filmerna inte är identiska
    while (movie1.title === movie2.title) {
      movie2 = await this.getMovieByMood("CONFUSED");
    }

    return [movie1, movie2];
  }

  /**
   * Generates 2 movies based on user's selected mood.
   * Called when user clicks on an emoji before timer expires.
   * Ensures the two movies are different.
   * @param {string} selectedMood - The mood selected by user (HAPPY, SAD, SCARED, COOL)
   * @returns {Promise<Movie[]>} Promise resolving to array of 2 different Movie instances
   */
  async generateMoviesByMood(selectedMood) {
    console.log("🎬 Genererar filmer baserat på mood:", selectedMood);

    const movie1 = await this.getMovieByMood(selectedMood);
    let movie2 = await this.getMovieByMood(selectedMood);

    // Make sure movies are not the same
    while (movie1.title === movie2.title) {
      movie2 = await this.getMovieByMood(selectedMood);
    }

    return [movie1, movie2];
  }
}

export default Mood;
