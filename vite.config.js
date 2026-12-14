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

export default defineConfig({
  base: '/',
  plugins: [react(), injectProductionSecurityMeta()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
          gsap: ['gsap', '@gsap/react'],
          'world-map': ['dotted-map/without-countries', 'proj4']
        }
      }
    }
  }
});
