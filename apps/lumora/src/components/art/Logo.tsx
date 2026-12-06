/**
 * The LUMORA "lumen" mark: a quarter-circle arc — light spreading — resting on a baseline,
 * with a single point of light at the arc's start. Wordmark set in Sora.
 */
export function LumenMark({ className = 'size-8', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const bg = tone === 'light' ? '#202746' : '#ffffff'
  const fg = tone === 'light' ? '#ffffff' : '#202746'
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill={bg} />
      <path d="M9 23h15" stroke={fg} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M9 18.5A9.5 9.5 0 0 1 18.5 9" stroke="#a9bdff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="9" cy="18.5" r="1.6" fill={fg} />
    </svg>
  )
}

export function Logo({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LumenMark tone={tone} />
      <span className={`font-display text-[1.1875rem] font-semibold tracking-[0.14em] ${tone === 'light' ? 'text-ink' : 'text-white'}`}>LUMORA</span>
    </span>
  )
}
