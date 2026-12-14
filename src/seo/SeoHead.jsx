import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { BASE_DOMAIN, HREFLANG_ALTERNATES, LOCALES } from '../i18n/locales';
import { useI18n } from '../i18n/I18nContext';
import { MEDIA_REGISTRY } from '../data/media';
import availableAssets from '../data/availableAssets.json';
import optimizedAssets from '../data/optimizedAssets.json';
import { buildPathWithPrefix } from '../utils/routing';
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
  buildFaqSchema
} from './schemaBuilders';

export function resolveOgImage(imageKey = 'homeHero') {
  const meta = MEDIA_REGISTRY[imageKey] || MEDIA_REGISTRY.homeHero;
  const opt = optimizedAssets[meta?.stem];
  if (opt?.og) {
    return {
      url: `${BASE_DOMAIN}${opt.og}`,
      alt: meta.alt
    };
  }
  const fileName = availableAssets[meta?.stem];
  if (fileName) {
    return {
      url: `${BASE_DOMAIN}/images/${fileName}`,
      alt: meta.alt
    };
  }
  const fallbackOpt = optimizedAssets[MEDIA_REGISTRY.homeHero.stem];
  if (fallbackOpt?.og) {
    return {
      url: `${BASE_DOMAIN}${fallbackOpt.og}`,
      alt: MEDIA_REGISTRY.homeHero.alt
    };
  }
  const fallbackHero = availableAssets[MEDIA_REGISTRY.homeHero.stem];
  return fallbackHero
    ? {
        url: `${BASE_DOMAIN}/images/${fallbackHero}`,
        alt: MEDIA_REGISTRY.homeHero.alt
      }
    : { url: '', alt: 'Lishishi Showroom' };
}

export function SeoHead({
  title,
  description,
  pageType = 'WebPage',
  sections = [],
  breadcrumbs = [],
  faqs = [],
  extraSchemas = [],
  relatedPaths = [],
  imageKey = 'homeHero',
  ogType = 'website',
  noindex = false
}) {
  const { locale, localeMeta, regionSlug, regionProfile, prefix, basePath } = useI18n();

  useEffect(() => {
    document
      .querySelectorAll(
        'head meta[name="description"]:not([data-rh]), head meta[name="robots"]:not([data-rh])'
      )
      .forEach((node) => node.remove());
  }, []);

  const isRegionalRoute = regionSlug && regionSlug !== 'global';

  const resolvedTitle = isRegionalRoute
    ? basePath === '/'
      ? `${regionProfile.titleSuffix}`
      : `${title.replace(/\s*\|\s*Lishishi Showroom$/i, '')} | ${regionProfile.countryLabel} · Lishishi Showroom`
    : title;

  const resolvedDescription =
    isRegionalRoute && regionProfile.descriptionPrefix
      ? `${regionProfile.descriptionPrefix} ${description}`
      : description;

  const relativeCanonical = buildPathWithPrefix(basePath, prefix);
  const canonicalUrl =
    relativeCanonical === '/'
      ? `${BASE_DOMAIN}/`
      : `${BASE_DOMAIN}${relativeCanonical}`;

  const crumbList =
    breadcrumbs.length > 0
      ? breadcrumbs
      : [{ name: 'Home', url: buildPathWithPrefix('/', prefix) }];

  const ogImage = resolveOgImage(imageKey);
  const relatedLinks = relatedPaths.map((p) => {
    const localized = buildPathWithPrefix(p, prefix);
    return localized === '/' ? `${BASE_DOMAIN}/` : `${BASE_DOMAIN}${localized}`;
  });

  const faqSchema = buildFaqSchema(canonicalUrl, faqs);

  const graph = [
    buildOrganizationSchema(regionProfile),
    buildWebsiteSchema(locale, regionProfile),
    buildBreadcrumbSchema(canonicalUrl, crumbList),
    buildWebPageSchema({
      canonicalUrl,
      title: resolvedTitle,
      description: resolvedDescription,
      locale,
      regionProfile,
      pageType,
      sections,
      primaryImageUrl: ogImage.url,
      primaryImageAlt: ogImage.alt,
      relatedLinks
    }),
    ...(faqSchema ? [faqSchema] : []),
    ...extraSchemas.filter(Boolean)
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  const activeOgLocale = regionProfile?.ogLocale || localeMeta?.ogLocale || 'en_US';
  const alternateOgLocales = LOCALES.map((l) => l.ogLocale).filter(
    (code, idx, arr) => code !== activeOgLocale && arr.indexOf(code) === idx
  );

  return (
    <Helmet>
      <html lang={locale} dir={localeMeta?.dir || 'ltr'} />
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonicalUrl} />

      {HREFLANG_ALTERNATES.map((entry) => {
        const hrefPath = buildPathWithPrefix(basePath, entry.route === '/' ? '' : entry.route);
        const fullHref = hrefPath === '/' ? `${BASE_DOMAIN}/` : `${BASE_DOMAIN}${hrefPath}`;
        return (
          <link
            key={`${entry.hreflang}-${entry.route}`}
            rel="alternate"
            hrefLang={entry.hreflang}
            href={fullHref}
          />
        );
      })}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Lishishi Showroom" />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={activeOgLocale} />
      {alternateOgLocales.map((altLoc) => (
        <meta key={altLoc} property="og:locale:alternate" content={altLoc} />
      ))}
      {ogImage.url && <meta property="og:image" content={ogImage.url} />}
      {ogImage.url && <meta property="og:image:alt" content={ogImage.alt} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      {ogImage.url && <meta name="twitter:image" content={ogImage.url} />}

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
