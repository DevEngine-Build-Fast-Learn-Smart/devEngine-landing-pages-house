import { destinations } from '../../data/destinations.ts'
import { navLinks, site } from '../../data/site.ts'
import { closeDelay, exploreDestination } from '../../lib/actions.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useStore } from '../../state/store.tsx'
import { Contours, Wordmark } from '../ui/Brand.tsx'
import { CloseIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

/** Full-screen ocean overlay for phones and tablets (native <dialog>: focus trap, Escape, inert page, scroll lock). */
export function MobileMenu() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'menu', open: false })
  const navigate = (id: string) => {
    close()
    window.setTimeout(() => scrollToSection(id), closeDelay)
  }

  return (
    <Modal open={state.menuOpen} onClose={close} labelledBy="menu-title" className="is-scroll">
      <div className="panel-sheet on-dark relative flex flex-col overflow-hidden bg-ocean text-ivory">
        <Contours className="pointer-events-none absolute -right-40 -bottom-40 size-[40rem] text-gold-soft/25" seed={2} />
        <div className="wrap relative flex h-(--header-h) items-center justify-between border-b border-ivory/15">
          <p id="menu-title" className="text-[1.05rem]">
            <Wordmark compact />
            <span className="sr-only"> menu</span>
          </p>
          <button type="button" onClick={close} className="flex size-11 items-center justify-center" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>

        <nav aria-label="Mobile" className="wrap relative flex-1 py-8">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} className="menu-item border-b border-ivory/15" style={cssVars({ '--i': i })}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(link.id)
                  }}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="display text-[clamp(2rem,1.4rem+3vw,3rem)] leading-none">{link.label}</span>
                  <span className="coord text-mist">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="menu-item mt-8" style={cssVars({ '--i': 5 })}>
            <p className="eyebrow text-gold-soft">Destinations</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {destinations.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    className="inline-flex min-h-10 items-center rounded-full border border-ivory/30 px-4 text-[0.8125rem] hover:bg-ivory hover:text-ocean"
                    onClick={() => {
                      close()
                      exploreDestination(dispatch, d.id, 'destinations', closeDelay)
                    }}
                  >
                    {d.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="wrap menu-item relative pb-[max(2rem,env(safe-area-inset-bottom))]" style={cssVars({ '--i': 6 })}>
          <a
            href="#inquiry"
            onClick={(event) => {
              event.preventDefault()
              navigate('inquiry')
            }}
            className="btn btn-ivory w-full"
          >
            Plan your escape <span aria-hidden="true" className="arrow">→</span>
          </a>
          <p className="meta mt-4 text-center text-mist">{site.tagline}</p>
        </div>
      </div>
    </Modal>
  )
}
