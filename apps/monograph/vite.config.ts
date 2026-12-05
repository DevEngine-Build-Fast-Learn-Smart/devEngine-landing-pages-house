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
    name: 'monograph-social-meta',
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
 * Preload the Latin Archivo subset (the hero headline's font) so the LCP text swaps in sooner.
 * The hashed file name is only known after bundling, so this runs as a post hook.
 */
function fontPreload(base: string): Plugin {
  return {
    name: 'monograph-font-preload',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((name) => /archivo-latin-standard-normal-[\w-]+\.woff2$/.test(name))
        if (!file) return []
        return [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${file}`, crossorigin: '' }, injectTo: 'head' }]
      },
    },
  }
}

const base = resolveBase()

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), socialMeta(base), fontPreload(base)],
})
