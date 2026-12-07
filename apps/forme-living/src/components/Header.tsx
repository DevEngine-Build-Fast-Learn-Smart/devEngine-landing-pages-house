import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/catalog.ts'
import { collections, rooms } from '../data/content.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'

type MegaKey = 'shop' | 'rooms' | 'collections' | null

export function Header() {
  const route = useRoute()
  const { cartCount, saved, compared, announceDismissed, dismissAnnouncement, open } = useShop()
  const [mega, setMega] = useState<MegaKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const routeSig = `${route.page}:${route.value ?? ''}`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change (key-less reset)
  const [prevSig, setPrevSig] = useState(routeSig)
  if (prevSig !== routeSig) {
    setPrevSig(routeSig)
    if (mega !== null) setMega(null)
    if (mobileOpen) setMobileOpen(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(null)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMega(null)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const navLinkClass = (active: boolean) =>
    `nav-underline inline-flex items-center gap-1 py-2 text-[0.79rem] font-medium uppercase tracking-[0.12em] transition-colors ${
      active ? 'text-forest' : 'text-ink hover:text-forest'
    }`

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled ? 'border-line bg-ivory/95 backdrop-blur-md' : 'border-line/70 bg-ivory'
      }`}
    >
      {/* Dismissible announcement bar */}
      {!announceDismissed && (
        <div className="border-b border-line/70 bg-ink text-ivory">
          <div className="shell flex items-center justify-between gap-4 py-2 text-[0.74rem] tracking-[0.04em]">
            <p className="truncate">
              Seasonal Sample Release • Measure your space with our 2D Room Planner • Demo promo code{' '}
              <span className="font-mono font-semibold text-sand">FORME10</span>
            </p>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
              className="shrink-0 p-1 text-ivory/80 transition-colors hover:text-ivory"
            >
              <Icon.Close size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Primary bar */}
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-line text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <Icon.Close size={18} /> : <Icon.Menu size={18} />}
          </button>

          <a
            href={link('/')}
            className="whitespace-nowrap font-display text-[1.18rem] font-semibold tracking-[0.07em] text-ink sm:text-[1.45rem] md:text-[1.6rem]"
          >
            FORME LIVING
          </a>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            aria-expanded={mega === 'shop'}
            onClick={() => setMega((cur) => (cur === 'shop' ? null : 'shop'))}
            className={navLinkClass(route.page === 'shop' || route.page === 'category' || mega === 'shop')}
          >
            <span>Shop</span>
            <Icon.ChevronDown size={13} className={`transition-transform ${mega === 'shop' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            aria-expanded={mega === 'rooms'}
            onClick={() => setMega((cur) => (cur === 'rooms' ? null : 'rooms'))}
            className={navLinkClass(route.page === 'rooms' || mega === 'rooms')}
          >
            <span>Rooms</span>
            <Icon.ChevronDown size={13} className={`transition-transform ${mega === 'rooms' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            aria-expanded={mega === 'collections'}
            onClick={() => setMega((cur) => (cur === 'collections' ? null : 'collections'))}
            className={navLinkClass(route.page === 'collections' || mega === 'collections')}
          >
            <span>Collections</span>
            <Icon.ChevronDown
              size={13}
              className={`transition-transform ${mega === 'collections' ? 'rotate-180' : ''}`}
            />
          </button>

          <a
            href={link('/materials')}
            data-active={route.page === 'materials'}
            className={navLinkClass(route.page === 'materials')}
          >
            Materials
          </a>
          <a
            href={link('/room-planner')}
            data-active={route.page === 'room-planner'}
            className={navLinkClass(route.page === 'room-planner')}
          >
            Room Planner
          </a>
          <a
            href={link('/lookbook')}
            data-active={route.page === 'lookbook'}
            className={navLinkClass(route.page === 'lookbook')}
          >
            Lookbook
          </a>
          <a
            href={link('/journal')}
            data-active={route.page === 'journal'}
            className={navLinkClass(route.page === 'journal')}
          >
            Journal
          </a>
        </nav>

        {/* Utility actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => open({ kind: 'search' })}
            aria-label="Open catalog search"
            className="flex h-10 w-10 items-center justify-center rounded-sm text-ink transition-colors hover:bg-limestone"
          >
            <Icon.Search size={18} />
          </button>

          <a
            href={link('/compare')}
            aria-label={`Compare furniture (${compared.length} selected)`}
            className="relative hidden h-10 items-center gap-1.5 rounded-sm px-2.5 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-limestone sm:inline-flex"
          >
            <Icon.Compare size={15} />
            {compared.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[0.66rem] font-semibold text-ivory">
                {compared.length}
              </span>
            )}
          </a>

          <a
            href={link('/wishlist')}
            aria-label={`Saved pieces wishlist (${saved.length})`}
            className="relative flex h-10 w-10 items-center justify-center rounded-sm text-ink transition-colors hover:bg-limestone"
          >
            <Icon.Heart size={18} filled={saved.length > 0} className={saved.length > 0 ? 'text-terracotta' : ''} />
            {saved.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[0.6rem] font-semibold text-ivory">
                {saved.length}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={() => open({ kind: 'bag' })}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex h-10 items-center gap-2 rounded-sm border border-line bg-surface px-3 text-[0.75rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink"
          >
            <Icon.Bag size={16} />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[0.66rem] font-semibold text-ivory">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Panel */}
      {mega && (
        <div className="mega-drop hidden border-t border-line bg-ivory shadow-lg lg:block">
          <div className="shell py-8">
            {mega === 'shop' && (
              <div className="grid grid-cols-4 gap-8">
                <div>
                  <p className="eyebrow">All Categories</p>
                  <ul className="mt-4 space-y-2.5 text-[0.9rem]">
                    <li>
                      <a href={link('/shop')} className="font-semibold text-ink hover:text-forest">
                        Shop All 31 Sample Pieces
                      </a>
                    </li>
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <a href={link(`/category/${c.slug}`)} className="text-muted hover:text-ink">
                          {c.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-2">
                  <p className="eyebrow">Curated Highlights</p>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {categories.slice(0, 4).map((c) => (
                      <a
                        key={c.slug}
                        href={link(`/category/${c.slug}`)}
                        className="rounded-sm border border-line bg-surface p-4 transition-colors hover:border-ink"
                      >
                        <p className="font-display text-[1.15rem] font-medium text-ink">{c.name}</p>
                        <p className="mt-1 text-[0.78rem] text-muted">{c.tone}</p>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-sm border border-line bg-limestone/60 p-5">
                  <div>
                    <p className="eyebrow">Spatial Fit</p>
                    <p className="mt-2 font-display text-[1.35rem] leading-snug text-ink">
                      Plan furniture scale before ordering.
                    </p>
                    <p className="mt-2 text-[0.8rem] text-muted">
                      Drag pieces inside custom room boundaries with 90° rotation and overlap warnings.
                    </p>
                  </div>
                  <a
                    href={link('/room-planner')}
                    className="mt-4 inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-forest"
                  >
                    <span>Launch 2D Planner</span>
                    <Icon.ArrowRight size={14} />
                  </a>
                </div>
              </div>
            )}

            {mega === 'rooms' && (
              <div className="grid grid-cols-5 gap-5">
                {rooms.map((room) => (
                  <a
                    key={room.slug}
                    href={link(`/rooms/${room.slug}`)}
                    className="group rounded-sm border border-line bg-surface p-4 transition-colors hover:border-ink"
                  >
                    <p className="eyebrow">{room.phrase}</p>
                    <p className="mt-2 font-display text-[1.25rem] font-medium text-ink group-hover:text-forest">
                      {room.name}
                    </p>
                    <p className="mt-1.5 text-[0.79rem] leading-relaxed text-muted line-clamp-2">{room.description}</p>
                  </a>
                ))}
              </div>
            )}

            {mega === 'collections' && (
              <div className="grid grid-cols-3 gap-6">
                {collections.map((col) => (
                  <a
                    key={col.slug}
                    href={link(`/collections/${col.slug}`)}
                    className="group rounded-sm border border-line bg-surface p-5 transition-colors hover:border-ink"
                  >
                    <p className="eyebrow">{col.phrase}</p>
                    <p className="mt-1.5 font-display text-[1.3rem] font-medium text-ink group-hover:text-forest">
                      {col.name}
                    </p>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted line-clamp-2">{col.description}</p>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mega-drop border-t border-line bg-ivory lg:hidden">
          <div className="shell space-y-5 py-6">
            <div>
              <p className="eyebrow">Categories</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[0.86rem]">
                <a href={link('/shop')} className="rounded-sm border border-line bg-surface px-3 py-2 font-medium text-ink">
                  All Furniture
                </a>
                {categories.map((c) => (
                  <a key={c.slug} href={link(`/category/${c.slug}`)} className="rounded-sm border border-line bg-surface px-3 py-2 text-muted">
                    {c.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[0.86rem]">
              <a href={link('/rooms')} className="border-b border-line py-2 font-medium text-ink">
                Rooms
              </a>
              <a href={link('/materials')} className="border-b border-line py-2 font-medium text-ink">
                Materials
              </a>
              <a href={link('/room-planner')} className="border-b border-line py-2 font-medium text-ink">
                2D Room Planner
              </a>
              <a href={link('/compare')} className="border-b border-line py-2 font-medium text-ink">
                Compare ({compared.length})
              </a>
              <a href={link('/lookbook')} className="border-b border-line py-2 font-medium text-ink">
                Lookbook
              </a>
              <a href={link('/journal')} className="border-b border-line py-2 font-medium text-ink">
                Journal
              </a>
              <a href={link('/about')} className="border-b border-line py-2 font-medium text-ink">
                About Forme Living
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="scroll-progress-bar" aria-hidden="true" />
    </header>
  )
}
