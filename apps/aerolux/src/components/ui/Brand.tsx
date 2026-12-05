/**
 * AEROLUX wordmark: widely spaced display capitals with a "horizon" mark —
 * a half-sun resting on a line — standing in for the O. Original artwork.
 */
export function HorizonMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true" focusable="false">
      <path d="M5 17.5a9 9 0 0 1 18 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 17.5h25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 21.5h12" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
    </svg>
  )
}

export function Wordmark({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center font-display ${className}`} aria-label="AEROLUX" role="img">
      <span aria-hidden="true" className={`${compact ? 'tracking-[0.28em]' : 'tracking-[0.34em]'} font-[400]`}>
        AER
      </span>
      <HorizonMark className={`${compact ? 'mx-[0.14em] size-[1.15em]' : 'mx-[0.2em] size-[1.2em]'} -translate-y-[0.06em]`} />
      <span aria-hidden="true" className={`${compact ? 'tracking-[0.28em]' : 'tracking-[0.34em]'} -mr-[0.3em] font-[400]`}>
        LUX
      </span>
    </span>
  )
}

/**
 * Topographic contour motif — original generative SVG used as a quiet texture
 * on ocean sections. Purely decorative.
 */
export function Contours({ className = '', lines = 9, seed = 1 }: { className?: string; lines?: number; seed?: number }) {
  const paths = Array.from({ length: lines }, (_, i) => {
    const r = 30 + i * 26
    const pts: string[] = []
    for (let s = 0; s <= 80; s++) {
      const a = (s / 80) * Math.PI * 2
      const k = r * (1 + 0.12 * Math.sin(a * 3 + seed) + 0.07 * Math.cos(a * 5 + seed * 1.7 + i * 0.2))
      pts.push(`${s ? 'L' : 'M'}${(300 + Math.cos(a) * k * 1.3).toFixed(1)},${(300 + Math.sin(a) * k).toFixed(1)}`)
    }
    return pts.join(' ') + 'Z'
  })
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        {paths.map((d, i) => (
          <path key={i} d={d} opacity={0.25 + (i % 3) * 0.12} />
        ))}
      </g>
    </svg>
  )
}
