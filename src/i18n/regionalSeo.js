/**
 * Regional SEO, Custom Titles, Descriptions, and Schema.org Metadata
 * Tailors title, description, spatialCoverage, areaServed, and audience per route (/us, /eu, /apac, /uk, /kr, etc.).
 * Keeps canonical English `countryLabel` for Schema.org entity resolution and uses `titleCountryLabel` for localized <title> display.
 */

export const REGIONAL_SEO_PROFILES = {
  global: {
    countryLabel: 'Global',
    titleCountryLabel: 'Global',
    regionTag: '',
    areaServed: [
      'South Korea', 'Japan', 'China', 'Hong Kong', 'Taiwan',
      'Singapore', 'Thailand', 'Indonesia', 'Vietnam', 'Philippines',
      'Malaysia', 'Australia', 'New Zealand', 'India'
    ],
    spatialCoverage: 'Asia-Pacific & Global',
    titleSuffix: 'Lishishi Showroom',
    descriptionPrefix: '',
    ogLocale: 'en_US'
  },
  us: {
    countryLabel: 'United States',
    titleCountryLabel: 'US',
    regionTag: 'United States → APAC',
    areaServed: ['United States', 'South Korea', 'Japan', 'China', 'Singapore', 'Australia'],
    spatialCoverage: 'United States & Asia-Pacific',
    titleSuffix: 'Lishishi Showroom US · APAC Expansion for American Luxury Brands',
    descriptionPrefix:
      'Dedicated Asia-Pacific market entry, wholesale distribution, and luxury retail placement for US and North American fashion houses.',
    ogLocale: 'en_US'
  },
  ae: {
    countryLabel: 'United Arab Emirates',
    titleCountryLabel: 'UAE',
    regionTag: 'UAE & Middle East',
    areaServed: ['United Arab Emirates', 'Saudi Arabia', 'South Korea', 'Singapore', 'Japan'],
    spatialCoverage: 'United Arab Emirates',
    titleSuffix: 'Lishishi Showroom UAE · Luxury Fashion Representation',
    descriptionPrefix:
      'Luxury fashion representation, private retail appointments, and cross-regional brand alignment connecting Dubai, Abu Dhabi, and Asia-Pacific.',
    ogLocale: 'en_AE'
  },
  au: {
    countryLabel: 'Australia',
    titleCountryLabel: 'Australia',
    regionTag: 'Australia · Oceania',
    areaServed: ['Australia', 'New Zealand', 'Singapore', 'South Korea', 'Japan'],
    spatialCoverage: 'Australia',
    titleSuffix: 'Lishishi Showroom Australia · Luxury Retail & Wholesale',
    descriptionPrefix:
      'Curated luxury brand representation and counter-seasonal wholesale partnerships for Sydney, Melbourne, and Australian independent retailers.',
    ogLocale: 'en_AU'
  },
  kr: {
    countryLabel: 'South Korea',
    titleCountryLabel: '한국',
    regionTag: '서울 플래그십 허브',
    areaServed: ['South Korea', 'Japan', 'China', 'Singapore', 'Asia-Pacific'],
    spatialCoverage: 'Seoul, South Korea',
    titleSuffix: 'Lishishi Showroom Korea · 서울 럭셔리 패션 쇼룸',
    descriptionPrefix:
      '서울 기반 럭셔리 패션 쇼룸 Lishishi Showroom의 한국 및 아시아 태평양 백화점·편집숍 진출 전략.',
    ogLocale: 'ko_KR'
  },
  jp: {
    countryLabel: 'Japan',
    titleCountryLabel: '日本',
    regionTag: '日本 · 東京・大阪',
    areaServed: ['Japan', 'South Korea', 'Taiwan', 'Singapore'],
    spatialCoverage: 'Japan',
    titleSuffix: 'Lishishi Showroom Japan · 日本ラグジュアリー展開',
    descriptionPrefix:
      '東京・大阪の主要百貨店や厳選セレクトショップに向けた欧米ラグジュアリーブランドの市場展開とホールセール支援。',
    ogLocale: 'ja_JP'
  },
  cn: {
    countryLabel: 'China Mainland',
    titleCountryLabel: '中国',
    regionTag: '中国 · 上海与北京',
    areaServed: ['China', 'Hong Kong', 'Taiwan', 'South Korea'],
    spatialCoverage: 'China Mainland',
    titleSuffix: 'Lishishi Showroom China · 中国奢侈品零售与品牌代理',
    descriptionPrefix:
      '面向上海、北京及成都高端商业体与买手店的西方奢侈时装品牌精准落位与区域增长策略。',
    ogLocale: 'zh_CN'
  },
  hk: {
    countryLabel: 'Hong Kong SAR',
    titleCountryLabel: '香港',
    regionTag: '香港奢華時尚樞紐',
    areaServed: ['Hong Kong', 'China', 'Taiwan', 'Singapore'],
    spatialCoverage: 'Hong Kong SAR',
    titleSuffix: 'Lishishi Showroom 香港 · 奢華時尚展廳',
    descriptionPrefix:
      '為香港頂級百貨、多元品牌精品店及私人客戶沙龍嚴選歐洲與北美奢華時裝系列，提供專業品牌代理與批發合作。',
    ogLocale: 'zh_HK'
  },
  tw: {
    countryLabel: 'Taiwan',
    titleCountryLabel: '台灣',
    regionTag: '台灣 · 台北',
    areaServed: ['Taiwan', 'Hong Kong', 'Japan', 'South Korea'],
    spatialCoverage: 'Taiwan',
    titleSuffix: 'Lishishi Showroom Taiwan · 台灣精品時尚代理',
    descriptionPrefix:
      '為台北及台灣高端百貨與獨立精品選品店引薦歐洲與北美奢華設計品牌。',
    ogLocale: 'zh_TW'
  },
  sg: {
    countryLabel: 'Singapore',
    titleCountryLabel: 'Singapore',
    regionTag: 'Singapore · ASEAN Hub',
    areaServed: ['Singapore', 'Malaysia', 'Thailand', 'Indonesia', 'Vietnam', 'Philippines'],
    spatialCoverage: 'Singapore',
    titleSuffix: 'Lishishi Showroom Singapore · Southeast Asia Luxury Hub',
    descriptionPrefix:
      'Regional luxury showroom partner connecting European resortwear and tailoring houses with flagship Singapore and ASEAN destinations.',
    ogLocale: 'en_SG'
  },
  nz: {
    countryLabel: 'New Zealand',
    titleCountryLabel: 'New Zealand',
    regionTag: 'New Zealand',
    areaServed: ['New Zealand', 'Australia', 'Asia-Pacific'],
    spatialCoverage: 'New Zealand',
    titleSuffix: 'Lishishi Showroom New Zealand · Independent Luxury Retail',
    descriptionPrefix:
      'Counter-seasonal luxury fashion buying access and boutique partnerships for Auckland and Wellington stockists.',
    ogLocale: 'en_NZ'
  },
  id: {
    countryLabel: 'Indonesia',
    titleCountryLabel: 'Indonesia',
    regionTag: 'Indonesia · Jakarta & Bali',
    areaServed: ['Indonesia', 'Singapore', 'Malaysia', 'Thailand'],
    spatialCoverage: 'Indonesia',
    titleSuffix: 'Lishishi Showroom Indonesia · Ekspansi Mode Mewah',
    descriptionPrefix:
      'Penempatan merek mewah Barat terkurasi untuk butik Jakarta dan destinasi resor eksklusif di Bali.',
    ogLocale: 'id_ID'
  },
  th: {
    countryLabel: 'Thailand',
    titleCountryLabel: 'ประเทศไทย',
    regionTag: 'ประเทศไทย · กรุงเทพฯ',
    areaServed: ['Thailand', 'Singapore', 'Vietnam', 'Indonesia'],
    spatialCoverage: 'Thailand',
    titleSuffix: 'Lishishi Showroom Thailand · ศูนย์กลางลักชัวรีกรุงเทพฯ',
    descriptionPrefix:
      'เชื่อมโยงแบรนด์หรูจากยุโรปและอเมริกาเหนือสู่ห้างสรรพสินค้าชั้นนำและบูติกในกรุงเทพฯ และภูเก็ต',
    ogLocale: 'th_TH'
  },
  vn: {
    countryLabel: 'Vietnam',
    titleCountryLabel: 'Việt Nam',
    regionTag: 'Việt Nam · TP.HCM & Hà Nội',
    areaServed: ['Vietnam', 'Singapore', 'Thailand'],
    spatialCoverage: 'Vietnam',
    titleSuffix: 'Lishishi Showroom Vietnam · Mạng lưới Xa xỉ APAC',
    descriptionPrefix:
      'Chiến lược thâm nhập thị trường và kết nối bán lẻ xa xỉ cho TP. Hồ Chí Minh và Hà Nội.',
    ogLocale: 'vi_VN'
  },
  my: {
    countryLabel: 'Malaysia',
    titleCountryLabel: 'Malaysia',
    regionTag: 'Malaysia · Kuala Lumpur',
    areaServed: ['Malaysia', 'Singapore', 'Thailand', 'Indonesia'],
    spatialCoverage: 'Malaysia',
    titleSuffix: 'Lishishi Showroom Malaysia · Luxury Retail Placement',
    descriptionPrefix:
      'Curated luxury fashion distribution and buyer representation for premier Kuala Lumpur destinations.',
    ogLocale: 'en_MY'
  },
  ph: {
    countryLabel: 'Philippines',
    titleCountryLabel: 'Philippines',
    regionTag: 'Philippines · Manila',
    areaServed: ['Philippines', 'Singapore', 'Hong Kong'],
    spatialCoverage: 'Philippines',
    titleSuffix: 'Lishishi Showroom Philippines · Manila Luxury Retail',
    descriptionPrefix:
      'Targeted luxury retail placement and wholesale access across Manila and Makati flagship boutiques.',
    ogLocale: 'en_PH'
  },
  in: {
    countryLabel: 'India',
    titleCountryLabel: 'India',
    regionTag: 'India · Mumbai & New Delhi',
    areaServed: ['India', 'United Arab Emirates', 'Singapore'],
    spatialCoverage: 'India',
    titleSuffix: 'Lishishi Showroom India · Luxury Retail & Market Entry',
    descriptionPrefix:
      'Strategic introductions for European and Western luxury fashion labels entering Mumbai and New Delhi concept destinations.',
    ogLocale: 'en_IN'
  },
  apac: {
    countryLabel: 'Rest of APAC Hub',
    titleCountryLabel: 'APAC',
    regionTag: 'Pan-APAC Regional Hub',
    areaServed: [
      'South Korea', 'Japan', 'China', 'Hong Kong', 'Taiwan',
      'Singapore', 'Thailand', 'Indonesia', 'Vietnam', 'Philippines',
      'Malaysia', 'Australia', 'New Zealand', 'India'
    ],
    spatialCoverage: 'Asia-Pacific',
    titleSuffix: 'Lishishi Showroom APAC Hub · 14 Asia-Pacific Luxury Markets',
    descriptionPrefix:
      'Regional Asia-Pacific hub uniting 14 priority luxury fashion markets through Seoul showroom leadership, buyer relationships, and localized retail intelligence.',
    ogLocale: 'en_SG'
  },
  uk: {
    countryLabel: 'United Kingdom',
    titleCountryLabel: 'UK',
    regionTag: 'United Kingdom → APAC',
    areaServed: ['United Kingdom', 'Ireland', 'South Korea', 'Japan', 'Singapore', 'Australia'],
    spatialCoverage: 'United Kingdom',
    titleSuffix: 'Lishishi Showroom UK · British Luxury Expansion in APAC',
    descriptionPrefix:
      'Strategic Asia-Pacific showroom representation, wholesale distribution, and department store placement for British and London luxury fashion houses.',
    ogLocale: 'en_GB'
  },
  ie: {
    countryLabel: 'Ireland',
    titleCountryLabel: 'Ireland',
    regionTag: 'Ireland → APAC',
    areaServed: ['Ireland', 'United Kingdom', 'Asia-Pacific'],
    spatialCoverage: 'Ireland',
    titleSuffix: 'Lishishi Showroom Ireland · Luxury Brand APAC Expansion',
    descriptionPrefix:
      'Connecting Irish heritage knitwear and luxury fashion houses with premier retail partners across Asia-Pacific.',
    ogLocale: 'en_IE'
  },
  fr: {
    countryLabel: 'France',
    titleCountryLabel: 'France',
    regionTag: 'France · Paris → APAC',
    areaServed: ['France', 'Belgium', 'Switzerland', 'South Korea', 'Japan', 'Singapore'],
    spatialCoverage: 'France',
    titleSuffix: 'Lishishi Showroom France · Maisons Françaises en Asie-Pacifique',
    descriptionPrefix:
      'Représentation sélective, distribution wholesale et placement retail en Asie-Pacifique pour les maisons françaises et parisiennes.',
    ogLocale: 'fr_FR'
  },
  de: {
    countryLabel: 'Germany',
    titleCountryLabel: 'Deutschland',
    regionTag: 'Deutschland → APAC',
    areaServed: ['Germany', 'Austria', 'Switzerland', 'South Korea', 'Japan', 'China'],
    spatialCoverage: 'Germany',
    titleSuffix: 'Lishishi Showroom Deutschland · APAC-Markteintritt',
    descriptionPrefix:
      'Kuratierte Markenrepräsentanz und strategische Einzelhandelsplatzierung in 14 asiatisch-pazifischen Luxusmärkten für deutsche Modehäuser.',
    ogLocale: 'de_DE'
  },
  it: {
    countryLabel: 'Italy',
    titleCountryLabel: 'Italia',
    regionTag: 'Italia · Milano → APAC',
    areaServed: ['Italy', 'Switzerland', 'South Korea', 'Japan', 'China', 'Singapore'],
    spatialCoverage: 'Italy',
    titleSuffix: 'Lishishi Showroom Italia · Dal Lusso Italiano all’APAC',
    descriptionPrefix:
      'Nata dall’esperienza milanese, la nostra rete collega le maison italiane di moda e maglieria ai migliori buyer dell’Asia-Pacifico.',
    ogLocale: 'it_IT'
  },
  es: {
    countryLabel: 'Spain',
    titleCountryLabel: 'España',
    regionTag: 'España → APAC',
    areaServed: ['Spain', 'Portugal', 'South Korea', 'Japan', 'Singapore'],
    spatialCoverage: 'Spain',
    titleSuffix: 'Lishishi Showroom España · Expansión en Asia-Pacífico',
    descriptionPrefix:
      'Representación estratégica y posicionamiento en grandes almacenes y boutiques de lujo en Asia-Pacífico para firmas españolas.',
    ogLocale: 'es_ES'
  },
  nl: {
    countryLabel: 'Netherlands',
    titleCountryLabel: 'Nederland',
    regionTag: 'Nederland → APAC',
    areaServed: ['Netherlands', 'Belgium', 'South Korea', 'Japan', 'Australia'],
    spatialCoverage: 'Netherlands',
    titleSuffix: 'Lishishi Showroom Nederland · APAC Luxe Expansie',
    descriptionPrefix:
      'Strategische merkvertegenwoordiging en retailplaatsing in Azië-Pacific voor Nederlandse modehuizen.',
    ogLocale: 'nl_NL'
  },
  be: {
    countryLabel: 'Belgium',
    titleCountryLabel: 'Belgique',
    regionTag: 'Belgique · Anvers & Bruxelles → APAC',
    areaServed: ['Belgium', 'France', 'Netherlands', 'South Korea', 'Japan'],
    spatialCoverage: 'Belgium',
    titleSuffix: 'Lishishi Showroom Belgique · Mode Belge en Asie-Pacifique',
    descriptionPrefix:
      'Accompagnement des maisons belges et anversoises vers les concept stores et grands magasins de référence en Asie-Pacifique.',
    ogLocale: 'fr_BE'
  },
  ch: {
    countryLabel: 'Switzerland',
    titleCountryLabel: 'Schweiz',
    regionTag: 'Schweiz → APAC',
    areaServed: ['Switzerland', 'Germany', 'France', 'Italy', 'South Korea', 'Japan'],
    spatialCoverage: 'Switzerland',
    titleSuffix: 'Lishishi Showroom Schweiz · Luxus-Repräsentanz APAC',
    descriptionPrefix:
      'Mehrsprachige Luxusmode-Repräsentanz für Schweizer Modehäuser mit erstklassigen Handelspartnern in 14 Märkten im Raum Asien-Pazifik.',
    ogLocale: 'de_CH'
  },
  at: {
    countryLabel: 'Austria',
    titleCountryLabel: 'Österreich',
    regionTag: 'Österreich → APAC',
    areaServed: ['Austria', 'Germany', 'Switzerland', 'Asia-Pacific'],
    spatialCoverage: 'Austria',
    titleSuffix: 'Lishishi Showroom Österreich · APAC Expansion',
    descriptionPrefix:
      'Gezielte Luxus-Einzelhandelsplatzierung und Großhandelsstrukturierung im Raum Asien-Pazifik.',
    ogLocale: 'de_AT'
  },
  pt: {
    countryLabel: 'Portugal',
    titleCountryLabel: 'Portugal',
    regionTag: 'Portugal → APAC',
    areaServed: ['Portugal', 'Spain', 'South Korea', 'Japan'],
    spatialCoverage: 'Portugal',
    titleSuffix: 'Lishishi Showroom Portugal · Expansão na Ásia-Pacífico',
    descriptionPrefix:
      'Representação de marcas de luxo e posicionamento retalhista na Ásia-Pacífico para casas portuguesas.',
    ogLocale: 'pt_PT'
  },
  eu: {
    countryLabel: 'Rest of Europe Hub',
    titleCountryLabel: 'Europe',
    regionTag: 'European Luxury → APAC Hub',
    areaServed: [
      'Europe', 'France', 'Italy', 'Germany', 'United Kingdom', 'Belgium',
      'Switzerland', 'Spain', 'Netherlands', 'South Korea', 'Japan', 'Singapore'
    ],
    spatialCoverage: 'Europe & Asia-Pacific',
    titleSuffix: 'Lishishi Showroom Europe Hub · European Fashion Houses Across APAC',
    descriptionPrefix:
      'Pan-European hub for independent luxury houses seeking disciplined market entry, wholesale management, and retail placement across 14 Asia-Pacific markets.',
    ogLocale: 'en_GB'
  }
};

