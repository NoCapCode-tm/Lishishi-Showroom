import {
  DEFAULT_LOCALE,
  REGION_ROUTES,
  ROUTE_PREFIX_MAP,
  LOCALE_CODE_SET
} from '../i18n/locales';

export const BASE_PAGE_PATHS = [
  '/',
  '/about',
  '/services',
  '/brands',
  '/apac-network',
  '/insights',
  '/directory',
  // '/fashion-weeks', // temporarily hidden — uncomment to re-enable
  '/partner-with-us',
  '/contact',
  '/retail-partners',
  '/collaborate'
];

/**
 * Resolves incoming pathname into { locale, regionSlug, prefix, basePath }.
 * Supports:
 * - Global / Unmatched: / and /about
 * - Single-language market: /us, /kr, /eu, /apac, /uk, /ae, /ch, /be
 * - Bilingual/multilingual market: /ae/ar, /hk/en, /sg/zh, /be/nl, /ch/fr, /ch/it
 */
export function parseLocalizedPath(pathname) {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const segments = cleanPath.split('/').filter(Boolean);

  if (segments.length === 0) {
    return {
      locale: DEFAULT_LOCALE,
      regionSlug: 'global',
      prefix: '',
      basePath: '/'
    };
  }

  const first = segments[0].toLowerCase();
  const second = segments[1] ? segments[1].toLowerCase() : '';

  // Match two-segment bilingual route: /{country}/{lang}
  if (segments.length >= 2) {
    const twoSegKey = `${first}/${second}`;
    const twoSegEntry = ROUTE_PREFIX_MAP.get(twoSegKey);
    if (twoSegEntry) {
      const rest = segments.slice(2).join('/');
      return {
        locale: twoSegEntry.locale,
        regionSlug: twoSegEntry.country,
        prefix: twoSegEntry.route,
        basePath: rest ? `/${rest}` : '/'
      };
    }
  }

  // Match single-segment country or hub route: /{country} | /apac | /eu
  const oneSegEntry = ROUTE_PREFIX_MAP.get(first);
  if (oneSegEntry) {
    const rest = segments.slice(1).join('/');
    return {
      locale: oneSegEntry.locale,
      regionSlug: oneSegEntry.country,
      prefix: oneSegEntry.route,
      basePath: rest ? `/${rest}` : '/'
    };
  }

  // Fallback for direct locale slug (e.g. /ko, /ar)
  const matchedLocale = LOCALE_CODE_SET.get(first);
  if (matchedLocale) {
    const rest = segments.slice(1).join('/');
    return {
      locale: matchedLocale,
      regionSlug: 'global',
      prefix: `/${first}`,
      basePath: rest ? `/${rest}` : '/'
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    regionSlug: 'global',
    prefix: '',
    basePath: cleanPath
  };
}

export function buildPathWithPrefix(basePath, prefix = '') {
  const cleanBase = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (!prefix || prefix === '/') {
    return cleanBase;
  }
  const cleanPrefix = prefix.startsWith('/') ? prefix : `/${prefix}`;
  if (cleanBase === '/') {
    return cleanPrefix;
  }
  return `${cleanPrefix}${cleanBase}`;
}

export function getCanonicalPrefixForLocaleAndRegion(locale, regionSlug = 'global') {
  if (regionSlug && regionSlug !== 'global') {
    const exactMatch = REGION_ROUTES.find(
      (r) => r.country === regionSlug && r.locale === locale
    );
    if (exactMatch) return exactMatch.route === '/' ? '' : exactMatch.route;
  }

  const localePrimary = REGION_ROUTES.find(
    (r) => r.locale === locale && r.isPrimaryForLocale
  );
  if (localePrimary) {
    return localePrimary.route === '/' ? '' : localePrimary.route;
  }

  return locale === DEFAULT_LOCALE ? '' : `/${locale.toLowerCase()}`;
}
