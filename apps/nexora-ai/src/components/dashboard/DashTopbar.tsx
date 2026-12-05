import { useCallback, useRef, useState } from 'react'
import { useDismiss } from '../../hooks/useDismiss.ts'
import { BellIcon, SearchIcon } from '../ui/Icons.tsx'
import { notifications } from './dashboardData.ts'

interface DashTopbarProps {
  title: string
  query: string
  onQuery: (value: string) => void
}

export function DashTopbar({ title, query, onQuery }: DashTopbarProps) {
  const [openPanel, setOpenPanel] = useState<'bell' | 'profile' | null>(null)
  const [unread, setUnread] = useState(notifications.map((n) => n.id))
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpenPanel(null), [])
  useDismiss(ref, openPanel !== null, close)

  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
      <h3 className="mr-auto truncate font-display text-base font-semibold sm:text-lg">{title}</h3>

      <label className="relative hidden sm:block">
        <span className="sr-only">Search operations and workflows</span>
        <SearchIcon size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search…"
          className="h-9 w-44 rounded-lg border border-line bg-deep pr-3 pl-9 text-sm text-fg placeholder:text-muted focus:border-lime/60 focus:outline-none lg:w-56"
        />
      </label>

      <div ref={ref} className="relative flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === 'bell' ? null : 'bell')}
          aria-expanded={openPanel === 'bell'}
          aria-haspopup="true"
          className="relative flex size-9 items-center justify-center rounded-lg border border-line text-fg-2 transition-colors hover:text-fg"
        >
          <BellIcon size={17} />
          <span className="sr-only">Notifications{unread.length ? ` (${unread.length} unread)` : ''}</span>
          {unread.length > 0 && (
            <span aria-hidden="true" className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-lime font-mono text-[0.5625rem] font-bold text-lime-ink">
              {unread.length}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setOpenPanel(openPanel === 'profile' ? null : 'profile')}
          aria-expanded={openPanel === 'profile'}
          aria-haspopup="true"
          className="flex size-9 items-center justify-center rounded-lg bg-[linear-gradient(135deg,var(--color-violet),var(--color-blue))] font-display text-xs font-semibold text-midnight"
        >
          LS
          <span className="sr-only">Profile menu</span>
        </button>

        {openPanel === 'bell' && (
          <div className="pop-in absolute top-11 right-0 z-20 w-[min(18rem,calc(100vw-4rem))] rounded-xl border border-line-strong bg-surface p-2 shadow-2xl shadow-black/60">
            <div className="flex items-center justify-between px-2 py-1.5">
              <p className="text-sm font-semibold">Notifications</p>
              <button
                type="button"
                onClick={() => setUnread([])}
                disabled={!unread.length}
                className="rounded px-1.5 py-1 text-xs text-lime disabled:text-muted"
              >
                Mark all read
              </button>
            </div>
            <ul>
              {notifications.map((n) => (
                <li key={n.id} className="flex gap-2.5 rounded-lg px-2 py-2 hover:bg-surface-2">
                  <span aria-hidden="true" className={`mt-1.5 size-1.5 shrink-0 rounded-full ${unread.includes(n.id) ? 'bg-lime' : 'bg-line-strong'}`} />
                  <span className="min-w-0">
                    <span className="block text-[0.8125rem] font-medium text-fg">{n.title}</span>
                    <span className="block text-xs text-muted">{n.body}</span>
                  </span>
                  <span className="ml-auto font-mono text-[0.625rem] text-muted">{n.time}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {openPanel === 'profile' && (
          <div className="pop-in absolute top-11 right-0 z-20 w-60 rounded-xl border border-line-strong bg-surface p-3 shadow-2xl shadow-black/60">
            <p className="text-sm font-semibold">Lumen Studio</p>
            <p className="text-xs text-muted">Demo workspace · Growth plan (illustrative)</p>
            <p className="mt-3 rounded-lg bg-deep p-2.5 text-xs text-fg-2">
              Everything in this dashboard is sample data running locally in your browser.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
