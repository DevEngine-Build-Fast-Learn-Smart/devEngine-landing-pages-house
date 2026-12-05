import type { MouseEvent } from 'react'
import { navLinks } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { ArrowUpRight, CloseIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Wordmark } from './Wordmark.tsx'

interface MobileNavigationProps {
  open: boolean
  onClose: () => void
  onSignIn: () => void
}

/** Full-screen overlay menu (<dialog>: focus trap, Escape, focus return, scroll lock). */
export function MobileNavigation({ open, onClose, onSignIn }: MobileNavigationProps) {
  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    onClose()
    window.setTimeout(() => scrollToSection(id), 340)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="mobile-nav-title" className="mobile-nav">
      <div className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-midnight">
        <div aria-hidden="true" className="grid-texture pointer-events-none absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[28rem] rounded-full bg-violet/20 blur-[100px]" />

        <div className="container-wide relative flex h-[var(--nav-height)] shrink-0 items-center justify-between">
          <Wordmark />
          <h2 id="mobile-nav-title" className="sr-only">
            Site menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex size-11 items-center justify-center rounded-full border border-line text-fg hover:border-line-strong"
          >
            <CloseIcon />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="container-wide relative flex flex-1 flex-col justify-center py-8">
          <ol className="grid gap-1">
            {navLinks.map((link, index) => (
              <li key={link.id} className="mobile-nav-item" style={cssVars({ '--i': index })}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => navigate(event, link.id)}
                  className="group flex items-center justify-between gap-4 border-b border-line py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="eyebrow text-lime">0{index + 1}</span>
                    <span className="font-display text-[clamp(1.9rem,8vw,3.2rem)] leading-none font-semibold tracking-tight">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div
          className="container-wide mobile-nav-item relative grid shrink-0 gap-3 pb-[max(1.75rem,env(safe-area-inset-bottom))] xs:grid-cols-2"
          style={cssVars({ '--i': 6 })}
        >
          <button type="button" onClick={onSignIn} className="btn btn-secondary">
            Sign in
          </button>
          <a href="#pricing" onClick={(event) => navigate(event, 'pricing')} className="btn btn-primary">
            Get started
          </a>
        </div>
      </div>
    </Modal>
  )
}
