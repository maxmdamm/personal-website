import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages serves 404.html for unknown paths. Make it the built app,
// so deep links like /about load the site instead of a blank page.
const spaFallback = () => ({
  name: 'spa-fallback-404',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), spaFallback()],
})
