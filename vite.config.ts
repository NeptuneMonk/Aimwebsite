import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const spaRoutes = [
  'property-management',
  'available-rentals',
  'tenant-resources',
  'owner-resources',
  'about',
  'contact',
  'renting-in-aberdeen',
  'choosing-a-property-manager',
  'living-in-aberdeen',
  'rent-assistance-aberdeen',
  'privacy',
]

function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      const indexHtml = resolve(dist, 'index.html')
      if (!existsSync(indexHtml)) return

      copyFileSync(indexHtml, resolve(dist, '404.html'))

      for (const route of spaRoutes) {
        const dir = resolve(dist, route)
        mkdirSync(dir, { recursive: true })
        copyFileSync(indexHtml, resolve(dir, 'index.html'))
      }
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), githubPagesSpaFallback()],
})
