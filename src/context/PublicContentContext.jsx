import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { API_URL } from '../../config';
import { getLocalizedBrands } from '../data/brands';
import { SERVICES as STATIC_SERVICES } from '../data/services';
import { APAC_MARKETS as STATIC_MARKETS } from '../data/apacMarkets';
import { getLocalizedInsights } from '../data/insights';
import { INITIAL_FORMS } from '../data/adminSeed';
import { optimizeCloudinaryUrl } from '../components/admin/AdminMedia';

const PublicContentContext = createContext(null);

function normalizeSlug(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function mergeMarkets(staticMarkets, dbLocations) {
  if (!Array.isArray(dbLocations) || dbLocations.length === 0) {
    return staticMarkets;
  }

  return dbLocations.map((loc) => {
    const slug = normalizeSlug(loc.country);
    const matchedStatic =
      staticMarkets.find(
        (m) => m.id === slug || m.name.toLowerCase() === String(loc.country || '').toLowerCase()
      ) || null;

    return {
      id: matchedStatic?.id || slug || String(loc._id),
      name: loc.country,
      regionGroup: matchedStatic?.regionGroup || 'apac',
      routePrefix: matchedStatic?.routePrefix || '/apac-network',
      status: loc.market_status || matchedStatic?.status || 'Active market',
      network: loc.description || loc.partner_network || matchedStatic?.network || 'Established buyer relationships',
      portfolio: loc.featured_brands || loc.portfolio_access || matchedStatic?.portfolio || 'Curated portfolio access',
      opportunities: loc.retail_opportunities || matchedStatic?.opportunities || 'Luxury boutiques & department stores',
      keyCities:
        loc.key_cities ||
        (Array.isArray(loc.state) && loc.state.length > 0 ? loc.state.join(' · ') : matchedStatic?.keyCities || ''),
      ctaLabel: loc.cta_label || 'Discuss this market',
      customSrc: loc.thumbnail ? optimizeCloudinaryUrl(loc.thumbnail, 1440) : '',
      coords: matchedStatic?.coords || { x: 80, y: 45 },
      latLng: matchedStatic?.latLng || { lat: 35.6762, lng: 139.6503 }
    };
  });
}

function normalizeServices(liveServices) {
  if (!Array.isArray(liveServices) || liveServices.length === 0) {
    return STATIC_SERVICES;
  }

  return liveServices.map((svc, idx) => ({
    num: svc.num || String(idx + 1).padStart(2, '0'),
    id: svc.id,
    title: svc.title || svc.serviceName,
    whatItIs: svc.a1 || svc.description || '',
    howItWorks: svc.a2 || '',
    theBenefit: svc.a3 || '',
    ctaLink: svc.ctaLink || `/partner-with-us?service=${encodeURIComponent(svc.id)}`,
    ctaButton: svc.ctaButton || 'Discuss your brand'
  }));
}

export function PublicContentProvider({ children }) {
  const [liveData, setLiveData] = useState(null);

  useEffect(() => {
    let active = true;
    axios
      .get(`${API_URL}/api/v1/admin/public-content`, { timeout: 6000 })
      .then((res) => {
        if (!active) return;
        const payload = res.data?.data;
        if (payload && typeof payload === 'object') {
          setLiveData(payload);
        }
      })
      .catch(() => {
        // Keep static prerendered fallback seamlessly if offline
      });

    return () => {
      active = false;
    };
  }, []);

  const markets = useMemo(
    () => mergeMarkets(STATIC_MARKETS, liveData?.markets),
    [liveData]
  );

  const services = useMemo(
    () => normalizeServices(liveData?.services),
    [liveData]
  );

  const forms = useMemo(
    () => (Array.isArray(liveData?.forms) && liveData.forms.length > 0 ? liveData.forms : INITIAL_FORMS),
    [liveData]
  );

  const getBrands = useCallback(
    (locale = 'en') => {
      const localizedStatic = getLocalizedBrands(locale);
      if (!Array.isArray(liveData?.brands)) {
        return localizedStatic;
      }

      // Live published brands from MongoDB workspace merged with localized base copy
      return liveData.brands.map((b, idx) => {
        const staticMatch = localizedStatic.find((sb) => sb.slug === b.slug);
        if (locale !== 'en' && staticMatch) {
          return {
            ...staticMatch,
            customCardSrc: b.customCardSrc ? optimizeCloudinaryUrl(b.customCardSrc, 1440) : '',
            customHeroSrc: b.customHeroSrc ? optimizeCloudinaryUrl(b.customHeroSrc, 2000) : ''
          };
        }
        return {
          ...staticMatch,
          ...b,
          index: b.index || String(idx + 1).padStart(2, '0'),
          customCardSrc: b.customCardSrc ? optimizeCloudinaryUrl(b.customCardSrc, 1440) : '',
          customHeroSrc: b.customHeroSrc ? optimizeCloudinaryUrl(b.customHeroSrc, 2000) : '',
          storyMediaKeys: b.storyMediaKeys || staticMatch?.storyMediaKeys || ['aboutStudioMain', 'aboutStudioSecondary'],
          relatedSlugs: b.relatedSlugs || staticMatch?.relatedSlugs || []
        };
      });
    },
    [liveData]
  );

  const getBrandBySlug = useCallback(
    (slug, locale = 'en') => getBrands(locale).find((b) => b.slug === slug),
    [getBrands]
  );

  const getInsights = useCallback(
    (locale = 'en') => {
      const staticInsights = getLocalizedInsights(locale);
      if (!Array.isArray(liveData?.newsletters) || liveData.newsletters.length === 0) {
        return staticInsights;
      }

      const publishedBriefs = liveData.newsletters.map((nl) => ({
        slug: nl.id,
        category: 'BRAND LAUNCHES',
        categoryLabel: (nl.category || 'LUXURY BRIEF').toUpperCase(),
        date: nl.publishDate || 'Recent',
        isoDate: nl.publishIso || new Date().toISOString().slice(0, 10),
        title: nl.edition,
        excerpt: nl.preheader || nl.subjectLine || '',
        mediaKey: nl.mediaKey || 'contactShowroom',
        customSrc: nl.customSrc ? optimizeCloudinaryUrl(nl.customSrc, 1440) : '',
        leadQuote: nl.leadEssay || nl.subjectLine || '',
        sections: [
          {
            heading: nl.subjectLine || nl.edition,
            paragraphs: Array.isArray(nl.bodyParagraphs) ? nl.bodyParagraphs.filter(Boolean) : []
          }
        ],
        pullQuote: nl.featuredHighlight || '',
        closingSection: null
      }));

      // Prepend newly published briefs that don't duplicate static slugs
      const existingSlugs = new Set(staticInsights.map((i) => i.slug));
      const newOnes = publishedBriefs.filter((p) => !existingSlugs.has(p.slug));
      return [...newOnes, ...staticInsights];
    },
    [liveData]
  );

  const getInsightBySlug = useCallback(
    (slug, locale = 'en') => getInsights(locale).find((item) => item.slug === slug),
    [getInsights]
  );

  const getFormConfig = useCallback(
    (formId) => forms.find((f) => f.id === formId) || null,
    [forms]
  );

  const resolveServiceCategoryLive = useCallback(
    (serviceParam) => {
      if (!serviceParam || typeof serviceParam !== 'string') return '';
      const normalized = serviceParam.trim().toLowerCase();
      if (!normalized) return '';
      const matched = services.find(
        (svc) =>
          svc.id?.toLowerCase() === normalized ||
          svc.title?.toLowerCase() === normalized ||
          svc.num?.toLowerCase() === normalized
      );
      return matched ? matched.title : '';
    },
    [services]
  );

  const value = useMemo(
    () => ({
      markets,
      services,
      forms,
      getBrands,
      getBrandBySlug,
      getInsights,
      getInsightBySlug,
      getFormConfig,
      resolveServiceCategory: resolveServiceCategoryLive
    }),
    [
      markets,
      services,
      forms,
      getBrands,
      getBrandBySlug,
      getInsights,
      getInsightBySlug,
      getFormConfig,
      resolveServiceCategoryLive
    ]
  );

  return (
    <PublicContentContext.Provider value={value}>
      {children}
    </PublicContentContext.Provider>
  );
}

export function usePublicContent() {
  return useContext(PublicContentContext);
}
