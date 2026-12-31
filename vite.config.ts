import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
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
  'privacy-policy',
  'owners',
  'owner',
]

function normalizeBase(value: string | undefined): string {
  const raw = (value ?? '/').trim() || '/'
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

function githubPagesSpaFallback(base: string): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      const indexHtml = resolve(dist, 'index.html')
      if (!existsSync(indexHtml)) return

      for (const route of spaRoutes) {
        const dir = resolve(dist, route)
        mkdirSync(dir, { recursive: true })
        copyFileSync(indexHtml, resolve(dir, 'index.html'))
      }

      const fallback404 = resolve(process.cwd(), 'public/404.html')
      if (existsSync(fallback404)) {
        const html = readFileSync(fallback404, 'utf8').replaceAll('__AIM_BASE_URL__', base)
        writeFileSync(resolve(dist, '404.html'), html)
      }
    },
  }
}

const base = normalizeBase(process.env.VITE_BASE_PATH)

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), githubPagesSpaFallback(base)],
})
