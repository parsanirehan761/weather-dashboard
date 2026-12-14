import { useCallback, useEffect, useState } from 'react';
import { fetchAir, fetchForecast } from './api.js';

const REFRESH_MS = 5 * 60 * 1000;

export function useWeather(place) {
  const [state, setState] = useState({ data: null, air: null, error: null, loading: true, at: null });
  const [tick, setTick] = useState(0);
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const key = `${place.latitude},${place.longitude}`;
    // Keep old numbers while refreshing the same place, never while switching places.
    setState((s) => (s.key === key ? { ...s, loading: true } : { key, data: null, air: null, error: null, loading: true, at: null }));

    Promise.all([
      fetchForecast(place, controller.signal),
      fetchAir(place, controller.signal).catch(() => null), // air quality is optional
    ])
      .then(([data, air]) => setState({ key, data, air, error: null, loading: false, at: Date.now() }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState((s) => ({ ...s, loading: false, error: err.message }));
      });

    return () => controller.abort();
  }, [place, tick]);

  useEffect(() => {
    const id = setInterval(refresh, REFRESH_MS);
    const onVisible = () => document.visibilityState === 'visible' && refresh();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', refresh);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', refresh);
    };
  }, [refresh]);

  return { ...state, refresh };
}

export function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}
