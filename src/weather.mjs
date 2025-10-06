/**
 * Data is taken from SMHI's OpenData API (Swedish Meteorological and Hydrological Institute).
 */
class Weather {
  /**
   * @member {Object} #geoLocationData - Contains coordinate data for longitude and latitude
   * @property {Number} #geoLocationData.**longitude** - Number indicating position from equator
   * @property {Number} #geoLocationData.**latitude** - Number indicating position along equator
   */
  #geoLocationData;

  /**
   * @member {JSON} #weatherData
   * @property {string} createdTime "YYYY-MM-DDTHH:MM:SSZ" - Example: "2025-09-29T14:56:09Z" - Time of creation for forecast; Timezone is UTC
   * @property {string} referenceTime "YYYY-MM-DDTHH:MM:SSZ" - Example: "2025-09-29T14:56:09Z" - Start time of forecast; Timezone is UTC
   * @property {Object} geometry - A "GeoJSON Point" that is the nearest grid point to the coordinates provided
   * @property {string} type - Type of area-selector used; "Point" for 1 pair of longitude and latitude
   * @property {Array [Number]} coordinates - Contains all the coordinates used
   * @property {Array [Object]} timeSeries - Example: [ 0: {...}, ... n + 1 ] - Contains data for n+1 hours ahead, where n starts at 0
   *
   * ### API parameters used
   *
   * - `predominant_precipitation_type_at_surface`
   * - `symbol_code`
   */
  #weatherData;

  /**
   * Array containing type of precipitation, of the timespans fetched.
   *
   * ##### Value - Meaning
   *
   * - 0 - No precipitation
   * - 1 - Rain
   * - 2 - Thunderstorm
   * - 3 - Freezing rain
   * - 4 - Mixed/ice
   * - 5 - Snow
   * - 6 - Wet snow
   * - 7 - Mixture of rain and snow
   * - 8 - Ice pellets
   * - 9 - Graupel
   * - 10 - Hall
   * - 11 - Drizzle
   * - 12 - Freezing drizzle
   */
  #weatherType;

  /**
   * Array containing symbol value for degree and kind of precipitation, of the timespans fetched.
   *
   * ##### Value - Meaning
   *
   * - 1 - Clear sky
   * - 2 - Nearly clear sky
   * - 3 - Variable cloudiness
   * - 4 - Halfclear sky
   * - 5 - Cloudy sky
   * - 6 - Overcast
   * - 7 - Fog
   * - 8 - Light rain showers
   * - 9 - Moderate rain showers
   * - 10 - Heavy rain showers
   * - 11 - Thunderstorm
   * - 12 - Light sheet showers
   * - 13 - Moderate sheet showers
   * - 14 - Heavy sheet showers
   * - 15 - Light snow showers
   * - 16 - Moderate snow showers
   * - 17 - Heavy snow showers
   * - 18 - Light rain
   * - 19 - Moderate rain
   * - 20 - Heavy rain
   * - 21 - Thunder
   * - 22 - Light sheet
   * - 23 - Moderate sheet
   * - 24 - Heavy sheet
   * - 25 - Light snowfall
   * - 26 - Moderate snowfall
   * - 27 - Heavy snowfall
   */
  #weatherSymbol;

  /**
   * @param {Object} geoLocationData
   */
  constructor(geoLocationData) {
    this.#geoLocationData = geoLocationData;
    this.set_weatherData();
    this.temperatureElement = document.querySelector(".temperature");
    this.weatherIconElement = document.querySelector(".weather-icon");
    this.descriptionElement = document.querySelector(".weather-description");
  }

  /**
   * @param {Object} newGeoLocationData
   */
  set_geoLocationData(newGeoLocationData) {
    this.#geoLocationData = newGeoLocationData;
    this.set_weatherData();
  }

  /**
   * Retrieves data from SMHI's OpenData API using `fetch()`.
   */
  async set_weatherData() {
    const url = `https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/${
      this.#geoLocationData.longitude
    }/lat/${
      this.#geoLocationData.latitude
    }/data.json?timeseries=3&parameters=predominant_precipitation_type_at_surface,symbol_code`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Error when fetching weather data: ${response.status}`);
      }

      const result = await response.json();

      // console.log(JSON.stringify(result)); // Temp - Log result of fetch to console

      this.#weatherData = result;

      this.#weatherType = [];
      this.#weatherSymbol = [];

      /**
       * Extract relevant weather information from fetched data and put into arrays
       * to make instance of class usable as a data structure.
       */
      result.timeSeries.forEach((element) => {
        this.#weatherType.push(
          element.data.predominant_precipitation_type_at_surface
        );
        this.#weatherSymbol.push(element.data.symbol_code);
      });
    } catch (error) {
      console.error(error.message);
    }
  }

  get_weatherData() {
    return [this.#weatherData, this.#weatherType, this.#weatherSymbol];
  }

  /** Return true if any hour's value is bad */
  isWeatherBad() {
    // change the 7 to 1 if you need bad weather.
    return this.#weatherSymbol.some((symbol) => symbol > 7);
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