/**
 * Secondary-language overrides for bilingual and multilingual regional routes.
 * Ensures <title>, meta description, og:locale, and regional hero copy always match the active locale.
 */
export const REGIONAL_LOCALE_OVERRIDES = {
  'ae:ar': {
    titleCountryLabel: 'الإمارات',
    regionTag: 'الإمارات والشرق الأوسط',
    titleSuffix: 'Lishishi Showroom الإمارات · تمثيل الأزياء الفاخرة',
    descriptionPrefix:
      'تمثيل الأزياء الفاخرة ومواعيد التجزئة الخاصة والتنسيق الإقليمي للعلامات بين دبي وأبوظبي وآسيا والمحيط الهادئ.',
    ogLocale: 'ar_AE'
  },
  'hk:en': {
    titleCountryLabel: 'Hong Kong',
    regionTag: 'Hong Kong Luxury Hub',
    titleSuffix: 'Lishishi Showroom Hong Kong · Luxury Fashion Showroom',
    descriptionPrefix:
      'Serving Hong Kong SAR luxury department stores, heritage multi-brand retailers, and private client salons with curated Western collections.',
    ogLocale: 'en_HK'
  },
  'sg:zh-Hans': {
    titleCountryLabel: '新加坡',
    regionTag: '新加坡 · 东盟枢纽',
    titleSuffix: 'Lishishi Showroom 新加坡 · 东南亚奢侈品时尚枢纽',
    descriptionPrefix:
      '立足新加坡的区域奢侈品展厅伙伴，连接欧洲度假时装与剪裁品牌及新加坡与东盟旗舰零售目的地。',
    ogLocale: 'zh_SG'
  },
  'be:nl': {
    titleCountryLabel: 'België',
    regionTag: 'België · Antwerpen & Brussel → APAC',
    titleSuffix: 'Lishishi Showroom België · Belgische Mode in APAC',
    descriptionPrefix:
      'Vertegenwoordiging voor Belgische en Antwerpse architecturale modehuizen bij toonaangevende conceptstores en warenhuizen in Azië-Pacific.',
    ogLocale: 'nl_BE'
  },
  'ch:fr': {
    titleCountryLabel: 'Suisse',
    regionTag: 'Suisse → APAC',
    titleSuffix: 'Lishishi Showroom Suisse · Représentation de Luxe APAC',
    descriptionPrefix:
      'Représentation multilingue de maisons suisses de luxe auprès des meilleurs partenaires retail dans 14 marchés d’Asie-Pacifique.',
    ogLocale: 'fr_CH'
  },
  'ch:it': {
    titleCountryLabel: 'Svizzera',
    regionTag: 'Svizzera → APAC',
    titleSuffix: 'Lishishi Showroom Svizzera · Rappresentanza di Lusso APAC',
    descriptionPrefix:
      'Rappresentanza multilingue per le maison svizzere del lusso con partner retail d’eccellenza in 14 mercati dell’Asia-Pacifico.',
    ogLocale: 'it_CH'
  }
};

export function getRegionalProfile(regionSlug, locale) {
  const slug = regionSlug || 'global';
  const base = REGIONAL_SEO_PROFILES[slug] || REGIONAL_SEO_PROFILES.global;
  const override = REGIONAL_LOCALE_OVERRIDES[`${slug}:${locale}`] || {};

  return {
    ...base,
    ...override,
    regionSlug: slug,
    titleCountryLabel: override.titleCountryLabel || base.titleCountryLabel || base.countryLabel,
    ogLocale: override.ogLocale || base.ogLocale
  };
}
