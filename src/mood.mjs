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
      CONFUSED,
    });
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
}
export default Mood;
