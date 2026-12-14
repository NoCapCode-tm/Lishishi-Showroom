import { LOCALIZED_INSIGHTS } from './localized/insights.i18n.js';

export const INSIGHTS = [
  {
    slug: 'new-luxury-customer-apac',
    category: 'MARKET REPORTS',
    categoryLabel: 'FASHION MARKET REPORT',
    date: '18.03.25',
    isoDate: '2025-03-18',
    title: 'The New Luxury Customer Across APAC',
    excerpt:
      'How a new generation is reshaping discovery, value and loyalty across priority markets.',
    mediaKey: 'brandAtelierNomaCard',
    featured: true,
    leadQuote:
      'Across Asia-Pacific, luxury is being redefined by customers who combine global awareness with increasingly specific local expectations.',
    sections: [
      {
        heading: 'Relevance over reach',
        paragraphs: [
          'Today’s most effective market strategies begin with cultural precision. Distribution alone does not create desirability; brands need trusted local context, a coherent edit and the right retail environment.',
          'While the region shares an appetite for discovery, every market moves differently. Tokyo rewards exacting product narratives. Seoul accelerates image and cultural energy. Singapore functions as a regional connector, while emerging Southeast Asian markets invite a more intimate route to growth.'
        ]
      }
    ],
    pullQuote:
      '“The opportunity is significant, but the winning brands will be those that listen before they scale.”',
    closingSection: {
      heading: 'A considered path forward',
      paragraphs: [
        'Phased entry, close buyer dialogue and patient brand-building remain central. The result is not simply market access, but long-term relevance.'
      ]
    }
  },
  {
    slug: 'luxury-retail-beyond-capital-cities',
    category: 'RETAIL TRENDS',
    categoryLabel: 'APAC RETAIL TRENDS',
    date: '04.03.25',
    isoDate: '2025-03-04',
    title: 'Luxury Retail Beyond the Capital Cities',
    excerpt:
      'Secondary cities are creating new, highly localised opportunities for independent labels.',
    mediaKey: 'contactShowroom',
    featured: false,
    leadQuote:
      'Regional luxury demand is no longer confined to flagship avenues in Seoul, Tokyo or Shanghai.',
    sections: [
      {
        heading: 'Localized discovery as competitive advantage',
        paragraphs: [
          'From Busan and Osaka to Chengdu and Melbourne, discerning shoppers increasingly seek curated independent boutiques rooted in their own city’s architectural and cultural rhythm.',
          'Showrooms that pair central seasonal buying with selective regional trunk shows unlock higher sell-through and deeper buyer loyalty without diluting flagship scarcity.'
        ]
      }
    ],
    pullQuote:
      '“Independent labels thrive when they respect the cultural texture of each city rather than treating APAC as a monolith.”',
    closingSection: {
      heading: 'Selective door expansion',
      paragraphs: [
        'Measured distribution into top regional concept spaces provides resilient full-price velocity across market cycles.'
      ]
    }
  },
  {
    slug: 'maison-viure-arrives-in-singapore',
    category: 'BRAND LAUNCHES',
    categoryLabel: 'BRAND LAUNCH',
    date: '21.02.25',
    isoDate: '2025-02-21',
    title: 'Maison Viure Arrives in Singapore',
    excerpt:
      'A considered regional debut built through private appointments and editorial storytelling.',
    mediaKey: 'brandMaisonViureStory1',
    featured: false,
    leadQuote:
      'Entering Southeast Asia through Singapore demanded intimacy, architectural light and tactile material dialogue.',
    sections: [
      {
        heading: 'Private appointments before broad visibility',
        paragraphs: [
          'Working alongside leading Singapore luxury buyers and editorial stylists, Lishishi Showroom staged an invitation-only salon highlighting Maison Viure’s French silk organza and coastal evening silhouettes.',
          'Rather than rushing mass placement, the debut focused on two anchor doors and bespoke private client orders, establishing clear desire ahead of wider regional rollout.'
        ]
      }
    ],
    pullQuote:
      '“Scarcity, story and fit precede volume in every successful Southeast Asian debut.”',
    closingSection: {
      heading: 'Looking ahead to Bangkok & Sydney',
      paragraphs: [
        'Following strong initial sell-through, curated seasonal capsules are now expanding across tropical and counter-seasonal Southern Hemisphere partners.'
      ]
    }
  },
  {
    slug: 'discipline-of-selective-wholesale',
    category: 'INDUSTRY',
    categoryLabel: 'INDUSTRY PERSPECTIVE',
    date: '09.02.25',
    isoDate: '2025-02-09',
    title: 'Why Selective Wholesale Outperforms Rapid Licensing',
    excerpt:
      'Protecting brand equity and full-price positioning when entering Asia-Pacific.',
    mediaKey: 'aboutHero',
    featured: false,
    leadQuote:
      'Over-distribution erodes desirability faster in interconnected APAC capitals than anywhere else.',
    sections: [
      {
        heading: 'Assortment discipline across borders',
        paragraphs: [
          'European and North American houses frequently underestimate how quickly APAC buyers benchmark collections globally. Coherent pricing, disciplined door counts and localized capsule edits safeguard brand perception.',
          'A dedicated showroom partnership keeps buy-side communication aligned season after season.'
        ]
      }
    ],
    pullQuote:
      '“Protecting the first ten doors determines the next ten years of regional brand equity.”',
    closingSection: {
      heading: 'Partnership over transaction',
      paragraphs: [
        'Long-term alignment between creative direction and commercial execution remains the true differentiator.'
      ]
    }
  },
  {
    slug: 'lishishi-cashmere-seoul-tokyo-trajectory',
    category: 'GROWTH STORIES',
    categoryLabel: 'GROWTH STORY',
    date: '24.01.25',
    isoDate: '2025-01-24',
    title: 'Heritage Materiality in Seoul and Tokyo',
    excerpt:
      'How traceable Mongolian cashmere and Italian craft found enduring resonance in North Asia.',
    mediaKey: 'brandLishishiCashmereCard',
    featured: false,
    leadQuote:
      'North Asian collectors inspect seam weight, provenance and fiber softness before reading a label.',
    sections: [
      {
        heading: 'Craft literacy among North Asian buyers',
        paragraphs: [
          'Through quiet trunk presentations and material education sheets translated accurately into Korean and Japanese, Lishishi Cashmere achieved repeat seasonal reorders across premier doors.',
          'Tactile honesty proved far louder than overt branding.'
        ]
      }
    ],
    pullQuote:
      '“In North Asia, material authenticity is the ultimate status code.”',
    closingSection: {
      heading: 'Building multi-season reorder momentum',
      paragraphs: [
        'Consistent sizing calibration and dependable replenishment cemented long-term shelf presence.'
      ]
    }
  }
];

export function getInsightBySlug(slug) {
  return INSIGHTS.find((item) => item.slug === slug);
}

export function getLocalizedInsights(locale = 'en') {
  const dict = LOCALIZED_INSIGHTS[locale];
  if (!dict) return INSIGHTS;
  return INSIGHTS.map((item) => (dict[item.slug] ? { ...item, ...dict[item.slug] } : item));
}

export function getLocalizedInsightBySlug(slug, locale = 'en') {
  const base = getInsightBySlug(slug);
  if (!base) return undefined;
  const override = LOCALIZED_INSIGHTS[locale]?.[slug];
  return override ? { ...base, ...override } : base;
}
