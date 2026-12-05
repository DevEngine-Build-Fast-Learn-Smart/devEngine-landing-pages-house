interface SectionLabelProps {
  index: string
  children: string
  tone?: 'light' | 'dark'
  className?: string
}

/** Drawing-sheet style index label: "02 — Selected work" with a short datum rule. */
export function SectionLabel({ index, children, tone = 'dark', className = '' }: SectionLabelProps) {
  const color = tone === 'dark' ? 'text-bronze-deep' : 'text-bronze'
  return (
    <p className={`label flex items-center gap-4 ${color} ${className}`} data-reveal>
      <span aria-hidden="true">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      <span>{children}</span>
    </p>
  )
}
