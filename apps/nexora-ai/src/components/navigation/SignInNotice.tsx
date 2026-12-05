import { mailtoLink, site } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { CloseIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

/**
 * "Sign in" on a design preview: explains honestly that there is no account
 * system, and offers the two real destinations instead.
 */
export function SignInNotice({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="signin-title" className="signin-modal">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="panel edge-light relative w-full max-w-md p-7 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close"
            className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <CloseIcon />
          </button>
          <p className="eyebrow text-lime">Design preview</p>
          <h2 id="signin-title" className="display-sm mt-3">
            Accounts aren’t available here
          </h2>
          <p className="mt-3 text-fg-2">
            {site.name} is a product concept presented as a DevEngine website design. There is no live sign-in or user
            account system on this page.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={mailtoLink('NEXORA AI — demo request')} className="btn btn-primary">
              Book a demo
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onClose()
                window.setTimeout(() => scrollToSection('platform'), 320)
              }}
            >
              Explore the platform
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
