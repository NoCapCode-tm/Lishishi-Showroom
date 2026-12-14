import { LOCALIZED_FASHION_WEEKS } from './localized/fashionWeeks.i18n.js';

export const FASHION_WEEKS = [
  {
    slug: 'paris',
    city: 'Paris',
    country: 'France',
    region: 'europe',
    seasons: ['AW', 'SS'],
    name: 'Paris Fashion Week & Showroom Circuit',
    organizerNote: 'Typical recurring windows (verify exact annual dates with FHCM / showroom partners).',
    awWindow: 'Late February – Early March',
    ssWindow: 'Late September – Early October',
    mensHauteWindow: 'Men’s: Jan & Jun · Haute Couture: Jan & Jul',
    keyDistricts: 'Le Marais · Place Vendôme · Palais de Tokyo · Saint-Honoré',
    mediaKey: 'brandMaisonViureHero',
    showroomFocus:
      'Primary global wholesale closing week where North Asian, Southeast Asian, Australian, and Middle Eastern buyers finalize flagship open-to-buy budgets.',
    buyerProfile:
      'Department store directors, heritage concept stores (Tokyo, Seoul, Hong Kong, Singapore), VIP private-client buyers, and global press.',
    leadTime: 'Book showroom appointments 4–6 weeks ahead; confirm pricing in EUR/USD landed equivalents before arrival.',
    tips: [
      'Sequence Le Marais independent showrooms into geographic clusters to preserve 20-minute buffers between appointments.',
      'Bring compact APAC-calibrated fabric swatches and MOQ/delivery sheets ready for immediate buyer review.',
      'Align exclusive territory holds clearly during the final week so follow-up orders close smoothly.'
    ]
  },
  {
    slug: 'milan',
    city: 'Milan',
    country: 'Italy',
    region: 'europe',
    seasons: ['AW', 'SS'],
    name: 'Milan Fashion Week & Showroom Week',
    organizerNote: 'Typical recurring windows (verify exact annual dates with Camera Nazionale della Moda Italiana).',
    awWindow: 'Late February',
    ssWindow: 'Mid – Late September',
    mensHauteWindow: 'Men’s: Mid-January & Mid-June',
    keyDistricts: 'Quadrilatero della Moda · Brera · Tortona · Porta Nuova',
    mediaKey: 'brandLishishiCashmereHero',
    showroomFocus:
      'Core European anchor for Italian craftsmanship, luxury knitwear, leather goods, and multi-brand showroom buying directly preceding Paris.',
    buyerProfile:
      'Knitwear and tailoring specialists, department store buying teams from Japan, South Korea, and China, plus Italian mill partners.',
    leadTime: 'Reserve Brera and Tortona showroom slots 4–6 weeks early; allow travel buffers when moving directly to Paris.',
    tips: [
      'Highlight yarn provenance (e.g., Biella spinning mills, traceable cashmere) directly inside line sheets for North Asian buyers.',
      'Confirm production minimums, dye-lot lead times, and ex-works vs DDP shipping options before leaving Milan.',
      'Coordinate pre-collection capsules for Singapore, Bangkok, and Dubai buyers seeking lighter-weight Italian fabrics.'
    ]
  },
  {
    slug: 'seoul',
    city: 'Seoul',
    country: 'South Korea',
    region: 'apac',
    seasons: ['AW', 'SS'],
    name: 'Seoul Fashion Week & Showroom Orbit',
    organizerNote: 'Typical recurring windows (verify exact annual dates with Seoul Metropolitan Government / SFW).',
    awWindow: 'Early February',
    ssWindow: 'Early September',
    mensHauteWindow: 'Co-ed runway & independent Seongsu/Hannam presentations',
    keyDistricts: 'DDP · Seongsu-dong · Hannam-dong · Cheongdam-dong',
    mediaKey: 'contactShowroom',
    showroomFocus:
      'Asia’s cultural energy hub pairing runway presentations with intimate Seongsu and Hannam showroom previews for regional press and international buyers.',
    buyerProfile:
      'Korean department stores, global concept buyers scouting Asian luxury talent, stylists, celebrities, and Southeast Asian multi-brand groups.',
    leadTime: 'Schedule private Seoul showroom visits and press pulls 3–4 weeks ahead; account for Gangnam-to-Seongsu traffic.',
    tips: [
      'Pair official runway viewing with off-calendar visits to Hannam and Seongsu architectural showrooms.',
      'Prepare bilingual Korean/English line sheets and lookbooks to accelerate buyer and stylist follow-up.',
      'Track Seoul consumer reception closely—strong Seoul pop-up traction often catalyzes inquiries across Tokyo, Bangkok, and Taipei.'
    ]
  },
  {
    slug: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    region: 'apac',
    seasons: ['AW', 'SS'],
    name: 'Tokyo Fashion Week (Rakuten FWT)',
    organizerNote: 'Typical recurring windows (verify exact annual dates with Japan Fashion Week Organization).',
    awWindow: 'Mid-March',
    ssWindow: 'Late August – Early September',
    mensHauteWindow: 'Runway calendar plus independent Aoyama/Shibuya exhibitions',
    keyDistricts: 'Shibuya · Minami-Aoyama · Omotesando · Daikanyama',
    mediaKey: 'brandAtelierNomaCard',
    showroomFocus:
      'Refined trade and editorial week celebrated for fabric innovation, technical patternmaking, and deeply loyal select-shop discovery.',
    buyerProfile:
      'Japanese select-shop groups, department store fashion curators, regional Asian buyers, and international textile specialists.',
    leadTime: 'Confirm showroom appointments 4 weeks ahead; respect strict appointment punctuality across Aoyama and Daikanyama.',
    tips: [
      'Present complete garment construction details—Japanese buyers scrutinize lining, stitch density, and wash-care specifications.',
      'Include clear wholesale pricing in JPY or USD alongside realistic customs/delivery schedules.',
      'Reserve extra time for independent exhibition floors and textile archive galleries around Omotesando.'
    ]
  },
  {
    slug: 'shanghai',
    city: 'Shanghai',
    country: 'China Mainland',
    region: 'apac',
    seasons: ['AW', 'SS'],
    name: 'Shanghai Fashion Week & Showroom Trade',
    organizerNote: 'Typical recurring windows (verify exact annual dates with Shanghai Fashion Week Organizing Committee).',
    awWindow: 'Late March – Early April',
    ssWindow: 'Mid-October',
    mensHauteWindow: 'Integrated Mode Shanghai, Ontimeshow & Labelhood calendar',
    keyDistricts: 'Xintiandi · West Bund · Former French Concession · Jing’an',
    mediaKey: 'brandLigneSeptCard',
    showroomFocus:
      'Mainland China’s largest wholesale and brand-discovery nexus, connecting European and Asian labels with multi-brand buyers from Tier-1 and Tier-2 cities.',
    buyerProfile:
      'Buyers from Shanghai, Beijing, Chengdu, Hangzhou, and Shenzhen, luxury mall leasing teams, KOL editors, and showroom operators.',
    leadTime: 'Plan trade-show credentials, visa requirements, and showroom sample shipments 6–8 weeks ahead.',
    tips: [
      'Anchor meetings across Xintiandi, Mode Shanghai, and Ontimeshow while dedicating a day to private salon visits.',
      'Prepare Simplified Chinese sizing guides, material sheets, and retail markup structures tailored for Mainland duties.',
      'Focus early conversations on Tier-1 flagship positioning and secondary-city boutique partnerships with disciplined door counts.'
    ]
  }
];

