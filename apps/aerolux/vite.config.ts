import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Base path resolution — required for GitHub Pages project sites.
 *
 * Local dev / plain `vite build`:  "/"
 * Pages build (GITHUB_PAGES=true): "/<repository-name>/<app-slug>/"
 *
 * The repository name comes from GITHUB_REPOSITORY ("owner/repo") in GitHub Actions,
 * falling back to "dev-engine-landing-pages" locally. The slug comes from design.config.json.
 * The owner/account name is never hardcoded.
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

  // A user/organization site (<owner>.github.io) is served from the domain root.
  if (repo.toLowerCase().endsWith('.github.io')) return `/${design.slug}/`

  return `/${repo}/${design.slug}/`
}

/**
 * Public URL of the deployed page, used for canonical / og:url / og:image (which must be absolute).
 * - SITE_URL env var wins (e.g. a future custom domain).
 * - In a GitHub Pages build inside Actions, derived from GITHUB_REPOSITORY.
 * - Otherwise unknown: the absolute tags are omitted rather than guessed.
 */
function resolveSiteUrl(base: string): string | null {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/?$/, '/')
  const repository = process.env.GITHUB_REPOSITORY
  if (process.env.GITHUB_PAGES === 'true' && repository) {
    const owner = repository.split('/')[0].toLowerCase()
    return `https://${owner}.github.io${base}`
  }
  return null
}

function socialMeta(base: string): Plugin {
  const siteUrl = resolveSiteUrl(base)
  return {
    name: 'aerolux-social-meta',
    transformIndexHtml() {
      if (!siteUrl) return []
      const image = `${siteUrl}og-image.jpg`
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
      ]
    },
  }
}

/**
 * Preload the art-directed hero (portrait < 768px, landscape ≥ 768px) so the LCP image is
 * requested from the initial HTML instead of after React renders. Paths include the base.
 */
function heroPreload(base: string): Plugin {
  const set = (path: string, widths: number[]) => widths.map((w) => `${base}images/hero/${path}-${w}.avif ${w}w`).join(', ')
  return {
    name: 'aerolux-hero-preload',
    transformIndexHtml() {
      return [
        {
          tag: 'link',
          attrs: { rel: 'preload', as: 'image', type: 'image/avif', media: '(max-width: 767px)', imagesrcset: set('hero-mobile', [640, 1024, 1600]), imagesizes: '100vw', fetchpriority: 'high' },
          injectTo: 'head',
        },
        {
          tag: 'link',
          attrs: { rel: 'preload', as: 'image', type: 'image/avif', media: '(min-width: 768px)', imagesrcset: set('hero-desktop', [960, 1600, 2400]), imagesizes: '100vw', fetchpriority: 'high' },
          injectTo: 'head',
        },
      ]
    },
  }
}

const base = resolveBase()

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), socialMeta(base), heroPreload(base)],
})
