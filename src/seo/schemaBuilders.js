import { BASE_DOMAIN } from '../i18n/locales';
import { SERVICES } from '../data/services';
import { BRANDS } from '../data/brands';

export const SOCIAL_URLS = {
  instagram: 'https://www.instagram.com/lishishishowroom/',
  linkedin: 'https://www.linkedin.com/company/lishishi-showroom',
  founderLinkedin: 'https://www.linkedin.com/in/haie-jung-yoon-451798151/'
};

export function buildOrganizationSchema(regionProfile) {
  const areaServed = regionProfile?.areaServed || [
    'South Korea', 'Japan', 'China', 'Hong Kong', 'Taiwan',
    'Singapore', 'Thailand', 'Indonesia', 'Vietnam', 'Philippines',
    'Malaysia', 'Australia', 'New Zealand', 'India'
  ];

  return {
    '@type': 'Organization',
    '@id': `${BASE_DOMAIN}/#organization`,
    name: 'Lishishi Showroom',
    alternateName:
      regionProfile && regionProfile.regionSlug !== 'global'
        ? `Lishishi Showroom · ${regionProfile.countryLabel}`
        : 'LISHISHI SHOWROOM · SEOUL',
    url: BASE_DOMAIN,
    logo: {
      '@type': 'ImageObject',
      url: `${BASE_DOMAIN}/favicon/web-app-manifest-512x512.png`,
      width: 512,
      height: 512
    },
    email: 'ashlee.yoon@lishishishowroom.com',
    telephone: '+82-10-4362-5038',
    founder: {
      '@type': 'Person',
      '@id': `${BASE_DOMAIN}/about/founder#founder`,
      name: 'Ashlee Yoon',
      jobTitle: 'Founder & Director',
      email: 'ashlee.yoon@lishishishowroom.com',
      telephone: '+82-10-4362-5038',
      sameAs: [SOCIAL_URLS.founderLinkedin],
      worksFor: { '@id': `${BASE_DOMAIN}/#organization` }
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'brand representation and wholesale inquiries',
      email: 'ashlee.yoon@lishishishowroom.com',
      telephone: '+82-10-4362-5038',
      areaServed,
      availableLanguage: [
        'English', 'Korean', 'Japanese', 'Chinese', 'Arabic',
        'French', 'German', 'Italian', 'Spanish', 'Indonesian',
        'Thai', 'Vietnamese', 'Dutch', 'Portuguese'
      ]
    },
    description:
      'Independent Seoul-based luxury fashion showroom connecting European and North American fashion houses with premier department stores, concept boutiques, and retail partners across 14 Asia-Pacific markets.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Seoul',
      addressCountry: 'KR'
    },
    areaServed,
    knowsAbout: [
      'Luxury Fashion Wholesale',
      'APAC Market Entry Strategy',
      'Luxury Retail Placement',
      'Fashion Brand Representation',
      'Cross-Cultural Luxury Positioning'
    ],
    sameAs: [SOCIAL_URLS.instagram, SOCIAL_URLS.linkedin]
  };
}

export function buildWebsiteSchema(locale, regionProfile) {
  return {
    '@type': 'WebSite',
    '@id': `${BASE_DOMAIN}/#website`,
    url: BASE_DOMAIN,
    name:
      regionProfile && regionProfile.regionSlug !== 'global'
        ? `${regionProfile.countryLabel} | Lishishi Showroom`
        : 'Lishishi Showroom',
    inLanguage: locale,
    publisher: {
      '@id': `${BASE_DOMAIN}/#organization`
    }
  };
}

export function buildBreadcrumbSchema(canonicalUrl, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE_DOMAIN}${item.url}`
    }))
  };
}

export function buildWebPageSchema({
  canonicalUrl,
  title,
  description,
  locale,
  regionProfile,
  pageType = 'WebPage',
  sections = [],
  primaryImageUrl,
  primaryImageAlt,
  relatedLinks = []
}) {
  return {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: locale,
    primaryImageOfPage: primaryImageUrl
      ? {
          '@type': 'ImageObject',
          url: primaryImageUrl,
          caption: primaryImageAlt || title
        }
      : undefined,
    relatedLink: relatedLinks.length > 0 ? relatedLinks : undefined,
    significantLink: [
      `${BASE_DOMAIN}/services`,
      `${BASE_DOMAIN}/brands`,
      `${BASE_DOMAIN}/apac-network`,
      `${BASE_DOMAIN}/partner-with-us`
    ],
    spatialCoverage: regionProfile
      ? {
          '@type': 'Place',
          name: regionProfile.spatialCoverage
        }
      : undefined,
    audience:
      regionProfile && regionProfile.regionSlug !== 'global'
        ? {
            '@type': 'Audience',
            geographicArea: {
              '@type': 'Place',
              name: regionProfile.countryLabel
            }
          }
        : undefined,
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`
    },
    about: {
      '@id': `${BASE_DOMAIN}/#organization`
    },
    breadcrumb: {
      '@id': `${canonicalUrl}#breadcrumb`
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-speakable="true"]']
    },
    hasPart: sections.map((sec) => ({
      '@type': 'WebPageElement',
      '@id': `${canonicalUrl}#${sec.id}`,
      name: sec.name,
      cssSelector: `#${sec.id}`
    }))
  };
}

