import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number, props: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
})

export const ArrowRight = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M4 12h15M14 6.5 19.5 12 14 17.5" />
  </svg>
)
export const ArrowLeft = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M20 12H5M10 6.5 4.5 12l5.5 5.5" />
  </svg>
)
export const ArrowUp = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 20V5M6.5 10 12 4.5l5.5 5.5" />
  </svg>
)
export const CloseIcon = ({ size = 20, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
  </svg>
)
export const MenuIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M3.5 8h17M3.5 16h17" />
  </svg>
)
export const SearchIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
)
export const PlusIcon = ({ size = 18, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 4.5v15M4.5 12h15" />
  </svg>
)
export const ExpandIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M14 4.5h5.5V10M10 19.5H4.5V14M19.5 4.5l-6 6M4.5 19.5l6-6" />
  </svg>
)
export const InfoIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.5M12 7.6v.2" />
  </svg>
)
export const CheckIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
export const LeafIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M5 19c0-8 5-13.5 14-14-.5 9-6 14-14 14Zm0 0 7-7" />
  </svg>
)
export const GlassIcon = ({ size = 18, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M7.5 3.5h9c.4 4.6-1.2 8-4.5 8s-4.9-3.4-4.5-8ZM12 11.5v8M8.5 20.5h7" />
  </svg>
)
export const CupIcon = ({ size = 18, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M5 9h11v4.5A4.5 4.5 0 0 1 11.5 18h-2A4.5 4.5 0 0 1 5 13.5V9ZM16 10.5h1.5a2.5 2.5 0 0 1 0 5H15.5M4 20.5h13" />
  </svg>
)
export const Lozenge = ({ size = 8, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 8 8" aria-hidden focusable={false} {...p}>
    <path d="M4 0 8 4 4 8 0 4Z" fill="currentColor" />
  </svg>
)

/** Wordmark: spaced serif capitals with the acute accent kept, plus the copper lozenge. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display font-medium tracking-[0.32em] ${className}`}>
      <Lozenge className="text-copper" />
      <span className="translate-y-px">SAVORÉ</span>
    </span>
  )
}
