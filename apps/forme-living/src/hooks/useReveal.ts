import { useEffect } from 'react'

/**
 * Progressive below-the-fold reveal with sibling stagger indexing.
 * Elements are visible by default and only arm for entrance motion when positioned below the fold.
 */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)'))

    // Assign stagger delays to children inside any [data-stagger] container
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((container) => {
      const children = Array.from(container.children) as HTMLElement[]
      children.forEach((child, idx) => {
        child.style.setProperty('--stagger-i', String(Math.min(idx, 7)))
      })
    })

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }),
      { threshold: 0.01, rootMargin: '0px 0px -2% 0px' },
    )

    items.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.96) return
      item.classList.add('is-armed')
      observer.observe(item)
    })

    return () => observer.disconnect()
  }, [routeKey])
}
