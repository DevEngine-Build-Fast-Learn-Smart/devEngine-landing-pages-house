import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)'))

    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((container) => {
      Array.from(container.children).forEach((child, idx) => {
        ;(child as HTMLElement).style.setProperty('--stagger-i', String(Math.min(idx, 8)))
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
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' },
    )

    items.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 1.1) {
        item.classList.add('is-revealed')
        return
      }
      observer.observe(item)
    })

    const timer = window.setTimeout(() => items.forEach((el) => el.classList.add('is-revealed')), 800)
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])
}
