import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { MOVED, PAGES } from './src/routes.js'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/** Writes one index.html per page, so every address opens on any static host. */
function pages() {
  let out
  return {
    name: 'nexora-pages',
    apply: 'build',
    configResolved(config) {
      out = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const html = readFileSync(join(out, 'index.html'), 'utf8')
      const moved = Object.entries(MOVED).map(([from, to]) => [from, PAGES[to]])
      for (const [path, page] of [...Object.entries(PAGES), ...moved]) {
        const made = html
          .replace(/<title>.*?<\/title>/s, () => `<title>${escape(page.title)}</title>`)
          .replace(/(<meta name="description" content=").*?(")/s, (_, a, b) => a + escape(page.description) + b)
        mkdirSync(join(out, path), { recursive: true })
        writeFileSync(join(out, path, 'index.html'), made)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), pages()],
  server: {
    host: true,
  },
})
