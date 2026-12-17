import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { pageMeta } from './src/data/site.js'

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        return html
          .replace('__PORTFOLIO_TITLE__', escapeHtml(pageMeta.title))
          .replace('__PORTFOLIO_DESCRIPTION__', escapeHtml(pageMeta.description))
      },
    },
  ],
})
