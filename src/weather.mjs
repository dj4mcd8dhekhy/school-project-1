class Weather {
  constructor() {
    this.temperatureElement = document.querySelector(".temperature");
    this.weatherIconElement = document.querySelector(".weather-icon");
    this.descriptionElement = document.querySelector(".weather-description");
  }

  updateUI(temperature, icon, description) {
    this.temperatureElement.textContent = `${temperature}°C`;
    this.weatherIconElement.textContent = icon;
    this.descriptionElement.textContent = description;
  }

  getWeatherIcon(symbolNumber) {
    const icons = {
      1: "☀️",
      2: "🌤️",
      3: "🌤️",
      4: "⛅",
      5: "⛅",
      6: "☁️",
      7: "☁️",
      8: "🌫️",
      18: "🌧️",
      19: "🌧️",
      20: "⛈️"
    };
    return icons[symbolNumber] || "🌥️";
  }
}

export default Weather;
