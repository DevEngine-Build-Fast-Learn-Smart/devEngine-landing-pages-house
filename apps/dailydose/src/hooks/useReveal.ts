import { useEffect } from 'react'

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
