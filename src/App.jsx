import { useEffect, useState } from 'react';
import { useNow, useWeather } from './useWeather.js';
import { describe, kind, toUnit } from './weather.js';
import Search from './Search.jsx';
import Ribbon from './Ribbon.jsx';
import Icon from './Icon.jsx';
import { Details, Week } from './Panels.jsx';

const DEFAULT = { name: 'New Delhi', region: 'Delhi, India', latitude: 28.6139, longitude: 77.209 };

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
};

export default function App() {
  const [place, setPlace] = useState(() => load('wx-place', DEFAULT));
  const [unit, setUnit] = useState(() => load('wx-unit', 'C'));
  const { data, air, error, loading, at, refresh } = useWeather(place);
  const now = useNow();

  useEffect(() => save('wx-place', place), [place]);
  useEffect(() => save('wx-unit', unit), [unit]);

  const current = data?.current;
  const sky = current ? `${current.is_day ? 'day' : 'night'}-${['clear', 'partly'].includes(kind(current.weather_code)) ? 'fair' : 'grey'}` : 'day-fair';

  let hours = [];
  if (data) {
    const start = Math.max(0, data.hourly.time.findIndex((t) => t.slice(0, 13) === current.time.slice(0, 13)));
    hours = data.hourly.time.slice(start, start + 24).map((time, i) => {
      const n = start + i;
      return {
        time,
        temp: n === start ? current.temperature_2m : data.hourly.temperature_2m[n],
        rain: data.hourly.precipitation_probability[n] ?? 0,
        code: n === start ? current.weather_code : data.hourly.weather_code[n],
        isDay: data.hourly.is_day[n],
        uv: data.hourly.uv_index[n],
        visibility: data.hourly.visibility[n],
      };
    });
  }

  const age = at ? Math.max(0, Math.round((now - at) / 1000)) : null;
  const localTime = data && new Date(now).toLocaleString('en', {
    timeZone: data.timezone, weekday: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });

  return (
    <main>
      <div className={`sky ${sky}`}>
        <nav>
          <Search onPick={setPlace} />
          <div className="units" role="group" aria-label="Temperature unit">
            {['C', 'F'].map((u) => (
              <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)}>°{u}</button>
            ))}
          </div>
        </nav>

        <div className="hero">
          <div>
            <h1>{place.name}</h1>
            <p>{place.region}</p>
            <p>{localTime}</p>
          </div>
          {current && (
            <div className="reading">
              <Icon code={current.weather_code} day={current.is_day} size={92} />
              <p className="temp">{toUnit(current.temperature_2m, unit)}°</p>
              <p className="summary">{describe(current.weather_code)}<br />Feels like {toUnit(current.apparent_temperature, unit)}°</p>
            </div>
          )}
        </div>

        <div className="status">
          <span className={`pulse ${error ? 'off' : ''}`} />
          <span>{error ? 'Not updating' : age === null ? 'Connecting' : `Live, checked ${age < 60 ? `${age}s` : `${Math.floor(age / 60)} min`} ago`}</span>
          <button type="button" onClick={refresh} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</button>
        </div>
      </div>

      {error && (
        <p className="error" role="alert">
          {data ? 'Showing the last numbers received. ' : 'Weather could not load. '}
          {error}. Check your connection, then press Refresh.
        </p>
      )}

      {data && (
        <>
          <Ribbon key={`${place.latitude},${place.longitude}`} hours={hours} unit={unit} />
          <div className="columns">
            <Week daily={data.daily} unit={unit} now={toUnit(current.temperature_2m, unit)} />
            <Details current={current} daily={data.daily} hour={hours[0]} air={air} />
          </div>
        </>
      )}

      <footer>Weather data by <a href="https://open-meteo.com/">Open-Meteo</a></footer>
    </main>
  );
}
