const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scroll to a section by id, update the URL hash without a jump,
 * and move keyboard focus to the section so screen-reader and keyboard
 * users land where sighted users do.
 */
export function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

/** Lock page scroll while an overlay is open (keeps the scrollbar gutter stable). */
export function setScrollLock(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** onClick factory for in-page anchors: smooth-scrolls instead of jumping. */
export const go = (id: string) => (event: { preventDefault: () => void }) => {
  event.preventDefault()
  scrollToSection(id)
}

/** Move to the course catalog and put the cursor in its search field. */
export function focusSearch() {
  scrollToSection('explore')
  window.setTimeout(() => document.getElementById('catalog-query')?.focus({ preventScroll: true }), 450)
}
