export type IconName =
  | 'search'
  | 'heart'
  | 'bag'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'chevron'
  | 'eye'
  | 'sliders'
  | 'check'
  | 'sparkle'
  | 'zoom'
  | 'trash'
  | 'plus'
  | 'minus'

export function Icon({
  name,
  filled = false,
  className = 'icon',
}: {
  name: IconName
  filled?: boolean
  className?: string
}) {
  const shared = {
    viewBox: '0 0 24 24',
    className,
    'aria-hidden': true as const,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  switch (name) {
    case 'search':
      return (
        <svg {...shared}>
          <circle cx="10.8" cy="10.8" r="5.8" />
          <path d="m15.2 15.2 4.3 4.3" />
        </svg>
      )
    case 'heart':
      return (
        <svg {...shared} fill={filled ? 'currentColor' : 'none'}>
          <path d="M20.3 8.9c0 5-8.3 9.7-8.3 9.7S3.7 13.9 3.7 8.9a4.5 4.5 0 0 1 8.3-2.4 4.5 4.5 0 0 1 8.3 2.4Z" />
        </svg>
      )
    case 'bag':
      return (
        <svg {...shared}>
          <path d="M5.4 8.6h13.2l-1 11H6.4l-1-11Z" />
          <path d="M8.8 8.6V6.8a3.2 3.2 0 0 1 6.4 0v1.8" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...shared}>
          <path d="M4 7.5h16M4 12h16M4 16.5h10" />
        </svg>
      )
    case 'close':
      return (
        <svg {...shared}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...shared}>
          <path d="M4.5 12h15M13.5 6.5 19.5 12l-6 5.5" />
        </svg>
      )
    case 'chevron':
      return (
        <svg {...shared}>
          <path d="m6.5 9.5 5.5 5 5.5-5" />
        </svg>
      )
    case 'eye':
      return (
        <svg {...shared}>
          <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
      )
    case 'sliders':
      return (
        <svg {...shared}>
          <path d="M4 7h16M4 17h16" />
          <circle cx="9" cy="7" r="2" fill="var(--paper)" />
          <circle cx="15" cy="17" r="2" fill="var(--paper)" />
        </svg>
      )
    case 'check':
      return (
        <svg {...shared}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...shared}>
          <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5L3.5 12 10 10l2-6.5Z" />
        </svg>
      )
    case 'zoom':
      return (
        <svg {...shared}>
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="M10.5 8v5M8 10.5h5M14.7 14.7l4.3 4.3" />
        </svg>
      )
    case 'trash':
      return (
        <svg {...shared}>
          <path d="M4.5 7h15M9.5 7V5h5v2M7 7l.8 12h8.4L17 7" />
        </svg>
      )
    case 'plus':
      return (
        <svg {...shared}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      )
    case 'minus':
      return (
        <svg {...shared}>
          <path d="M5 12h14" />
        </svg>
      )
  }
}
