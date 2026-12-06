/**
 * Resolve a file from `public/` against the app's base path.
 *
 * GitHub Pages serves each app from /<repo>/<slug>/, so a root-absolute
 * "/images/hero.webp" would 404. Prefer `import heroUrl from './hero.webp'`
 * for files in src/ (Vite fingerprints and rewrites them); use this helper
 * only for files that must stay in public/ with a stable name.
 *
 * @example asset('images/og.png') // "/dev-engine-landing-pages/<slug>/images/og.png" on Pages
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
