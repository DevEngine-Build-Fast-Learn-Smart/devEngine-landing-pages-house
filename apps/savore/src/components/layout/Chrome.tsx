import { navLinks, site } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { go, scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowRight, CloseIcon, Lozenge, MenuIcon, Wordmark } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

const IDS = navLinks.map((l) => l.id)
const WAIT = 340

export function AnnouncementBar() {
  const { announcement } = site
  return (
    <aside aria-label="Announcement" className="on-dark relative z-50 bg-charcoal">
      <div className="wrap flex h-(--announce-h) items-center justify-center gap-3 text-center text-[0.75rem] tracking-[0.06em]">
        <span className="hidden text-mist md:inline">{announcement.text}</span>
        <Lozenge size={6} className="hidden text-copper md:inline" />
        <a href={`#${announcement.target}`} onClick={go(announcement.target)} className="group inline-flex min-h-6 items-center gap-2 text-ivory">
          <span className="link">{announcement.cta}</span>
          <ArrowRight size={14} className="text-gold transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </aside>
  )
}

export function Header() {
  const { state, dispatch } = useStore()
  const scrolled = useScrolledPast(32)
  const active = useActiveSection(IDS)
  return (
    <header
      data-scrolled={scrolled}
      className="site-header on-dark fixed inset-x-0 z-40"
      style={{ top: scrolled ? 0 : 'var(--announce-h)' }}
    >
      <div className="wrap flex h-(--header-h) items-center gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="shrink-0 py-2 text-[1.2rem] text-ivory sm:text-[1.35rem]"
          aria-label="SAVORÉ — back to top"
        >
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="link py-2 text-[0.8125rem] font-medium tracking-[0.06em] text-ivory/85 transition-colors hover:text-ivory aria-[current=true]:text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a href="#reservation" onClick={go('reservation')} className="btn btn-sm btn-line-light hidden sm:inline-flex">
            Reservations
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center text-ivory lg:hidden"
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
  const links = [...navLinks, { id: 'reservation', label: 'Reservations' }, { id: 'faq', label: 'Questions' }]
  return (
    <Modal open={state.menuOpen} onClose={close} labelledBy="nav-title" className="is-scroll is-dark">
      <div className="sheet on-dark flex min-h-full flex-col bg-wine">
        <div className="wrap flex h-(--header-h) items-center justify-between border-b border-line-dark">
          <p id="nav-title" className="text-[1.2rem]">
            <Wordmark />
            <span className="sr-only"> navigation</span>
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 py-8">
          <ul className="grid">
            {links.map((l, i) => (
              <li key={l.id} className="menu-item border-b border-line-dark" style={cssVars({ '--i': i })}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(l.id)
                  }}
                  className="flex items-baseline justify-between gap-4 py-4 font-display text-[clamp(1.75rem,7vw,2.5rem)] leading-tight text-ivory"
                >
                  {l.label}
                  <span className="mono text-[0.75rem] text-gold">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item grid gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]" style={cssVars({ '--i': links.length })}>
          <button type="button" className="btn btn-ivory" onClick={() => goTo('menu')}>
            Explore the Menu
          </button>
          <p className="text-center text-[0.75rem] text-mist">{site.tagline}</p>
        </div>
      </div>
    </Modal>
  )
}

/** Fixed bottom actions on small screens, shown once the hero has scrolled away. */
export function MobileActionBar() {
  const visible = useScrolledPast(520)
  return (
    <nav
      aria-label="Quick actions"
      data-visible={visible}
      inert={!visible}
      className="action-bar on-dark fixed inset-x-0 bottom-0 z-30 border-t border-line-dark bg-wine/96 backdrop-blur-md lg:hidden"
    >
      <div className="wrap grid grid-cols-2 gap-2 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a href="#menu" onClick={go('menu')} className="btn btn-sm btn-line-light px-2 tracking-[0.08em]">
          View Menu
        </a>
        <a href="#reservation" onClick={go('reservation')} className="btn btn-sm btn-ivory px-2 tracking-[0.08em]">
          Reservation Inquiry
        </a>
      </div>
    </nav>
  )
}
