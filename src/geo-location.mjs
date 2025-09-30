/*class GeoLocation {
  constructor() {
    this.latitude = null;
    this.longitude = null;
  }*/

export function getGeoLocation(success, error) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.latitude = pos.coords.latitude.toFixed(2);
        this.longitude = pos.coords.longitude.toFixed(2);
        console.log(`Latitude: ${lat}, Longitude: ${lon}`);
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

/*}
export default GeoLocation;
*/
