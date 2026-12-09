import { useEffect } from 'react'

/**
 * Progressive reveal for elements marked `data-reveal`. Content is visible by default:
 * the hidden start state only applies once this hook has armed an element (`is-armed`),
 * and never under reduced motion or without IntersectionObserver. Re-runs per route.
 */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)'))
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }),
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((item) => {
      // Anything already on screen stays visible; only content below the fold animates in.
      if (item.getBoundingClientRect().top < window.innerHeight) return
      item.classList.add('is-armed')
      observer.observe(item)
    })
    return () => observer.disconnect()
  }, [routeKey])
}
