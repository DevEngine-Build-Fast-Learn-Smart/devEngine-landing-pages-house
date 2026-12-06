import { useEffect, useRef, useState, type ReactNode } from 'react'
import { setScrollLock } from '../../lib/scroll.ts'

interface ModalProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  className?: string
  children: ReactNode
}

const EXIT_MS = 340

/**
 * Accessible modal built on the native <dialog> element:
 * focus is trapped and restored by the browser, Escape closes it,
 * the rest of the page becomes inert, and page scroll is locked.
 * Adds a short exit animation (skipped under reduced motion).
 */
export function Modal({ open, onClose, labelledBy, className = '', children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  // Contents are only rendered while open (and during the exit animation), which keeps the
  // initial render — and first paint — light even with several dialogs on the page.
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.classList.remove('is-closing')
      dialog.showModal()
      setScrollLock(true)
      return
    }

    if (!open && dialog.open) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reduced) dialog.classList.add('is-closing')
      const timer = window.setTimeout(
        () => {
          dialog.classList.remove('is-closing')
          dialog.close()
          setScrollLock(false)
          setMounted(false)
        },
        reduced ? 0 : EXIT_MS,
      )
      return () => window.clearTimeout(timer)
    }
  }, [open])

  // Always release the scroll lock if the component unmounts while open.
  useEffect(() => () => setScrollLock(false), [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      className={`modal ${className}`}
      onCancel={(event) => {
        // Escape key: run our animated close instead of the instant native one.
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Click on the backdrop (the dialog element itself, outside its content) closes it.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {mounted && children}
    </dialog>
  )
}
