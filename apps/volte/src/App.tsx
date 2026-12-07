import { Dialogs } from './components/Dialogs.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Icon } from './components/Icon.tsx'
import { categoryBySlug, productBySlug } from './data/catalog.ts'
import { useReveal } from './hooks/useReveal.ts'
import { link, useRoute, type Route } from './lib/router.ts'
import { COMPARE_LIMIT, ShopProvider, useShop } from './lib/shop.tsx'
import { Cart, Checkout, Confirmation } from './views/Bag.tsx'
import { Home } from './views/Home.tsx'
import { Compare, Empty, Saved } from './views/Lists.tsx'
import { Product } from './views/Product.tsx'
import { Shop } from './views/Shop.tsx'

export function App() {
  return (
    <ShopProvider>
      <Shell />
    </ShopProvider>
  )
}

function Shell() {
  const route = useRoute()
  const key = `${route.page}/${route.value ?? ''}`
  useReveal(key)
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header route={route} />
      <main id="content" tabIndex={-1}>
        <View route={route} viewKey={key} />
      </main>
      <CompareTray route={route} />
      <Toast />
      <Dialogs />
      <Footer />
    </>
  )
}

function View({ route, viewKey }: { route: Route; viewKey: string }) {
  switch (route.page) {
    case 'shop':
      return <Shop key={viewKey} />
    case 'category': {
      const category = categoryBySlug(route.value)
      return category ? <Shop key={viewKey} category={category} /> : <NotFound />
    }
    case 'search':
      return <Shop key={viewKey} query={route.value} />
    case 'product': {
      const product = productBySlug(route.value)
      return product ? <Product product={product} /> : <NotFound />
    }
    case 'compare':
      return <Compare />
    case 'wishlist':
      return <Saved />
    case 'cart':
      return <Cart />
    case 'checkout':
      return <Checkout />
    case 'order-confirmation':
      return <Confirmation />
    default:
      return <Home />
  }
}

function NotFound() {
  return (
    <section className="page shell">
      <Empty title="We couldn’t find that page." text="The product or collection may have moved in this concept catalogue." />
    </section>
  )
}

function CompareTray({ route }: { route: Route }) {
  const { compared, clearCompare } = useShop()
  if (!compared.length || ['compare', 'cart', 'checkout', 'order-confirmation'].includes(route.page)) return null
  return (
    <aside className="compare-tray" aria-label="Comparison">
      <span className="compare-tray-count" aria-hidden="true">
        {compared.length}/{COMPARE_LIMIT}
      </span>
      <a href={link('compare')}>
        Compare {compared.length} {compared.length === 1 ? 'product' : 'products'} <Icon name="arrow" className="icon icon-sm" />
      </a>
      <button type="button" className="icon-btn ghost" onClick={clearCompare} aria-label="Clear comparison">
        <Icon name="close" className="icon icon-sm" />
      </button>
    </aside>
  )
}

function Toast() {
  const { toast } = useShop()
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <p key={toast.id} className="toast">
          <Icon name="check" className="icon icon-sm" />
          {toast.text}
        </p>
      )}
    </div>
  )
}
