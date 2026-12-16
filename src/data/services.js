export const SERVICES = [
  {
    num: '01',
    id: 'brand-representation',
    title: 'Brand Representation',
    whatItIs: 'We become the in-market voice of your brand.',
    howItWorks: 'Positioning, seasonal selling and relationship management.',
    theBenefit: 'A coherent regional presence without diluting identity.'
  },
  {
    num: '02',
    id: 'wholesale-distribution',
    title: 'Wholesale Distribution',
    whatItIs: 'Commercial structure for multi-market growth.',
    howItWorks: 'Order management, sell-in coordination and distribution planning.',
    theBenefit: 'Efficient access to established premium channels.'
  },
  {
    num: '03',
    id: 'retail-placement',
    title: 'Retail Placement',
    whatItIs: 'The right doors, not simply more doors.',
    howItWorks: 'Targeted outreach based on fit, customer and positioning.',
    theBenefit: 'Credible placement and stronger full-price performance.'
  },
  {
    num: '04',
    id: 'market-entry-strategy',
    title: 'Market Entry Strategy',
    whatItIs: 'A market-by-market route to relevance.',
    howItWorks: 'Readiness review, competitive mapping and phased launch planning.',
    theBenefit: 'Lower risk and sharper investment decisions.'
  },
  {
    num: '05',
    id: 'buyer-network-access',
    title: 'Buyer Network Access',
    whatItIs: 'Introductions built on trust.',
    howItWorks: 'Private appointments, seasonal previews and direct buyer engagement.',
    theBenefit: 'Access to decision makers across fourteen markets.'
  },
  {
    num: '06',
    id: 'luxury-retail-partnerships',
    title: 'Luxury Retail Partnerships',
    whatItIs: 'Relationships designed to endure.',
    howItWorks: 'Joint planning with department stores, boutiques and e-commerce leaders.',
    theBenefit: 'Deeper visibility and sustainable growth.'
  },
  {
    num: '07',
    id: 'brand-growth-consulting',
    title: 'Brand Growth Consulting',
    whatItIs: 'Strategy beyond the first season.',
    howItWorks: 'Performance review, assortment refinement and opportunity planning.',
    theBenefit: 'Commercial growth that remains true to the house.'
  },
  {
    num: '08',
    id: 'cross-cultural-guidance',
    title: 'Cross-Cultural Guidance',
    whatItIs: 'Global identity, locally understood.',
    howItWorks: 'Cultural translation across communication, pricing and retail moments.',
    theBenefit: 'Market resonance without compromise.'
  }
];

/**
 * Resolves a `?service=` query parameter (slug id, title, or item number)
 * to the canonical service title used in PartnerPage's category dropdown.
 */
export function resolveServiceCategory(serviceParam) {
  if (!serviceParam || typeof serviceParam !== 'string') return '';
  const normalized = serviceParam.trim().toLowerCase();
  if (!normalized) return '';
  const matched = SERVICES.find(
    (svc) =>
      svc.id.toLowerCase() === normalized ||
      svc.title.toLowerCase() === normalized ||
      svc.num.toLowerCase() === normalized
  );
  return matched ? matched.title : '';
}
