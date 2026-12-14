// Open-Meteo: free for non-commercial use, no API key.
const FORECAST = 'https://api.open-meteo.com/v1/forecast';
const AIR = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEO = 'https://geocoding-api.open-meteo.com/v1/search';

async function getJSON(url, params, signal) {
  const res = await fetch(`${url}?${new URLSearchParams(params)}`, { signal });
  if (!res.ok) throw new Error(`Weather service returned ${res.status}`);
  return res.json();
}

export function fetchForecast({ latitude, longitude }, signal) {
  return getJSON(FORECAST, {
    latitude,
    longitude,
    timezone: 'auto',
    forecast_days: 7,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,precipitation',
    hourly: 'temperature_2m,precipitation_probability,weather_code,is_day,uv_index,visibility',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max',
  }, signal);
}

export function fetchAir({ latitude, longitude }, signal) {
  return getJSON(AIR, { latitude, longitude, timezone: 'auto', current: 'us_aqi,pm2_5,pm10' }, signal);
}

export async function searchCities(name, signal) {
  const data = await getJSON(GEO, { name, count: 6, language: 'en' }, signal);
  return data.results ?? [];
}
