import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const robotsDirective = 'noindex, nofollow';

export default defineConfig(({ isPreview }) => ({
  // The production preview must never fall back to index.html for missing pages.
  appType: isPreview ? 'mpa' : 'spa',
  server: { headers: { 'X-Robots-Tag': robotsDirective } },
  preview: { headers: {} },
  plugins: [
    react(),
    {
      name: 'portfolio-routes',
      configurePreviewServer(server) {
        // Mirror the built environment even when preview runs in a new shell.
        const development = readFileSync('dist/index.html', 'utf8').includes('name="robots" content="noindex, nofollow"');
        server.middlewares.use((request, response, next) => {
          if (development) response.setHeader('X-Robots-Tag', robotsDirective);
          const path = request.url?.split('?')[0] ?? '';
          if (['/sk', '/sk.html', '/sk/index.html', '/en', '/en/', '/en/index.html', '/index.html'].includes(path)) {
            response.writeHead(301, { Location: path.startsWith('/sk') ? '/sk/' : '/' });
            response.end();
          } else next();
        });
      },
    },
  ],
  build: {
    // Serve even small font subsets as files for font-src 'self'.
    assetsInlineLimit: file => file.endsWith('.woff2') ? false : undefined,
  },
}))
