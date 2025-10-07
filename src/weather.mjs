/**
 * Data is collected from SMHI:s (Swedish Meteorological and Hydrological Institute) open data (https://www.smhi.se/data/).
 * Source: SMHI – according to license CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.sv)
 *
 * SMHI is not responsible for how the information is used or interpreted.
 *
 */

class Weather {
  /**
   * @member {Object} #geoLocationData - Contains coordinate data for longitude and latitude
   * @property {Number} #geoLocationData.longitude
   * @property {Number} #geoLocationData.latitude
   */
  #geoLocationData;
  /**
   * @member {Object} #weatherData - Complete weather data response from SMHI API
   */
  #weatherData;
  /**
   * @member {Array<Number>} #weatherType - Array of precipitation types for each time point (0-12)
   */
  #weatherType;
  /**
   * @member {Array<Number>} #weatherSymbol - Array of weather symbol codes for each time point (1-27)
   */
  #weatherSymbol;
  /**
   * @member {Array<Number>} #weatherTemperature - Array of rounded air temperatures for each time point
   */
  #weatherTemperature;

  /**
   * Creates a Weather instance and fetches initial weather data
   * @param {Object} geoLocationData - Object containing latitude and longitude
   * @param {Number} geoLocationData.latitude - Latitude coordinate
   * @param {Number} geoLocationData.longitude - Longitude coordinate
   */
  constructor(geoLocationData) {
    this.#geoLocationData = geoLocationData;
    this.temperatureElement = document.querySelector(".temperature");
    this.weatherIconElement = document.querySelector(".weather-icon");
    this.descriptionElement = document.querySelector(".weather-description");
    this.set_weatherData();
  }

  /**
   * Updates geolocation data and refetches weather data
   * @param {Object} newGeoLocationData - New coordinates object with latitude and longitude
   */
  set_geoLocationData(newGeoLocationData) {
    this.#geoLocationData = newGeoLocationData;
    this.set_weatherData();
  }

  /**
   * Fetches weather data from SMHI API and populates weather arrays
   * Uses snow1g API to get 3-hour forecast with precipitation, symbols, and temperature
   * @async
   * @returns {Promise<void>}
   */
  async set_weatherData() {
    const url = `https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/${
      this.#geoLocationData.longitude
    }/lat/${
      this.#geoLocationData.latitude
    }/data.json?timeseries=3&parameters=predominant_precipitation_type_at_surface,symbol_code,air_temperature`;
    // if you want to test the random weather generator, comment the first line and uncomment the second.
    const url = `https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/${this.#geoLocationData.longitude}/lat/${this.#geoLocationData.latitude}/data.json?timeseries=3&parameters=predominant_precipitation_type_at_surface,symbol_code,air_temperature`;
    //const url = "https://wrong-url.com";
    try {
      const response = await fetch(url);
      if (!response.ok)
        throw new Error(`Error fetching weather data: ${response.status}`);
      const result = await response.json();
      this.#weatherData = result;
      this.#weatherType = [];
      this.#weatherSymbol = [];
      this.#weatherTemperature = [];

      /* Extract weather data from each time point */
      result.timeSeries.forEach((element) => {
        this.#weatherType.push(
          element.data.predominant_precipitation_type_at_surface ?? 0
        );
        this.#weatherSymbol.push(element.data.symbol_code ?? 0);
        this.#weatherTemperature.push(
          Math.round(element.data.air_temperature ?? 0)
        );
      });

      /* Update UI with first time point */
      const firstSymbol = this.#weatherSymbol[0] || 0;
      const firstTemp = Math.round(
        result.timeSeries[0].data.air_temperature ?? 0
      );
      const icon = this.getWeatherIcon(firstSymbol);
      this.updateUI(firstTemp, icon, firstSymbol);

      /* Update forecast timestamp in UI */
      const formattedTime = this.#getForecastTimestamp(result);
      this.#updateForecastTimestampUI(formattedTime);

      console.log("SMHI snow1g data loaded:", result);
    } catch (error) {
      console.error(error.message);
      console.log("SMHI data failed to load");
      // Show a random weather as fallback
        this.#generateRandomWeather();
    }
  }

  // Extracts and formats the forecast timestamp from the API result
  #getForecastTimestamp(result) {
    const apiTime =
      result.timeSeries?.[0]?.validTime || new Date().toISOString();
    const updatedTime = new Date(apiTime);
    return updatedTime.toLocaleString("sv-SE", {
      timeZone: "Europe/Stockholm",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Updates the forecast timestamp in the UI
  #updateForecastTimestampUI(formattedTime) {
    const updatedElement = document.querySelector(".weather-updated");
    if (updatedElement) {
      updatedElement.textContent = `Prognosen gäller från: ${formattedTime}`;
    }
  }
    /**
     * Generates random weather data when API fails
     * Creates mock data for weatherType, weatherSymbol, and weatherTemperature arrays
     */
    #generateRandomWeather() {
        console.log("Generating random weather data...");

        const TIME_SERIES_COUNT = 3;
        const PRECIPITATION_COUNT = 13;
        const SYMBOL_COUNT = 27;
        const TEMPERATURE_RANGE = [-10, 41]; // -10 to 30°C

        // Generate random arrays with 3 time points (matching the API call)
        this.#weatherType = Array.from({ length: TIME_SERIES_COUNT }, () => Math.floor(Math.random() * PRECIPITATION_COUNT));
        this.#weatherSymbol = Array.from({ length: TIME_SERIES_COUNT }, () => Math.floor(Math.random() * SYMBOL_COUNT) + 1);
        this.#weatherTemperature = Array.from({ length: TIME_SERIES_COUNT }, () => Math.floor(Math.random() * TEMPERATURE_RANGE[1]) - TEMPERATURE_RANGE[0]);

        // Update UI with first time point
        const firstSymbol = this.#weatherSymbol[0];
        const firstTemp = this.#weatherTemperature[0];
        const icon = this.getWeatherIcon(firstSymbol);
        this.updateUI(firstTemp, icon, firstSymbol);

        console.log("Random weather generated:", {
            symbols: this.#weatherSymbol,
            temperatures: this.#weatherTemperature
        });
    }

  /**
   * Returns all weather data arrays
   * @returns {Array} Array containing [weatherData, weatherType, weatherSymbol]
   */
  get_weatherData() {
    return [this.#weatherData, this.#weatherType, this.#weatherSymbol];
  }

  /**
   * Checks if weather is bad based on symbol codes
   * @returns {Boolean} True if any hour has bad weather (symbol > 7)
   */
  isWeatherBad() {
    // change the 7 to 1 if you need bad weather for testing
    return this.#weatherSymbol.some((symbol) => symbol > 7);
  }

  /**
   * Updates weather UI elements with current weather data
   * @param {Number} temperature - Temperature in Celsius
   * @param {String} icon - Emoji icon representing weather condition
   * @param {Number} symbolNumber - SMHI weather symbol code
   */
  updateUI(temperature, icon, symbolNumber) {
    this.temperatureElement.textContent = `${temperature}°C`;
    this.weatherIconElement.textContent = icon;
    this.descriptionElement.textContent = "";
  }

  /**
   * Maps SMHI weather symbol numbers to emoji icons
   * @param {Number} symbolNumber - SMHI weather symbol code (1-27)
   * @returns {String} Emoji icon representing the weather condition
   */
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
      27: "❄️",
    };
    return icons[symbolNumber] || "🌥️";
  }
}

export default Weather;
