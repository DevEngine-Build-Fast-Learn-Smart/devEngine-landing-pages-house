import { useEffect } from 'react'

/**
 * Adds `.is-revealed` to every `[data-reveal]` element as it enters the viewport — including
 * elements rendered later (filtered results, swapped panels), picked up by a MutationObserver.
 * Elements are only hidden by CSS when `html.js` is present and motion is allowed,
 * so content is never lost if this hook fails or IntersectionObserver is missing.
 */
export function useReveal() {
  useEffect(() => {
    const query = () => Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)'))

    if (!('IntersectionObserver' in window)) {
      query().forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    )
    const observeAll = () => query().forEach((el) => io.observe(el))
    observeAll()

    let frame = 0
    const mo = new MutationObserver(() => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          observeAll()
        })
    })
    mo.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}
