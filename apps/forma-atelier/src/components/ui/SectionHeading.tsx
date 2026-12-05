import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  children: ReactNode
  size?: 'lg' | 'md'
  className?: string
}

export function SectionHeading({ id, children, size = 'lg', className = '' }: SectionHeadingProps) {
  return (
    <h2 id={id} className={`${size === 'lg' ? 'display-lg' : 'display-md'} text-balance ${className}`} data-reveal>
      {children}
    </h2>
  )
}
