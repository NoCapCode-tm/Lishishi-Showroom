import { useState, useEffect, useRef } from 'react';

const COUNTRIES_API_URL = 'https://countries.dev/countries?fields=name,alpha2Code,flag&sort=name';

function findMatchingCountry(countries, marketParam) {
  if (!marketParam || !Array.isArray(countries)) return null;
  const raw = marketParam.trim().toLowerCase();
  const normalized = raw.replace(/-/g, ' ');
  return (
    countries.find(
      (country) =>
        typeof country?.name === 'string' &&
        typeof country?.alpha2Code === 'string' &&
        (country.name.toLowerCase() === raw ||
          country.name.toLowerCase() === normalized ||
          country.alpha2Code.toLowerCase() === raw)
    ) || null
  );
}

/**
 * Fetches the country dropdown list from countries.dev and resolves an optional
 * `?market=` query parameter (ISO alpha-2 code, full name, or slug like `south-korea`).
 */
export function useCountries(marketParam, onMatchCountry) {
  const [countries, setCountries] = useState([]);
  const onMatchRef = useRef(onMatchCountry);
  onMatchRef.current = onMatchCountry;

  useEffect(() => {
    const controller = new AbortController();

    fetch(COUNTRIES_API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setCountries(data);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Country API error:', err);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!marketParam || countries.length === 0) return;
    const matched = findMatchingCountry(countries, marketParam);
    if (matched) {
      onMatchRef.current?.(matched.name);
    }
  }, [countries, marketParam]);

  return countries;
}
