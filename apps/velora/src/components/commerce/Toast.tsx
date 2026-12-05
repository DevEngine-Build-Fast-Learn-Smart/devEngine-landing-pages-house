import { useEffect } from 'react'
import { useStore } from '../../state/store.tsx'

/** Polite live-region toast for bag/wishlist feedback. */
export function Toast() {
  const { toast, dispatch } = useStore()

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => dispatch({ type: 'toast', text: null }), 3200)
    return () => window.clearTimeout(timer)
  }, [toast, dispatch])

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4">
      {toast && (
        <p key={toast.id} className="toast-in bg-ink px-5 py-3 text-[0.8125rem] text-paper shadow-xl">
          {toast.text}
        </p>
      )}
    </div>
  )
}
