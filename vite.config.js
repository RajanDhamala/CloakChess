import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json' with { type: 'json' }
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    crx({ manifest, contentScripts: { standaloneFiles: ['content.js'] } }),
    tailwindcss(),
  ],
})
