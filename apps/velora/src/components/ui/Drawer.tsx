import { useId, type ReactNode } from 'react'
import { CloseIcon } from './Icons.tsx'
import { Modal } from './Modal.tsx'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: ReactNode
  /** right: side drawer · left: menu · sheet: bottom sheet on phones, right drawer from 640px */
  variant?: 'right' | 'left' | 'sheet'
  footer?: ReactNode
  className?: string
  children: ReactNode
}

/**
 * Drawer (bag, wishlist, filters, menu) built on the accessible <dialog> Modal:
 * focus trap + return, Escape, backdrop click and scroll lock come from Modal.
 */
export function Drawer({ open, onClose, title, variant = 'right', footer, className = '', children }: DrawerProps) {
  const titleId = useId()
  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} className={className}>
      <section className={`drawer drawer-${variant} flex flex-col bg-paper text-ink`}>
        <header className="flex shrink-0 items-center justify-between border-b border-stone px-5 py-2.5 sm:px-7">
          <h2 id={titleId} className="caps text-[0.75rem]">
            {title}
          </h2>
          <button type="button" onClick={onClose} autoFocus className="icon-btn -mr-3" aria-label="Close">
            <CloseIcon />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <footer className="shrink-0 border-t border-stone px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">{footer}</footer>}
      </section>
    </Modal>
  )
}
