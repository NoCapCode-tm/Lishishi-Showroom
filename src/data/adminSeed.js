import { BRANDS } from './brands';
import { SERVICES } from './services';
import { APAC_MARKETS } from './apacMarkets';
import { INSIGHTS } from './insights';
import { MEDIA_REGISTRY } from './media';

const BRAND_STATUS_MAP = {
  'maison-viure': { status: 'Published', updatedAt: '18 Jun 2025', updatedIso: '2025-06-18', categoryLabel: 'Luxury Resortwear' },
  'lishishi-cashmere': { status: 'Published', updatedAt: '16 Jun 2025', updatedIso: '2025-06-16', categoryLabel: 'Pure Cashmere' },
  'atelier-noma': { status: 'Draft', updatedAt: '12 Jun 2025', updatedIso: '2025-06-12', categoryLabel: 'Contemporary Tailoring' },
  'studio-oca': { status: 'Published', updatedAt: '08 Jun 2025', updatedIso: '2025-06-08', categoryLabel: 'Evening & Occasion' },
  'ligne-sept': { status: 'Review', updatedAt: '02 Jun 2025', updatedIso: '2025-06-02', categoryLabel: 'Modern Essentials' }
};

export const INITIAL_BRANDS = BRANDS.map((brand) => {
  const override = BRAND_STATUS_MAP[brand.slug] || {
    status: 'Published',
    updatedAt: '01 Jun 2025',
    updatedIso: '2025-06-01',
    categoryLabel: 'Luxury Collection'
  };

  return {
    ...brand,
    categoryLabel: override.categoryLabel,
    status: override.status,
    updatedAt: override.updatedAt,
    updatedIso: override.updatedIso
  };
});

export const INITIAL_SERVICES = SERVICES.map((service) => ({
  id: service.id,
  num: service.num,
  serviceName: service.title,
  title: service.title,
  description:
    service.id === 'brand-representation'
      ? 'We become the in-market voice of your brand, protecting its identity while building commercial relevance.'
      : `${service.whatItIs} ${service.howItWorks}`,
  q1: 'What it is',
  a1: service.whatItIs,
  q2: 'How it works',
  a2: service.howItWorks,
  q3: 'The benefit',
  a3: service.theBenefit,
  ctaButton: 'Discuss your brand',
  ctaLink: `/partner-with-us?service=${service.id}`,
  mediaKey:
    service.id === 'brand-representation'
      ? 'homeServiceRepresentation'
      : service.id === 'wholesale-distribution'
      ? 'contactShowroom'
      : 'servicesHero'
}));

