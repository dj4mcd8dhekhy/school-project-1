/**
 * Data is taken from SMHI's OpenData API (Swedish Meteorological and Hydrological Institute).
 */
class Weather {
  /**
   * @member {Object} #geoLocationData - Contains coordinate data for longitude and latitude
   * @property {Number} #geoLocationData.longitude
   * @property {Number} #geoLocationData.latitude
   */
  #geoLocationData;
  #weatherData;
  #weatherType;
  #weatherSymbol;

  constructor(geoLocationData) {
    this.#geoLocationData = geoLocationData;
    this.temperatureElement = document.querySelector(".temperature");
    this.weatherIconElement = document.querySelector(".weather-icon");
    this.descriptionElement = document.querySelector(".weather-description");
    this.set_weatherData();
  }

  set_geoLocationData(newGeoLocationData) {
    this.#geoLocationData = newGeoLocationData;
    this.set_weatherData();
  }

  async set_weatherData() {
    const url = `https://opendata-download-metfcst.smhi.se/api/category/pmp3g/version/2/geotype/point/lon/${this.#geoLocationData.longitude}/lat/${this.#geoLocationData.latitude}/data.json`;

    try {
      const response = await fetch(url);
      if (!response.ok)
        throw new Error(`Error fetching weather data: ${response.status}`);

      const result = await response.json();
      this.#weatherData = result;
      this.#weatherType = [];
      this.#weatherSymbol = [];

      // Loop through all timePoints to save precipitation and symbol numbers
      result.timeSeries.forEach((element) => {
        if (element.parameters) {
          // Find Wsymb2 value (symbol number)
          const wsymb =
            element.parameters.find((p) => p.name === "Wsymb2")?.values[0] ?? 0;
          this.#weatherSymbol.push(wsymb);

          // Optional: precipitation (r)
          const precip =
            element.parameters.find((p) => p.name === "r")?.values[0] ?? 0;
          this.#weatherType.push(precip);
        }
      });

      // Update UI with first time point
      const firstSymbol = this.#weatherSymbol[0] || 0;
      const firstTemp =
        result.timeSeries[0].parameters.find((p) => p.name === "t")
          ?.values[0] ?? 0;
      const icon = this.getWeatherIcon(firstSymbol);
      this.updateUI(firstTemp, icon, firstSymbol);

      console.log("SMHI pmp3g data loaded:", result);
    } catch (error) {
      console.error(error.message);
    }
  }

  get_weatherData() {
    return [this.#weatherData, this.#weatherType, this.#weatherSymbol];
  }

  updateUI(temperature, icon, symbolNumber) {
    this.temperatureElement.textContent = `${temperature}°C`;
    this.weatherIconElement.textContent = icon;
    this.descriptionElement.textContent = `Symbol: ${symbolNumber}`;
  }

  getWeatherIcon(symbolNumber) {
    const icons = {
      1: "☀️",
      2: "🌤️",
      3: "🌤️",
      4: "⛅",
      5: "☁️",
      6: "☁️",
      7: "🌫️",
      9: "🌦️",
      10: "🌧️",
      11: "⛈️",
      12: "🌨️",
      13: "🌨️",
      14: "🌨️",
      15: "❄️",
      16: "❄️",
      17: "❄️",
      18: "🌧️",
      19: "🌧️",
      20: "🌧️",
      21: "⛈️",
      22: "🌨️",
      23: "🌨️",
      24: "🌨️",
      25: "❄️",
      26: "❄️",
      27: "❄️"
    };
    return icons[symbolNumber] || "🌥️";
  }
}

export default Weather;
