import { useEffect, useState } from 'react';
import { searchCities } from './api.js';

export default function Search({ onPick }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [active, setActive] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    setResults([]);
    setNote('');
    const text = query.trim();
    if (text.length < 2) return;
    const controller = new AbortController();
    const id = setTimeout(async () => {
      try {
        const found = await searchCities(text, controller.signal);
        setResults(found);
        setActive(0);
        if (!found.length) setNote('No city found. Check the spelling.');
      } catch {
        if (!controller.signal.aborted) setNote('Search failed. Check your connection.');
      }
    }, 300);
    return () => { clearTimeout(id); controller.abort(); };
  }, [query]);

  function pick(r) {
    onPick({
      name: r.name,
      region: [r.admin1, r.country].filter(Boolean).join(', '),
      latitude: r.latitude,
      longitude: r.longitude,
    });
    setQuery('');
  }

  function locate() {
    if (!navigator.geolocation) return setNote('This browser cannot share a location.');
    setNote('Finding you…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setNote('');
        onPick({ name: 'Your location', region: '', latitude: coords.latitude, longitude: coords.longitude });
      },
      () => setNote('Location is blocked. Allow it in your browser or search a city.'),
      { timeout: 10000 },
    );
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && results[active]) pick(results[active]);
    if (e.key === 'Escape') setQuery('');
  }

  return (
    <div className="search">
      <input
        type="search"
        aria-label="Search for a city"
        placeholder="Search city"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <button type="button" onClick={locate}>Use my location</button>
      {(results.length > 0 || note) && (
        <ul className="results">
          {results.map((r, i) => (
            <li key={r.id}>
              <button type="button" className={i === active ? 'active' : ''} onClick={() => pick(r)}>
                <b>{r.name}</b> <span>{[r.admin1, r.country].filter(Boolean).join(', ')}</span>
              </button>
            </li>
          ))}
          {note && <li className="note" role="status">{note}</li>}
        </ul>
      )}
    </div>
  );
}