const MARKET_CUSTOM_COPY = {
  'south-korea': {
    displayName: 'South Korea',
    status: 'Active market',
    description: 'South Korea is a priority market within the Lishishi Asia-Pacific network.',
    opportunities: 'Department stores · independent boutiques · premium e-commerce',
    featuredBrands: 'Maison Viure · Lishishi Cashmere',
    ctaLabel: 'Discuss this market',
    mediaKey: 'directorySeoul'
  },
  japan: {
    displayName: 'Japan',
    status: 'Active market',
    description: 'Japan represents our deepest heritage retail and multi-brand select shop network.',
    opportunities: 'Select boutiques · Tokyo & Osaka luxury department flags',
    featuredBrands: 'Lishishi Cashmere · Atelier Noma · Ligne Sept',
    ctaLabel: 'Discuss this market',
    mediaKey: 'directoryTokyo'
  },
  china: {
    displayName: 'China',
    status: 'Core market',
    description: 'Mainland China pairs Tier-1 flagship destinations with disciplined luxury buyer curation.',
    opportunities: 'Tier-1 luxury malls · digital flagships · private client salons',
    featuredBrands: 'Lishishi Cashmere · Maison Viure',
    ctaLabel: 'Discuss this market',
    mediaKey: 'directoryShanghai'
  },
  'hong-kong': {
    displayName: 'Hong Kong',
    status: 'Core hub',
    description: 'Hong Kong acts as a strategic gateway connecting international houses with Asian department groups.',
    opportunities: 'Luxury retail · private client salons · regional buying offices',
    featuredBrands: 'Maison Viure · Ligne Sept · Studio Oca',
    ctaLabel: 'Discuss this market',
    mediaKey: 'contactShowroom'
  },
  taiwan: {
    displayName: 'Taiwan',
    status: 'Priority market',
    description: 'Taiwan delivers loyal multi-season private client followings across boutique doors.',
    opportunities: 'Independent boutiques · Taipei luxury retail spaces',
    featuredBrands: 'Atelier Noma · Ligne Sept',
    ctaLabel: 'Discuss this market',
    mediaKey: 'brandStudioOcaCard'
  },
  indonesia: {
    displayName: 'Indonesia',
    status: 'Emerging priority',
    description: 'Indonesia focuses on resort capsules in Bali and curated luxury collectives in Jakarta.',
    opportunities: 'Jakarta boutiques · Bali resort salons',
    featuredBrands: 'Maison Viure',
    ctaLabel: 'Discuss this market',
    mediaKey: 'brandMaisonViureGrid'
  },
  singapore: {
    displayName: 'Singapore',
    status: 'Regional connector',
    description: 'Singapore bridges Southeast Asian retail leadership with resort and eveningwear placement.',
    opportunities: 'Flagships · luxury concept stores · Orchard & Marina Bay edits',
    featuredBrands: 'Maison Viure · Studio Oca',
    ctaLabel: 'Discuss this market',
    mediaKey: 'brandMaisonViureStory1'
  },
  india: {
    displayName: 'India',
    status: 'Rising luxury market',
    description: 'India opens multi-brand luxury destination partnerships in Mumbai and New Delhi.',
    opportunities: 'Mumbai & Delhi concept destinations · private trunk shows',
    featuredBrands: 'Maison Viure · Ligne Sept',
    ctaLabel: 'Discuss this market',
    mediaKey: 'brandLigneSeptCard'
  },
  australia: {
    displayName: 'Australia',
    status: 'Established market',
    description: 'Australia offers mature counter-seasonal capsule adoption led by Sydney and Melbourne doors.',
    opportunities: 'Independent boutiques · luxury e-tail · seasonal previews',
    featuredBrands: 'Maison Viure · Atelier Noma',
    ctaLabel: 'Discuss this market',
    mediaKey: 'homeSlideMaisonViure'
  },
  'new-zealand': {
    displayName: 'New Zealand',
    status: 'Boutique market',
    description: 'New Zealand concentrates on select luxury stockists in Auckland and Wellington.',
    opportunities: 'Auckland & Wellington independents',
    featuredBrands: 'Lishishi Cashmere · Atelier Noma',
    ctaLabel: 'Discuss this market',
    mediaKey: 'homeSlideLishishiCashmere'
  }
};

export const INITIAL_MARKETS = APAC_MARKETS.map((m) => {
  const custom = MARKET_CUSTOM_COPY[m.id] || {};
  return {
    id: m.id,
    name: custom.displayName || m.name,
    status: custom.status || m.status,
    regionGroup: m.regionGroup,
    keyCities: m.keyCities,
    description:
      custom.description ||
      `${m.name} is an active strategic territory within the Lishishi Asia-Pacific network.`,
    opportunities: custom.opportunities || m.opportunities,
    featuredBrands: custom.featuredBrands || 'Maison Viure · Lishishi Cashmere',
    ctaLabel: custom.ctaLabel || 'Discuss this market',
    mediaKey: custom.mediaKey || 'contactShowroom'
  };
}).concat([
  {
    id: 'macao',
    name: 'Macao',
    status: 'Priority market',
    regionGroup: 'north-asia',
    keyCities: 'Cotai · Peninsula',
    description: 'Macao serves ultra-luxury resort retail properties and VIP private client suites.',
    opportunities: 'Integrated luxury resort arcades · VIP client salons',
    featuredBrands: 'Maison Viure · Ligne Sept',
    ctaLabel: 'Discuss this market',
    mediaKey: 'brandMaisonViureHero'
  }
]);

