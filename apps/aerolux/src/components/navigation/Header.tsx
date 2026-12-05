import { useCallback, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { destinations } from '../../data/destinations.ts'
import { images } from '../../data/images.ts'
import { propertyById } from '../../data/properties.ts'
import { navLinks } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useDismiss } from '../../hooks/useDismiss.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { exploreDestination } from '../../lib/actions.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { Wordmark } from '../ui/Brand.tsx'
import { ChevronDown, MenuIcon, SearchIcon } from '../ui/Icons.tsx'
import { Picture } from '../ui/Picture.tsx'

const SECTION_IDS = ['destinations', 'stays', 'experiences', 'journal'] as const

export function Header() {
  const { state, dispatch } = useStore()
  const scrolled = useScrolledPast(40)
  const active = useActiveSection(SECTION_IDS)
  const [megaOpen, setMegaOpen] = useState(false)
  // Mega-menu imagery is only mounted once the menu has been opened.
  const [megaSeen, setMegaSeen] = useState(false)
  if (megaOpen && !megaSeen) setMegaSeen(true)
  const megaRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef(0)
  const closeMega = useCallback(() => setMegaOpen(false), [])
  useDismiss(megaRef, megaOpen, closeMega)

  const solid = scrolled || megaOpen

  const onDestinationsClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    // Keyboard activation (detail 0) toggles; a mouse click always opens (hover may have opened it already).
    setMegaOpen((open) => (event.detail === 0 ? !open : true))
  }

  return (
    <header
      data-solid={solid}
      className="site-header fixed inset-x-0 z-40 border-b"
      style={{ top: scrolled ? 0 : 'var(--announce-h, 0px)' }}
    >
      <div ref={megaRef} onMouseLeave={() => window.clearTimeout(hoverTimer.current)}>
        <div className="wrap-wide flex h-(--header-h) items-center gap-4">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
            }}
            className="shrink-0 py-2 text-[0.9rem] xs:text-[1.05rem] sm:text-[1.2rem]"
          >
            <Wordmark />
          </a>

          <nav aria-label="Primary" className="mx-auto hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.8125rem] tracking-[0.12em] uppercase">
              <li
                onMouseEnter={() => {
                  window.clearTimeout(hoverTimer.current)
                  hoverTimer.current = window.setTimeout(() => setMegaOpen(true), 120)
                }}
              >
                <button
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="mega-destinations"
                  onClick={onDestinationsClick}
                  className={`flex items-center gap-1.5 py-3 uppercase tracking-[0.12em] ${active === 'destinations' ? 'link [background-size:100%_1px]' : 'link'}`}
                >
                  Destinations <ChevronDown size={14} className={`transition-transform duration-500 ${megaOpen ? 'rotate-180' : ''}`} />
                </button>
              </li>
              {navLinks.slice(1).map((link) => (
                <li key={link.id} onMouseEnter={() => setMegaOpen(false)}>
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    className="link inline-block py-3"
                    aria-current={active === link.id ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 xs:gap-1 sm:gap-2 lg:ml-0">
            <button
              type="button"
              onClick={() => dispatch({ type: 'search', open: true })}
              className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-current/10 xs:size-11"
              aria-label="Search stays and destinations"
              aria-haspopup="dialog"
            >
              <SearchIcon />
            </button>
            <a
              href="#inquiry"
              onClick={go('inquiry')}
              className={`btn hidden min-h-11 px-5 md:inline-flex ${solid ? 'btn-ocean' : 'btn-line-light'}`}
            >
              Plan your escape
            </a>
            <a
              href="#inquiry"
              onClick={go('inquiry')}
              className={`inline-flex min-h-10 items-center rounded-full px-3 text-[0.6875rem] xs:px-4 font-medium tracking-[0.16em] uppercase md:hidden ${
                solid ? 'bg-ocean text-ivory' : 'bg-ivory/15 text-ivory ring-1 ring-ivory/50'
              }`}
            >
              Reserve
            </a>
            <button
              type="button"
              onClick={() => dispatch({ type: 'menu', open: true })}
              aria-haspopup="dialog"
              aria-expanded={state.menuOpen}
              className="-mr-2 flex size-10 items-center justify-center xs:size-11 lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>

        {/* Destinations mega-menu (desktop) */}
        <div
          id="mega-destinations"
          data-open={megaOpen}
          className="mega absolute inset-x-0 top-full hidden border-b border-sand bg-ivory text-charcoal shadow-[0_30px_60px_-40px_rgba(20,46,53,0.5)] lg:block"
          inert={!megaOpen}
        >
          <div className="wrap-wide grid grid-cols-[14rem_1fr] gap-10 py-8">
            <div className="flex flex-col justify-between border-r border-sand pr-8">
              <div>
                <p className="eyebrow text-gold-ink">The collection</p>
                <p className="display d-sm mt-3">Six destinations, each with a character of its own.</p>
              </div>
              <a
                href="#destinations"
                onClick={(event) => {
                  go('destinations')(event)
                  setMegaOpen(false)
                }}
                className="action mt-6 self-start"
              >
                All destinations{' '}
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </a>
            </div>
            <ul className="grid grid-cols-6 gap-4">
              {destinations.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false)
                      exploreDestination(dispatch, d.id, 'destinations')
                    }}
                    className="group block w-full text-left"
                  >
                    <span className="media grade block aspect-[3/4]">
                      {megaSeen && (
                        <Picture
                          image={images[d.image]}
                          alt=""
                          sizes="12vw"
                          className="transition-transform duration-[1.4s] ease-(--ease-glide) group-hover:scale-105"
                        />
                      )}
                    </span>
                    <span className="coord mt-3 block text-muted">{d.index}</span>
                    <span className="display mt-1 block text-[1.15rem] leading-tight">
                      <span className="link">{d.name}</span>
                    </span>
                    <span className="meta mt-0.5 block text-muted">{propertyById(d.propertyId)?.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
