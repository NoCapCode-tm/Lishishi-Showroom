import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_API_URL = 'https://lishishi-showroom-ss.onrender.com';
const COUNTRIES_API_ORIGIN = 'https://countries.dev';

function resolveApiOrigin(rawUrl) {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
  } catch {
    return '';
  }
  return '';
}

function injectProductionSecurityMeta(apiOrigin) {
  return {
    name: 'inject-production-security-meta',
    apply: 'build',
    transformIndexHtml(html) {
      const connectSources = ["'self'", apiOrigin, COUNTRIES_API_ORIGIN].filter(Boolean);
      const connectSrc = `connect-src ${connectSources.join(' ')}`;
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https://res.cloudinary.com",
        connectSrc,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:"
      ].join('; ');

      const securityTags = [
        `    <meta http-equiv="Content-Security-Policy" content="${csp}" />`,
        '    <meta http-equiv="X-Content-Type-Options" content="nosniff" />',
        '    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()" />'
      ].join('\n');

      return html.replace('<!-- __PROD_SECURITY_HEADERS__ -->', securityTags);
    }
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const apiOrigin = resolveApiOrigin(env.VITE_API_URL || process.env.VITE_API_URL || DEFAULT_API_URL);

  return {
    base: '/',
    plugins: [react(), injectProductionSecurityMeta(apiOrigin)],
    ssr: {
      noExternal: ['react-helmet-async']
    },
    build: {
      outDir: isSsrBuild ? 'dist-ssr' : 'dist',
      sourcemap: false,
      minify: 'esbuild',
      cssCodeSplit: true,
      rollupOptions: isSsrBuild
        ? {}
        : {
            output: {
              manualChunks(id) {
                if (id.includes('/src/i18n/translations/')) {
                  return 'i18n';
                }
                if (
                  id.includes('/node_modules/react/') ||
                  id.includes('/node_modules/react-dom/') ||
                  id.includes('/node_modules/react-router-dom/') ||
                  id.includes('/node_modules/react-helmet-async/')
                ) {
                  return 'react';
                }
                if (id.includes('/node_modules/gsap/') || id.includes('/node_modules/@gsap/')) {
                  return 'gsap';
                }
                if (
                  id.includes('/node_modules/dotted-map/') ||
                  id.includes('/node_modules/proj4/') ||
                  id.includes('/src/data/worldMap.json')
                ) {
                  return 'world-map';
                }
                return undefined;
              }
            }
          }
    }
  };
});
