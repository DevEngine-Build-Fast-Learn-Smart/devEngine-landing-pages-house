import { useEffect } from 'react'
import { categoryBySlug, productBySlug } from './data/catalog.ts'
import { collectionBySlug, journalBySlug } from './data/content.ts'
import { site } from './data/site.ts'
import { useReveal } from './hooks/useReveal.ts'
import { useRoute } from './lib/router.ts'
import { ShopProvider } from './lib/shop.tsx'
import { Dialogs } from './components/Dialogs.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { CartView, CheckoutView, ConfirmationView, WishlistView } from './views/Commerce.tsx'
import { AboutView, CollectionsView, JournalView } from './views/Editorial.tsx'
import { Home } from './views/Home.tsx'
import { PetFinderView, PetProfileView, SizeGuideView } from './views/PetTools.tsx'
import { Product } from './views/Product.tsx'
import { Shop } from './views/Shop.tsx'

function AppShell() {
  const route = useRoute()
  const key = `${route.page}:${route.value ?? ''}`
  useReveal(key)

  useEffect(() => {
    let title = `${site.name} — ${site.tagline}`
    if (route.page === 'shop') title = `Shop All Pet Essentials — ${site.name}`
    else if (route.page === 'dogs') title = `Shop for Dogs — ${site.name}`
    else if (route.page === 'cats') title = `Shop for Cats — ${site.name}`
    else if (route.page === 'category') title = `${categoryBySlug(route.value)?.name ?? 'Aisle'} — ${site.name}`
    else if (route.page === 'product') title = `${productBySlug(route.value ?? '')?.name ?? 'Product'} — ${site.name}`
    else if (route.page === 'collections') title = `${collectionBySlug(route.value)?.name ?? 'Collections'} — ${site.name}`
    else if (route.page === 'pet-profile') title = `Local Pet Profile — ${site.name}`
    else if (route.page === 'pet-finder') title = `Pet Finder — ${site.name}`
    else if (route.page === 'size-guide') title = `Measurement Size Guide — ${site.name}`
    else if (route.page === 'journal') title = `${journalBySlug(route.value)?.title ?? 'Pet Lifestyle Journal'} — ${site.name}`
    else if (route.page === 'search') title = `Search — ${site.name}`
    else if (route.page === 'wishlist') title = `Wishlist — ${site.name}`
    else if (route.page === 'cart') title = `Shopping Bag — ${site.name}`
    else if (route.page === 'checkout') title = `Simulated Checkout — ${site.name}`
    else if (route.page === 'order-confirmation') title = `Demo Confirmation — ${site.name}`
    else if (route.page === 'about') title = `About — ${site.name}`
    document.title = title
  }, [route.page, route.value])

  let body = <Home />
  if (route.page === 'shop' || route.page === 'dogs' || route.page === 'cats' || route.page === 'category' || route.page === 'search') {
    body = <Shop />
  } else if (route.page === 'product') {
    body = <Product />
  } else if (route.page === 'collections') {
    body = <CollectionsView />
  } else if (route.page === 'pet-profile') {
    body = <PetProfileView />
  } else if (route.page === 'pet-finder') {
    body = <PetFinderView />
  } else if (route.page === 'size-guide') {
    body = <SizeGuideView />
  } else if (route.page === 'journal' || route.page === 'about') {
    body = route.page === 'journal' ? <JournalView /> : <AboutView />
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-deep-ink focus:px-4 focus:py-2 focus:text-soft-ivory"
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
