import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Serve even small font subsets as files for font-src 'self'.
    assetsInlineLimit: file => file.endsWith('.woff2') ? false : undefined,
  },
})
