import { useEffect, useRef, useState, type ReactNode } from 'react'

type ModalProps = {
  open: boolean
  onClose: () => void
  labelledBy: string
  className?: string
  children: ReactNode
}

const EXIT_MS = 280
// Counted so one dialog closing while the next opens (quick view → bag) keeps the page locked.
let locks = 0
const lockScroll = (locked: boolean) => {
  locks = Math.max(0, locks + (locked ? 1 : -1))
  document.documentElement.style.overflow = locks > 0 ? 'hidden' : ''
}

/**
 * Accessible modal on the native <dialog> element: the browser traps and restores focus,
 * Escape closes it and the page behind becomes inert. Content mounts only while open and
 * stays during a short exit animation (skipped under reduced motion).
 */
export function Modal({ open, onClose, labelledBy, className = '', children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.classList.remove('is-closing')
      dialog.showModal()
      lockScroll(true)
      return
    }
    if (!open && dialog.open) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reduced) dialog.classList.add('is-closing')
      const timer = window.setTimeout(
        () => {
          dialog.classList.remove('is-closing')
          dialog.close()
          lockScroll(false)
          setMounted(false)
        },
        reduced ? 0 : EXIT_MS,
      )
      return () => window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    return () => {
      if (dialog?.open) lockScroll(false)
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      className={`dialog ${className}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {mounted && children}
    </dialog>
  )
}
