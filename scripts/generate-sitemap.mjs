import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE_DOMAIN, REGION_ROUTES, HREFLANG_ALTERNATES } from '../src/i18n/locales.js';
import { BRANDS } from '../src/data/brands.js';
import { INSIGHTS } from '../src/data/insights.js';
import { DIRECTORY_CITIES } from '../src/data/directory.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outPath = path.join(rootDir, 'public', 'sitemap.xml');

const CORE_PATHS = [
  '/',
  '/about',
  '/about/founder',
  '/services',
  '/brands',
  ...BRANDS.map((b) => `/brands/${b.slug}`),
  '/apac-network',
  '/insights',
  ...INSIGHTS.map((a) => `/insights/${a.slug}`),
  '/directory',
  ...DIRECTORY_CITIES.map((c) => `/directory/${c.slug}`),
  // '/fashion-weeks', // temporarily hidden — uncomment to re-enable
  '/partner-with-us',
  '/contact',
  '/retail-partners',
  '/collaborate'
];

// Deduplicate route prefixes (REGION_ROUTES has both x-default and en mapped to '/')
const uniqueRouteEntries = [];
const seenRoutes = new Set();
for (const entry of REGION_ROUTES) {
  if (!seenRoutes.has(entry.route)) {
    seenRoutes.add(entry.route);
    uniqueRouteEntries.push(entry);
  }
}

function buildUrl(basePath, prefix) {
  const cleanPrefix = prefix === '/' ? '' : prefix;
  if (basePath === '/') {
    return cleanPrefix ? `${BASE_DOMAIN}${cleanPrefix}` : `${BASE_DOMAIN}/`;
  }
  return `${BASE_DOMAIN}${cleanPrefix}${basePath}`;
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const today = new Date().toISOString().split('T')[0];
const urlEntries = [];

for (const basePath of CORE_PATHS) {
  const priority =
    basePath === '/'
      ? '1.0'
      : basePath.startsWith('/brands/') || basePath.startsWith('/insights/')
      ? '0.8'
      : '0.9';

  // Valid ISO hreflang alternates only (omits null hubs /apac and /eu per Google Search Console rules)
  const alternateLinks = HREFLANG_ALTERNATES.map((alt) => {
    const href = escapeXml(buildUrl(basePath, alt.route));
    return `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${href}" />`;
  }).join('\n');

  for (const entry of uniqueRouteEntries) {
    const loc = escapeXml(buildUrl(basePath, entry.route));
    urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.route === '/' ? priority : '0.7'}</priority>
${alternateLinks}
  </url>`);
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlEntries.join('\n')}
</urlset>
`;

fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${urlEntries.length} URLs at ${outPath}`);
