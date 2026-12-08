import { useEffect } from 'react'

/**
 * Lightweight entrance motion trigger that NEVER hides whole sections behind opacity: 0.
 * Sections stay legible immediately on load and scroll across all browsers.
 */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)'))

    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((container) => {
      Array.from(container.children).forEach((child, idx) => {
        ;(child as HTMLElement).style.setProperty('--stagger-i', String(Math.min(idx, 7)))
      })
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    )

    items.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 1.1) {
        item.classList.add('is-revealed')
        return
      }
      observer.observe(item)
    })

    // Safety fallback so nothing ever stays in an unrevealed transform state on fast scroll
    const timer = window.setTimeout(() => {
      items.forEach((item) => item.classList.add('is-revealed'))
    }, 800)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [routeKey])
}
