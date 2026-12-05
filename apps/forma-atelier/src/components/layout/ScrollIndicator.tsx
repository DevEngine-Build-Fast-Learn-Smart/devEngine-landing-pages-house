import { scrollToSection } from '../../lib/scroll.ts'

/** Vertical rule with a travelling point of light. Doubles as a "skip the hero" link. */
export function ScrollIndicator({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(event) => {
        event.preventDefault()
        scrollToSection(targetId)
      }}
      className="group -mr-3 flex shrink-0 flex-col items-center gap-3 px-3 py-1"
    >
      <span className="label [writing-mode:vertical-rl] text-ivory/70 transition-colors group-hover:text-ivory">
        Scroll
      </span>
      <span aria-hidden="true" className="scroll-track relative block h-14 w-px overflow-hidden bg-ivory/25">
        <span className="scroll-dot absolute top-0 left-0 block h-4 w-px bg-ivory" />
      </span>
      <span className="sr-only">to the studio introduction</span>
    </a>
  )
}
