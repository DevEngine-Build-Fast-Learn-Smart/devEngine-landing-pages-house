import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  strokeLinecap: 'square' as const,
  'aria-hidden': true,
  focusable: false,
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 12" width="22" height="11" {...base} {...props}>
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  )
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 12 24" width="11" height="22" {...base} {...props}>
      <path d="M6 24V2M1 7l5-5 5 5" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" {...base} {...props}>
      <path d="M2 2l16 16M18 2L2 18" />
    </svg>
  )
}

/* Service line drawings — original, drawn as architectural pictograms.
   The `.draw` paths animate their stroke on hover (see ServiceCard). */

export function PlanIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" {...base} {...props}>
      <path className="draw" pathLength={1} d="M6 6h52v52H6zM6 30h22v28M28 6v14M40 30h18M40 30v28M28 44h12" />
      <path className="draw" pathLength={1} d="M28 20a10 10 0 0 1 10 10" />
    </svg>
  )
}

export function SectionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" {...base} {...props}>
      <path className="draw" pathLength={1} d="M4 58h56M10 58V26l22-16 22 16v32M10 40h44M24 58V46h16v12" />
      <path className="draw" pathLength={1} d="M18 32h8v8M38 32h8" />
    </svg>
  )
}

export function LandscapeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" {...base} {...props}>
      <path className="draw" pathLength={1} d="M2 54c10-6 18-6 28 0s18 6 32 0M2 44c12-8 22-8 32-2s18 4 28-2" />
      <path className="draw" pathLength={1} d="M44 36V16M44 22c-6 0-9-4-9-8 5 0 9 3 9 8zM44 26c6 0 9-4 9-8-5 0-9 3-9 8z" />
      <circle className="draw" pathLength={1} cx="16" cy="18" r="6" />
    </svg>
  )
}

export function BespokeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" {...base} {...props}>
      <path className="draw" pathLength={1} d="M14 50V30a18 18 0 0 1 36 0v20M8 50h48M22 50V32a10 10 0 0 1 20 0v18" />
      <path className="draw" pathLength={1} d="M32 6v6M14 14l4 4M50 14l-4 4" />
    </svg>
  )
}
