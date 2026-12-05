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
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-12 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-fg shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur transition-[opacity,transform,border-color,color] duration-500 hover:border-lime hover:text-lime ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
