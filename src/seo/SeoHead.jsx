import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { BASE_DOMAIN, REGION_ROUTES } from '../i18n/locales';
import { useI18n } from '../i18n/I18nContext';
import { buildPathWithPrefix } from '../utils/routing';
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
  buildFaqSchema
} from './schemaBuilders';

export function SeoHead({
  title,
  description,
  pageType = 'WebPage',
  sections = [],
  breadcrumbs = [],
  faqs = [],
  extraSchemas = [],
  ogType = 'website',
  noindex = false
}) {
  const { locale, localeMeta, prefix, basePath } = useI18n();

  useEffect(() => {
    document
      .querySelectorAll(
        'head meta[name="description"]:not([data-rh]), head meta[name="robots"]:not([data-rh])'
      )
      .forEach((node) => node.remove());
  }, []);

  const relativeCanonical = buildPathWithPrefix(basePath, prefix);
  const canonicalUrl =
    relativeCanonical === '/'
      ? `${BASE_DOMAIN}/`
      : `${BASE_DOMAIN}${relativeCanonical}`;

  const crumbList =
    breadcrumbs.length > 0
      ? breadcrumbs
      : [{ name: 'Home', url: buildPathWithPrefix('/', prefix) }];

  const faqSchema = buildFaqSchema(canonicalUrl, faqs);

  const graph = [
    buildOrganizationSchema(),
    buildWebsiteSchema(locale),
    buildBreadcrumbSchema(canonicalUrl, crumbList),
    buildWebPageSchema({
      canonicalUrl,
      title,
      description,
      locale,
      pageType,
      sections
    }),
    ...(faqSchema ? [faqSchema] : []),
    ...extraSchemas.filter(Boolean)
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  return (
    <Helmet>
      <html lang={locale} dir={localeMeta?.dir || 'ltr'} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonicalUrl} />

      {REGION_ROUTES.map((entry) => {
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
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={localeMeta?.ogLocale || 'en_US'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
