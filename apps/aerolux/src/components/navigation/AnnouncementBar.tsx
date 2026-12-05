import { useEffect, useState } from 'react'
import { announcements } from '../../data/site.ts'
import { CloseIcon } from '../ui/Icons.tsx'

const DISMISS_KEY = 'aerolux-announcement-dismissed'

const readDismissed = () => {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

/** A quiet editorial strip. Alternates two lines, pauses on hover/focus, dismissal lasts for the session. */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(readDismissed)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // The fixed header reads this to sit just below the strip.
  useEffect(() => {
    document.documentElement.style.setProperty('--announce-h', dismissed ? '0px' : '2.5rem')
  }, [dismissed])

  useEffect(() => {
    if (dismissed || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % announcements.length), 6000)
    return () => window.clearInterval(timer)
  }, [dismissed, paused])

  if (dismissed) return null

  return (
    <div
      className="on-dark relative h-10 bg-ocean text-pearl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap flex h-full items-center justify-center gap-4 pr-12">
        <span aria-hidden="true" className="hidden h-px w-8 bg-gold-soft/60 sm:block" />
        <p key={index} className={`${index === 0 ? '' : 'swap-in '}eyebrow text-center text-[0.625rem] xs:text-[0.6875rem]`}>
          {announcements[index]}
        </p>
        <span aria-hidden="true" className="hidden h-px w-8 bg-gold-soft/60 sm:block" />
      </div>
      <button
        type="button"
        onClick={() => {
          setDismissed(true)
          try {
            sessionStorage.setItem(DISMISS_KEY, '1')
          } catch {
            /* storage unavailable — dismissal lasts until reload */
          }
        }}
        className="absolute top-0 right-[max(0.5rem,env(safe-area-inset-right))] flex size-10 items-center justify-center text-pearl/80 hover:text-ivory"
        aria-label="Dismiss announcement"
      >
        <CloseIcon size={16} />
      </button>
    </div>
  )
}
