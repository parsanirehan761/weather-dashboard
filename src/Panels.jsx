import { aqiLabel, clock, compass, describe, toUnit, weekday } from './weather.js';
import Icon from './Icon.jsx';

export function Week({ daily, unit, now }) {
  const lows = daily.temperature_2m_min.map((t) => toUnit(t, unit));
  const highs = daily.temperature_2m_max.map((t) => toUnit(t, unit));
  const min = Math.min(...lows), span = Math.max(...highs) - min || 1;
  return (
    <section className="panel week">
      <h2>7-day forecast</h2>
      <ol>
        {daily.time.map((date, i) => (
          <li key={date}>
            <span className="day">{i === 0 ? 'Today' : weekday(date)}</span>
            <Icon code={daily.weather_code[i]} />
            <span className="rain" title={describe(daily.weather_code[i])}>{daily.precipitation_probability_max[i] ?? 0}%</span>
            <span className="lo">{lows[i]}°</span>
            <span className="track">
              <span className="fill" style={{ left: `${((lows[i] - min) / span) * 100}%`, right: `${100 - ((highs[i] - min) / span) * 100}%` }} />
              {i === 0 && <span className="now-mark" style={{ left: `${Math.min(100, Math.max(0, ((now - min) / span) * 100))}%` }} />}
            </span>
            <span className="hi">{highs[i]}°</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Details({ current, daily, hour, air }) {
  const aqi = air?.current?.us_aqi;
  const [label, color] = aqi == null ? ['Not available', '#8a97a8'] : aqiLabel(aqi);
  return (
    <section className="panel details">
      <h2>Right now</h2>
      <div className="wind">
        <svg viewBox="0 0 100 100" width="96" height="96" aria-hidden="true">
          <circle cx="50" cy="50" r="46" />
          <text x="50" y="17">N</text>
          {/* direction is where the wind comes from, so the arrow points downwind */}
          <path transform={`rotate(${current.wind_direction_10m + 180} 50 50)`} d="M50 22 62 62 50 54 38 62Z" />
        </svg>
        <div>
          <p className="big">{Math.round(current.wind_speed_10m)} <small>km/h wind</small></p>
          <p>From the {compass(current.wind_direction_10m)}, gusts {Math.round(current.wind_gusts_10m)} km/h</p>
        </div>
      </div>
      <div className="air">
        <p className="big">{aqi ?? '–'} <small>air quality (US AQI)</small></p>
        <div className="scale"><span style={{ width: `${Math.min(100, ((aqi ?? 0) / 300) * 100)}%`, background: color }} /></div>
        <p>{label}{air?.current?.pm2_5 != null && `. PM2.5 ${Math.round(air.current.pm2_5)} µg/m³`}</p>
      </div>
      <dl>
        <div><dt>Humidity</dt><dd>{current.relative_humidity_2m}%</dd></div>
        <div><dt>Pressure</dt><dd>{Math.round(current.pressure_msl)} hPa</dd></div>
        <div><dt>UV index</dt><dd>{hour.uv == null ? '–' : Math.round(hour.uv)}</dd></div>
        <div><dt>Visibility</dt><dd>{hour.visibility == null ? '–' : `${(hour.visibility / 1000).toFixed(1)} km`}</dd></div>
        <div><dt>Sunrise</dt><dd>{clock(daily.sunrise[0])}</dd></div>
        <div><dt>Sunset</dt><dd>{clock(daily.sunset[0])}</dd></div>
      </dl>
    </section>
  );
}
