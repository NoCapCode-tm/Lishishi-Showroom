import { createContext, useContext, useEffect, useMemo, useCallback, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_LOCALE, LOCALES, LOCALE_MAP } from './locales';
import { getRegionalProfile } from './regionalSeo';
import { translations } from './translations';
import {
  parseLocalizedPath,
  buildPathWithPrefix,
  getCanonicalPrefixForLocaleAndRegion
} from '../utils/routing';

const I18nContext = createContext(null);

function resolveDotPath(obj, path) {
  if (!obj || typeof path !== 'string') return undefined;
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function I18nProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const routeInfo = useMemo(
    () => parseLocalizedPath(location.pathname),
    [location.pathname]
  );

  // Track in-app referring path safely (plus external document.referrer host/path when present)
  const prevPathRef = useRef(location.pathname);
  const [referringPage, setReferringPage] = useState(() => {
    if (typeof document !== 'undefined' && document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        return `${refUrl.origin}${refUrl.pathname}`;
      } catch {
        return '';
      }
    }
    return '';
  });

  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      setReferringPage(prevPathRef.current);
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname]);

  const locale = routeInfo.locale || DEFAULT_LOCALE;
  const localeMeta = LOCALE_MAP.get(locale) || LOCALE_MAP.get(DEFAULT_LOCALE);
  const dir = localeMeta?.dir || 'ltr';

  const regionProfile = useMemo(
    () => getRegionalProfile(routeInfo.regionSlug, locale),
    [routeInfo.regionSlug, locale]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const t = useCallback(
    (key, vars) => {
      const dict = translations[locale] || translations[DEFAULT_LOCALE];
      let value = resolveDotPath(dict, key);
      if (value === undefined) {
        value = resolveDotPath(translations[DEFAULT_LOCALE], key);
      }
      if (value === undefined) return key;

      if (typeof value === 'string' && vars) {
        return value.replace(/\{\{(\w+)\}\}/g, (_, token) =>
          vars[token] !== undefined ? String(vars[token]) : ''
        );
      }
      return value;
    },
    [locale]
  );

  const toLocalizedPath = useCallback(
    (basePath) => buildPathWithPrefix(basePath, routeInfo.prefix),
    [routeInfo.prefix]
  );

  const switchLocale = useCallback(
    (nextLocaleCode, nextRegionSlug) => {
      const targetRegion = nextRegionSlug || routeInfo.regionSlug;
      const prefix = getCanonicalPrefixForLocaleAndRegion(nextLocaleCode, targetRegion);
      const nextPath = buildPathWithPrefix(routeInfo.basePath, prefix);
      navigate(`${nextPath}${location.search}${location.hash}`);
    },
    [navigate, routeInfo.basePath, routeInfo.regionSlug, location.search, location.hash]
  );

  const switchRegionRoute = useCallback(
    (routePrefix) => {
      const cleanPrefix = routePrefix === '/' ? '' : routePrefix;
      const nextPath = buildPathWithPrefix(routeInfo.basePath, cleanPrefix);
      navigate(`${nextPath}${location.search}${location.hash}`);
    },
    [navigate, routeInfo.basePath, location.search, location.hash]
  );

  const value = useMemo(
    () => ({
      locale,
      localeMeta,
      dir,
      locales: LOCALES,
      regionSlug: routeInfo.regionSlug,
      regionProfile,
      prefix: routeInfo.prefix,
      basePath: routeInfo.basePath,
      referringPage,
      t,
      toLocalizedPath,
      switchLocale,
      switchRegionRoute
    }),
    [
      locale,
      localeMeta,
      dir,
      routeInfo.regionSlug,
      regionProfile,
      routeInfo.prefix,
      routeInfo.basePath,
      referringPage,
      t,
      toLocalizedPath,
      switchLocale,
      switchRegionRoute
    ]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
