import { useCallback, useRef, useState } from 'react'
import { categoryLabels, menuGroups } from '../../data/collections.ts'
import { images } from '../../data/images.ts'
import { useDismiss } from '../../hooks/useDismiss.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { BagIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from '../ui/Icons.tsx'
import { Picture } from '../ui/Picture.tsx'

export function Wordmark({ className = '' }: { className?: string }) {
  return <span className={`font-display text-[1.6rem] leading-none tracking-[0.32em] sm:text-[1.9rem] ${className}`}>VELORA</span>
}

/** Sticky masthead: left editorial links, centred wordmark, right commerce actions. */
export function Header() {
  const { count, wishlist, openPanel, showCategory } = useStore()
  const scrolled = useScrolledPast(8)
  const [megaOpen, setMegaOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const closeMega = useCallback(() => setMegaOpen(false), [])
  useDismiss(headerRef, megaOpen, closeMega)

  const goSearch = () => {
    setMegaOpen(false)
    scrollToSection('shop')
    window.setTimeout(() => document.getElementById('shop-search')?.focus({ preventScroll: true }), 500)
  }

  const linkClass = 'caps link-line py-2'

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 bg-paper/95 backdrop-blur-sm transition-shadow duration-500 ${scrolled || megaOpen ? 'shadow-[0_1px_0_var(--color-stone)]' : ''}`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="wrap grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center gap-3">
        {/* Left */}
        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn -ml-3 lg:hidden" onClick={() => openPanel('menu')} aria-haspopup="dialog" aria-label="Open menu">
            <MenuIcon />
          </button>
          <button type="button" className="icon-btn lg:hidden" onClick={goSearch} aria-label="Search the collection">
            <SearchIcon size={19} />
          </button>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              <li onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setMegaOpen(true)}>
                <button type="button" className={linkClass} aria-expanded={megaOpen} aria-controls="mega-menu" onClick={(event) => setMegaOpen((o) => (event.detail === 0 ? !o : true))}>
                  Collections
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => showCategory('ready-to-wear')}>
                  Ready-to-Wear
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => showCategory('accessories')}>
                  Accessories
                </button>
              </li>
              <li>
                <a
                  href="#journal"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('journal')
                  }}
                >
                  Journal
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Centre */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="justify-self-center py-2"
        >
          <Wordmark />
          <span className="sr-only"> — back to top</span>
        </a>

        {/* Right */}
        <div className="flex items-center justify-end">
          <button type="button" className="icon-btn hidden lg:inline-flex" onClick={goSearch} aria-label="Search the collection">
            <SearchIcon size={19} />
          </button>
          <button type="button" className="icon-btn hidden sm:inline-flex" onClick={() => openPanel('account')} aria-haspopup="dialog" aria-label="Account">
            <UserIcon size={19} />
          </button>
          <button type="button" className="icon-btn hidden xs:inline-flex" onClick={() => openPanel('wishlist')} aria-haspopup="dialog" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <HeartIcon size={19} filled={wishlist.length > 0} className={wishlist.length ? 'text-oxblood' : ''} />
          </button>
          <button type="button" className="icon-btn -mr-3 gap-1" onClick={() => openPanel('bag')} aria-haspopup="dialog" aria-label={`Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}>
            <BagIcon size={20} />
            <span aria-hidden="true" className="price absolute top-1.5 right-1 flex min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[0.625rem] leading-4 text-paper">
              {count}
            </span>
          </button>
        </div>
      </div>

      {/* Mega-menu */}
      <div id="mega-menu" hidden={!megaOpen} className="mega absolute inset-x-0 top-full border-t border-stone bg-paper shadow-[0_24px_40px_-24px_rgba(25,24,22,0.25)]">
        <div className="wrap grid grid-cols-12 gap-8 py-10">
          {menuGroups.map((group) => (
            <div key={group.title} className="col-span-3">
              <p className="caps text-muted">{group.title}</p>
              <ul className="mt-5 grid gap-3">
                {group.items.map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      className="font-display link-line text-[1.35rem]"
                      onClick={() => {
                        setMegaOpen(false)
                        showCategory(id)
                      }}
                    >
                      {categoryLabels[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <button
            type="button"
            className="group col-span-6 grid grid-cols-2 items-end gap-6 text-left"
            onClick={() => {
              setMegaOpen(false)
              scrollToSection('campaign')
            }}
          >
            <div className="media grade aspect-[4/5]">
              <Picture image={images.campaign1} sizes="20vw" alt="" className="transition-transform duration-[1.4s] group-hover:scale-105" />
            </div>
            <div className="pb-2">
              <p className="caps text-oxblood">Campaign</p>
              <p className="display-md mt-3">The Form Study</p>
              <p className="mt-2 text-sm text-muted">Collection 01 — sculpted silhouettes in wool and leather.</p>
              <span className="caps link-line mt-5 inline-block">Explore the campaign</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
