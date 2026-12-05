import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Base path resolution — required for GitHub Pages project sites.
 *
 * Local dev / plain `vite build`:  "/"
 * Pages build (GITHUB_PAGES=true): "/<repository-name>/<app-slug>/"
 *
 * The repository name comes from GITHUB_REPOSITORY ("owner/repo") in GitHub Actions,
 * falling back to "dev-engine-landing-pages" locally. The slug comes from design.config.json,
 * so this file never needs editing when the app is copied to a new slug.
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

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
})
