import { BRANDS } from './brands';
import { SERVICES } from './services';
import { APAC_MARKETS } from './apacMarkets';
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

export const INITIAL_MARKETS = APAC_MARKETS.map((m) => ({
  id: m.id,
  name: m.name,
  status: m.status,
  regionGroup: m.regionGroup,
  keyCities: m.keyCities,
  description: `${m.name} is an active strategic territory within the Lishishi Asia-Pacific network.`,
  opportunities: m.opportunities,
  featuredBrands: 'Maison Viure · Lishishi Cashmere',
  ctaLabel: 'Discuss this market',
  mediaKey: 'contactShowroom'
}));

export const INITIAL_NEWSLETTERS = [];

export const INITIAL_FORMS = [
  {
    id: 'partner-with-us',
    name: 'Partner With Us',
    status: 'Active',
    submissionsCount: 0,
    route: '/partner-with-us',
    successMessage:
      'Thank you. Our team will review your application and connect within 24–48 hours (maximum SLA 7–14 working days).',
    fields: [
      { id: 'f-brand-name', key: 'brandName', label: 'Brand Name', type: 'Short text', required: true, placeholder: 'Maison / Label name', options: [] },
      { id: 'f-website', key: 'website', label: 'Website', type: 'URL', required: false, placeholder: 'https://yourbrand.com', options: [] },
      { id: 'f-country', key: 'country', label: 'Country', type: 'Dropdown', required: false, placeholder: 'Select Country', options: [] },
      {
        id: 'f-category',
        key: 'category',
        label: 'Category',
        type: 'Dropdown',
        required: true,
        placeholder: 'Select Category',
        options: SERVICES.map((s) => s.title)
      },
      { id: 'f-contact-person', key: 'contactPerson', label: 'Contact Person', type: 'Short text', required: true, placeholder: 'Full name & role', options: [] },
      { id: 'f-email', key: 'email', label: 'Email', type: 'Email', required: true, placeholder: 'name@company.com', options: [] },
      { id: 'f-current-markets', key: 'currentMarkets', label: 'Current Markets', type: 'Short text', required: false, placeholder: 'Europe, North America, APAC...', options: [] },
      { id: 'f-expansion-goals', key: 'expansionGoals', label: 'Expansion Goals', type: 'Short text', required: false, placeholder: 'South Korea, Japan, Singapore...', options: [] },
      { id: 'f-message', key: 'message', label: 'Message', type: 'Long text', required: true, placeholder: 'Tell us about collection positioning and timing...', options: [] }
    ]
  },
  {
    id: 'retail-partner',
    name: 'Retail Partner',
    status: 'Active',
    submissionsCount: 0,
    route: '/retail-partners',
    successMessage:
      'Thank you. Our Seoul showroom team will review your Retail Partner inquiry and connect within 24–48 hours (maximum SLA 7–14 working days).',
    fields: [
      { id: 'r-store-name', key: 'company', label: 'Boutique / Group Name', type: 'Short text', required: true, placeholder: 'Retail entity name', options: [] },
      { id: 'r-city', key: 'country', label: 'City & Market', type: 'Dropdown', required: true, placeholder: 'Select APAC market', options: ['Seoul, South Korea', 'Tokyo, Japan', 'Shanghai, China', 'Hong Kong SAR', 'Singapore', 'Bangkok, Thailand', 'Sydney, Australia'] },
      { id: 'r-buyer-name', key: 'name', label: 'Lead Buyer', type: 'Short text', required: true, placeholder: 'Buyer full name', options: [] },
      { id: 'r-email', key: 'email', label: 'Work Email', type: 'Email', required: true, placeholder: 'buying@retailer.com', options: [] },
      { id: 'r-brands', key: 'category', label: 'Brands of Interest', type: 'Dropdown', required: false, placeholder: 'Select house', options: BRANDS.map((b) => b.name) },
      { id: 'r-season', key: 'targetWindow', label: 'Target Buying Window', type: 'Short text', required: false, placeholder: 'SS26 / AW26', options: [] },
      { id: 'r-notes', key: 'message', label: 'Door Profile & Notes', type: 'Long text', required: true, placeholder: 'Store profile and adjacent designers...', options: [] }
    ]
  },
  {
    id: 'collaboration-form',
    name: 'Collaboration Form',
    status: 'Active',
    submissionsCount: 0,
    route: '/collaborate',
    successMessage:
      'Thank you. Our partnership desk will review your Collaboration Form request and connect within 24–48 hours (maximum SLA 7–14 working days).',
    fields: [
      { id: 'c-org', key: 'company', label: 'Publication / Creative Partner', type: 'Short text', required: true, placeholder: 'Studio or publication name', options: [] },
      { id: 'c-name', key: 'name', label: 'Contact Name', type: 'Short text', required: true, placeholder: 'Full name', options: [] },
      { id: 'c-email', key: 'email', label: 'Email', type: 'Email', required: true, placeholder: 'editorial@partner.com', options: [] },
      { id: 'c-scope', key: 'category', label: 'Project Scope', type: 'Dropdown', required: true, placeholder: 'Select scope', options: ['Editorial Feature', 'Showroom Pop-Up', 'Trunk Show', 'VIP Styling Pull'] },
      { id: 'c-city', key: 'country', label: 'Location', type: 'Short text', required: false, placeholder: 'Seoul, Tokyo, Singapore...', options: [] },
      { id: 'c-timeline', key: 'timeline', label: 'Timeline', type: 'Short text', required: false, placeholder: 'Preferred month / fashion week', options: [] },
      { id: 'c-brief', key: 'message', label: 'Project Brief', type: 'Long text', required: true, placeholder: 'Outline concept, talent, and deliverables...', options: [] }
    ]
  },
  {
    id: 'contact-form',
    name: 'Contact Form',
    status: 'Active',
    submissionsCount: 0,
    route: '/contact',
    successMessage:
      'Thank you. Our team has received your Contact Form submission and will connect within 24–48 hours (maximum SLA 7–14 working days).',
    fields: [
      { id: 'ct-name', key: 'name', label: 'Full Name', type: 'Short text', required: true, placeholder: 'Your name', options: [] },
      { id: 'ct-company', key: 'company', label: 'Company / House', type: 'Short text', required: false, placeholder: 'Organization name', options: [] },
      { id: 'ct-country', key: 'country', label: 'Country', type: 'Dropdown', required: false, placeholder: 'Select Country', options: [] },
      { id: 'ct-email', key: 'email', label: 'Email', type: 'Email', required: true, placeholder: 'name@company.com', options: [] },
      { id: 'ct-nature', key: 'category', label: 'Nature of Inquiry', type: 'Dropdown', required: true, placeholder: 'Select inquiry type', options: ['Brand Representation Inquiry', 'Wholesale & Buyer Inquiry', 'Press & Editorial', 'General Studio Inquiry'] },
      { id: 'ct-phone', key: 'phone', label: 'Phone / WhatsApp', type: 'Short text', required: false, placeholder: 'Optional direct line', options: [] },
      { id: 'ct-msg', key: 'message', label: 'Message', type: 'Long text', required: true, placeholder: 'How can our Seoul showroom assist?', options: [] }
    ]
  }
];

export const MEDIA_LIBRARY_OPTIONS = Object.entries(MEDIA_REGISTRY).map(([key, meta]) => ({
  key,
  stem: meta.stem,
  alt: meta.alt,
  designRef: meta.designRef
}));