export const INITIAL_NEWSLETTERS = [
  {
    id: 'apac-luxury-brief-08',
    edition: 'APAC Luxury Brief · Issue 08',
    issueNumber: '08',
    category: 'Monthly Brief',
    status: 'Draft',
    publishDate: '12 Jun 2025',
    publishIso: '2025-06-12',
    subjectLine: 'Seoul & Singapore Q3 Buyer Shift: Quiet Tactility Leads Sell-Through',
    preheader:
      'Inside seasonal reorder velocity across North and Southeast Asia, plus Resort 2026 showroom appointments.',
    leadEssay:
      INSIGHTS[0]?.leadQuote ||
      'Across Asia-Pacific, luxury is being redefined by customers who combine global awareness with increasingly specific local expectations.',
    bodyParagraphs: [
      ...(INSIGHTS[0]?.sections?.[0]?.paragraphs || []),
      'Ahead of our Autumn showroom calendar in Seoul and Tokyo, buying teams are concentrating budgets on fewer, higher-conviction houses with clear material provenance and calibrated APAC sizing.'
    ],
    featuredHighlight: INSIGHTS[0]?.pullQuote || 'The winning brands will be those that listen before they scale.',
    mediaKey: 'contactShowroom'
  },
  {
    id: 'the-retail-edit-07',
    edition: 'The Retail Edit · Issue 07',
    issueNumber: '07',
    category: 'Retail Brief',
    status: 'Published',
    publishDate: '15 May 2025',
    publishIso: '2025-05-15',
    subjectLine: 'Secondary Luxury Capitals & Selective Door Strategy Across APAC',
    preheader:
      'How Busan, Osaka, Chengdu and Melbourne boutiques drive resilient full-price sell-through.',
    leadEssay:
      INSIGHTS[1]?.leadQuote ||
      'Regional luxury demand is no longer confined to flagship avenues in Seoul, Tokyo or Shanghai.',
    bodyParagraphs: INSIGHTS[1]?.sections?.[0]?.paragraphs || [],
    featuredHighlight:
      INSIGHTS[1]?.pullQuote ||
      'Independent labels thrive when they respect the cultural texture of each city.',
    mediaKey: 'brandLishishiCashmereCard'
  },
  {
    id: 'material-dispatch-06',
    edition: 'Material Dispatch · Issue 06',
    issueNumber: '06',
    category: 'Material Brief',
    status: 'Published',
    publishDate: '24 Apr 2025',
    publishIso: '2025-04-24',
    subjectLine: 'Traceable Highland Fleece & Breathable Resort Silks for SS26',
    preheader:
      'Grading benchmarks from Inner Mongolia to Biella spinning mills and Southeast Asian humid-climate tailoring.',
    leadEssay:
      INSIGHTS[4]?.leadQuote ||
      'True cashmere longevity is decided at combing season on the steppe—long before the fiber touches a frame.',
    bodyParagraphs: INSIGHTS[4]?.sections?.[0]?.paragraphs || [],
    featuredHighlight:
      INSIGHTS[4]?.pullQuote ||
      'Compare micron fineness alongside staple length and twist density.',
    mediaKey: 'brandMaisonViureStory1'
  }
];

