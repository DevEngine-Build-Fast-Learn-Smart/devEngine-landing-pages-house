/** Circular progress ring. `share` 0–1. Decorative — pair it with visible text. */
export function Ring({ share, size = 64, stroke = 7, color = '#3156d8', track = '#e9eaf0', className = '', children }: { share: number; size?: number; stroke?: number; color?: string; track?: string; className?: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const clamped = Math.max(0, Math.min(1, share))
  return (
    <span className={`relative inline-grid shrink-0 place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true" focusable="false">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle className="ring-fill" cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - clamped)} />
      </svg>
      {children && <span className="absolute inset-0 grid place-items-center">{children}</span>}
    </span>
  )
}

export function Bar({ share, className = '', label }: { share: number; className?: string; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, share)) * 100)
  return (
    <div className={`bar ${className}`} role={label ? 'progressbar' : undefined} aria-label={label} aria-valuenow={label ? pct : undefined} aria-valuemin={label ? 0 : undefined} aria-valuemax={label ? 100 : undefined}>
      <span style={{ width: `${pct}%` }} />
    </div>
  )
}