export function buildServicesSchema(canonicalUrl, regionProfile) {
  return {
    '@type': 'OfferCatalog',
    '@id': `${canonicalUrl}#services-catalog`,
    name:
      regionProfile && regionProfile.regionSlug !== 'global'
        ? `Lishishi Showroom Services — ${regionProfile.countryLabel}`
        : 'Lishishi Showroom APAC Capabilities',
    itemListElement: SERVICES.map((svc, idx) => ({
      '@type': 'Offer',
      position: idx + 1,
      itemOffered: {
        '@type': 'Service',
        name: svc.title,
        description: `${svc.whatItIs} ${svc.howItWorks} ${svc.theBenefit}`,
        provider: {
          '@id': `${BASE_DOMAIN}/#organization`
        },
        areaServed: regionProfile?.areaServed || 'Asia-Pacific'
      }
    }))
  };
}

export function buildBrandsListSchema(canonicalUrl) {
  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl}#brands-list`,
    name: 'Lishishi Showroom Curated Luxury Portfolio',
    itemListElement: BRANDS.map((brand, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Brand',
        name: brand.name,
        description: brand.cardSummary,
        url: `${BASE_DOMAIN}/brands/${brand.slug}`
      }
    }))
  };
}

export function buildBrandDetailSchema(canonicalUrl, brand, imageUrl) {
  return {
    '@type': 'Brand',
    '@id': `${canonicalUrl}#brand`,
    name: brand.name,
    description: `${brand.storyLead} ${brand.collectionBody}`,
    slogan: brand.heroSubtitle,
    url: canonicalUrl,
    image: imageUrl || undefined
  };
}

export function buildArticleSchema(canonicalUrl, article, locale, imageUrl) {
  return {
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    inLanguage: locale,
    articleSection: article.categoryLabel,
    image: imageUrl || undefined,
    author: {
      '@id': `${BASE_DOMAIN}/#organization`
    },
    publisher: {
      '@id': `${BASE_DOMAIN}/#organization`
    },
    mainEntityOfPage: {
      '@id': `${canonicalUrl}#webpage`
    }
  };
}

export function buildFaqSchema(canonicalUrl, faqs = []) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

export function buildDirectoryListSchema(canonicalUrl, cities = [], toLocalizedPath) {
  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl}#directory-list`,
    name: 'APAC & Dubai Luxury Boutique & Department Store Directory',
    itemListElement: cities.map((city, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Guide',
        name: city.heroTitle,
        description: city.summary,
        url: `${BASE_DOMAIN}${toLocalizedPath ? toLocalizedPath(`/directory/${city.slug}`) : `/directory/${city.slug}`}`
      }
    }))
  };
}

export function buildCityGuideSchema(canonicalUrl, guide, locale, imageUrl) {
  return {
    '@type': 'Article',
    '@id': `${canonicalUrl}#city-guide`,
    headline: guide.heroTitle,
    description: guide.summary,
    inLanguage: locale,
    articleSection: 'Luxury Retail Directory',
    image: imageUrl || undefined,
    about: {
      '@type': 'City',
      name: guide.city,
      containedInPlace: {
        '@type': 'Country',
        name: guide.country
      }
    },
    author: { '@id': `${BASE_DOMAIN}/#organization` },
    publisher: { '@id': `${BASE_DOMAIN}/#organization` },
    mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
  };
}

export function buildFashionWeeksSchema(canonicalUrl, weeks = []) {
  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl}#fashion-weeks-list`,
    name: 'Global Fashion Week & Showroom Buyer Calendars',
    itemListElement: weeks.map((fw, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'CreativeWork',
        name: fw.name,
        description: `${fw.awWindow} (AW) / ${fw.ssWindow} (SS). ${fw.showroomFocus}`,
        locationCreated: {
          '@type': 'City',
          name: fw.city
        }
      }
    }))
  };
}