export const BUYER_CHECKLIST = [
  {
    step: '01',
    title: '6–8 Weeks Prior · Logistics & Line Sheets',
    detail: 'Finalize seasonal pricing, APAC currency guidance, translated material sheets, MOQs, and realistic delivery windows.'
  },
  {
    step: '02',
    title: '4–6 Weeks Prior · Appointment Clustering',
    detail: 'Cluster Milan, Paris, Seoul, Tokyo, and Shanghai showroom appointments by district and share lookbook teasers with target buyers.'
  },
  {
    step: '03',
    title: 'During Week · Fit & Climate Notes',
    detail: 'Capture direct buyer feedback on shoulder/sleeve proportions, lining weights, and humid-climate vs winter fabric ratios.'
  },
  {
    step: '04',
    title: '2–3 Weeks Post · Order Confirmation',
    detail: 'Reconcile territory exclusivity, confirm deposits, lock delivery schedules, and schedule press/trunk-show follow-ups.'
  }
];

export const FASHION_WEEK_FAQS = [
  {
    q: 'In what order do APAC luxury buyers travel during the major fashion weeks?',
    a: 'Most senior North and Southeast Asian buying teams attend Milan followed immediately by Paris for global wholesale closing (January–March for AW; June–October for SS), then layer Seoul, Tokyo, and Shanghai weeks for regional scouting, press, and domestic replenishment.'
  },
  {
    q: 'How far in advance should independent brands book showroom appointments?',
    a: 'Plan outreach 4–6 weeks ahead of Paris, Milan, Seoul, and Tokyo Fashion Weeks, and 6–8 weeks before Shanghai Fashion Week to accommodate credentials, sample shipping, and Chinese-language buyer materials.'
  },
  {
    q: 'Why do Shanghai and Tokyo windows fall slightly later than Milan and Paris?',
    a: 'Later APAC showroom windows allow regional multi-brand buyers to complete global anchor budgets in Europe first, then allocate complementary budgets to emerging designers, localized capsules, and domestic reorders.'
  }
];

export function getLocalizedFashionWeeks(locale = 'en') {
  const dict = LOCALIZED_FASHION_WEEKS[locale];
  if (!dict) return FASHION_WEEKS;
  return FASHION_WEEKS.map((fw) => (dict.weeks?.[fw.slug] ? { ...fw, ...dict.weeks[fw.slug] } : fw));
}

export function getLocalizedFashionWeekMeta(locale = 'en') {
  const dict = LOCALIZED_FASHION_WEEKS[locale];
  return {
    checklist: dict?.checklist || BUYER_CHECKLIST,
    faqs: dict?.faqs || FASHION_WEEK_FAQS
  };
}
