import { useId } from 'react'
import { useStore } from '../../state/store.tsx'
import { CloseIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

/** Honest account notice — this storefront preview has no customer accounts. */
export function AccountNotice() {
  const { panel, openPanel } = useStore()
  const titleId = useId()
  const close = () => openPanel(null)

  return (
    <Modal open={panel === 'account'} onClose={close} labelledBy={titleId}>
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="panel-center relative w-full max-w-md bg-paper p-8 sm:p-10">
          <button type="button" onClick={close} autoFocus aria-label="Close" className="icon-btn absolute top-2 right-2">
            <CloseIcon />
          </button>
          <p className="caps text-oxblood">Storefront preview</p>
          <h2 id={titleId} className="display-md mt-4">
            Accounts aren’t available.
          </h2>
          <p className="mt-4 text-muted">
            VELORA is a DevEngine design demonstration. There are no customer accounts here — your bag and wishlist are kept
            only in this browser.
          </p>
          <button
            type="button"
            className="btn btn-ink mt-8 w-full"
            onClick={() => {
              close()
              window.setTimeout(() => openPanel('wishlist'), 360)
            }}
          >
            View your wishlist
          </button>
        </div>
      </div>
    </Modal>
  )
}
