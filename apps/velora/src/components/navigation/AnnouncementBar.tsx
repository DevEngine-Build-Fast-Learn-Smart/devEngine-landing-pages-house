import { useEffect, useState } from 'react'
import { announcements } from '../../data/site.ts'
import { CloseIcon } from '../ui/Icons.tsx'

const DISMISS_KEY = 'velora-announcement-dismissed'

const readDismissed = () => {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

/** Thin rotating announcement strip. Pauses on hover/focus; dismissal lasts for the session. */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(readDismissed)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (dismissed || paused) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % announcements.length), 5000)
    return () => window.clearInterval(timer)
  }, [dismissed, paused])

  if (dismissed) return null

  return (
    <div
      className="relative bg-ink text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap flex min-h-9 items-center justify-center py-1.5 pr-12">
        <p key={index} className="announce-msg caps text-center text-[0.625rem] xs:text-[0.6875rem]">
          {announcements[index]}
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setDismissed(true)
          try {
            sessionStorage.setItem(DISMISS_KEY, '1')
          } catch {
            /* ignore */
          }
        }}
        aria-label="Dismiss announcement"
        className="icon-btn absolute top-1/2 right-[max(0.25rem,env(safe-area-inset-right))] size-9 -translate-y-1/2"
      >
        <CloseIcon size={15} />
      </button>
    </div>
  )
}
