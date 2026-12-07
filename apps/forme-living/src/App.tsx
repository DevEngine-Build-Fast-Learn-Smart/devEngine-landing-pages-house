import { useEffect } from 'react'
import { Dialogs } from './components/Dialogs.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { categoryBySlug, productBySlug } from './data/catalog.ts'
import { articleBySlug, collectionBySlug, roomBySlug, styleBySlug } from './data/content.ts'
import { site } from './data/site.ts'
import { useReveal } from './hooks/useReveal.ts'
import { useRoute } from './lib/router.ts'
import { ShopProvider } from './lib/shop.tsx'
import { CartView, CheckoutView, CompareView, ConfirmationView, WishlistView } from './views/Commerce.tsx'
import { Discovery } from './views/Discovery.tsx'
import { Home } from './views/Home.tsx'
import { Planner } from './views/Planner.tsx'
import { Product } from './views/Product.tsx'
import { Shop } from './views/Shop.tsx'

function AppShell() {
  const route = useRoute()
  const key = `${route.page}:${route.value ?? ''}`
  useReveal(key)

  useEffect(() => {
    let pageTitle = `${site.name} — ${site.tagline}`
    if (route.page === 'shop') pageTitle = `Shop Furniture & Decor — ${site.name}`
    else if (route.page === 'category') pageTitle = `${categoryBySlug(route.value)?.name ?? 'Category'} — ${site.name}`
    else if (route.page === 'product') pageTitle = `${productBySlug(route.value ?? '')?.name ?? 'Piece'} — ${site.name}`
    else if (route.page === 'rooms') pageTitle = `${roomBySlug(route.value)?.name ?? 'Rooms'} — ${site.name}`
    else if (route.page === 'collections') pageTitle = `${collectionBySlug(route.value)?.name ?? 'Collections'} — ${site.name}`
    else if (route.page === 'styles') pageTitle = `${styleBySlug(route.value)?.name ?? 'Styles'} — ${site.name}`
    else if (route.page === 'journal') pageTitle = `${articleBySlug(route.value)?.title ?? 'Journal'} — ${site.name}`
    else if (route.page === 'room-planner') pageTitle = `2D Room Planner — ${site.name}`
    else if (route.page === 'compare') pageTitle = `Compare Furniture — ${site.name}`
    else if (route.page === 'materials') pageTitle = `Material Library — ${site.name}`
    else if (route.page === 'lookbook') pageTitle = `Lookbook — ${site.name}`
    else if (route.page === 'wishlist') pageTitle = `Wishlist — ${site.name}`
    else if (route.page === 'cart') pageTitle = `Shopping Bag — ${site.name}`
    else if (route.page === 'checkout') pageTitle = `Simulated Checkout — ${site.name}`
    else if (route.page === 'order-confirmation') pageTitle = `Order Confirmation — ${site.name}`
    else if (route.page === 'about') pageTitle = `About — ${site.name}`
    document.title = pageTitle
  }, [route.page, route.value])

  let body = <Home />
  if (route.page === 'shop' || route.page === 'category' || route.page === 'search') {
    body = <Shop />
  } else if (route.page === 'product') {
    body = <Product />
  } else if (route.page === 'room-planner') {
    body = <Planner />
  } else if (
    route.page === 'rooms' ||
    route.page === 'collections' ||
    route.page === 'styles' ||
    route.page === 'materials' ||
    route.page === 'lookbook' ||
    route.page === 'journal' ||
    route.page === 'about'
  ) {
    body = <Discovery />
  } else if (route.page === 'compare') {
    body = <CompareView />
  } else if (route.page === 'wishlist') {
    body = <WishlistView />
  } else if (route.page === 'cart') {
    body = <CartView />
  } else if (route.page === 'checkout') {
    body = <CheckoutView />
  } else if (route.page === 'order-confirmation') {
    body = <ConfirmationView />
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to main content
      </a>
      <Header />
      {body}
      <Footer />
      <Dialogs />
    </>
  )
}

export function App() {
  return (
    <ShopProvider>
      <AppShell />
    </ShopProvider>
  )
}

export default App
