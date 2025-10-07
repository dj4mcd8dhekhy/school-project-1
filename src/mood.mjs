class Mood {
  constructor() {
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

    this.selectionTimer = null;
    this.TIMEOUT_MS = 30000; // 30 seconds
    this.timeOutCallBack = null;
  }
  // Method to get movie genres based on mood
  getGenresFromMood(mood) {
    let genres = [];
    switch (mood) {
      case "HAPPY":
        genres = this.MoodGenres.HAPPY;
        break;
      case "SAD":
        genres = this.MoodGenres.SAD;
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

  // Method for starting mood-selection timer
  startSelectionTimer(onTimeOutCallBack) {
    this.timeOutCallBack = onTimeOutCallBack;

    this.selectionTimer = setTimeout(() => {
      console.log(
        "⏱️ Mood selection timeout - ingen emoji vald inom",
        this.TIMEOUT_MS / 1000,
        "sekunder"
      );

      // Anropa callback-funktionen om den finns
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
  // Method for stopping timer (when user clicks on emoji-icon)
  stopSelectionTimer() {
    if (this.selectionTimer) {
      clearTimeout(this.selectionTimer);
      this.selectionTimer = null;
      console.log("⏱️ Timer stoppad - användaren valde emoji i tid");
    }
  }
  // Method to get random movies
  getRandomGenre() {
    const allMoods = ["HAPPY", "SAD", "SCARED", "COOL"];
    const randomMood = allMoods[Math.floor(Math.random() * allMoods.length)];

    console.log("🎲 Random mood vald:", randomMood);

    // Use randomMood as parameter
    return this.getGenresFromMood(randomMood);
  }
}
export default Mood;
