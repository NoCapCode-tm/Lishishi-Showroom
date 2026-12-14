import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public', 'sitemap.xml');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');

if (!fs.existsSync(SITEMAP)) {
  throw new Error(`Missing sitemap at ${SITEMAP}. Run generate-sitemap.mjs first.`);
}
if (!fs.existsSync(SSR_ENTRY)) {
  throw new Error(`Missing SSR bundle at ${SSR_ENTRY}. Run vite build --ssr first.`);
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const sitemapXml = fs.readFileSync(SITEMAP, 'utf8');

const locMatches = [...sitemapXml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => {
  const u = new URL(m[1]);
  return u.pathname || '/';
});

const uniqueRoutes = [...new Set(locMatches)];
const { render } = await import(pathToFileURL(SSR_ENTRY).href);

function injectRouteHtml(baseHtml, routeHtml, helmet) {
  const htmlAttrs = helmet.htmlAttributes?.toString() || 'lang="en" dir="ltr"';
  const titleStr = helmet.title?.toString() || '';
  const metaStr = helmet.meta?.toString() || '';
  const linkStr = helmet.link?.toString() || '';
  const scriptStr = helmet.script?.toString() || '';

  let doc = baseHtml;

  // Replace <html> attributes with exact route lang + dir
  doc = doc.replace(/<html\b[^>]*>/i, `<html ${htmlAttrs}>`);

  // Replace static fallback <title>, <meta name="description">, and <meta name="robots">
  if (titleStr) {
    doc = doc.replace(/<title>[\s\S]*?<\/title>/i, '');
  }
  if (metaStr.includes('name="description"')) {
    doc = doc.replace(/<meta\s+name="description"[\s\S]*?\/>/i, '');
  }
  if (metaStr.includes('name="robots"')) {
    doc = doc.replace(/<meta\s+name="robots"[\s\S]*?\/>/i, '');
  }

  const headInject = [titleStr, metaStr, linkStr, scriptStr].filter(Boolean).join('\n    ');
  doc = doc.replace('</head>', `    ${headInject}\n  </head>`);
  doc = doc.replace('<div id="root"></div>', `<div id="root">${routeHtml}</div>`);

  return doc;
}

const startTime = Date.now();
let count = 0;

for (const route of uniqueRoutes) {
  const { html, helmet } = render(route);
  const fullDoc = injectRouteHtml(template, html, helmet);

  if (route === '/') {
    fs.writeFileSync(path.join(DIST, 'index.html'), fullDoc, 'utf8');
  } else {
    const cleanRel = route.replace(/^\/+|\/+$/g, '');
    // Write BOTH dist/<route>.html (direct HTTP 200 on GitHub Pages without trailing-slash redirect)
    // AND dist/<route>/index.html (HTTP 200 when requested with trailing slash)
    const flatFile = path.join(DIST, `${cleanRel}.html`);
    fs.mkdirSync(path.dirname(flatFile), { recursive: true });
    fs.writeFileSync(flatFile, fullDoc, 'utf8');

    const dirIndex = path.join(DIST, cleanRel, 'index.html');
    fs.mkdirSync(path.dirname(dirIndex), { recursive: true });
    fs.writeFileSync(dirIndex, fullDoc, 'utf8');
  }

  count += 1;
}

const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
console.log(`Prerendered ${count} static HTML route(s) (both <route>.html and <route>/index.html) in ${elapsed}s.`);
