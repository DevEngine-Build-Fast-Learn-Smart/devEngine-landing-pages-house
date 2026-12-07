import { useEffect, useState } from 'react'

/**
 * Hash routing: works on GitHub Pages without server rewrites.
 * Supports all GLOSSÉ routes:
 *   #/  #/shop  #/category/<slug>  #/product/<slug>  #/collections  #/collections/<slug>
 *   #/beauty-finder  #/shade-finder  #/routine-builder  #/ingredients
 *   #/journal  #/journal/<slug>  #/search  #/search/<term>
 *   #/wishlist  #/cart  #/checkout  #/order-confirmation  #/about  #/rituals
 */
export type Page =
  | 'home'
  | 'shop'
  | 'category'
  | 'product'
  | 'collections'
  | 'beauty-finder'
  | 'shade-finder'
  | 'routine-builder'
  | 'ingredients'
  | 'journal'
  | 'search'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'about'
  | 'rituals'

const PAGES: readonly Page[] = [
  'home',
  'shop',
  'category',
  'product',
  'collections',
  'beauty-finder',
  'shade-finder',
  'routine-builder',
  'ingredients',
  'journal',
  'search',
  'wishlist',
  'cart',
  'checkout',
  'order-confirmation',
  'about',
  'rituals',
]

const PAGE_ALIASES: Record<string, Page> = {
  saved: 'wishlist',
  bag: 'cart',
}

export type Route = { page: Page; value?: string }

export const link = (path = '') => `#/${path}`

/** In-page anchors (e.g. "#faq", "#shade-guide") do not change the active route. */
const isRouteHash = (hash: string) => hash === '' || hash === '#' || hash.startsWith('#/')

export function readRoute(): Route {
  const parts = location.hash.replace(/^#\/?/, '').split('/')
  const raw = parts[0] || ''
  const rest = parts.slice(1).join('/')
  const decoded = rest ? decodeURIComponent(rest) : undefined

  // Support legacy `#/shop/<category-or-term>` gracefully
  if (raw === 'shop' && decoded) {
    const cats = new Set(['skincare', 'makeup', 'fragrance', 'body-hair', 'tools-accessories'])
    if (cats.has(decoded)) return { page: 'category', value: decoded }
    return { page: 'search', value: decoded }
  }

  const mapped = PAGE_ALIASES[raw] ?? raw
  const page = (PAGES as readonly string[]).includes(mapped) ? (mapped as Page) : 'home'
  return { page, value: decoded }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => (isRouteHash(location.hash) ? readRoute() : { page: 'home' }))

  useEffect(() => {
    const sync = () => {
      if (!isRouteHash(location.hash)) {
        const id = location.hash.slice(1)
        const target = id ? document.getElementById(id) : null
        target?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      setRoute(readRoute())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return route
}

export function navigate(path: string) {
  window.location.hash = link(path)
}
