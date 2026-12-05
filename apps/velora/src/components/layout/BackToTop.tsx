import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { scrollToTop } from '../../lib/scroll.ts'
import { ArrowUp } from '../ui/Icons.tsx'

export function BackToTop() {
  const visible = useScrolledPast(typeof window === 'undefined' ? 1200 : window.innerHeight * 1.5)
  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(4.5rem,calc(env(safe-area-inset-bottom)+3.5rem))] sm:bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-12 items-center justify-center border border-stone bg-paper/95 text-ink shadow-[0_10px_30px_-12px_rgba(25,24,22,0.35)] transition-[opacity,transform,background-color,color] duration-500 hover:bg-ink hover:text-paper ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