export const INITIAL_FORMS = [
  {
    id: 'partner-with-us',
    name: 'Partner With Us',
    status: 'Active',
    submissionsCount: 42,
    route: '/partner-with-us',
    successMessage: 'Thank you. Our team will review your application and be in touch shortly.',
    fields: [
      { id: 'f-brand-name', label: 'Brand Name', type: 'Short text', required: true, placeholder: 'Maison / Label name', options: [] },
      { id: 'f-website', label: 'Website', type: 'Short text', required: true, placeholder: 'https://yourbrand.com', options: [] },
      {
        id: 'f-country',
        label: 'Country',
        type: 'Dropdown',
        required: true,
        placeholder: 'Select Country',
        options: ['France', 'Italy', 'Belgium', 'United Kingdom', 'United States', 'South Korea', 'Japan']
      },
      {
        id: 'f-category',
        label: 'Category',
        type: 'Dropdown',
        required: true,
        placeholder: 'Select Category',
        options: SERVICES.map((s) => s.title)
      },
      { id: 'f-contact-person', label: 'Contact Person', type: 'Short text', required: true, placeholder: 'Full name & role', options: [] },
      { id: 'f-email', label: 'Email', type: 'Short text', required: true, placeholder: 'name@company.com', options: [] },
      { id: 'f-current-markets', label: 'Current Markets', type: 'Short text', required: false, placeholder: 'Europe, North America, APAC...', options: [] },
      { id: 'f-expansion-goals', label: 'Expansion Goals', type: 'Short text', required: false, placeholder: 'South Korea, Japan, Singapore...', options: [] },
      { id: 'f-message', label: 'Message', type: 'Long text', required: false, placeholder: 'Tell us about collection positioning and timing...', options: [] }
    ]
  },
  {
    id: 'retail-partner',
    name: 'Retail Partner',
    status: 'Active',
    submissionsCount: 28,
    route: '/retail-partners',
    successMessage: 'Thank you. Our Seoul showroom team will arrange a private seasonal buying preview.',
    fields: [
      { id: 'r-store-name', label: 'Boutique / Group Name', type: 'Short text', required: true, placeholder: 'Retail entity name', options: [] },
      { id: 'r-city', label: 'City & Market', type: 'Dropdown', required: true, placeholder: 'Select APAC city', options: ['Seoul', 'Tokyo', 'Shanghai', 'Hong Kong', 'Singapore', 'Sydney'] },
      { id: 'r-buyer-name', label: 'Lead Buyer', type: 'Short text', required: true, placeholder: 'Buyer full name', options: [] },
      { id: 'r-email', label: 'Work Email', type: 'Short text', required: true, placeholder: 'buying@retailer.com', options: [] },
      { id: 'r-brands', label: 'Brands of Interest', type: 'Dropdown', required: false, placeholder: 'Select house', options: BRANDS.map((b) => b.name) },
      { id: 'r-season', label: 'Target Buying Window', type: 'Short text', required: false, placeholder: 'SS26 / AW26', options: [] },
      { id: 'r-notes', label: 'Door Profile & Notes', type: 'Long text', required: false, placeholder: 'Store profile and adjacent designers...', options: [] }
    ]
  },
  {
    id: 'collaboration-form',
    name: 'Collaboration Form',
    status: 'Active',
    submissionsCount: 19,
    route: '/collaborate',
    successMessage: 'Thank you for reaching out. Our editorial & partnership desk will follow up soon.',
    fields: [
      { id: 'c-org', label: 'Publication / Creative Partner', type: 'Short text', required: true, placeholder: 'Studio or publication name', options: [] },
      { id: 'c-name', label: 'Contact Name', type: 'Short text', required: true, placeholder: 'Full name', options: [] },
      { id: 'c-email', label: 'Email', type: 'Short text', required: true, placeholder: 'editorial@partner.com', options: [] },
      { id: 'c-scope', label: 'Project Scope', type: 'Dropdown', required: true, placeholder: 'Select scope', options: ['Editorial Feature', 'Showroom Pop-Up', 'Trunk Show', 'VIP Styling Pull'] },
      { id: 'c-city', label: 'Location', type: 'Short text', required: false, placeholder: 'Seoul, Tokyo, Singapore...', options: [] },
      { id: 'c-timeline', label: 'Timeline', type: 'Short text', required: false, placeholder: 'Preferred month / fashion week', options: [] },
      { id: 'c-brief', label: 'Project Brief', type: 'Long text', required: true, placeholder: 'Outline concept, talent, and deliverables...', options: [] }
    ]
  },
  {
    id: 'contact-form',
    name: 'Contact Form',
    status: 'Active',
    submissionsCount: 97,
    route: '/contact',
    successMessage: 'Your message has been received. A Lishishi director will respond within two business days.',
    fields: [
      { id: 'ct-name', label: 'Full Name', type: 'Short text', required: true, placeholder: 'Your name', options: [] },
      { id: 'ct-company', label: 'Company / House', type: 'Short text', required: false, placeholder: 'Organization name', options: [] },
      { id: 'ct-country', label: 'Country', type: 'Dropdown', required: false, placeholder: 'Select Country', options: ['South Korea', 'Japan', 'France', 'Italy', 'United Kingdom', 'Singapore'] },
      { id: 'ct-email', label: 'Email', type: 'Short text', required: true, placeholder: 'name@company.com', options: [] },
      { id: 'ct-nature', label: 'Nature of Inquiry', type: 'Dropdown', required: true, placeholder: 'Select inquiry type', options: ['Brand Representation', 'Retail Buyer Appointment', 'Press & Editorial', 'General Studio Inquiry'] },
      { id: 'ct-phone', label: 'Phone / WhatsApp', type: 'Short text', required: false, placeholder: 'Optional direct line', options: [] },
      { id: 'ct-msg', label: 'Message', type: 'Long text', required: true, placeholder: 'How can our Seoul showroom assist?', options: [] }
    ]
  }
];

