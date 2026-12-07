import { useEffect } from 'react'
import { Dialogs } from './components/Dialogs.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { categoryBySlug, productBySlug, type CategorySlug } from './data/catalog.ts'
import { articleBySlug, collectionBySlug } from './data/content.ts'
import { useReveal } from './hooks/useReveal.ts'
import { useRoute, type Route } from './lib/router.ts'
import { ShopProvider } from './lib/shop.tsx'
import { CartView, CheckoutView, OrderConfirmationView, WishlistView } from './views/Commerce.tsx'
import { AboutView, CollectionsView, IngredientsView, JournalView, RitualsView } from './views/Editorial.tsx'
import { BeautyFinderView, RoutineBuilderView, ShadeFinderView } from './views/Finders.tsx'
import { Home } from './views/Home.tsx'
import { ProductView } from './views/Product.tsx'
import { ShopView } from './views/Shop.tsx'

function pageTitle(route: Route): string {
  switch (route.page) {
    case 'shop':
      return 'Shop Collection — GLOSSÉ'
    case 'category': {
      const cat = categoryBySlug(route.value)
      return cat ? `${cat.name} — GLOSSÉ` : 'Category — GLOSSÉ'
    }
    case 'product': {
      const prod = route.value ? productBySlug(route.value) : undefined
      return prod ? `${prod.name} — ${prod.subtitle} — GLOSSÉ` : 'Product — GLOSSÉ'
    }
    case 'collections': {
      const col = route.value ? collectionBySlug(route.value) : undefined
      return col ? `${col.name} — GLOSSÉ` : 'Collections — GLOSSÉ'
    }
    case 'beauty-finder':
      return 'Beauty Finder — GLOSSÉ'
    case 'shade-finder':
      return 'Makeup Shade Finder — GLOSSÉ'
    case 'routine-builder':
      return 'Skincare Routine Builder — GLOSSÉ'
    case 'ingredients':
      return 'Ingredient Glossary — GLOSSÉ'
    case 'journal': {
      const art = route.value ? articleBySlug(route.value) : undefined
      return art ? `${art.title} — GLOSSÉ Journal` : 'Beauty Journal — GLOSSÉ'
    }
    case 'search':
      return route.value ? `Search “${route.value}” — GLOSSÉ` : 'Search — GLOSSÉ'
    case 'wishlist':
      return 'Wishlist — GLOSSÉ'
    case 'cart':
      return 'Shopping Bag — GLOSSÉ'
    case 'checkout':
      return 'Demo Checkout — GLOSSÉ'
    case 'order-confirmation':
      return 'Demo Order Confirmation — GLOSSÉ'
    case 'about':
      return 'About — GLOSSÉ'
    case 'rituals':
      return 'Bundle Builder — GLOSSÉ'
    default:
      return 'GLOSSÉ — Your Ritual. Your Radiance.'
  }
}

function AppShell() {
  const route = useRoute()
  useReveal(`${route.page}/${route.value || ''}`)

  useEffect(() => {
    document.title = pageTitle(route)
  }, [route])

  const renderView = () => {
    switch (route.page) {
      case 'shop':
        return <ShopView mode="shop" />
      case 'category': {
        const cat = categoryBySlug(route.value)
        return cat ? <ShopView lockedCategory={cat.slug as CategorySlug} mode="category" /> : <ShopView mode="shop" />
      }
      case 'search':
        return <ShopView initialTerm={route.value || ''} mode="search" />
      case 'product': {
        const prod = route.value ? productBySlug(route.value) : undefined
        return prod ? <ProductView product={prod} /> : <ShopView mode="shop" />
      }
      case 'collections':
        return <CollectionsView slug={route.value} />
      case 'rituals':
        return <RitualsView />
      case 'beauty-finder':
        return <BeautyFinderView />
      case 'shade-finder':
        return <ShadeFinderView />
      case 'routine-builder':
        return <RoutineBuilderView />
      case 'ingredients':
        return <IngredientsView />
      case 'journal':
        return <JournalView slug={route.value} />
      case 'about':
        return <AboutView />
      case 'wishlist':
        return <WishlistView />
      case 'cart':
        return <CartView />
      case 'checkout':
        return <CheckoutView />
      case 'order-confirmation':
        return <OrderConfirmationView />
      case 'home':
      default:
        return <Home />
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1}>
        {renderView()}
      </main>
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
