import type { ReactNode } from 'react'
import { cssVars } from '../../lib/style.ts'

interface HeadingProps {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  size?: 'xl' | 'lg'
  className?: string
}

/** Section heading: eyebrow + serif title + optional intro. `id` labels the section. */
export function Heading({ id, eyebrow, title, intro, align = 'left', size = 'lg', className = '' }: HeadingProps) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <p className={`eyebrow ${center ? 'justify-center' : ''}`} data-reveal="">
        {eyebrow}
      </p>
      <h2 id={id} className={`display ${size === 'xl' ? 'd-xl' : 'd-lg'} mt-5`} data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
        {title}
      </h2>
      {intro && (
        <p className={`lede muted mt-6 ${center ? 'mx-auto' : ''} max-w-2xl`} data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
          {intro}
        </p>
      )}
    </div>
  )
}
