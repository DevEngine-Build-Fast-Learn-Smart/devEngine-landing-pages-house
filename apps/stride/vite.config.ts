import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Base path resolution — required for GitHub Pages project sites.
 * Local dev / plain `vite build`: "/"
 * Pages build (GITHUB_PAGES=true): "/<repository-name>/<app-slug>/"
 */
const design = JSON.parse(
  readFileSync(new URL('./design.config.json', import.meta.url), 'utf8'),
) as { slug: string }

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function resolveBase(): string {
  if (process.env.GITHUB_PAGES !== 'true') return '/'

  if (!SLUG_PATTERN.test(design.slug)) {
    throw new Error(`design.config.json slug "${design.slug}" is not URL-safe (use lowercase-kebab-case).`)
  }

  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'dev-engine-landing-pages'
  if (repo.toLowerCase().endsWith('.github.io')) return `/${design.slug}/`
  return `/${repo}/${design.slug}/`
}

function heroPreload(base: string): Plugin {
  return {
    name: 'stride-hero-preload',
    transformIndexHtml() {
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/avif',
            imagesrcset: `${base}images/editorial/ed-hero-720.avif 720w, ${base}images/editorial/ed-hero-1440.avif 1440w`,
            imagesizes: '(max-width: 768px) 96vw, 760px',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ]
    },
  }
}

export default defineConfig(() => {
  const base = resolveBase()
  return {
    base,
    plugins: [react(), tailwindcss(), heroPreload(base)],
  }
})
