const CODES = {
  0: ['Clear sky', 'clear'], 1: ['Mostly clear', 'clear'], 2: ['Partly cloudy', 'partly'], 3: ['Overcast', 'cloud'],
  45: ['Fog', 'fog'], 48: ['Freezing fog', 'fog'],
  51: ['Light drizzle', 'rain'], 53: ['Drizzle', 'rain'], 55: ['Heavy drizzle', 'rain'],
  56: ['Freezing drizzle', 'rain'], 57: ['Freezing drizzle', 'rain'],
  61: ['Light rain', 'rain'], 63: ['Rain', 'rain'], 65: ['Heavy rain', 'rain'],
  66: ['Freezing rain', 'rain'], 67: ['Freezing rain', 'rain'],
  71: ['Light snow', 'snow'], 73: ['Snow', 'snow'], 75: ['Heavy snow', 'snow'], 77: ['Snow grains', 'snow'],
  80: ['Light showers', 'rain'], 81: ['Showers', 'rain'], 82: ['Violent showers', 'rain'],
  85: ['Snow showers', 'snow'], 86: ['Heavy snow showers', 'snow'],
  95: ['Thunderstorm', 'storm'], 96: ['Thunderstorm with hail', 'storm'], 99: ['Thunderstorm with hail', 'storm'],
};

export const describe = (code) => CODES[code]?.[0] ?? 'Unknown';
export const kind = (code) => CODES[code]?.[1] ?? 'cloud';

export const toUnit = (celsius, unit) => Math.round(unit === 'F' ? celsius * 9 / 5 + 32 : celsius);

// API times are already in the city's local time, e.g. "2026-12-14T14:00".
export const clock = (iso) => iso.slice(11, 16);
export const weekday = (date) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en', { weekday: 'short', timeZone: 'UTC' });

export function aqiLabel(aqi) {
  if (aqi <= 50) return ['Good', '#2e8b57'];
  if (aqi <= 100) return ['Moderate', '#c98a00'];
  if (aqi <= 150) return ['Unhealthy for sensitive groups', '#d9681e'];
  if (aqi <= 200) return ['Unhealthy', '#c8372d'];
  if (aqi <= 300) return ['Very unhealthy', '#7b3fa0'];
  return ['Hazardous', '#6e1f2f'];
}

export const compass = (deg) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8];
