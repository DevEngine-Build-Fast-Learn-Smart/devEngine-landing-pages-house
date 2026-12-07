import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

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
    name: 'dailydose-social-meta',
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

function fontPreload(base: string): Plugin {
  return {
    name: 'dailydose-font-preload',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((name) =>
          /plus-jakarta-sans-latin-wght-normal-[\w-]+\.woff2$/.test(name),
        )
        if (!file) return []
        return [
          {
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${file}`, crossorigin: '' },
            injectTo: 'head',
          },
        ]
      },
    },
  }
}

function heroPreload(base: string): Plugin {
  return {
    name: 'dailydose-hero-preload',
    transformIndexHtml() {
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/avif',
            imagesrcset: `${base}images/editorial/hero-market-640.avif 640w, ${base}images/editorial/hero-market-1200.avif 1200w, ${base}images/editorial/hero-market-1376.avif 1376w`,
            imagesizes: '(max-width: 768px) 96vw, 680px',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ]
    },
  }
}

const base = resolveBase()

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), socialMeta(base), fontPreload(base), heroPreload(base)],
})
