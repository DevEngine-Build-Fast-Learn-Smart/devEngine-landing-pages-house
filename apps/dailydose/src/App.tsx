import { useEffect } from 'react'
import { Dialogs } from './components/Dialogs.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { categoryBySlug, productBySlug } from './data/catalog.ts'
import { collectionBySlug, recipeBySlug } from './data/content.ts'
import { site } from './data/site.ts'
import { useReveal } from './hooks/useReveal.ts'
import { useRoute } from './lib/router.ts'
import { ShopProvider } from './lib/shop.tsx'
import { AboutView, CartView, CheckoutView, ConfirmationView, WishlistView } from './views/Commerce.tsx'
import { Home } from './views/Home.tsx'
import { CollectionsView, ShoppingListView, WeeklyShopView } from './views/Planning.tsx'
import { Product } from './views/Product.tsx'
import { RecipesView } from './views/Recipes.tsx'
import { Shop } from './views/Shop.tsx'

function AppShell() {
  const route = useRoute()
  const key = `${route.page}:${route.value ?? ''}`
  useReveal(key)

  useEffect(() => {
    let title = `${site.name} — ${site.tagline}`
    if (route.page === 'shop') title = `Shop All Groceries — ${site.name}`
    else if (route.page === 'category') title = `${categoryBySlug(route.value)?.name ?? 'Aisle'} — ${site.name}`
    else if (route.page === 'product') title = `${productBySlug(route.value ?? '')?.name ?? 'Product'} — ${site.name}`
    else if (route.page === 'collections') title = `${collectionBySlug(route.value)?.name ?? 'Collections'} — ${site.name}`
    else if (route.page === 'recipes') title = `${recipeBySlug(route.value)?.title ?? 'Shoppable Recipes'} — ${site.name}`
    else if (route.page === 'weekly-shop') title = `Weekly Shop — ${site.name}`
    else if (route.page === 'shopping-list') title = `Shopping List — ${site.name}`
    else if (route.page === 'wishlist') title = `Wishlist — ${site.name}`
    else if (route.page === 'search') title = `Search Groceries — ${site.name}`
    else if (route.page === 'cart') title = `Shopping Basket — ${site.name}`
    else if (route.page === 'checkout') title = `Simulated Checkout — ${site.name}`
    else if (route.page === 'order-confirmation') title = `Order Confirmation — ${site.name}`
    else if (route.page === 'about') title = `About — ${site.name}`
    document.title = title
  }, [route.page, route.value])

  let body = <Home />
  if (route.page === 'shop' || route.page === 'category' || route.page === 'search') {
    body = <Shop />
  } else if (route.page === 'product') {
    body = <Product />
  } else if (route.page === 'collections') {
    body = <CollectionsView />
  } else if (route.page === 'recipes') {
    body = <RecipesView />
  } else if (route.page === 'weekly-shop') {
    body = <WeeklyShopView />
  } else if (route.page === 'shopping-list') {
    body = <ShoppingListView />
  } else if (route.page === 'wishlist') {
    body = <WishlistView />
  } else if (route.page === 'cart') {
    body = <CartView />
  } else if (route.page === 'checkout') {
    body = <CheckoutView />
  } else if (route.page === 'order-confirmation') {
    body = <ConfirmationView />
  } else if (route.page === 'about') {
    body = <AboutView />
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-botanical focus:px-4 focus:py-2 focus:text-pure-white"
      >
        Skip to content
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