export const INITIAL_INQUIRIES = [
  {
    id: 'inq-aurelia-studios',
    company: 'Aurelia Studios',
    initials: 'AU',
    contactName: 'Sofia Marin',
    country: 'Italy',
    marketInterest: 'Italy · APAC',
    source: 'Partner Form',
    sourceUpper: 'PARTNER FORM',
    status: 'New',
    dateLabel: '24 Jun',
    email: 'sofia.marin@example.com',
    message: 'Interested in Japan and South Korea market entry.',
    notes: [],
    activity: [
      { id: 'act-1', text: 'Inquiry received', timestamp: '24 Jun · 09:42' },
      { id: 'act-2', text: 'Assigned to Lishishi Studio', timestamp: '24 Jun · 10:15' }
    ]
  },
  {
    id: 'inq-archive-room',
    company: 'The Archive Room',
    initials: 'TH',
    contactName: 'Amelia Tan',
    country: 'Singapore',
    marketInterest: 'Singapore · APAC',
    source: 'Retail Form',
    sourceUpper: 'RETAIL FORM',
    status: 'Under Review',
    dateLabel: '23 Jun',
    email: 'amelia.tan@archiveroom.sg',
    message: 'Requesting Resort 2026 lookbook access and wholesale sheet for Maison Viure & Atelier Noma.',
    notes: [{ id: 'n-1', author: 'Ashlee Yoon', text: 'Strong Orchard Road adjacent brand mix. Schedule Seoul zoom preview.', time: '23 Jun · 16:40' }],
    activity: [
      { id: 'act-a1', text: 'Inquiry received via Retail Partner', timestamp: '23 Jun · 11:08' },
      { id: 'act-a2', text: 'Status moved to Under Review', timestamp: '23 Jun · 15:10' }
    ]
  },
  {
    id: 'inq-northline-agency',
    company: 'Northline Agency',
    initials: 'NO',
    contactName: 'James Miller',
    country: 'United Kingdom',
    marketInterest: 'UK · Japan · Australia',
    source: 'Collaboration',
    sourceUpper: 'COLLABORATION',
    status: 'Active Discussion',
    dateLabel: '21 Jun',
    email: 'james@northline.co.uk',
    message: 'Exploring joint seasonal pop-up and press showroom collaboration for London & Tokyo buyers.',
    notes: [{ id: 'n-2', author: 'Studio Desk', text: 'Proposed October Tokyo showroom dates.', time: '22 Jun · 10:05' }],
    activity: [
      { id: 'act-n1', text: 'Inquiry received via Collaboration Form', timestamp: '21 Jun · 14:20' },
      { id: 'act-n2', text: 'Discovery call completed', timestamp: '22 Jun · 09:30' }
    ]
  },
  {
    id: 'inq-elan-journal',
    company: 'Élan Journal',
    initials: 'ÉL',
    contactName: 'Margot Lee',
    country: 'South Korea',
    marketInterest: 'Seoul · Regional Print',
    source: 'Contact Form',
    sourceUpper: 'CONTACT FORM',
    status: 'Responded',
    dateLabel: '20 Jun',
    email: 'margot@elanjournal.com',
    message: 'Feature interview request with founder Ashlee Yoon on quiet luxury distribution in Seoul.',
    notes: [],
    activity: [
      { id: 'act-e1', text: 'Inquiry received via Contact Form', timestamp: '20 Jun · 08:50' },
      { id: 'act-e2', text: 'Editorial press kit & portrait assets sent', timestamp: '20 Jun · 17:15' }
    ]
  },
  {
    id: 'inq-serein-cashmere',
    company: 'Serein Cashmere',
    initials: 'SE',
    contactName: 'Chloe Martin',
    country: 'France',
    marketInterest: 'France · China · Korea',
    source: 'Partner Form',
    sourceUpper: 'PARTNER FORM',
    status: 'Converted',
    dateLabel: '18 Jun',
    email: 'chloe.martin@sereincashmere.fr',
    message: 'Seeking exclusive Seoul showroom representation and selective Tier-1 department placement.',
    notes: [{ id: 'n-3', author: 'Ashlee Yoon', text: 'Signed seasonal representation agreement for AW25/SS26.', time: '19 Jun · 14:10' }],
    activity: [
      { id: 'act-s1', text: 'Application submitted via Partner With Us', timestamp: '18 Jun · 12:04' },
      { id: 'act-s2', text: 'Agreement executed — Converted Partner', timestamp: '19 Jun · 14:12' }
    ]
  }
];

