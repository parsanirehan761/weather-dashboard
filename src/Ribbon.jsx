import { useState } from 'react';
import { clock, describe, toUnit } from './weather.js';
import Icon from './Icon.jsx';

const W = 960, H = 250, TOP = 36, BOTTOM = 172, BASE = 236;

// 24 hours on one strip: night shading, temperature line, rain-chance bars.
export default function Ribbon({ hours, unit }) {
  const [active, setActive] = useState(0);
  const step = W / hours.length;
  const temps = hours.map((h) => toUnit(h.temp, unit));
  const min = Math.min(...temps), max = Math.max(...temps);
  const x = (i) => i * step + step / 2;
  const y = (t) => BOTTOM - ((t - min) / (max - min || 1)) * (BOTTOM - TOP);
  const line = temps.map((t, i) => `${i ? 'L' : 'M'}${x(i)},${y(t)}`).join(' ');
  const h = hours[active] ?? hours[0];
  const i = hours.indexOf(h);

  return (
    <section className="panel ribbon" aria-labelledby="ribbon-title">
      <header>
        <h2 id="ribbon-title">Next 24 hours</h2>
        <p className="readout" aria-live="polite">
          <Icon code={h.code} day={h.isDay} size={24} />
          {active === 0 ? 'Now' : clock(h.time)}, {temps[i]}°{unit}, {describe(h.code).toLowerCase()}, {h.rain}% chance of rain
        </p>
      </header>
      <div className="scroll">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Temperature between ${min} and ${max} degrees over the next 24 hours`}>
          {hours.map((hr, n) => !hr.isDay && <rect key={hr.time} className="night" x={n * step} y="0" width={step + 0.5} height={BASE} />)}
          <rect className="cursor" x={i * step} y="0" width={step} height={BASE} />
          {hours.map((hr, n) => (
            <rect key={hr.time} className="bar" x={x(n) - 8} width="16" y={BASE - hr.rain * 0.45} height={hr.rain * 0.45} rx="3" />
          ))}
          <path className="temp-line" d={line} />
          <circle className="dot" cx={x(i)} cy={y(temps[i])} r="6" />
          {temps.map((t, n) => n % 3 === 0 && <text key={n} className="t-label" x={x(n)} y={y(t) - 14}>{t}°</text>)}
          {hours.map((hr, n) => n % 3 === 0 && <text key={hr.time} className="h-label" x={x(n)} y={H - 2}>{n === 0 ? 'Now' : clock(hr.time)}</text>)}
          {hours.map((hr, n) => (
            <rect key={hr.time} className="hit" x={n * step} y="0" width={step} height={H}
              onPointerEnter={() => setActive(n)} onClick={() => setActive(n)} />
          ))}
        </svg>
      </div>
      <input type="range" min="0" max={hours.length - 1} value={i} aria-label="Choose an hour"
        onChange={(e) => {
          const n = Number(e.target.value);
          setActive(n);
          // On narrow screens the chart scrolls, so keep the chosen hour in view.
          const box = e.target.parentElement.querySelector('.scroll');
          box.scrollLeft = ((n + 0.5) / hours.length) * box.scrollWidth - box.clientWidth / 2;
        }} />
      <p className="key"><span className="k-temp" />Temperature <span className="k-rain" />Rain chance <span className="k-night" />Night</p>
    </section>
  );
}
