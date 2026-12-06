import { useEffect, useState } from 'react'
import { announcements } from '../../data/site.ts'
import { CloseIcon } from '../ui/Icons.tsx'

const KEY = 'aurum-announcement-dismissed'
const read = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** Minimal product strip: two calm lines, pauses on hover/focus, dismissible for the session. */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(read)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    document.documentElement.style.setProperty('--announce-h', dismissed ? '0px' : '2.5rem')
  }, [dismissed])
  useEffect(() => {
    if (dismissed || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((v) => (v + 1) % announcements.length), 6000)
    return () => window.clearInterval(t)
  }, [dismissed, paused])

  if (dismissed) return null
  return (
    <aside
      aria-label="Announcement"
      className="on-dark relative h-10 bg-navy text-[#dfe6ec]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap flex h-full items-center justify-center gap-2.5 pr-12 text-[0.8125rem]">
        <span className="hidden size-1.5 rounded-full bg-mint sm:block" aria-hidden="true" />
        <p key={i} className={i === 0 ? '' : 'enter'}>
          {announcements[i]}
        </p>
        <span className="hidden text-mist sm:inline">· A design concept</span>
      </div>
      <button
        type="button"
        onClick={() => {
          setDismissed(true)
          try {
            sessionStorage.setItem(KEY, '1')
          } catch {
            /* storage unavailable */
          }
        }}
        className="absolute top-0 right-[max(0.25rem,env(safe-area-inset-right))] grid size-10 place-items-center text-mist hover:text-white"
        aria-label="Dismiss announcement"
      >
        <CloseIcon size={16} />
      </button>
    </aside>
  )
}
