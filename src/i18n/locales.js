export const BASE_DOMAIN = 'https://lishishishowroom.com';
export const DEFAULT_LOCALE = 'en';

export const LOCALES = [
  // Launch (Core 10)
  {
    code: 'en',
    englishName: 'English',
    nativeLabel: 'English',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'en_US'
  },
  {
    code: 'ko',
    englishName: 'Korean',
    nativeLabel: '한국어',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'ko_KR'
  },
  {
    code: 'ja',
    englishName: 'Japanese',
    nativeLabel: '日本語',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'ja_JP'
  },
  {
    code: 'zh-Hans',
    englishName: 'Chinese (Simplified)',
    nativeLabel: '简体中文',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'zh_CN'
  },
  {
    code: 'zh-Hant',
    englishName: 'Chinese (Traditional)',
    nativeLabel: '繁體中文',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'zh_TW'
  },
  {
    code: 'ar',
    englishName: 'Arabic',
    nativeLabel: 'العربية',
    dir: 'rtl',
    phase: 1,
    ogLocale: 'ar_AE'
  },
  {
    code: 'fr',
    englishName: 'French',
    nativeLabel: 'Français',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'fr_FR'
  },
  {
    code: 'de',
    englishName: 'German',
    nativeLabel: 'Deutsch',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'de_DE'
  },
  {
    code: 'it',
    englishName: 'Italian',
    nativeLabel: 'Italiano',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'it_IT'
  },
  {
    code: 'es',
    englishName: 'Spanish',
    nativeLabel: 'Español',
    dir: 'ltr',
    phase: 1,
    ogLocale: 'es_ES'
  },
  // Phase 2 (Add 5)
  {
    code: 'id',
    englishName: 'Indonesian',
    nativeLabel: 'Bahasa Indonesia',
    dir: 'ltr',
    phase: 2,
    ogLocale: 'id_ID'
  },
  {
    code: 'th',
    englishName: 'Thai',
    nativeLabel: 'ไทย',
    dir: 'ltr',
    phase: 2,
    ogLocale: 'th_TH'
  },
  {
    code: 'vi',
    englishName: 'Vietnamese',
    nativeLabel: 'Tiếng Việt',
    dir: 'ltr',
    phase: 2,
    ogLocale: 'vi_VN'
  },
  {
    code: 'nl',
    englishName: 'Dutch',
    nativeLabel: 'Nederlands',
    dir: 'ltr',
    phase: 2,
    ogLocale: 'nl_NL'
  },
  {
    code: 'pt',
    englishName: 'Portuguese',
    nativeLabel: 'Português',
    dir: 'ltr',
    phase: 2,
    ogLocale: 'pt_PT'
  }
];

export const LOCALE_MAP = new Map(LOCALES.map((l) => [l.code, l]));
export const LOCALE_CODE_SET = new Map(
  LOCALES.map((l) => [l.code.toLowerCase(), l.code])
);

/**
 * Final Production URL & hreflang Route Map
 * Base domain: https://lishishishowroom.com
 * Single-language markets use /{country}; bilingual/multilingual markets add /{country}/{lang}.
 * Rest of APAC (/apac) and Rest of Europe (/eu) are indexable regional hubs omitted from ISO hreflang codes.
 */
