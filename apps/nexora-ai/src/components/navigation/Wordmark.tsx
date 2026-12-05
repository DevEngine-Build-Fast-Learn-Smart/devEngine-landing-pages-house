/** NEXORA AI wordmark: a node-ring mark plus set type (no raster asset). */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="11" fill="none" stroke="var(--color-line-strong)" strokeWidth="1.5" />
        <ellipse cx="16" cy="16" rx="11" ry="4.5" fill="none" stroke="var(--color-violet)" strokeWidth="1.5" transform="rotate(-30 16 16)" />
        <circle cx="16" cy="16" r="3.5" fill="var(--color-lime)" />
        <circle cx="25.5" cy="10.5" r="2" fill="var(--color-lime)" />
      </svg>
      <span className="font-display text-[1.15rem] font-semibold tracking-[0.14em]">
        NEXORA{!compact && <span className="ml-1.5 text-lime"> AI</span>}
      </span>
    </span>
  )
}
