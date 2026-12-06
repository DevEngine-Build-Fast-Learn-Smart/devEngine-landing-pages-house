import { useState } from 'react'
import { site } from '../../data/site.ts'
import { Icon } from '../art/Icon.tsx'
import { LumenMark } from '../art/Logo.tsx'

/** Dismissible announcement — brand voice only, no offers. Dismissal lasts for the session. */
export function AnnouncementBar() {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem('lumora:announce') === 'hidden'
    } catch {
      return false
    }
  })
  if (hidden) return null
  return (
    <aside aria-label="Announcement" className="on-dark relative bg-ink text-[0.8125rem]">
      <div className="wrap flex min-h-10 items-center justify-center gap-3 py-2 pr-12 text-center">
        <LumenMark className="hidden size-4 xs:block" tone="dark" />
        <p>
          <span className="font-semibold">{site.announcements[0]}</span> <span className="text-on-dark-muted">{site.announcements[1]}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setHidden(true)
          try {
            sessionStorage.setItem('lumora:announce', 'hidden')
          } catch {
            /* ignore */
          }
        }}
        className="absolute top-1/2 right-[max(0.5rem,calc(var(--gutter)-0.75rem))] grid size-10 -translate-y-1/2 place-items-center rounded-full text-on-dark-muted hover:bg-white/10 hover:text-white"
        aria-label="Dismiss announcement"
      >
        <Icon name="close" className="size-4" />
      </button>
    </aside>
  )
}
