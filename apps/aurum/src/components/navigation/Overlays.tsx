import { navLinks, site } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useStore } from '../../state/store.tsx'
import { Wordmark } from '../ui/Brand.tsx'
import { CloseIcon, LockIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

const WAIT = 360

export function MobileMenu() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'menu', open: false })
  const goTo = (id: string) => {
    close()
    window.setTimeout(() => scrollToSection(id), WAIT)
  }
  return (
    <Modal open={state.menuOpen} onClose={close} labelledBy="menu-title" className="is-scroll">
      <div className="sheet flex min-h-full flex-col bg-surface">
        <div className="wrap flex h-(--header-h) items-center justify-between border-b border-line">
          <p id="menu-title" className="text-navy">
            <Wordmark />
            <span className="sr-only"> menu</span>
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-white" aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 py-6">
          <ul className="grid gap-1">
            {[...navLinks, { id: 'faq', label: 'FAQ' }].map((l, i) => (
              <li key={l.id} className="menu-item" style={cssVars({ '--i': i })}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(l.id)
                  }}
                  className="flex items-center justify-between rounded-[12px] px-3 py-3.5 font-display text-[1.6rem] font-semibold tracking-tight text-navy hover:bg-white"
                >
                  {l.label}
                  <span className="text-[0.8125rem] font-medium text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item grid gap-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]" style={cssVars({ '--i': 7 })}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              close()
              window.setTimeout(() => dispatch({ type: 'sign-in', open: true }), WAIT)
            }}
          >
            Sign in
          </button>
          <button type="button" className="btn btn-navy" onClick={() => goTo('overview')}>
            Explore the demo
          </button>
          <p className="mt-2 text-center text-[0.75rem] text-muted">{site.tagline} · A design concept</p>
        </div>
      </div>
    </Modal>
  )
}

/** "Sign in" is honest: there is no authentication in this demonstration. */
export function SignInDialog() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'sign-in', open: false })
  return (
    <Modal open={state.signInOpen} onClose={close} labelledBy="signin-title">
      <div className="dialog-center">
        <div className="dialog-card panel w-full max-w-md p-6 text-center sm:p-8">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-mint-soft text-navy">
            <LockIcon size={22} />
          </span>
          <h2 id="signin-title" className="mt-4 font-display text-[1.4rem] font-semibold tracking-tight">
            There is nothing to sign in to
          </h2>
          <p className="mt-2 text-[0.9375rem] text-muted">
            AURUM is a fictional product concept. Account authentication is not part of this demonstration, and no login details are ever requested or stored.
          </p>
          <div className="mt-6 grid gap-2">
            <button
              type="button"
              className="btn btn-navy"
              onClick={() => {
                close()
                window.setTimeout(() => scrollToSection('overview'), WAIT)
              }}
            >
              Explore the demo dashboard
            </button>
            <button type="button" className="btn btn-outline" onClick={close}>
              Close
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
