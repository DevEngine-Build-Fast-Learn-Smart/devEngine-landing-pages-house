/* eslint-disable react-refresh/only-export-components -- icon registry */
type IconProps = { size?: number; className?: string; filled?: boolean }

function Svg({
  size = 18,
  className = '',
  children,
}: {
  size?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export const Icon = {
  Search: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Svg>
  ),
  Heart: ({ size, className, filled }: IconProps) => (
    <Svg size={size} className={className}>
      <path
        d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.8 4.8 7 4.8c1.9 0 3.6 1 5 2.7 1.4-1.7 3.1-2.7 5-2.7 3.2 0 5.4 3.2 4.2 6.5-1.7 4.5-9.2 9.2-9.2 9.2Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  ),
  Bag: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </Svg>
  ),
  Menu: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  ),
  Close: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Svg>
  ),
  ArrowRight: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
  ChevronDown: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  ),
  ChevronLeft: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="m15 18-6-6 6-6" />
    </Svg>
  ),
  ChevronRight: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="m9 18 6-6-6-6" />
    </Svg>
  ),
  Plus: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  ),
  Minus: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M5 12h14" />
    </Svg>
  ),
  Check: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="m5 12 4.5 4.5L19 7" />
    </Svg>
  ),
  Ruler: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 7v4M11 7v3M15 7v4" />
    </Svg>
  ),
  Trash: ({ size, className }: IconProps) => (
    <Svg size={size} className={className}>
      <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" />
    </Svg>
  ),
}
