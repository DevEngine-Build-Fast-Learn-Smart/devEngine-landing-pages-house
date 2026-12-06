import { useEffect, useState } from 'react'
import { navLinks, site } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { go, scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowRight, CloseIcon, MenuIcon, Wordmark } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

const IDS = [...navLinks.map((l) => l.id), 'first-visit']
const WAIT = 340

/** Compact brand strip. Messages rotate slowly (static under reduced motion); dismissible for the session. */
export function AnnouncementBar({ onDismiss }: { onDismiss: () => void }) {
  const messages = site.announcements
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), 6000)
    return () => window.clearInterval(timer)
  }, [messages.length])
  return (
    <aside aria-label="Announcement" className="relative z-50 bg-lime text-carbon">
      <div className="wrap flex h-(--announce-h) items-center justify-center gap-3 pr-12 text-center text-[0.75rem] font-semibold tracking-[0.02em] sm:text-[0.8125rem]">
        <p className="hidden md:block">{messages[0]}</p>
        <span aria-hidden="true" className="hidden h-3 w-px bg-carbon/40 md:block" />
        <a href="#training" onClick={go('training')} className="group inline-flex min-h-6 items-center gap-1.5">
          <span key={index} className="swap-in link md:hidden">
            {messages[index]}
          </span>
          <span className="link hidden md:inline">{messages[2]}</span>
          <ArrowRight size={14} className="arrow" />
        </a>
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-1/2 right-[max(0.5rem,env(safe-area-inset-right))] grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-carbon/10"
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
    <header
      data-scrolled={scrolled}
      className="site-header fixed inset-x-0 z-40"
      style={{ top: scrolled || !announce ? 0 : 'var(--announce-h)' }}
    >
      <div className="wrap flex h-(--header-h) items-center gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="shrink-0 py-2 text-[1.45rem] text-white sm:text-[1.6rem]"
          aria-label="PULSEFORM — back to top"
        >
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="nav-link inline-flex min-h-11 items-center px-3 text-[0.8125rem] font-bold tracking-[0.08em] text-white/80 uppercase transition-colors hover:text-white aria-[current=true]:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href="#first-visit"
            onClick={go('first-visit')}
            aria-current={active === 'first-visit' ? 'true' : undefined}
            className="nav-link hidden min-h-11 items-center px-3 text-[0.8125rem] font-bold tracking-[0.08em] text-white/80 uppercase hover:text-white aria-[current=true]:text-white xl:inline-flex"
          >
            First Visit
          </a>
          <a href="#schedule" onClick={go('schedule')} className="btn btn-sm btn-lime px-4">
            Book a Class
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
            onClick={() => dispatch({ type: 'menu', open: true })}
            aria-haspopup="dialog"
            aria-expanded={state.menuOpen}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  )
}

export function MobileMenu() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'menu', open: false })
  const goTo = (id: string) => {
    close()
    window.setTimeout(() => scrollToSection(id), WAIT)
  }
  const links = [...navLinks, { id: 'first-visit', label: 'First Visit' }, { id: 'faq', label: 'Questions' }]
  return (
    <Modal open={state.menuOpen} onClose={close} labelledBy="nav-title" className="is-scroll is-dark">
      <div className="sheet flex min-h-full flex-col bg-carbon">
        <div className="wrap flex h-(--header-h) items-center justify-between border-b border-line">
          <p id="nav-title" className="text-[1.45rem]">
            <Wordmark />
            <span className="sr-only"> navigation</span>
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 py-6">
          <ul className="grid">
            {links.map((l, i) => (
              <li key={l.id} className="menu-item border-b border-line" style={cssVars({ '--i': i })}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(l.id)
                  }}
                  className="group flex items-center justify-between gap-4 py-3.5 font-display text-[clamp(2rem,9vw,3rem)] leading-none font-bold text-white uppercase hover:text-lime"
                >
                  {l.label}
                  <span className="num text-[0.8125rem] font-sans font-bold text-grey group-hover:text-lime">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item grid gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]" style={cssVars({ '--i': links.length })}>
          <button type="button" className="btn btn-lime" onClick={() => goTo('schedule')}>
            Book a Class <ArrowRight className="arrow" />
          </button>
          <p className="text-center text-[0.75rem] text-grey">{site.tagline}</p>
        </div>
      </div>
    </Modal>
  )
}

/** Fixed bottom actions on small screens, shown once the hero has scrolled away. */
export function MobileActionBar() {
  const visible = useScrolledPast(560)
  return (
    <nav
      aria-label="Quick actions"
      data-visible={visible}
      inert={!visible}
      className="action-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-carbon/95 backdrop-blur-md lg:hidden"
    >
      <div className="wrap grid grid-cols-2 gap-2 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a href="#first-visit" onClick={go('first-visit')} className="btn btn-sm btn-line px-2">
          First Visit
        </a>
        <a href="#schedule" onClick={go('schedule')} className="btn btn-sm btn-lime px-2">
          Book a Class
        </a>
      </div>
    </nav>
  )
}
