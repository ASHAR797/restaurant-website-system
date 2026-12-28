import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import site from './src/data/site.json'

// Fills the title, favicon and link preview from site.json at build time
const fill = (html) => html.replace(/%(\w+)%/g, (_, key) => {
  const value = key === 'ogImage' ? (site.url ? `${site.url.replace(/\/$/, '')}/${site.hero.image}` : site.hero.image) : site[key]
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
})

export default defineConfig({
  plugins: [react(), { name: 'site-meta', transformIndexHtml: { order: 'pre', handler: fill } }],
})
