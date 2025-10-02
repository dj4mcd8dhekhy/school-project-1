const swedenCities = {
  Stockholm: { latitude: 59.3293, longitude: 18.0686 },
  Goteborg: { latitude: 57.7089, longitude: 11.9746 },
  Malmo: { latitude: 55.605, longitude: 13.0038 },
  Uppsala: { latitude: 59.8586, longitude: 17.6389 },
  Vasteras: { latitude: 59.6099, longitude: 16.5448 },
  Orebro: { latitude: 59.2741, longitude: 15.2066 },
  Linkoping: { latitude: 58.4109, longitude: 15.6216 },
  Helsingborg: { latitude: 56.0465, longitude: 12.6945 },
  Jonkoping: { latitude: 57.7815, longitude: 14.1562 },
  Norrkoping: { latitude: 58.5877, longitude: 16.1924 }
};

export function getCityCoords(city) {
  return swedenCities[city] || null;
}

export class GeoLocation {
  constructor() {
    this.latitude = null;
    this.longitude = null;
  }

  getGeoLocation(success, error) {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.latitude = parseFloat(pos.coords.latitude.toFixed(2));
          this.longitude = parseFloat(pos.coords.longitude.toFixed(2));
          console.log(
            `Latitude: ${this.latitude}, Longitude: ${this.longitude}`
          );
          success(this.latitude, this.longitude);
        },
        (err) => {
          error("GeoLocation fungerade inte");
        },
        { enableHighAccuracy: false }
      );
    } else {
      error("Geolocation fungerar inte i din webbläsare.");
    }
  }
}

export default GeoLocation;
