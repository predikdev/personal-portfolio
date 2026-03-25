// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
  site: 'https://your-domain.com', // TODO: změň na svou doménu
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
})
