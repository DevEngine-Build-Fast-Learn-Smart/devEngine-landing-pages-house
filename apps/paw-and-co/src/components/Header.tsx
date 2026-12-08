import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { editorialImage } from '../data/images.ts'
import { site } from '../data/site.ts'
import { areaById } from '../lib/areas.ts'
import { link, navigate, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'

export function Header() {
  const route = useRoute()
  const { cartCount, wishlist, areaId, activePet, announceDismissed, dismissAnnouncement, open } = useShop()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [headerQuery, setHeaderQuery] = useState('')
  const routeKey = `${route.page}:${route.value ?? ''}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)
  const wrapRef = useRef<HTMLElement>(null)
  const area = areaById(areaId)

  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey)
    setMegaOpen(false)
    setMobileOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen, mobileOpen])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = headerQuery.trim()
    navigate(clean ? `/search?q=${encodeURIComponent(clean)}` : '/shop')
  }

  const navCls = (active: boolean) =>
    `nav-link-slide whitespace-nowrap py-1 text-[0.81rem] font-bold transition-colors ${
      active ? 'text-coral-ink' : 'text-deep-ink hover:text-coral-ink'
    }`

  return (
    <header
      ref={wrapRef}
      className={`sticky top-0 z-40 border-b border-deep-ink/15 transition-shadow duration-200 ${
        scrolled ? 'bg-soft-ivory/96 shadow-sm backdrop-blur-md' : 'bg-soft-ivory'
      }`}
    >
      {/* Slim Signature Spectrum Ribbon */}
      <div className="h-1 w-full bg-gradient-to-r from-coral via-butter to-lilac" aria-hidden="true" />

      {/* Deck 1: Identity + Inline Pill Search + Pet Profile / Zone / Bag */}
      <div className="shell flex h-16 items-center justify-between gap-2.5 md:h-[68px] md:gap-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-deep-ink/15 text-deep-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <Icon.Close size={18} /> : <Icon.Menu size={18} />}
          </button>

          <a href={link('/')} className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-t-full rounded-b-lg bg-deep-ink shadow-xs"
              aria-hidden="true"
            >
              <span className="h-3 w-3 rounded-full bg-coral ring-2 ring-butter" />
            </span>
            <span className="font-display text-[1.28rem] font-extrabold tracking-[-0.04em] text-deep-ink sm:text-[1.42rem]">
              {site.name}
            </span>
          </a>
        </div>

        {/* Desktop Inline Studio Search Bar */}
        <form onSubmit={submitSearch} className="hidden max-w-md flex-1 lg:flex" role="search">
          <label htmlFor="header-search-input" className="sr-only">
            Search pet products
          </label>
          <div className="flex w-full items-center gap-2 rounded-full border border-deep-ink/15 bg-warm-milk px-3.5 py-1.5 transition-colors focus-within:border-coral-ink focus-within:bg-soft-ivory">
            <Icon.Search size={15} className="shrink-0 text-muted" />
            <input
              id="header-search-input"
              type="search"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder="Search collars, beds, puppy food..."
              className="min-w-0 flex-1 bg-transparent text-[0.82rem] font-medium text-deep-ink placeholder:text-muted focus:outline-none"
            />
            {headerQuery && (
              <button
                type="submit"
                className="rounded-full bg-deep-ink px-2.5 py-0.5 text-[0.68rem] font-bold text-soft-ivory"
              >
                Go
              </button>
            )}
          </div>
        </form>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={link('/pet-profile')}
            className="hidden items-center gap-1.5 rounded-full border border-deep-ink/15 bg-soft-peach/65 px-3 py-1.5 text-[0.73rem] font-bold text-deep-ink transition-colors hover:border-coral-ink xl:inline-flex"
          >
            <Icon.Sparkle size={13} className="text-coral-ink" />
            <span>{activePet ? `${activePet.name} (${activePet.type})` : 'Pet Profile'}</span>
          </a>

          <button
            type="button"
            onClick={() => open({ kind: 'area' })}
            className="hidden items-center gap-1.5 rounded-full border border-deep-ink/15 bg-warm-milk px-3 py-1.5 text-[0.73rem] font-semibold text-deep-ink hover:border-coral-ink sm:inline-flex"
            aria-label="Choose Dhaka delivery zone"
          >
            <Icon.Pin size={13} className="text-coral-ink" />
            <span className="max-w-[7.5rem] truncate">{area.name}</span>
          </button>

          <button
            type="button"
            onClick={() => open({ kind: 'search' })}
            aria-label="Search store"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-deep-ink/15 text-deep-ink hover:border-coral-ink lg:hidden"
          >
            <Icon.Search size={17} />
          </button>

          <a
            href={link('/wishlist')}
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-deep-ink/15 text-deep-ink hover:border-coral-ink"
          >
            <Icon.Heart size={16} />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-lilac-ink px-1 text-[0.6rem] font-bold tabular-nums text-soft-ivory">
                {wishlist.length}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={() => open({ kind: 'bag' })}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="btn-spring inline-flex h-9 items-center gap-1.5 rounded-full bg-coral-ink px-3.5 text-[0.78rem] font-bold text-soft-ivory hover:bg-deep-ink sm:px-4"
          >
            <Icon.Bag size={15} />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-butter px-1.5 text-[0.68rem] font-extrabold tabular-nums text-deep-ink">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Deck 2: Architectural Category Strip + Promo Pill */}
      <div className="hidden border-t border-deep-ink/10 bg-warm-milk lg:block">
        <div className="shell flex h-11 items-center justify-between gap-4">
          <nav aria-label="Primary store aisles" className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              className="nav-link-slide inline-flex items-center gap-1 py-1 text-[0.81rem] font-extrabold text-deep-ink hover:text-coral-ink"
            >
              <span>Shop All Aisles</span>
              <Icon.ChevronDown size={13} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
            <a href={link('/dogs')} data-active={route.page === 'dogs'} className={navCls(route.page === 'dogs')}>
              Dog Store
            </a>
            <a href={link('/cats')} data-active={route.page === 'cats'} className={navCls(route.page === 'cats')}>
              Cat Store
            </a>
            <a
              href={link('/category/dog-food')}
              data-active={route.page === 'category' && (route.value === 'dog-food' || route.value === 'cat-food')}
              className={navCls(
                route.page === 'category' && (route.value === 'dog-food' || route.value === 'cat-food'),
              )}
            >
              Food &amp; Treats
            </a>
            <a
              href={link('/category/toys')}
              data-active={route.page === 'category' && route.value === 'toys'}
              className={navCls(route.page === 'category' && route.value === 'toys')}
            >
              Toys
            </a>
            <a
              href={link('/category/beds-home')}
              data-active={route.page === 'category' && route.value === 'beds-home'}
              className={navCls(route.page === 'category' && route.value === 'beds-home')}
            >
              Beds &amp; Home
            </a>
            <a
              href={link('/pet-finder')}
              data-active={route.page === 'pet-finder'}
              className={navCls(route.page === 'pet-finder')}
            >
              Pet Finder
            </a>
            <a
              href={link('/size-guide')}
              data-active={route.page === 'size-guide'}
              className={navCls(route.page === 'size-guide')}
            >
              Size Guide
            </a>
            <a
              href={link('/journal')}
              data-active={route.page === 'journal'}
              className={navCls(route.page === 'journal')}
            >
              Journal
            </a>
          </nav>

          {!announceDismissed && (
            <div className="flex items-center gap-2 text-[0.72rem]">
              <span className="font-semibold text-muted">Demo savings:</span>
              <span className="rounded-full bg-butter px-2.5 py-0.5 font-extrabold text-deep-ink">PAW10</span>
              <span className="rounded-full bg-soft-peach px-2.5 py-0.5 font-bold text-coral-ink">HAPPY5</span>
              <button
                type="button"
                aria-label="Dismiss promo badge"
                onClick={dismissAnnouncement}
                className="p-0.5 text-muted hover:text-deep-ink"
              >
                <Icon.Close size={12} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Scroll-driven progress hairline */}
      <div className="scroll-progress-bar" aria-hidden="true" />

      {/* Desktop Mega Menu */}
      {megaOpen && (
        <div
          className="mega-drop absolute inset-x-0 top-full hidden border-b border-deep-ink/15 bg-soft-ivory shadow-xl lg:block"
          role="region"
          aria-label="PAW & CO. Mega Menu"
        >
          <div className="shell grid gap-8 py-7 lg:grid-cols-[1.25fr_0.9fr_1fr]">
            <div>
              <p className="eyebrow">All 9 Pet Aisles</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={link(`/category/${cat.slug}`)}
                    onClick={() => setMegaOpen(false)}
                    className="rounded-2xl border border-line bg-warm-milk p-2.5 transition-colors hover:border-coral-ink hover:bg-soft-peach/50"
                  >
                    <p className="text-[0.8rem] font-bold text-deep-ink">{cat.shortName}</p>
                    <p className="mt-0.5 text-[0.68rem] text-muted">{cat.petScope}</p>
                  </a>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={link('/shop')}
                  onClick={() => setMegaOpen(false)}
                  className="rounded-full bg-deep-ink px-4 py-1.5 text-[0.74rem] font-bold text-soft-ivory"
                >
                  Shop All 54 Items →
                </a>
                <a
                  href={link('/pet-finder')}
                  onClick={() => setMegaOpen(false)}
                  className="rounded-full bg-butter px-4 py-1.5 text-[0.74rem] font-bold text-deep-ink"
                >
                  Pet Finder
                </a>
                <a
                  href={link('/size-guide')}
                  onClick={() => setMegaOpen(false)}
                  className="rounded-full border border-line bg-warm-milk px-4 py-1.5 text-[0.74rem] font-bold text-deep-ink"
                >
                  Size Guide
                </a>
              </div>
            </div>

            <div>
              <p className="eyebrow">Curated Edits</p>
              <ul className="mt-3 space-y-1.5">
                {collections.map((c) => (
                  <li key={c.slug}>
                    <a
                      href={link(`/collections/${c.slug}`)}
                      onClick={() => setMegaOpen(false)}
                      className="block rounded-xl px-2.5 py-1.5 text-[0.8rem] font-semibold text-deep-ink hover:bg-warm-milk hover:text-coral-ink"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={link('/dogs')}
                onClick={() => setMegaOpen(false)}
                className="group overflow-hidden rounded-2xl border border-line bg-soft-peach/55"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Picture
                    image={editorialImage('ed-dogs-banner', 'Happy dog outdoors in park sunlight')}
                    sizes="220px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-display text-[0.95rem] font-extrabold text-deep-ink">Dog Store</p>
                  <p className="text-[0.7rem] text-muted">Walk, fetch &amp; rest</p>
                </div>
              </a>
              <a
                href={link('/cats')}
                onClick={() => setMegaOpen(false)}
                className="group overflow-hidden rounded-2xl border border-line bg-lavender/60"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Picture
                    image={editorialImage('ed-cats-banner', 'Domestic cat resting in warm window sunlight')}
                    sizes="220px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-display text-[0.95rem] font-extrabold text-deep-ink">Cat Store</p>
                  <p className="text-[0.7rem] text-muted">Perches, wands &amp; litter</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="border-t border-line bg-warm-milk px-4 py-5 lg:hidden">
          <div className="space-y-4">
            <form onSubmit={submitSearch} className="flex items-center gap-2 rounded-full border border-line bg-soft-ivory px-3.5 py-2">
              <Icon.Search size={15} className="text-muted" />
              <input
                type="search"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="Search PAW & CO..."
                className="min-w-0 flex-1 bg-transparent text-[0.84rem] focus:outline-none"
              />
            </form>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={link('/dogs')}
                className="rounded-2xl bg-soft-peach px-3 py-2.5 text-center text-[0.82rem] font-extrabold text-deep-ink"
              >
                Dog Store
              </a>
              <a
                href={link('/cats')}
                className="rounded-2xl bg-lavender px-3 py-2.5 text-center text-[0.82rem] font-extrabold text-deep-ink"
              >
                Cat Store
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <a
                  key={cat.slug}
                  href={link(`/category/${cat.slug}`)}
                  className="rounded-full border border-line bg-soft-ivory px-3 py-1 text-[0.75rem] font-semibold text-deep-ink"
                >
                  {cat.shortName}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 border-t border-line pt-3 text-[0.78rem] font-bold">
              <a href={link('/shop')} className="rounded-full bg-deep-ink px-4 py-2 text-soft-ivory">
                Shop All
              </a>
              <a href={link('/pet-finder')} className="rounded-full bg-butter px-4 py-2 text-deep-ink">
                Pet Finder
              </a>
              <a href={link('/pet-profile')} className="rounded-full border border-line bg-soft-ivory px-4 py-2 text-deep-ink">
                Pet Profile
              </a>
              <a href={link('/size-guide')} className="rounded-full border border-line bg-soft-ivory px-4 py-2 text-deep-ink">
                Size Guide
              </a>
              <a href={link('/journal')} className="rounded-full border border-line bg-soft-ivory px-4 py-2 text-deep-ink">
                Journal
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
