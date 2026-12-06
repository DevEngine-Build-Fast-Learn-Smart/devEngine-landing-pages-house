import type { ReactNode } from 'react'
import { cssVars } from '../../lib/style.ts'

interface SectionHeadProps {
  num: string
  label: string
  id: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'split'
  aside?: ReactNode
  className?: string
}

/** Numbered section marker + headline. `split` places the intro/aside to the right on desktop. */
export function SectionHead({ num, label, id, title, intro, align = 'left', aside, className = '' }: SectionHeadProps) {
  return (
    <div className={`${align === 'split' ? 'grid gap-6 lg:grid-cols-12 lg:items-end' : 'max-w-3xl'} ${className}`}>
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <p className="marker" data-reveal>
          <span className="marker-num">{num}</span>
          {label}
        </p>
        <h2 id={id} className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          {title}
        </h2>
      </div>
      {(intro || aside) && (
        <div className={align === 'split' ? 'lg:col-span-5 lg:pb-2' : 'mt-5'} data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          {intro && <p className="lead text-muted">{intro}</p>}
          {aside}
        </div>
      )}
    </div>
  )
}
