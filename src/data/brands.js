import { LOCALIZED_BRANDS } from './localized/brands.i18n.js';

export const BRANDS = [
  {
    slug: 'maison-viure',
    index: '01',
    name: 'Maison Viure',
    originCategory: 'FRANCE · LUXURY RESORTWEAR',
    cardSummary: 'Sculpted resortwear and evening silhouettes driven by light and motion.',
    cardMediaKey: 'brandMaisonViureGrid',
    heroMediaKey: 'brandMaisonViureHero',
    heroBodyMediaKey: 'brandMaisonViureHeroBody',
    heroLayeredConfig: {
      aspectRatio: '3069 / 1304',
      focalX: '73%',
      bodyTop: '0%',
      bodyHeight: '100%',
      variant: 'maison-viure'
    },
    heroSubtitle: 'Parisian sensitivity translated into luminous coastal fluidity.',
    storyLead:
      'A celebration of natural light, mineral drapery and unhurried silhouettes calibrated for resort and evening.',
    storyParagraphs: [
      'Maison Viure approaches resort and evening dressing through architectural softness—pairings of silk organza, fine guipure lace and bias-cut viscose that move effortlessly from Mediterranean terraces to tropical coastal destinations.',
      'Across Asia-Pacific, the house resonates with resort flagship boutiques, luxury department store destination edits and private client salons seeking effortless modern femininity.'
    ],
    collectionHeading: 'Texture. Movement. Form.',
    collectionBody:
      'Each seasonal release balances delicate hand-finished surface work with fluid tailoring designed for warm-climate sophistication.',
    storyMediaKeys: ['brandMaisonViureStory1', 'brandMaisonViureStory2'],
    storyMediaAspectRatios: ['1146 / 1140', '717 / 1018'],
    positioning: 'Accessible haute resort & eveningwear',
    materials: 'French silk organza, corded lace & fluid cupro',
    apacPresence: 'Singapore · Tokyo · Sydney · Bangkok',
    heritage: 'Parisian atelier founded on coastal architectural drapery and artisanal lace.',
    lookbookNotes: 'Key seasonal looks feature sheer glacier-blue organza evening columns, corded lace open-back gowns, and fluid bias-cut resort separates.',
    relatedSlugs: ['lishishi-cashmere', 'atelier-noma'],
    ctaVariant: 'seated'
  },
  {
    slug: 'lishishi-cashmere',
    index: '02',
    name: 'Lishishi Cashmere',
    originCategory: 'ITALY / MONGOLIA · HERITAGE KNITWEAR',
    cardSummary: 'Pure Mongolian cashmere spun and crafted with timeless Italian restraint.',
    cardMediaKey: 'brandLishishiCashmereCard',
    heroMediaKey: 'brandLishishiCashmereHero',
    heroBodyMediaKey: 'brandLishishiCashmereHeroBody',
    heroLayeredConfig: {
      aspectRatio: '3068 / 1356',
      focalX: '49%',
      bodyTop: '47.6401%',
      bodyHeight: '51.4749%',
      variant: 'lishishi-cashmere'
    },
    heroSubtitle: 'Traceable Inner-Asian fibre meets Italian mill mastery.',
    storyLead:
      'A modern wardrobe shaped by raw material integrity and an instinctive understanding of how women live now.',
    storyParagraphs: [
      'Founded on direct relationships with herder cooperatives across the Mongolian plateau, Lishishi Cashmere pairs rare Grade-A long-staple fleece with legacy spinning mills in Piedmont, Italy.',
      'Every coat, wrap and fine-gauge knit prioritizes tactile permanence over seasonal spectacle—garments built to soften with decades of wear across Seoul, Tokyo and Northern capitals.'
    ],
    collectionHeading: 'Pure Mongolian Cashmere. Crafted in Italy.',
    collectionBody:
      'Rooted in sustainable sourcing and spun in family-owned Italian workshops, each piece celebrates natural palette, dense double-face warmth and quiet proportion.',
    storyMediaKeys: ['brandLishishiCashmereStory1', 'brandLishishiCashmereStory2'],
    storyMediaAspectRatios: ['1146 / 1140', '717 / 717'],
    positioning: 'Quiet heritage luxury knitwear & outerwear',
    materials: '100% Grade-A Mongolian cashmere, undyed & Piedmont spun',
    apacPresence: 'Seoul · Tokyo · Shanghai · Hong Kong',
    heritage: 'Direct Inner-Asian highland herder partnerships unified with legacy Piedmont spinning.',
    lookbookNotes: 'Key seasonal looks emphasize undyed double-face cashmere overcoats, lofty 4-ply turtleneck knits, and travel shawls.',
    relatedSlugs: ['maison-viure', 'atelier-noma'],
    ctaVariant: 'steppe',
    ctaMediaKey: 'brandLishishiCashmereCta'
  },
  {
    slug: 'atelier-noma',
    index: '03',
    name: 'Atelier Noma',
    originCategory: 'BELGIUM · ARCHITECTURAL TAILORING',
    cardSummary: 'Monolithic outerwear and structured suiting defined by precision and form.',
    cardMediaKey: 'brandAtelierNomaCard',
    heroMediaKey: 'brandAtelierNomaCard',
    heroSubtitle: 'Antwerp rigor expressed through sculpted proportion.',
    storyLead:
      'Uncompromising line, architectural shoulder construction and dense Japanese and Belgian woolens engineered for modern uniform.',
    storyParagraphs: [
      'Atelier Noma distills European tailoring down to silhouette and structure—extended lapels, wrap-front storm coats and fluid wide-leg trousers cut from high-twist virgin wool.',
      'Strongly adopted by design-led concept stores in Seoul, Tokyo and Melbourne, the house represents disciplined contemporary luxury with unmistakable editorial authority.'
    ],
    collectionHeading: 'Volume. Line. Silence.',
    collectionBody:
      'Each collection examines how heavyweight suiting interacts with concrete light and human posture, creating timeless urban armor.',
    storyMediaKeys: ['aboutStudioSecondary', 'aboutHero'],
    storyMediaAspectRatios: ['697 / 860', '3069 / 1304'],
    positioning: 'Avant-garde architectural tailoring',
    materials: 'High-twist virgin wool, bonded gabardine & brushed flannel',
    apacPresence: 'Seoul · Tokyo · Melbourne · Taipei',
    heritage: 'Antwerp-trained tailoring studio focused on sculptural outerwear and quiet uniform.',
    lookbookNotes: 'Key seasonal looks highlight elongated single-breasted storm coats, sculpted shoulder blazers, and high-twist wide-leg wool trousers.',
    relatedSlugs: ['studio-oca', 'ligne-sept'],
    ctaVariant: 'seated'
  },
  {
    slug: 'studio-oca',
    index: '04',
    name: 'Studio Oca',
    originCategory: 'SOUTH KOREA / FRANCE · CONTEMPORARY READY-TO-WEAR',
    cardSummary: 'Quiet evening tailoring and crisp studio essentials shaped for the modern wardrobe.',
    cardMediaKey: 'brandStudioOcaCard',
    heroMediaKey: 'aboutHero',
    heroSubtitle: 'Cross-cultural tailoring between Paris and Seoul.',
    storyLead:
      'Refined day-to-evening staples calibrated for international creative directors, gallerists and modern collectors.',
    storyParagraphs: [
      'Bridging Parisian pattern discipline with Seoul’s contemporary sharpness, Studio Oca focuses on razor-clean jackets, silk charmeuse layering and tonal suiting.',
      'The house thrives in curated multi-brand spaces and luxury department store edits across North and Southeast Asia.'
    ],
    collectionHeading: 'Clarity. Poise. Restraint.',
    collectionBody:
      'Intentionally tight seasonal assortments let buyers invest deeply in signature blazers, fluid shirting and timeless evening trousers.',
    storyMediaKeys: ['brandStudioOcaCard', 'homeFounderPortrait'],
    storyMediaAspectRatios: ['1057 / 1160', '1280 / 1260'],
    positioning: 'Modern cross-cultural ready-to-wear',
    materials: 'Italian barathea wool, mulberry silk & organic poplin',
    apacPresence: 'Seoul · Singapore · Hong Kong · Bangkok',
    heritage: 'Dual-capital studio uniting Parisian pattern rigor with Seoul contemporary sharpness.',
    lookbookNotes: 'Key seasonal looks feature razor-cut double-breasted suiting, tonal mulberry silk layering, and fluid evening trousers.',
    relatedSlugs: ['atelier-noma', 'ligne-sept'],
    ctaVariant: 'seated'
  },
  {
    slug: 'ligne-sept',
    index: '05',
    name: 'Ligne Sept',
    originCategory: 'FRANCE · SCULPTURAL EVENINGWEAR',
    cardSummary: 'Architectural drapery and monochromatic evening pieces crafted in Paris.',
    cardMediaKey: 'brandLigneSeptCard',
    heroMediaKey: 'brandLigneSeptCard',
    heroSubtitle: 'Monochrome poise and sculptural couture drapery.',
    storyLead:
      'Seven signature silhouettes explored each season in ivory silk satin, midnight crepe and hand-molded wool capes.',
    storyParagraphs: [
      'Ligne Sept rejects fleeting trend cycles in favor of sculptural clarity—each evening look engineered for gallery openings, cultural galas and private appointments.',
      'Its disciplined seven-silhouette structure appeals strongly to ultra-selective buyers in Hong Kong, Tokyo, Taipei and Sydney.'
    ],
    collectionHeading: 'Light. Shadow. Drape.',
    collectionBody:
      'By focusing strictly on monochrome contrasts and refined collar geometry, Ligne Sept achieves effortless presence in any room.',
    storyMediaKeys: ['brandLigneSeptCard', 'aboutStudioMain'],
    storyMediaAspectRatios: ['1430 / 1160', '995 / 1200'],
    positioning: 'Sculptural monochrome eveningwear',
    materials: 'Heavy silk duchesse, double wool crepe & silk organza',
    apacPresence: 'Tokyo · Hong Kong · Taipei · Sydney',
    heritage: 'Parisian evening house built around seven recurring architectural silhouettes each season.',
    lookbookNotes: 'Key seasonal looks explore sculpted ivory silk capes, midnight double-wool crepe gowns, and restrained monochrome drapery.',
    relatedSlugs: ['maison-viure', 'atelier-noma'],
    ctaVariant: 'duo'
  }
];

export function getBrandBySlug(slug) {
  return BRANDS.find((b) => b.slug === slug);
}

export function getLocalizedBrands(locale = 'en') {
  const dict = LOCALIZED_BRANDS[locale];
  if (!dict) return BRANDS;
  return BRANDS.map((brand) => (dict[brand.slug] ? { ...brand, ...dict[brand.slug] } : brand));
}

export function getLocalizedBrandBySlug(slug, locale = 'en') {
  const base = getBrandBySlug(slug);
  if (!base) return undefined;
  const override = LOCALIZED_BRANDS[locale]?.[slug];
  return override ? { ...base, ...override } : base;
}
