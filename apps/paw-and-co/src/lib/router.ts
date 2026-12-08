import { useEffect, useState } from 'react'

export type Page =
  | 'home'
  | 'shop'
  | 'dogs'
  | 'cats'
  | 'category'
  | 'product'
  | 'collections'
  | 'pet-profile'
  | 'pet-finder'
  | 'size-guide'
  | 'journal'
  | 'search'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'about'

const PAGES: readonly Page[] = [
  'home',
  'shop',
  'dogs',
  'cats',
  'category',
  'product',
  'collections',
  'pet-profile',
  'pet-finder',
  'size-guide',
  'journal',
  'search',
  'wishlist',
  'cart',
  'checkout',
  'order-confirmation',
  'about',
]

export type Route = { page: Page; value?: string; query?: string }

export const link = (path = '') => `#/${path.replace(/^\/+/, '')}`

const isRouteHash = (hash: string) => hash === '' || hash === '#' || hash.startsWith('#/')

export function readRoute(): Route {
  const [clean, qs] = location.hash.split('?')
  const parts = clean.replace(/^#\/?/, '').split('/')
  const raw = parts[0] || ''
  const rest = parts.slice(1).join('/')
  const decoded = rest ? decodeURIComponent(rest) : undefined
  const page = (PAGES as readonly string[]).includes(raw) ? (raw as Page) : 'home'
  return { page, value: decoded, query: qs }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => (isRouteHash(location.hash) ? readRoute() : { page: 'home' }))

  useEffect(() => {
    const sync = () => {
      if (!isRouteHash(location.hash)) {
        const id = location.hash.slice(1)
        const el = id ? document.getElementById(id) : null
        el?.scrollIntoView({ behavior: 'smooth' })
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
