import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, summary, label, select, [role="tab"]'
const TEXT_ENTRY = 'input:not([type="range"]):not([type="checkbox"]), textarea, [contenteditable="true"]'

/**
 * MONOGRAPH registration-mark cursor — the crosshair-and-circle printers use to align plates.
 * Over interactive elements it rotates, grows and shows a short mono label
 * (from `data-cursor`, falling back to "Open"/"View").
 *
 * Optional enhancement only:
 *  - fine pointers with hover; touch keeps native behaviour
 *  - native caret over text fields; native cursor while a <dialog> is open (top layer)
 *  - transform-only rAF updates that sleep when settled; reduced motion → no trailing
 */
export function RegCursor() {
  const layerRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const layer = layerRef.current
    const label = labelRef.current
    if (!layer || !label) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('reg-cursor-on')

    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let frame = 0
    let visible = false

    const render = () => {
      frame = 0
      const ease = reduced ? 1 : 0.32
      pos.x += (target.x - pos.x) * ease
      pos.y += (target.y - pos.y) * ease
      layer.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      if (Math.abs(target.x - pos.x) > 0.1 || Math.abs(target.y - pos.y) > 0.1) frame = requestAnimationFrame(render)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const setVisible = (value: boolean) => {
      if (visible === value) return
      visible = value
      root.classList.toggle('reg-cursor-visible', value)
    }

    const syncDialogs = () => {
      const open = document.querySelector('dialog[open]') !== null
      root.classList.toggle('reg-cursor-on', !open)
      if (open) setVisible(false)
    }
    const observer = new MutationObserver(syncDialogs)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      if (!visible && root.classList.contains('reg-cursor-on')) {
        pos.x = target.x
        pos.y = target.y
        setVisible(true)
      }
      const el = event.target instanceof Element ? event.target : null
      const typing = !!el?.closest(TEXT_ENTRY)
      const interactive = typing ? null : el?.closest<HTMLElement>(INTERACTIVE)
      root.classList.toggle('reg-cursor-text', typing)
      root.classList.toggle('reg-cursor-active', !!interactive)
      const text = interactive?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
      if (label.textContent !== text) label.textContent = text
      schedule()
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      root.classList.remove('reg-cursor-on', 'reg-cursor-visible', 'reg-cursor-active', 'reg-cursor-text')
    }
  }, [])

  return (
    <div ref={layerRef} aria-hidden="true" className="reg-cursor">
      <svg className="reg-mark" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="20" cy="20" r="9" />
        <path d="M20 1v38M1 20h38" />
      </svg>
      <span ref={labelRef} className="reg-label" />
    </div>
  )
}
