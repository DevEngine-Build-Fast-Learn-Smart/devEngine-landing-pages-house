import type { SVGProps } from 'react'
import { levelBars, levelLabel, type Level } from '../../data/programs.ts'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number, props: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
})

export const ArrowRight = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M4 12h15M13.5 6 19.5 12l-6 6" />
  </svg>
)
export const ArrowLeft = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M20 12H5M10.5 6 4.5 12l6 6" />
  </svg>
)
export const ArrowUp = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 20V5M6 10.5 12 4.5l6 6" />
  </svg>
)
export const ArrowUpRight = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)
export const CloseIcon = ({ size = 20, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)
export const MenuIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M4 8h16M4 16h10" />
  </svg>
)
export const PlusIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const CheckIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
export const MinusIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M6 12h12" />
  </svg>
)
export const ClockIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)
export const SearchIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>
)
export const InfoIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)
export const ExpandIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </svg>
)
export const BottleIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M10 3h4M10.5 3v3L8 9v11a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9l-2.5-3V3M8 13h8" />
  </svg>
)
export const ShoeIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M3 17v-6.5l4-.5 3 3 5 1.5 5 1V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 15h18M9 10l1.5-2" />
  </svg>
)
export const ShirtIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m8 4-4.5 2.5L5 11l2-.8V20h10v-9.8l2 .8 1.5-4.5L16 4a4 4 0 0 1-8 0Z" />
  </svg>
)
export const ChatIcon = ({ size = 22, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M5 18.5V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3.5ZM9 9.5h6" />
  </svg>
)

/** PULSEFORM wordmark — condensed letters with a lime pulse-bar. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.35em] font-display font-extrabold tracking-[0.02em] uppercase ${className}`}>
      <svg viewBox="0 0 18 18" width="0.95em" height="0.95em" aria-hidden="true" focusable="false" className="shrink-0">
        <rect x="0" y="9" width="4" height="9" rx="1" fill="var(--color-lime)" />
        <rect x="7" y="4" width="4" height="14" rx="1" fill="var(--color-lime)" />
        <rect x="14" y="0" width="4" height="18" rx="1" fill="var(--color-lime)" />
      </svg>
      <span>
        Pulse<span className="font-medium">form</span>
      </span>
    </span>
  )
}

/** Three-bar level meter with an accessible text label. */
export function LevelMeter({ level, showLabel = true, className = '' }: { level: Level; showLabel?: boolean; className?: string }) {
  const lit = levelBars[level]
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="meter" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <i key={n} className={n <= lit ? 'on' : ''} />
        ))}
      </span>
      {showLabel ? <span>{levelLabel[level]}</span> : <span className="sr-only">{levelLabel[level]}</span>}
    </span>
  )
}
