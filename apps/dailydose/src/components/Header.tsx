import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { areaById } from '../lib/areas.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'

export function Header() {
  const route = useRoute()
  const { cartCount, wishlist, shoppingList, areaId, announceDismissed, dismissAnnouncement, open } = useShop()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const area = areaById(areaId)
  const pendingListCount = shoppingList.filter((i) => !i.done).length
  const sig = `${route.page}:${route.value ?? ''}`

  const [prevSig, setPrevSig] = useState(sig)
  if (prevSig !== sig) {
    setPrevSig(sig)
    if (megaOpen) setMegaOpen(false)
    if (mobileOpen) setMobileOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [])

  const navClass = (active: boolean) =>
    `nav-link-slide py-1.5 text-[0.84rem] font-semibold transition-colors ${
      active ? 'text-botanical' : 'text-ink hover:text-botanical'
    }`

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 border-b transition-shadow duration-200 ${
        scrolled ? 'border-line bg-pure-white/95 shadow-xs backdrop-blur-md' : 'border-line bg-pure-white'
      }`}
    >
      {/* 01 Announcement Bar */}
      {!announceDismissed && (
        <div className="bg-forest-deep text-cream">
          <div className="shell flex items-center justify-between gap-4 py-2 text-[0.76rem]">
            <p className="truncate font-medium">
              Good food. Everyday essentials. One easy basket. · Demo code{' '}
              <span className="rounded-sm bg-bright-lime/20 px-1.5 py-0.5 font-bold text-bright-lime">DAILY10</span>
            </p>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={dismissAnnouncement}
              className="shrink-0 p-0.5 text-cream/80 hover:text-cream"
            >
              <Icon.Close size={14} />
            </button>
          </div>
        </div>
      )}

      {/* 02 Primary Navigation */}
      <div className="shell flex h-16 items-center justify-between gap-2 md:h-[72px] md:gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink sm:h-10 sm:w-10 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <Icon.Close size={18} /> : <Icon.Menu size={18} />}
          </button>

          {/* Wordmark + fresh leaf symbol */}
          <a href={link('/')} className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-botanical text-bright-lime sm:h-8 sm:w-8">
              <Icon.Leaf size={17} />
            </span>
            <span className="whitespace-nowrap font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink sm:text-[1.28rem]">
              DAILYDOSE
            </span>
          </a>

          {/* Prominent Manual Delivery Area Trigger */}
          <button
            type="button"
            onClick={() => open({ kind: 'area' })}
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.75rem] font-medium transition-colors sm:inline-flex ${
              area.supported
                ? 'border-line bg-soft-surface text-ink hover:border-botanical'
                : 'border-coral/50 bg-coral/12 text-coral-ink'
            }`}
          >
            <Icon.Pin size={14} className={area.supported ? 'text-botanical' : 'text-coral-ink'} />
            <span className="max-w-[10.5rem] truncate">
              {area.supported ? `${area.name}, ${area.city}` : 'Outside Demo Area'}
            </span>
            <Icon.ChevronDown size={12} />
          </button>
        </div>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            aria-expanded={megaOpen}
            onClick={() => setMegaOpen((v) => !v)}
            className={`nav-link-slide inline-flex items-center gap-1 py-1.5 text-[0.84rem] font-semibold ${
              megaOpen || route.page === 'category' ? 'text-botanical' : 'text-ink hover:text-botanical'
            }`}
          >
            <span>Categories</span>
            <Icon.ChevronDown size={13} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
          </button>
          <a href={link('/shop')} data-active={route.page === 'shop'} className={navClass(route.page === 'shop')}>
            Shop All
          </a>
          <a
            href={link('/collections/fresh-picks')}
            data-active={route.page === 'collections'}
            className={navClass(route.page === 'collections')}
          >
            Fresh Picks
          </a>
          <a href={link('/recipes')} data-active={route.page === 'recipes'} className={navClass(route.page === 'recipes')}>
            Recipes
          </a>
          <a
            href={link('/weekly-shop')}
            data-active={route.page === 'weekly-shop'}
            className={navClass(route.page === 'weekly-shop')}
          >
            Weekly Shop
          </a>
          <a
            href={link('/shopping-list')}
            data-active={route.page === 'shopping-list'}
            className={`${navClass(route.page === 'shopping-list')} inline-flex items-center gap-1.5`}
          >
            <span>List</span>
            {pendingListCount > 0 && (
              <span className="rounded-full bg-soft-mint px-1.5 py-0.5 text-[0.66rem] font-bold text-botanical">
                {pendingListCount}
              </span>
            )}
          </a>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => open({ kind: 'search' })}
            aria-label="Search groceries"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-soft-surface text-ink transition-colors hover:border-botanical sm:h-10 sm:w-10"
          >
            <Icon.Search size={17} />
          </button>

          <a
            href={link('/wishlist')}
            aria-label={`Saved groceries wishlist (${wishlist.length})`}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-soft-surface text-ink transition-colors hover:border-botanical sm:h-10 sm:w-10"
          >
            <Icon.Heart size={17} filled={wishlist.length > 0} className={wishlist.length > 0 ? 'text-coral-ink' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-coral px-1 text-[0.62rem] font-bold text-pure-white">
                {wishlist.length}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={() => open({ kind: 'bag' })}
            aria-label={`Open shopping basket (${cartCount} items)`}
            className="btn-spring inline-flex h-9 items-center gap-1.5 rounded-lg bg-botanical px-2.5 text-[0.78rem] font-semibold text-pure-white hover:bg-forest-deep sm:h-10 sm:gap-2 sm:px-3.5"
          >
            <Icon.Basket size={16} />
            <span className="hidden sm:inline">Basket</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bright-lime px-1.5 text-[0.68rem] font-extrabold tabular-nums text-ink">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile secondary bar for delivery area + list */}
      <div className="flex items-center justify-between gap-2 border-t border-line bg-soft-surface px-4 py-2 text-[0.74rem] sm:hidden">
        <button
          type="button"
          onClick={() => open({ kind: 'area' })}
          className="inline-flex items-center gap-1.5 font-medium text-ink"
        >
          <Icon.Pin size={13} className="text-botanical" />
          <span>{area.supported ? `Area: ${area.name}, Dhaka` : 'Outside Demo Area'}</span>
          <Icon.ChevronDown size={11} />
        </button>
        <a href={link('/shopping-list')} className="font-semibold text-botanical">
          List ({pendingListCount})
        </a>
      </div>

      {/* 03 All Categories Mega-Menu */}
      {megaOpen && (
        <div className="mega-drop hidden border-t border-line bg-pure-white shadow-lg lg:block">
          <div className="shell grid grid-cols-[1.6fr_0.9fr] gap-8 py-7">
            <div>
              <p className="eyebrow">All 8 Grocery Aisles</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={link(`/category/${cat.slug}`)}
                    className="flex items-start gap-3 rounded-xl border border-line bg-soft-surface/65 p-3.5 transition-colors hover:border-botanical hover:bg-soft-mint/55"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pure-white text-botanical shadow-xs">
                      <Icon.Leaf size={15} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{cat.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-[0.76rem] text-muted">{cat.tone}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-soft-mint/60 p-5">
              <div>
                <p className="eyebrow">Featured Collections</p>
                <ul className="mt-3 space-y-2 text-[0.86rem]">
                  {collections.slice(0, 5).map((col) => (
                    <li key={col.slug}>
                      <a href={link(`/collections/${col.slug}`)} className="font-semibold text-ink hover:text-botanical">
                        {col.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={link('/weekly-shop')}
                className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-botanical hover:underline"
              >
                <span>Open Weekly Basket Builder</span>
                <Icon.ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mega-drop border-t border-line bg-pure-white lg:hidden">
          <div className="shell space-y-5 py-5">
            <div>
              <p className="eyebrow">Aisles</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-[0.84rem]">
                <a href={link('/shop')} className="rounded-lg border border-line bg-soft-surface px-3 py-2 font-semibold text-ink">
                  Shop All (51)
                </a>
                {categories.map((c) => (
                  <a key={c.slug} href={link(`/category/${c.slug}`)} className="rounded-lg border border-line bg-soft-surface px-3 py-2 text-ink">
                    {c.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 border-t border-line pt-4 text-[0.85rem] font-semibold">
              <a href={link('/recipes')} className="py-1.5 text-ink">
                Recipes (8)
              </a>
              <a href={link('/weekly-shop')} className="py-1.5 text-ink">
                Weekly Shop
              </a>
              <a href={link('/shopping-list')} className="py-1.5 text-ink">
                Shopping List
              </a>
              <a href={link('/collections/fresh-picks')} className="py-1.5 text-ink">
                Fresh Picks
              </a>
              <a href={link('/wishlist')} className="py-1.5 text-ink">
                Wishlist ({wishlist.length})
              </a>
              <a href={link('/about')} className="py-1.5 text-ink">
                About &amp; FAQ
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="scroll-progress-bar" aria-hidden="true" />
    </header>
  )
}
