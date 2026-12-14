import { LOCALIZED_DIRECTORY } from './localized/directory.i18n.js';

export const DIRECTORY_CITIES = [
  {
    slug: 'seoul',
    city: 'Seoul',
    country: 'South Korea',
    regionGroup: 'North Asia',
    marketRoute: '/kr',
    mediaKey: 'contactShowroom',
    heroTitle: 'Seoul Luxury Boutique & Department Store Guide',
    subtitle: 'Seongsu, Hannam & Gangnam — Asia’s cultural velocity capital for independent luxury.',
    summary:
      'Seoul pairs heritage luxury department stores in Gangnam with design-led independent flagships across Seongsu-dong and Hannam-dong, setting the aesthetic pace for North and Southeast Asian buyers.',
    leadQuote:
      'In Seoul, spatial architecture and cultural timing matter as much as square footage—buyers evaluate how a brand lives inside a neighborhood before placing opening orders.',
    districts: [
      {
        name: 'Seongsu-dong',
        focus: 'Concept spaces, converted warehouses & cultural pop-ups',
        note: 'Former industrial quarter turned Seoul’s epicenter for independent fashion presentations, limited-edition launches, and art-led showroom installations.'
      },
      {
        name: 'Hannam-dong',
        focus: 'Multi-brand boutiques, gallery salons & quiet luxury',
        note: 'Hillside residential enclave favored by stylists, collectors, and niche European ready-to-wear houses seeking intimate, architectural retail footprints.'
      },
      {
        name: 'Gangnam & Cheongdam',
        focus: 'Flagship avenues, VIP department stores & heritage maisons',
        note: 'High-spend destination anchored by luxury department store halls and Cheongdam-dong flagship boutiques serving domestic VIPs and regional travelers.'
      }
    ],
    institutions: [
      {
        name: 'Galleria Department Store Luxury Hall',
        district: 'Apgujeong · Gangnam',
        format: 'Luxury Department Store',
        note: 'Landmark destination for directional international labels, private VIP suites, and early Asian debuts.'
      },
      {
        name: 'Shinsegae Gangnam',
        district: 'Banpo · Gangnam',
        format: 'Luxury Department Store',
        note: 'High-volume luxury anchor spanning contemporary edits, heritage leather goods, and curated designer floors.'
      },
      {
        name: 'The Hyundai Seoul',
        district: 'Yeouido',
        format: 'Lifestyle & Fashion Complex',
        note: 'Next-generation architectural retail space popular for immersive brand pop-ups and emerging label discovery.'
      },
      {
        name: '10 Corso Como Seoul & Boon the Shop',
        district: 'Cheongdam · Gangnam',
        format: 'Curated Concept Store',
        note: 'Reference multi-brand buyers shaping seasonal edits across European tailoring, knitwear, and avant-garde accessories.'
      }
    ],
    buyingCadence:
      'Primary wholesale appointments follow Paris and Milan showroom cycles (January–March for AW; June–October for SS), supported by Seoul Fashion Week previews and mid-season capsule pop-ups.',
    climateNotes:
      'Four distinct seasons: humid summers (June–August) reward silk, linen, and crisp unlined shirting, while crisp winters (November–February) drive strong demand for double-face wool and Grade-A cashmere outerwear.',
    faqs: [
      {
        q: 'Which Seoul neighborhoods are best for launching an independent luxury fashion brand?',
        a: 'Seongsu-dong excels for high-visibility cultural pop-ups, Hannam-dong fits intimate multi-brand positioning and showroom appointments, and Gangnam/Cheongdam anchors established luxury department store placement.'
      },
      {
        q: 'When do Seoul department store buyers finalize seasonal wholesale budgets?',
        a: 'Key open-to-buy reviews take place during the main European showroom windows (January–March for Autumn/Winter and June–October for Spring/Summer), with capsule reorders reviewed mid-season.'
      }
    ]
  },
  {
    slug: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    regionGroup: 'North Asia',
    marketRoute: '/jp',
    mediaKey: 'brandAtelierNomaCard',
    heroTitle: 'Tokyo Luxury Boutique & Department Store Guide',
    subtitle: 'Aoyama, Ginza & Daikanyama — exacting craft literacy and heritage retail.',
    summary:
      'Tokyo remains the world’s benchmark for material discernment and disciplined merchandising, where independent European and Asian designers earn decades-long loyalty inside Aoyama salons, Ginza department stores, and Daikanyama select shops.',
    leadQuote:
      'Japanese buyers inspect seam finishing, fabric provenance, and hang-tag storytelling with unmatched rigor—precision always outperforms spectacle.',
    districts: [
      {
        name: 'Minami-Aoyama',
        focus: 'Architectural flagships & luxury ready-to-wear',
        note: 'Museum-caliber architecture housing independent designer flagships, quiet knitwear specialists, and appointment-only press showrooms.'
      },
      {
        name: 'Ginza',
        focus: 'Grand department stores & global flagship avenues',
        note: 'High-trust destination combining storied Japanese retail service with contemporary luxury malls and international traveler spend.'
      },
      {
        name: 'Daikanyama & Nakameguro',
        focus: 'Editorial select shops & craft-driven labels',
        note: 'Calm tree-lined streets uniting heritage tailoring, Japanese denim/wool blends, and thoughtfully edited lifestyle boutiques.'
      }
    ],
    institutions: [
      {
        name: 'Isetan Shinjuku',
        district: 'Shinjuku',
        format: 'Luxury Department Store',
        note: 'Japan’s benchmark fashion department store renowned for rapid trend curation and strong full-price sell-through.'
      },
      {
        name: 'Dover Street Market Ginza',
        district: 'Ginza',
        format: 'Multi-Brand Concept Store',
        note: 'Globally influential curated space bridging avant-garde icons and emerging international talent.'
      },
      {
        name: 'Ginza Six',
        district: 'Ginza',
        format: 'Luxury Retail Complex',
        note: 'Flagship complex drawing affluent domestic clientele and cross-border Asian luxury collectors.'
      },
      {
        name: 'Tomorrowland & United Arrows Flagships',
        district: 'Aoyama · Harajuku · Marunouchi',
        format: 'Premier Select Shop Group',
        note: 'Major Japanese specialty retailers anchoring repeat wholesale orders for timeless European tailoring and knitwear.'
      }
    ],
    buyingCadence:
      'Long-lead seasonal commitments align tightly with European showroom deadlines (January–February for AW; June–September for SS). Accurate Japanese care labeling and delivery punctuality are essential.',
    climateNotes:
      'Humid rainy season (June) and warm summers drive demand for breathable natural fibers; mild-to-crisp autumns and winters favor fine-gauge merino, layered cashmere, and structured gabardine coats.',
    faqs: [
      {
        q: 'What distinguishes Tokyo luxury buyers from other Asia-Pacific markets?',
        a: 'Tokyo buyers emphasize fabrication provenance, exact garment finishing, reliable delivery windows, and cohesive multi-season collection continuity over short-term hype.'
      },
      {
        q: 'Is Aoyama or Ginza better suited for emerging European luxury houses?',
        a: 'Minami-Aoyama and Daikanyama suit niche editorial placement and brand-building select shops, while Ginza and Shinjuku department stores suit labels ready for higher inventory depth and service standards.'
      }
    ]
  },
  {
    slug: 'shanghai',
    city: 'Shanghai',
    country: 'China Mainland',
    regionGroup: 'North Asia',
    marketRoute: '/cn',
    mediaKey: 'brandLigneSeptCard',
    heroTitle: 'Shanghai Luxury Boutique & Department Store Guide',
    subtitle: 'Jing’an, Xintiandi & West Bund — scale, storytelling & showroom energy.',
    summary:
      'Shanghai leads China Mainland’s luxury retail ecosystem through monumental luxury malls in Jing’an, heritage stone-gate boutiques in Xintiandi, and China’s largest independent showroom calendar during Shanghai Fashion Week.',
    leadQuote:
      'Shanghai blends global luxury literacy with rapid digital discovery—winning doors pair strong in-store hospitality with seamless storytelling across Chinese social channels.',
    districts: [
      {
        name: 'Jing’an & Nanjing West Road',
        focus: 'Tier-1 luxury malls & flagship department stores',
        note: 'Primary luxury spine uniting heritage European maisons, prestige beauty halls, and high-converting VIP salon spaces.'
      },
      {
        name: 'Xintiandi & Former French Concession',
        focus: 'Independent designer boutiques & showroom lanes',
        note: 'Shikumen courtyards and tree-lined avenues packed with emerging Chinese and international designer concepts, galleries, and cafés.'
      },
      {
        name: 'West Bund & Bund',
        focus: 'Cultural activations, private dinners & museum collaborations',
        note: 'Waterfront art and architecture corridor favored for brand exhibitions, fashion week presentations, and private client previews.'
      }
    ],
    institutions: [
      {
        name: 'Plaza 66',
        district: 'Jing’an',
        format: 'Tier-1 Luxury Mall',
        note: 'One of Mainland China’s flagship addresses for ultra-luxury retail and high-value clienteling.'
      },
      {
        name: 'Shanghai IFC Mall',
        district: 'Lujiazui · Pudong',
        format: 'Luxury Retail Complex',
        note: 'Financial-district destination supporting formalwear, leather goods, and executive luxury wardrobes.'
      },
      {
        name: 'Labelhood & Dongliang Flagships',
        district: 'Former French Concession',
        format: 'Independent Designer Collective',
        note: 'Influential incubators connecting avant-garde designers with China’s next generation of fashion collectors.'
      },
      {
        name: 'Xintiandi Style',
        district: 'Huangpu',
        format: 'Boutique Retail Destination',
        note: 'Curated hub linking heritage architecture with directional Asian and Western contemporary labels.'
      }
    ],
    buyingCadence:
      'Shanghai Fashion Week (March/April for AW; October for SS) anchors domestic showroom trade across Mode Shanghai and Ontimeshow alongside cross-border orders from European weeks.',
    climateNotes:
      'Hot, humid summers demand lightweight silks, linen, and cupro; damp, chilly winters without heavy central heating in older spaces sustain demand for high-density wool coats and layered cashmere.',
    faqs: [
      {
        q: 'How should Western luxury brands approach Shanghai Fashion Week?',
        a: 'Partnering with established local showrooms during the March/April and October cycles allows brands to meet national multi-brand buyers from Chengdu, Beijing, Hangzhou, and Shenzhen in a single week.'
      },
      {
        q: 'Do buyers in Shanghai prefer exclusivity agreements?',
        a: 'Top concept retailers frequently request city or regional capsule exclusivity for opening seasons to protect full-price positioning and marketing investment.'
      }
    ]
  },
  {
    slug: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    regionGroup: 'Southeast Asia',
    marketRoute: '/sg',
    mediaKey: 'brandMaisonViureGrid',
    heroTitle: 'Singapore Luxury Boutique & Department Store Guide',
    subtitle: 'Orchard Road & Marina Bay — ASEAN’s regional luxury gateway.',
    summary:
      'Singapore operates as Southeast Asia’s trusted luxury nexus, uniting affluent residents, international travelers, and regional buyers seeking year-round resortwear, eveningwear, and breathable tailoring.',
    leadQuote:
      'A thoughtful debut in Singapore unlocks visibility across Bangkok, Jakarta, Kuala Lumpur, and Manila through a single trusted regional hub.',
    districts: [
      {
        name: 'Orchard Road',
        focus: 'Flagship department stores & multi-brand anchors',
        note: 'Premier shopping boulevard bridging heritage luxury boutiques, designer concept spaces, and high-traffic luxury galleries.'
      },
      {
        name: 'Marina Bay',
        focus: 'Ultra-luxury waterfront malls & global flagships',
        note: 'Architectural destination attracting regional private clients, resort travelers, and high-ticket eveningwear demand.'
      },
      {
        name: 'Dempsey Hill & Tiong Bahru',
        focus: 'Boutique lifestyle & private salon previews',
        note: 'Calm heritage enclaves ideal for intimate resortwear trunk shows, press lunches, and appointment-only presentations.'
      }
    ],
    institutions: [
      {
        name: 'ION Orchard',
        district: 'Orchard Road',
        format: 'Luxury Mall',
        note: 'High-energy luxury flagship destination connecting international maisons and contemporary fashion houses.'
      },
      {
        name: 'The Shoppes at Marina Bay Sands',
        district: 'Marina Bay',
        format: 'Ultra-Luxury Retail Complex',
        note: 'Destination anchor drawing pan-Asian collectors, gala shoppers, and VIP resort clientele.'
      },
      {
        name: 'Takashimaya & Tangs',
        district: 'Orchard Road',
        format: 'Heritage Department Stores',
        note: 'Trusted multi-brand anchors serving established Singaporean families and discerning travelers.'
      },
      {
        name: 'Club 21 & Paragon Curated Doors',
        district: 'Orchard Road',
        format: 'Regional Luxury Retailer',
        note: 'Key multi-brand benchmark shaping curated designer edits across Singapore and wider ASEAN.'
      }
    ],
    buyingCadence:
      'Singapore operates year-round tropical demand; Resort, Pre-Spring, and Spring/Summer capsules typically outperform heavy Autumn/Winter outerwear.',
    climateNotes:
      'Consistent tropical humidity paired with cool indoor air-conditioning makes silk, linen, cupro, lightweight tailoring, and transitional evening layers the strongest categories.',
    faqs: [
      {
        q: 'Which product categories perform best for luxury brands entering Singapore?',
        a: 'Resortwear, silk evening dresses, breathable suiting, fine summer knits, and versatile accessories suited for year-round tropical climates and travel.'
      },
      {
        q: 'Why use Singapore as a Southeast Asia launch hub?',
        a: 'Transparent trade logistics, English-language business standards, strong regional press, and frequent travel by ASEAN buyers make Singapore ideal for regional showroom showcases.'
      }
    ]
  },
  {
    slug: 'hong-kong',
    city: 'Hong Kong',
    country: 'Hong Kong SAR',
    regionGroup: 'North Asia',
    marketRoute: '/hk',
    mediaKey: 'brandStudioOcaCard',
    heroTitle: 'Hong Kong Luxury Boutique & Department Store Guide',
    subtitle: 'Central & Tsim Sha Tsui — enduring heritage luxury & global buying.',
    summary:
      'Hong Kong remains one of Asia’s most efficient luxury buying capitals, supported by zero-tariff imports, deeply experienced multi-brand retailers, and sophisticated VIP client networks bridging Greater China and global capitals.',
    leadQuote:
      'Hong Kong’s buyers balance cosmopolitan European taste with crisp commercial discipline—clarity on margins, sizing, and seasonal exclusivity wins trust quickly.',
    districts: [
      {
        name: 'Central (Landmark & Queens Road)',
        focus: 'Flagship department stores & private VIP suites',
        note: 'Historic financial and ultra-luxury center uniting heritage multi-brand institutions with fine dining and gallery spaces.'
      },
      {
        name: 'Tsim Sha Tsui & Harbourfront',
        focus: 'Cultural retail complexes & regional traveler luxury',
        note: 'Waterfront epicenter combining art-curated luxury spaces and expansive multi-brand malls facing Victoria Harbour.'
      },
      {
        name: 'Causeway Bay & Admiralty',
        focus: 'Contemporary luxury malls & specialty edits',
        note: 'Dense high-spend corridor ideal for refined ready-to-wear, tailoring, and elevated day-to-evening accessories.'
      }
    ],
    institutions: [
      {
        name: 'Lane Crawford',
        district: 'Central · Tsim Sha Tsui · Causeway Bay',
        format: 'Iconic Multi-Brand Department Store',
        note: 'Asia’s landmark luxury specialty retailer championing established maisons and emerging international talent.'
      },
      {
        name: 'The Landmark',
        district: 'Central',
        format: 'Ultra-Luxury Mall',
        note: 'Prestige hub anchoring haute fashion salons, private client appointments, and collector editions.'
      },
      {
        name: 'K11 Musea',
        district: 'Tsim Sha Tsui',
        format: 'Cultural-Retail Destination',
        note: 'Art-led luxury complex favored for narrative-driven capsules, exhibitions, and experiential launches.'
      },
      {
        name: 'Harbour City & Pacific Place',
        district: 'Tsim Sha Tsui · Admiralty',
        format: 'Luxury Retail Complex',
        note: 'High-traffic destinations capturing both established local patrons and regional luxury visitors.'
      }
    ],
    buyingCadence:
      'Hong Kong buyers attend major European showroom seasons (Paris and Milan) and frequently schedule focused regional press and private-client trunk shows in spring and autumn.',
    climateNotes:
      'Subtropical humidity dominates from April to October; crisp mild winters (December–February) still support lightweight cashmere layers, silk-wool tailoring, and evening capes.',
    faqs: [
      {
        q: 'Why is Hong Kong still strategic for Western luxury fashion brands?',
        a: 'Zero import duties, mature multi-brand buying teams, global press proximity, and high-value VIP clienteling make Hong Kong a cornerstone showroom and flagship market.'
      },
      {
        q: 'Should brands create separate edits for Hong Kong and Mainland China?',
        a: 'Yes—Hong Kong often leans earlier into international eveningwear, architectural tailoring, and transitional silhouettes tailored to subtropical weather and global travel.'
      }
    ]
  },
  {
    slug: 'bangkok',
    city: 'Bangkok',
    country: 'Thailand',
    regionGroup: 'Southeast Asia',
    marketRoute: '/th',
    mediaKey: 'brandMaisonViureStory1',
    heroTitle: 'Bangkok Luxury Boutique & Department Store Guide',
    subtitle: 'Siam, Chidlom & EmDistrict — architectural luxury & destination resortwear.',
    summary:
      'Bangkok combines exuberant architectural luxury malls with a growing collector base for eveningwear, resort tailoring, and distinctive accessories, drawing shoppers from across Southeast Asia and the Gulf.',
    leadQuote:
      'Bangkok rewards expressive craft, sculptural evening silhouettes, and immersive retail staging built for warm-climate celebration.',
    districts: [
      {
        name: 'Chidlom & Ploenchit',
        focus: 'Curated ultra-luxury malls & design flagships',
        note: 'Polished central enclave housing luxury department store extensions, refined dining, and quiet gallery boutiques.'
      },
      {
        name: 'Siam',
        focus: 'Flagship luxury icons & regional retail traffic',
        note: 'Heart of Bangkok’s fashion map uniting global luxury anchors with next-generation Thai creative concepts.'
      },
      {
        name: 'Sukhumvit / EmDistrict & Riverside',
        focus: 'Destination resorts, concept hubs & evening luxury',
        note: 'Cosmopolitan corridors connecting international travelers and local VIPs with elevated resort and gala collections.'
      }
    ],
    institutions: [
      {
        name: 'Central Embassy',
        district: 'Ploenchit · Chidlom',
        format: 'Ultra-Luxury Mall',
        note: 'Architecturally iconic luxury space blending international fashion flagships, bookshops, and art programming.'
      },
      {
        name: 'Siam Paragon',
        district: 'Siam',
        format: 'Flagship Luxury Mall',
        note: 'High-volume luxury benchmark serving affluent Thai households and international visitors.'
      },
      {
        name: 'EmQuartier & Emsphere',
        district: 'Phrom Phong · Sukhumvit',
        format: 'Luxury Retail District',
        note: 'Dynamic fashion hub pairing luxury boutiques with strong dining and contemporary lifestyle appeal.'
      },
      {
        name: 'ICONSIAM',
        district: 'Chao Phraya Riverside',
        format: 'Destination Luxury Complex',
        note: 'Riverfront landmark staging major luxury pop-ups, cultural events, and seasonal resort capsules.'
      }
    ],
    buyingCadence:
      'Year-round resort and occasionwear calendars drive buying—emphasize Cruise/Resort, Pre-Spring, and statement evening pieces over heavy winter coats.',
    climateNotes:
      'Hot tropical climate year-round with air-conditioned luxury interiors favors silk organza, fine lace, breathable linen, airy tailoring, and elevated resort separates.',
    faqs: [
      {
        q: 'What style direction resonates best with Bangkok luxury shoppers?',
        a: 'Expressive resortwear, luminous evening tailoring, refined lace and silk drapery, and statement accessories suited for weddings, social galas, and coastal travel.'
      },
      {
        q: 'Is Bangkok a growth market for independent European brands?',
        a: 'Yes—selective placements through Bangkok’s major mall collectives and multi-brand partners offer high visibility among both Thai collectors and regional luxury tourists.'
      }
    ]
  },
  {
    slug: 'sydney',
    city: 'Sydney',
    country: 'Australia',
    regionGroup: 'Oceania',
    marketRoute: '/au',
    mediaKey: 'homeSlideMaisonViure',
    heroTitle: 'Sydney Luxury Boutique & Department Store Guide',
    subtitle: 'Paddington, Double Bay & CBD — counter-seasonal luxury retail.',
    summary:
      'Sydney bridges relaxed coastal refinement with disciplined luxury buying, offering European and North American fashion houses a natural counter-seasonal revenue window across independent boutiques and prestige department stores.',
    leadQuote:
      'Smart counter-seasonal delivery transforms Sydney from an afterthought into a margin-enhancing extension of your core northern-hemisphere calendar.',
    districts: [
      {
        name: 'Paddington',
        focus: 'Independent luxury boutiques & Australian designers',
        note: 'Historic terrace-lined village hosting refined multi-brand concept stores, resort labels, and intimate showroom edits.'
      },
      {
        name: 'Double Bay',
        focus: 'Affluent eastern suburbs & private client retail',
        note: 'Walkable harborside precinct focused on understated coastal luxury, fine cashmere, and high-touch personal styling.'
      },
      {
        name: 'CBD & Castlereagh Street',
        focus: 'Department stores & heritage luxury arcades',
        note: 'Central luxury corridor uniting historic sandstone arcades with international flagship boutiques and flagship beauty halls.'
      }
    ],
    institutions: [
      {
        name: 'David Jones Flagship',
        district: 'Elizabeth Street · CBD',
        format: 'Heritage Department Store',
        note: 'Australia’s premier luxury department store flagship curating global designers alongside refined local labels.'
      },
      {
        name: 'The Strand Arcade',
        district: 'CBD',
        format: 'Historic Luxury Arcade',
        note: 'Victorian arcade dedicated to independent fashion designers, bespoke craft, and niche fragrance.'
      },
      {
        name: 'Westfield Sydney & Castlereagh Street',
        district: 'CBD',
        format: 'Luxury Flagship Corridor',
        note: 'Primary international luxury retail stretch anchoring global houses and accessories flagships.'
      },
      {
        name: 'Paddington & Double Bay Multi-Brand Boutiques',
        district: 'Eastern Suburbs',
        format: 'Independent Select Stores',
        note: 'High-loyalty independent stockists excelling at resortwear, coastal tailoring, and quiet knitwear.'
      }
    ],
    buyingCadence:
      'Counter-seasonal timing: Northern Hemisphere SS deliveries align with Australia’s Autumn/Winter transitions, while Resort and AW collections can be strategically re-ordered for Sydney’s spring/summer peak.',
    climateNotes:
      'Mild winters (June–August) suit mid-weight wool, fine-gauge cashmere, and structured blazers; sunny coastal summers (November–March) drive strong demand for silk, cotton poplin, and fluid resortwear.',
    faqs: [
      {
        q: 'How does counter-seasonal buying work in Sydney?',
        a: 'Australia’s seasons mirror the reverse of Europe and North America, letting brands extend production runs of Resort and lightweight knitwear capsules when timed intentionally with buyer calendars.'
      },
      {
        q: 'Where do independent luxury labels find the strongest Sydney audience?',
        a: 'Paddington and Double Bay boutiques excel at building loyal community demand, complemented by David Jones for broader national awareness.'
      }
    ]
  },
  {
    slug: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    regionGroup: 'Middle East',
    marketRoute: '/ae',
    mediaKey: 'brandLishishiCashmereCard',
    heroTitle: 'Dubai Luxury Boutique & Department Store Guide',
    subtitle: 'DIFC, d3 & Downtown — cross-regional gateway linking Europe, Gulf & APAC.',
    summary:
      'Dubai sits at the crossroads of European fashion houses, Gulf private clients, and Asian luxury travelers, offering unmatched appetite for eveningwear, modest-compatible tailoring, and rare-fiber travel wardrobes.',
    leadQuote:
      'Dubai buyers think globally and buy decisively—collections offering elevated evening polish, fluid coverage, and breathable luxury fibers stand out immediately.',
    districts: [
      {
        name: 'Downtown Dubai',
        focus: 'Monumental flagship luxury & global department stores',
        note: 'International luxury capital hosting record-scale flagship avenues and high-ticket private client salons.'
      },
      {
        name: 'DIFC (Dubai International Financial Centre)',
        focus: 'Quiet luxury, galleries & appointment-only showrooms',
        note: 'Art and dining enclave favored for discreet trunk shows, fine knitwear, and contemporary tailoring.'
      },
      {
        name: 'Dubai Design District (d3) & Jumeirah',
        focus: 'Creative showrooms, coastal concepts & independent villas',
        note: 'Hub for regional designers, fashion council activations, and serene Jumeirah villa boutiques.'
      }
    ],
    institutions: [
      {
        name: 'The Dubai Mall Fashion Avenue',
        district: 'Downtown Dubai',
        format: 'Ultra-Luxury Mall',
        note: 'Global flagship powerhouse driving high-spend international tourism and regional VIP purchases.'
      },
      {
        name: 'Bloomingdale’s & Galeries Lafayette Dubai',
        district: 'Downtown Dubai',
        format: 'Luxury Department Stores',
        note: 'Major multi-brand department store anchors welcoming directional European and international labels.'
      },
      {
        name: 'Level Shoes',
        district: 'Downtown Dubai',
        format: 'Concept Destination',
        note: 'World-renowned specialty concept destination showcasing luxury curation and elevated client service.'
      },
      {
        name: 'DIFC & Jumeirah Concept Salons',
        district: 'DIFC · Jumeirah',
        format: 'Independent Concept Retail',
        note: 'Curated boutique spaces excelling at private styling, artisanal outerwear, and resort capsule drops.'
      }
    ],
    buyingCadence:
      'Aligned closely with Paris/Milan showroom calendars plus Ramadan/Eid capsule planning (often ordered 5–6 months ahead) and autumn/winter travel demand.',
    climateNotes:
      'Intense summer heat requires breathable silk, linen, and crisp unlined pieces indoors; cooler winter evenings (November–March) and European travel create strong appetite for fine cashmere wraps and structured evening coats.',
    faqs: [
      {
        q: 'What product adaptations help Western brands succeed in Dubai?',
        a: 'Offer modest-friendly sleeve and hem options, fluid silk or lightweight wool layers, strong eveningwear finishes, and refined travel cashmere alongside seasonal core silhouettes.'
      },
      {
        q: 'How does Dubai connect with Asia-Pacific showroom strategy?',
        a: 'Many collectors and wholesale groups span both Dubai and Asian hubs like Singapore, Hong Kong, and Tokyo—aligning seasonal pricing and capsule launches across both protects global brand consistency.'
      }
    ]
  }
];

export function getDirectoryCityBySlug(slug) {
  return DIRECTORY_CITIES.find((c) => c.slug === slug);
}

export function getLocalizedDirectory(locale = 'en') {
  const dict = LOCALIZED_DIRECTORY[locale];
  if (!dict) return DIRECTORY_CITIES;
  return DIRECTORY_CITIES.map((city) => (dict[city.slug] ? { ...city, ...dict[city.slug] } : city));
}

export function getLocalizedDirectoryCityBySlug(slug, locale = 'en') {
  const base = getDirectoryCityBySlug(slug);
  if (!base) return undefined;
  const override = LOCALIZED_DIRECTORY[locale]?.[slug];
  return override ? { ...base, ...override } : base;
}
