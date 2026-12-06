import { useState } from 'react'
import { navLinks, site } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { focusSearch, go, scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { MAX_COMPARE, useStore } from '../../state/store.tsx'
import { ArrowRight, CloseIcon, CompareIcon, HeartIcon, MenuIcon, SearchIcon, Wordmark } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

const IDS = [...navLinks.map((l) => l.id), 'sell']
const WAIT = 360

export function AnnouncementBar({ onDismiss }: { onDismiss: () => void }) {
  return (
    <aside aria-label="Announcement" className="relative z-50 bg-slate text-ivory">
      <div className="wrap flex h-(--announce-h) items-center justify-center gap-3 pr-12 text-center text-[0.75rem] tracking-[0.02em] sm:text-[0.8125rem]">
        <p className="hidden md:block">{site.announcements[0]}</p>
        <span aria-hidden="true" className="hidden h-3 w-px bg-ivory/40 md:block" />
        <a href="#residences" onClick={go('residences')} className="group inline-flex min-h-6 items-center gap-1.5 font-semibold">
          <span className="link">{site.announcements[1]}</span>
          <ArrowRight size={14} className="arrow" />
        </a>
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-1/2 right-[max(0.5rem,env(safe-area-inset-right))] grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-ivory/10"
          aria-label="Dismiss announcement"
        >
          <CloseIcon size={15} />
        </button>
      </div>
    </aside>
  )
}

export function Header({ announce }: { announce: boolean }) {
  const { state, dispatch } = useStore()
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(IDS)
  return (
    <header data-scrolled={scrolled} className="site-header fixed inset-x-0 z-40" style={{ top: scrolled || !announce ? 0 : 'var(--announce-h)' }}>
      <div className="wrap flex h-(--header-h) items-center gap-3">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="shrink-0 py-2 text-[0.95rem] sm:text-[1rem]"
          aria-label="VESTORA — back to top"
        >
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="mx-auto hidden xl:block">
          <ul className="flex items-center">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="nav-link inline-flex min-h-11 items-center px-3 text-[0.8125rem] font-semibold text-ink/80 transition-colors hover:text-ink aria-[current=true]:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2 xl:ml-0">
          <button type="button" onClick={focusSearch} className="grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Search properties">
            <SearchIcon size={19} />
          </button>
          <a
            href="#sell"
            onClick={go('sell')}
            aria-current={active === 'sell' ? 'true' : undefined}
            className="nav-link hidden min-h-11 items-center px-3 text-[0.8125rem] font-semibold text-ink/80 hover:text-ink aria-[current=true]:text-ink lg:inline-flex"
          >
            Sell With Us
          </a>
          <button
            type="button"
            className="btn btn-sm btn-ink hidden sm:inline-flex"
            onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'property', propertyId: null } })}
          >
            Private Inquiry
          </button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full hover:bg-ink/5 xl:hidden"
            onClick={() => dispatch({ type: 'menu', open: true })}
            aria-haspopup="dialog"
            aria-expanded={state.menuOpen}
            aria-label="Open menu"
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>
    </header>
  )
}

export function MobileMenu() {
  const { state, dispatch } = useStore()
  const [query, setQuery] = useState('')
  const close = () => dispatch({ type: 'menu', open: false })
  const goTo = (id: string) => {
    close()
    window.setTimeout(() => scrollToSection(id), WAIT)
  }
  const links = [...navLinks, { id: 'search', label: 'Search' }, { id: 'sell', label: 'Sell With Us' }]
  return (
    <Modal open={state.menuOpen} onClose={close} labelledBy="nav-title" className="is-scroll">
      <div className="sheet flex min-h-full flex-col bg-ivory">
        <div className="wrap flex h-(--header-h) items-center justify-between border-b border-line">
          <p id="nav-title" className="text-[0.95rem]">
            <Wordmark />
            <span className="sr-only"> navigation</span>
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>
        <form
          role="search"
          className="wrap menu-item mt-6"
          onSubmit={(e) => {
            e.preventDefault()
            dispatch({ type: 'discover', preset: { query } })
            goTo('search')
          }}
        >
          <label htmlFor="menu-search" className="field-label">
            Search the collection
          </label>
          <div className="flex gap-2">
            <input
              id="menu-search"
              type="search"
              className="field"
              placeholder="City, residence or reference"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-ink shrink-0 px-4" aria-label="Search">
              <SearchIcon />
            </button>
          </div>
        </form>
        <nav aria-label="Mobile" className="wrap flex-1 py-6">
          <ul className="grid">
            {links.map((l, i) => (
              <li key={l.id} className="menu-item border-b border-line" style={cssVars({ '--i': i + 1 })}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(l.id)
                  }}
                  className="group flex items-baseline justify-between gap-4 py-3.5 font-display text-[clamp(1.9rem,8.5vw,2.75rem)] leading-none hover:text-slate"
                >
                  {l.label}
                  <span className="ref">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item grid gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]" style={cssVars({ '--i': links.length + 1 })}>
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => {
              close()
              window.setTimeout(() => dispatch({ type: 'inquiry', inquiry: { kind: 'property', propertyId: null } }), WAIT)
            }}
          >
            Private Inquiry <ArrowRight className="arrow" />
          </button>
          <p className="muted text-center text-[0.75rem]">{site.statement}</p>
        </div>
      </div>
    </Modal>
  )
}

/** Floating shortlist summary — appears once something is saved or added to comparison. */
export function ShortlistDock() {
  const { state } = useStore()
  const past = useScrolledPast(500)
  const visible = past && (state.saved.length > 0 || state.compare.length > 0)
  return (
    <nav
      aria-label="Shortlist"
      data-visible={visible}
      inert={!visible}
      className="dock fixed right-[max(var(--gutter),env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30"
    >
      <a
        href="#shortlist"
        onClick={go('shortlist')}
        className="flex min-h-12 items-center gap-4 rounded-full bg-ink py-2 pr-5 pl-4 text-[0.8125rem] font-semibold text-ivory shadow-[0_12px_32px_-12px_rgb(34_37_34/0.6)] hover:bg-slate"
      >
        <span className="num inline-flex items-center gap-1.5">
          <HeartIcon size={16} filled={state.saved.length > 0} /> {state.saved.length}
          <span className="sr-only">saved</span>
        </span>
        <span aria-hidden="true" className="h-4 w-px bg-ivory/30" />
        <span className="num inline-flex items-center gap-1.5">
          <CompareIcon size={16} /> {state.compare.length}/{MAX_COMPARE}
          <span className="sr-only">in comparison</span>
        </span>
        <span>View shortlist</span>
      </a>
    </nav>
  )
}

/** One polite live region for save / compare / filter feedback. */
export function LiveStatus() {
  const { state } = useStore()
  return (
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {/* alternating trailing no-break space lets a repeated message be announced again */}
      {state.status.text}
      {state.status.n % 2 ? ' ' : ''}
    </p>
  )
}
