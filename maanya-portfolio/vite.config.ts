import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * The site is one React app with a few pages (see src/router.ts).
 * Static hosts only serve files that exist, so the build writes a copy of index.html
 * for every page: dist/research/index.html, dist/bookshelf/index.html, and dist/404.html.
 * Opening or refreshing maanya.dev/research then works without any host rewrite rules.
 */
const PAGES = ['research', 'bookshelf']

function pageEntries(): Plugin {
  return {
    name: 'page-entries',
    apply: 'build',
    // after Vite has written dist/index.html
    writeBundle(options) {
      const dir = options.dir ?? 'dist'
      const html = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const page of PAGES) {
        mkdirSync(join(dir, page), { recursive: true })
        writeFileSync(join(dir, page, 'index.html'), html)
      }
      writeFileSync(join(dir, '404.html'), html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageEntries()],
})
