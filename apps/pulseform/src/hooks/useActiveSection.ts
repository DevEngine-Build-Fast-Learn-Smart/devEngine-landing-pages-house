import { useEffect, useState } from 'react'

/**
 * Tracks which section (by id) currently sits in the middle band of the viewport.
 * Returns null when none of them does (e.g. over the hero), so no nav item is
 * marked current by mistake. `prefer: 'last'` favours the later section when two
 * touch the band (useful for stacked steps, where the incoming one should win).
 */
export function useActiveSection(ids: readonly string[], prefer: 'first' | 'last' = 'first'): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const order = prefer === 'last' ? [...ids].reverse() : ids
        setActive(order.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids, prefer])

  return active
}
