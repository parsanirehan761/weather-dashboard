import { describe, kind } from './weather.js';

const cloud = <path className="i-cloud" d="M7 19h10.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.4 10.1 4.5 4.5 0 0 0 7 19z" />;

export default function Icon({ code, day = 1, size = 28 }) {
  const type = kind(code);
  const orb = day
    ? <circle className="i-sun" cx="12" cy="12" r="5.5" />
    : <path className="i-moon" d="M15.5 5.5a7 7 0 1 0 4 11.5 6 6 0 0 1-4-11.5z" />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={describe(code)}>
      {type === 'clear' && orb}
      {type === 'partly' && <><g transform="translate(5 -3) scale(.85)">{orb}</g>{cloud}</>}
      {type === 'cloud' && cloud}
      {type === 'fog' && <path className="i-line" d="M4 8h16M3 12h15M6 16h15M5 20h12" />}
      {['rain', 'snow', 'storm'].includes(type) && <g transform="translate(0 -3)">{cloud}</g>}
      {type === 'rain' && <path className="i-rain" d="M8 18.5l-1.5 3M13 18.5l-1.5 3M18 18.5l-1.5 3" />}
      {type === 'snow' && <g className="i-snow"><circle cx="8" cy="20" r="1.3" /><circle cx="12.5" cy="22" r="1.3" /><circle cx="17" cy="20" r="1.3" /></g>}
      {type === 'storm' && <path className="i-sun" d="M13 15l-4 5h3l-1 4 5-6h-3l1-3z" />}
    </svg>
  );
}
