import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="tab"], [role="switch"], summary, label, select'
const TEXT_ENTRY = 'input, textarea, [contenteditable="true"]'

/**
 * NEXORA "signal" cursor — a lime core dot with a trailing orbit ring that
 * expands into a halo (with a circling violet satellite) over interactive elements.
 *
 * Safeguards:
 *  - only on fine pointers with hover (mouse/trackpad); touch devices keep native behaviour
 *  - native text caret over inputs; native cursor while any <dialog> is open
 *    (dialogs render in the top layer, above this overlay)
 *  - transform-only updates on requestAnimationFrame; loop sleeps when settled
 *  - reduced motion → ring follows instantly, no trailing or satellite spin
 */
export function SignalCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const capable = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!capable.matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const root = document.documentElement
    root.classList.add('signal-cursor')

    const target = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }
    let frame = 0
    let visible = false

    const render = () => {
      frame = 0
      const ease = reduced ? 1 : 0.2
      ringPos.x += (target.x - ringPos.x) * ease
      ringPos.y += (target.y - ringPos.y) * ease
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      if (Math.abs(target.x - ringPos.x) > 0.1 || Math.abs(target.y - ringPos.y) > 0.1) frame = requestAnimationFrame(render)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const setVisible = (value: boolean) => {
      if (visible === value) return
      visible = value
      root.classList.toggle('signal-cursor-visible', value)
    }

    // Hand control back to the native cursor while a modal dialog is open.
    const syncDialogs = () => {
      const dialogOpen = document.querySelector('dialog[open]') !== null
      root.classList.toggle('signal-cursor', !dialogOpen)
      if (dialogOpen) setVisible(false)
    }
    const observer = new MutationObserver(syncDialogs)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      if (!visible && root.classList.contains('signal-cursor')) {
        ringPos.x = target.x
        ringPos.y = target.y
        setVisible(true)
      }
      const el = event.target instanceof Element ? event.target : null
      const typing = !!el?.closest(TEXT_ENTRY)
      root.classList.toggle('signal-cursor-text', typing)
      root.classList.toggle('signal-cursor-active', !typing && !!el?.closest(INTERACTIVE))
      schedule()
    }
    const onDown = () => root.classList.add('signal-cursor-press')
    const onUp = () => root.classList.remove('signal-cursor-press')
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      root.classList.remove('signal-cursor', 'signal-cursor-visible', 'signal-cursor-active', 'signal-cursor-text', 'signal-cursor-press')
    }
  }, [])

  return (
    <div aria-hidden="true" className="signal-cursor-layer">
      <div ref={ringRef} className="signal-ring">
        <span className="signal-ring-shape">
          <span className="signal-satellite" />
        </span>
      </div>
      <div ref={dotRef} className="signal-dot">
        <span className="signal-dot-shape" />
      </div>
    </div>
  )
}