export const REGION_ROUTES = [
  // Global Fallback
  { region: 'Global / Unmatched', country: 'global', route: '/', locale: 'en', hreflang: 'x-default', isPrimaryForLocale: true },
  { region: 'Global (English)', country: 'global', route: '/', locale: 'en', hreflang: 'en', isPrimaryForLocale: false },

  // Priority Special Markets (US, UAE, Australia)
  { region: 'United States', country: 'us', route: '/us', locale: 'en', hreflang: 'en-US' },
  { region: 'United Arab Emirates', country: 'ae', route: '/ae', locale: 'en', hreflang: 'en-AE' },
  { region: 'United Arab Emirates (Arabic)', country: 'ae', route: '/ae/ar', locale: 'ar', hreflang: 'ar-AE', isPrimaryForLocale: true },
  { region: 'Australia', country: 'au', route: '/au', locale: 'en', hreflang: 'en-AU' },

  // APAC Dedicated Routes
  { region: 'South Korea', country: 'kr', route: '/kr', locale: 'ko', hreflang: 'ko-KR', isPrimaryForLocale: true },
  { region: 'Japan', country: 'jp', route: '/jp', locale: 'ja', hreflang: 'ja-JP', isPrimaryForLocale: true },
  { region: 'China (Mainland)', country: 'cn', route: '/cn', locale: 'zh-Hans', hreflang: 'zh-Hans-CN', isPrimaryForLocale: true },
  { region: 'Hong Kong', country: 'hk', route: '/hk', locale: 'zh-Hant', hreflang: 'zh-Hant-HK' },
  { region: 'Hong Kong (English)', country: 'hk', route: '/hk/en', locale: 'en', hreflang: 'en-HK' },
  { region: 'Taiwan', country: 'tw', route: '/tw', locale: 'zh-Hant', hreflang: 'zh-Hant-TW', isPrimaryForLocale: true },
  { region: 'Singapore', country: 'sg', route: '/sg', locale: 'en', hreflang: 'en-SG' },
  { region: 'Singapore (Chinese)', country: 'sg', route: '/sg/zh', locale: 'zh-Hans', hreflang: 'zh-Hans-SG' },
  { region: 'New Zealand', country: 'nz', route: '/nz', locale: 'en', hreflang: 'en-NZ' },
  { region: 'Indonesia', country: 'id', route: '/id', locale: 'id', hreflang: 'id-ID', isPrimaryForLocale: true },
  { region: 'Thailand', country: 'th', route: '/th', locale: 'th', hreflang: 'th-TH', isPrimaryForLocale: true },
  { region: 'Vietnam', country: 'vn', route: '/vn', locale: 'vi', hreflang: 'vi-VN', isPrimaryForLocale: true },
  { region: 'Malaysia', country: 'my', route: '/my', locale: 'en', hreflang: 'en-MY' },
  { region: 'Philippines', country: 'ph', route: '/ph', locale: 'en', hreflang: 'en-PH' },
  { region: 'India', country: 'in', route: '/in', locale: 'en', hreflang: 'en-IN' },
  { region: 'Rest of APAC Hub', country: 'apac', route: '/apac', locale: 'en', hreflang: null },

  // Europe Dedicated Routes
  { region: 'United Kingdom', country: 'uk', route: '/uk', locale: 'en', hreflang: 'en-GB' },
  { region: 'Ireland', country: 'ie', route: '/ie', locale: 'en', hreflang: 'en-IE' },
  { region: 'France', country: 'fr', route: '/fr', locale: 'fr', hreflang: 'fr-FR', isPrimaryForLocale: true },
  { region: 'Germany', country: 'de', route: '/de', locale: 'de', hreflang: 'de-DE', isPrimaryForLocale: true },
  { region: 'Italy', country: 'it', route: '/it', locale: 'it', hreflang: 'it-IT', isPrimaryForLocale: true },
  { region: 'Spain', country: 'es', route: '/es', locale: 'es', hreflang: 'es-ES', isPrimaryForLocale: true },
  { region: 'Netherlands', country: 'nl', route: '/nl', locale: 'nl', hreflang: 'nl-NL', isPrimaryForLocale: true },
  { region: 'Belgium', country: 'be', route: '/be', locale: 'fr', hreflang: 'fr-BE' },
  { region: 'Belgium (Dutch)', country: 'be', route: '/be/nl', locale: 'nl', hreflang: 'nl-BE' },
  { region: 'Switzerland', country: 'ch', route: '/ch', locale: 'de', hreflang: 'de-CH' },
  { region: 'Switzerland (French)', country: 'ch', route: '/ch/fr', locale: 'fr', hreflang: 'fr-CH' },
  { region: 'Switzerland (Italian)', country: 'ch', route: '/ch/it', locale: 'it', hreflang: 'it-CH' },
  { region: 'Austria', country: 'at', route: '/at', locale: 'de', hreflang: 'de-AT' },
  { region: 'Portugal', country: 'pt', route: '/pt', locale: 'pt', hreflang: 'pt-PT', isPrimaryForLocale: true },
  { region: 'Rest of Europe Hub', country: 'eu', route: '/eu', locale: 'en', hreflang: null }
];

// Valid ISO hreflang entries only (excludes null regional hubs like /apac and /eu)
export const HREFLANG_ALTERNATES = REGION_ROUTES.filter((r) => Boolean(r.hreflang));

export const ROUTE_PREFIX_MAP = new Map(
  REGION_ROUTES.filter((r) => r.route !== '/').map((r) => [r.route.slice(1).toLowerCase(), r])
);
