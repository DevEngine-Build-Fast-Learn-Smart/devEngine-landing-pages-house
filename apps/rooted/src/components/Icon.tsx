const paths = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />,
  bag: <><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
  menu: <><path d="M4 8h16" /><path d="M4 16h11" /></>,
  close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: <path d="M5 12h14" />,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  left: <path d="m15 6-6 6 6 6" />,
  right: <path d="m9 6 6 6-6 6" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  trash: <><path d="M5 7h14" /><path d="M9 7V5h6v2" /><path d="M7 7l1 13h8l1-13" /></>,
  edit: <><path d="M4 20h4L19 9l-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
  drop: <path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z" />,
  paw: <><circle cx="7" cy="10" r="1.7" /><circle cx="10.5" cy="6.5" r="1.7" /><circle cx="14.5" cy="6.5" r="1.7" /><circle cx="18" cy="10" r="1.7" /><path d="M12 11.5c-3 0-5 3.6-5 5.4 0 1.6 1.4 2.3 2.6 2 1-.3 1.6-.6 2.4-.6s1.4.3 2.4.6c1.2.3 2.6-.4 2.6-2 0-1.8-2-5.4-5-5.4Z" /></>,
  ruler: <><path d="M3.5 16.5 16.5 3.5l4 4-13 13z" /><path d="m7 13 1.5 1.5M10 10l1.5 1.5M13 7l1.5 1.5" /></>,
  pot: <><path d="M5 9h14l-1.6 11H6.6L5 9Z" /><path d="M4 9h16" /><path d="M12 9V5.5c0-1.5 1-2.5 2.5-2.5" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8v.01" /></>,
  restart: <><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" /><path d="M4.5 4.5v3.8h3.8" /></>,
  zoom: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /><path d="M11 8.5v5M8.5 11h5" /></>,
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = 'size-5', filled = false }: { name: IconName; className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.6}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  )
}

/** Original ROOTED symbol: a seed resting on the soil line with three roots reaching down. */
export function Mark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      <path d="M12 3.2c2.6 1.6 2.6 5.2 0 6.8-2.6-1.6-2.6-5.2 0-6.8Z" />
      <path d="M3.5 12h17" />
      <path d="M12 10v10.5M12 14c-1.6.6-3 2.2-3.6 4.4M12 15.5c1.4.5 2.6 1.8 3.2 3.6" />
    </svg>
  )
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <span className="wordmark__text">
        R<span className="wordmark__oo">OO</span>TED
      </span>
      <Mark className="wordmark__mark" />
    </span>
  )
}