export const INITIAL_ACTIVITY = [
  {
    id: 'ra-1',
    title: 'Maison Viure updated',
    detail: 'Brand description and APAC presence',
    time: '12 min',
    to: '/admin/brands/maison-viure'
  },
  {
    id: 'ra-2',
    title: 'New insight published',
    detail: 'The New Luxury Customer Across APAC',
    time: '1 hr',
    to: '/admin/newsletters/the-retail-edit-07'
  },
  {
    id: 'ra-3',
    title: 'Partner inquiry received',
    detail: 'Aurelia Studios · Copenhagen',
    time: '3 hr',
    to: '/admin/inquiries/inq-aurelia-studios'
  },
  {
    id: 'ra-4',
    title: 'Singapore market edited',
    detail: 'Retail opportunities updated',
    time: 'Yesterday',
    to: '/admin/markets/singapore'
  },
  {
    id: 'ra-5',
    title: 'Luxury Brief saved',
    detail: 'Issue 08 · Draft',
    time: 'Yesterday',
    to: '/admin/newsletters/apac-luxury-brief-08'
  }
];

// Baseline counters for executive KPI parity with studio records
export const OVERVIEW_BASELINES = {
  publishedInsights: 24,
  scheduledInsights: 3,
  newsletterCountBaseline: 8,
  newInquiriesBaselineOffset: 11, // + 1 visible 'New' item = 12 in overview/inquiries badge
  underReviewOffset: 7,
  respondedOffset: 20,
  activeDiscussionOffset: 5,
  convertedOffset: 3,
  totalSubmissionsOffset: 181
};

export const MEDIA_LIBRARY_OPTIONS = Object.entries(MEDIA_REGISTRY).map(([key, meta]) => ({
  key,
  stem: meta.stem,
  alt: meta.alt,
  designRef: meta.designRef
}));
