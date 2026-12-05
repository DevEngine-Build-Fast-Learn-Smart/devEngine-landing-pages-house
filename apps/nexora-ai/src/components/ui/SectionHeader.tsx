import type { ReactNode } from 'react'
import { cssVars } from '../../lib/style.ts'

interface SectionHeaderProps {
  id: string
  index: string
  label: string
  title: ReactNode
  lede?: ReactNode
  align?: 'left' | 'center' | 'split'
  className?: string
}

/** Section opener: mono system label · display headline · optional lede. */
export function SectionHeader({ id, index, label, title, lede, align = 'left', className = '' }: SectionHeaderProps) {
  const labelEl = (
    <p className="eyebrow flex items-center gap-3 text-muted" data-reveal>
      <span className="text-lime">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
      <span>{label}</span>
    </p>
  )

  if (align === 'split') {
    return (
      <div className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}>
        <div className="lg:col-span-7">
          {labelEl}
          <h2 id={id} className="display-lg mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            {title}
          </h2>
        </div>
        {lede && (
          <p className="lede lg:col-span-5 lg:pb-2" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            {lede}
          </p>
        )}
      </div>
    )
  }

  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center [&>p:first-child]:justify-center' : 'max-w-3xl'} ${className}`}>
      {labelEl}
      <h2 id={id} className="display-lg mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
        {title}
      </h2>
      {lede && (
        <p className={`lede mt-5 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`} data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          {lede}
        </p>
      )}
    </div>
  )
}
