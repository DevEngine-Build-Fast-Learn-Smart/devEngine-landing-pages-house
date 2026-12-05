#!/usr/bin/env node
// Build every deployable app under apps/ with its GitHub Pages base path and assemble
// one combined static site in dist-site/:
//
//   dist-site/index.html        preview catalog (or an empty-state page)
//   dist-site/catalog.json      machine-readable list of published designs
//   dist-site/404.html          fallback page
//   dist-site/.nojekyll
//   dist-site/<slug>/...        each app's own dist/ output
//
// Usage:  pnpm build:pages            (build + assemble)
//         pnpm build:pages --no-build (assemble from existing apps/*/dist — used after a separate build step)
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { AppConfigError, ROOT, discoverApps, repoName, siteBasePath } from './lib/apps.mjs'
import { renderCatalog, renderNotFound } from './lib/catalog.mjs'

const OUT_DIR = path.join(ROOT, 'dist-site')
const skipBuild = process.argv.includes('--no-build')

function fail(message) {
  console.error(`\n✖ build-pages: ${message}\n`)
  process.exit(1)
}

function log(message) {
  console.log(`• ${message}`)
}

// --- 1. Discover and validate apps -------------------------------------------------------------
let apps
try {
  const result = discoverApps()
  apps = result.apps
  for (const note of result.skipped) log(`skipping apps/${note}`)
} catch (error) {
  if (error instanceof AppConfigError) fail(error.message)
  throw error
}

const repo = repoName()
const basePath = siteBasePath()
log(`repository: ${repo}  →  site base path ${basePath}`)
log(apps.length ? `deployable apps: ${apps.map((a) => a.design.slug).join(', ')}` : 'no deployable apps yet — generating empty-state catalog')

// --- 2. Build all apps in Pages mode through Turborepo ----------------------------------------
if (apps.length && !skipBuild) {
  const filters = apps.flatMap((app) => ['--filter', app.packageName])
  log(`building ${apps.length} app(s) with GITHUB_PAGES=true`)
  const result = spawnSync('pnpm', ['exec', 'turbo', 'run', 'build', ...filters], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, GITHUB_PAGES: 'true' },
    shell: process.platform === 'win32',
  })
  if (result.error) fail(`could not start turbo: ${result.error.message}`)
  if (result.status !== 0) fail('one or more app builds failed (see the output above). Nothing was published.')
}

// --- 3. Verify each app produced output with the right base path ------------------------------
for (const app of apps) {
  const distIndex = path.join(app.dir, 'dist', 'index.html')
  if (!existsSync(distIndex)) fail(`apps/${app.folder}/dist/index.html is missing — did the build run?`)
  const html = readFileSync(distIndex, 'utf8')
  const expected = `${basePath}${app.design.slug}/`
  const assetRefs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((m) => m[1])
  const localRefs = assetRefs.filter((ref) => ref.startsWith('/') && !ref.startsWith('//'))
  const wrong = localRefs.filter((ref) => !ref.startsWith(expected))
  if (wrong.length) {
    fail(
      `apps/${app.folder}/dist/index.html references paths outside its base "${expected}":\n  ${wrong.join('\n  ')}\n` +
        '  Was it built with GITHUB_PAGES=true? Run without --no-build, or check its vite.config base.',
    )
  }
}

// --- 4. Assemble dist-site/ (only ever deletes the generated dist-site directory) -------------
if (path.dirname(OUT_DIR) !== ROOT || path.basename(OUT_DIR) !== 'dist-site') fail(`refusing to clean unexpected path ${OUT_DIR}`)
rmSync(OUT_DIR, { recursive: true, force: true })
mkdirSync(OUT_DIR)

for (const app of apps) {
  const target = path.join(OUT_DIR, app.design.slug)
  if (existsSync(target)) fail(`output collision at dist-site/${app.design.slug}`)
  cpSync(path.join(app.dir, 'dist'), target, { recursive: true })
  log(`copied apps/${app.folder}/dist → dist-site/${app.design.slug}/`)
}

const catalog = apps.map(({ design }) => ({
  slug: design.slug,
  title: design.title,
  description: design.description,
  category: design.category,
  tags: design.tags,
  technologies: design.technologies,
  status: design.status,
  path: `${design.slug}/`,
}))

writeFileSync(path.join(OUT_DIR, 'index.html'), renderCatalog(catalog))
writeFileSync(path.join(OUT_DIR, '404.html'), renderNotFound(basePath))
writeFileSync(path.join(OUT_DIR, 'catalog.json'), `${JSON.stringify({ designs: catalog }, null, 2)}\n`)
writeFileSync(path.join(OUT_DIR, '.nojekyll'), '')

// --- 5. Final verification --------------------------------------------------------------------
const required = ['index.html', '404.html', 'catalog.json', '.nojekyll', ...apps.map((a) => `${a.design.slug}/index.html`)]
const missing = required.filter((file) => !existsSync(path.join(OUT_DIR, file)))
if (missing.length) fail(`dist-site is missing: ${missing.join(', ')}`)

console.log(`\n✔ dist-site ready: ${apps.length} design(s), ${readdirSync(OUT_DIR).length} top-level entries.`)
console.log(`  Preview locally with: pnpm preview:pages   (serves ${basePath})\n`)
