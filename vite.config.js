import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function injectProductionSecurityMeta() {
  return {
    name: 'inject-production-security-meta',
    apply: 'build',
    transformIndexHtml(html) {
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data:",
        "connect-src 'self'",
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

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react(), injectProductionSecurityMeta()],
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
}));
