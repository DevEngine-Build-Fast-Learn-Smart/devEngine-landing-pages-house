interface WordmarkProps {
  compact?: boolean
  className?: string
}

/** FORMA Atelier wordmark — set in type, no image asset required. */
export function Wordmark({ compact = false, className = '' }: WordmarkProps) {
  return (
    <span className={`inline-flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-display text-[1.6rem] font-medium tracking-[0.28em]">FORMA</span>
      {!compact && ' '}
      {!compact && <span className="font-display text-[1.05rem] italic opacity-80">Atelier</span>}
    </span>
  )
}
