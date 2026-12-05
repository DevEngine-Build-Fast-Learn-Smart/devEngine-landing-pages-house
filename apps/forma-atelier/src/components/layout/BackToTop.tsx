import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { scrollToTop } from '../../lib/scroll.ts'
import { ArrowUp } from '../ui/Icons.tsx'

/** Floating return-to-top control; appears after the first screen and a half. */
export function BackToTop() {
  const visible = useScrolledPast(typeof window === 'undefined' ? 1200 : window.innerHeight * 1.5)

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-12 items-center justify-center border border-ink/15 bg-ivory/90 text-ink shadow-[0_8px_30px_rgba(23,24,21,0.12)] backdrop-blur transition-[opacity,transform] duration-500 hover:bg-ink hover:text-ivory ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp />
    </button>
  )
}
