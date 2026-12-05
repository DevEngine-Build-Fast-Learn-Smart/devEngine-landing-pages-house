// Shared helpers for discovering and validating deployable apps under apps/.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
export const APPS_DIR = path.join(ROOT, 'apps')
export const DEFAULT_REPO = 'dev-engine-landing-pages'
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const VITE_CONFIGS = ['vite.config.ts', 'vite.config.mts', 'vite.config.js', 'vite.config.mjs']
const REQUIRED_STRINGS = ['slug', 'title', 'description', 'category', 'status']
const REQUIRED_ARRAYS = ['tags', 'technologies']

export class AppConfigError extends Error {}

/** Repository name from GITHUB_REPOSITORY ("owner/repo"), or the local fallback. */
export function repoName() {
  return process.env.GITHUB_REPOSITORY?.split('/')[1] || DEFAULT_REPO
}

/** URL path prefix the Pages site is served from: "/<repo>/" for project sites, "/" for <owner>.github.io. */
export function siteBasePath() {
  const repo = repoName()
  return repo.toLowerCase().endsWith('.github.io') ? '/' : `/${repo}/`
}

function readJson(file, label) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (error) {
    throw new AppConfigError(`${label}: could not parse ${path.relative(ROOT, file)} — ${error.message}`)
  }
}

function validateDesign(design, folder) {
  const problems = []
  for (const key of REQUIRED_STRINGS) {
    if (typeof design[key] !== 'string' || design[key].trim() === '') problems.push(`"${key}" must be a non-empty string`)
  }
  for (const key of REQUIRED_ARRAYS) {
    if (!Array.isArray(design[key]) || design[key].some((v) => typeof v !== 'string')) problems.push(`"${key}" must be an array of strings`)
  }
  if (typeof design.slug === 'string') {
    if (!SLUG_PATTERN.test(design.slug)) problems.push(`slug "${design.slug}" is not lowercase-kebab-case`)
    if (design.slug !== folder) problems.push(`slug "${design.slug}" must match its folder name "apps/${folder}"`)
  }
  if (design.order !== undefined && !Number.isFinite(design.order)) problems.push('"order" must be a number when present')
  return problems
}

/**
 * Discover deployable apps. Hidden/underscore folders and folders without a package.json are skipped.
 * A folder that HAS a package.json is treated as an intended app: if it is incomplete we fail loudly
 * instead of silently leaving it out of the published site.
 */
export function discoverApps() {
  if (!existsSync(APPS_DIR)) return { apps: [], skipped: [] }

  const apps = []
  const skipped = []
  const errors = []

  const folders = readdirSync(APPS_DIR)
    .filter((name) => statSync(path.join(APPS_DIR, name)).isDirectory())
    .sort()

  for (const folder of folders) {
    const dir = path.join(APPS_DIR, folder)
    if (folder.startsWith('.') || folder.startsWith('_')) {
      skipped.push(`${folder} (hidden/private folder)`)
      continue
    }
    const pkgFile = path.join(dir, 'package.json')
    if (!existsSync(pkgFile)) {
      skipped.push(`${folder} (no package.json)`)
      continue
    }

    try {
      const pkg = readJson(pkgFile, `apps/${folder}`)
      const problems = []
      if (typeof pkg.name !== 'string') problems.push('package.json has no "name"')
      if (typeof pkg.scripts?.build !== 'string') problems.push('package.json has no "build" script')
      if (!VITE_CONFIGS.some((f) => existsSync(path.join(dir, f)))) problems.push('no vite.config.* file')
      if (!existsSync(path.join(dir, 'index.html'))) problems.push('no index.html')

      const designFile = path.join(dir, 'design.config.json')
      let design = null
      if (!existsSync(designFile)) problems.push('no design.config.json')
      else {
        design = readJson(designFile, `apps/${folder}`)
        problems.push(...validateDesign(design, folder))
      }

      if (problems.length) {
        errors.push(`apps/${folder}:\n    - ${problems.join('\n    - ')}`)
        continue
      }
      apps.push({ folder, dir, packageName: pkg.name, design })
    } catch (error) {
      errors.push(error.message)
    }
  }

  const seen = new Map()
  for (const app of apps) {
    const prior = seen.get(app.design.slug)
    if (prior) errors.push(`Slug collision: "${app.design.slug}" is used by apps/${prior} and apps/${app.folder}`)
    seen.set(app.design.slug, app.folder)
  }
  const names = new Map()
  for (const app of apps) {
    const prior = names.get(app.packageName)
    if (prior) errors.push(`Package name collision: "${app.packageName}" is used by apps/${prior} and apps/${app.folder}`)
    names.set(app.packageName, app.folder)
  }

  if (errors.length) throw new AppConfigError(`Invalid app configuration:\n  ${errors.join('\n  ')}`)

  apps.sort((a, b) => (a.design.order ?? Infinity) - (b.design.order ?? Infinity) || a.design.slug.localeCompare(b.design.slug))
  return { apps, skipped }
}
