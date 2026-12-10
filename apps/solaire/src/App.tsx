import { useEffect } from 'react'
import { Header } from './components/Header.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { scrollToId, ShopProvider, useShop } from './lib/shop.tsx'
import { Checkout } from './overlays/Checkout.tsx'
import { BagDrawer, MenuDrawer, SearchOverlay, WishlistDrawer } from './overlays/Drawers.tsx'
import { QuickView } from './overlays/QuickView.tsx'
import { Collection } from './sections/Collection.tsx'
import { Editorial } from './sections/Editorial.tsx'
import { Footer } from './sections/Footer.tsx'
import { Hero } from './sections/Hero.tsx'
import { Finder } from './sections/Finder.tsx'
import { Styles } from './sections/Styles.tsx'

/** Content renders after load, so honour a deep link (#finder) once — instantly, never animated. */
function useInitialHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id && id !== 'top') document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])
}

function Announcer() {
  const { message } = useShop()
  return (
    <div className={`toast ${message ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  )
}

function Storefront() {
  useReveal('home')
  useInitialHash()
  return (
    <>
      <a href="#main" className="skip-link" onClick={() => scrollToId('main')}>
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Styles />
        <Collection />
        <Editorial />
        <Finder />
      </main>
      <Footer />
      <QuickView />
      <SearchOverlay />
      <WishlistDrawer />
      <BagDrawer />
      <Checkout />
      <MenuDrawer />
      <Announcer />
    </>
  )
}

export function App() {
  return (
    <ShopProvider>
      <Storefront />
    </ShopProvider>
  )
}
