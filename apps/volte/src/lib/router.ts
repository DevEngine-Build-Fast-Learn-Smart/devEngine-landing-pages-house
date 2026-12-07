import { useEffect, useState } from 'react'

/**
 * Hash routing: works on GitHub Pages without server rewrites.
 * Routes look like `#/shop`, `#/category/audio`, `#/product/arc-one`.
 */
export type Page = 'home' | 'shop' | 'category' | 'search' | 'product' | 'compare' | 'wishlist' | 'cart' | 'checkout' | 'order-confirmation'

const PAGES: readonly Page[] = ['home', 'shop', 'category', 'search', 'product', 'compare', 'wishlist', 'cart', 'checkout', 'order-confirmation']

export type Route = { page: Page; value?: string }

export const link = (path = '') => `#/${path}`

/** In-page anchors on the home view (e.g. "#new") are not routes and must not reset the view. */
const isRouteHash = (hash: string) => hash === '' || hash === '#' || hash.startsWith('#/')

export function readRoute(): Route {
  const [raw, value] = location.hash.replace(/^#\/?/, '').split('/')
  const page = (PAGES as readonly string[]).includes(raw) ? (raw as Page) : 'home'
  return { page, value: value ? decodeURIComponent(value) : undefined }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => (isRouteHash(location.hash) ? readRoute() : { page: 'home' }))
  useEffect(() => {
    const sync = () => {
      if (!isRouteHash(location.hash)) return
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
