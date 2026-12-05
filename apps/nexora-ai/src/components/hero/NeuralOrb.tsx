import { useEffect, useRef, useState } from 'react'
import { OrbFallback } from './OrbFallback.tsx'

/**
 * NEXORA's signature object: a rotating sphere of intelligence nodes, rendered on a
 * 2D canvas with a hand-written perspective projection (no WebGL / no 3D library).
 *
 * Performance safeguards:
 *  - point count scales with canvas size (≈110 on phones, ≈220 on desktop)
 *  - neighbour graph is precomputed once; per frame is O(points + edges)
 *  - device-pixel-ratio capped at 2 (1.5 on small screens)
 *  - pauses when off-screen (IntersectionObserver) or the tab is hidden
 *  - prefers-reduced-motion → one static frame, no loop
 *  - no canvas support → static SVG fallback
 */

interface Node3 {
  x: number
  y: number
  z: number
  hue: number // 0 = lime … 1 = violet
}

const LIME = [199, 255, 77]
const VIOLET = [164, 138, 255]
const BLUE = [122, 156, 255]

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t))

function fibonacciSphere(count: number): Node3[] {
  const nodes: Node3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, hue: (y + 1) / 2 })
  }
  return nodes
}

function buildEdges(nodes: Node3[], neighbours: number): [number, number][] {
  const edges = new Set<string>()
  nodes.forEach((a, i) => {
    const nearest = nodes
      .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 }))
      .filter((n) => n.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, neighbours)
    nearest.forEach(({ j }) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`))
  })
  return [...edges].map((key) => key.split('-').map(Number) as [number, number])
}

export function NeuralOrb({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      // Canvas unavailable (very old browser or blocked) — render the SVG fallback instead.
      queueMicrotask(() => setSupported(false))
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let nodes: Node3[] = []
    let edges: [number, number][] = []
    let pulses: { edge: number; t: number; speed: number }[] = []
    let frame = 0
    let running = false
    let ready = false
    let visible = true
    let angle = 0.6
    let tiltTarget = 0
    let tilt = 0
    let last = performance.now()

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, width < 520 ? 1.5 : 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(230, Math.max(110, width * 0.36)))
      nodes = fibonacciSphere(count)
      edges = buildEdges(nodes, 3)
      pulses = Array.from({ length: width < 520 ? 7 : 12 }, () => ({
        edge: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.25 + Math.random() * 0.45,
      }))
    }

    const draw = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000)
      last = time
      if (!reduced) angle += dt * 0.16
      tilt += (tiltTarget - tilt) * 0.04

      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(width, height) * 0.36
      const perspective = 2.6

      ctx.clearRect(0, 0, width, height)

      // Atmospheric core glow.
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.25)
      core.addColorStop(0, 'rgba(199,255,77,0.20)')
      core.addColorStop(0.35, 'rgba(164,138,255,0.16)')
      core.addColorStop(1, 'rgba(9,11,16,0)')
      ctx.fillStyle = core
      ctx.fillRect(0, 0, width, height)

      const sinA = Math.sin(angle)
      const cosA = Math.cos(angle)
      const tx = 0.32 + tilt
      const sinT = Math.sin(tx)
      const cosT = Math.cos(tx)

      // Project every node once.
      const projected = nodes.map((n) => {
        const x1 = n.x * cosA - n.z * sinA
        const z1 = n.x * sinA + n.z * cosA
        const y2 = n.y * cosT - z1 * sinT
        const z2 = n.y * sinT + z1 * cosT
        const scale = perspective / (perspective - z2)
        return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2, s: scale, hue: n.hue }
      })

      // Orbital rings (behind + in front handled by alpha only, kept subtle).
      ctx.lineWidth = 1
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath()
        ctx.strokeStyle = ring === 0 ? 'rgba(164,138,255,0.28)' : 'rgba(199,255,77,0.18)'
        ctx.ellipse(cx, cy, radius * (1.32 + ring * 0.2), radius * (0.34 + ring * 0.08), -0.32 + ring * 0.5 + tilt, 0, Math.PI * 2)
        ctx.stroke()
        const a = angle * (ring ? -1.3 : 1.7) + ring
        const rx = radius * (1.32 + ring * 0.2)
        const ry = radius * (0.34 + ring * 0.08)
        const rot = -0.32 + ring * 0.5 + tilt
        const px = Math.cos(a) * rx
        const py = Math.sin(a) * ry
        ctx.beginPath()
        ctx.fillStyle = ring === 0 ? 'rgba(164,138,255,0.95)' : 'rgba(199,255,77,0.95)'
        ctx.arc(cx + px * Math.cos(rot) - py * Math.sin(rot), cy + px * Math.sin(rot) + py * Math.cos(rot), 2.6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Connections, faded by depth.
      for (const [i, j] of edges) {
        const a = projected[i]
        const b = projected[j]
        const depth = (a.z + b.z) / 2
        const alpha = 0.05 + ((depth + 1) / 2) * 0.32
        const c = mix(LIME, VIOLET, (a.hue + b.hue) / 2)
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // Data pulses travelling along edges.
      for (const p of pulses) {
        if (!reduced) p.t += dt * p.speed
        if (p.t > 1) {
          p.t = 0
          p.edge = Math.floor(Math.random() * edges.length)
        }
        const [i, j] = edges[p.edge]
        const a = projected[i]
        const b = projected[j]
        if ((a.z + b.z) / 2 < -0.2) continue
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 7)
        glow.addColorStop(0, 'rgba(230,255,170,0.95)')
        glow.addColorStop(1, 'rgba(199,255,77,0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.fill()
      }

      // Nodes, back to front.
      projected
        .map((p, index) => ({ ...p, index }))
        .sort((p, q) => p.z - q.z)
        .forEach((p) => {
          const front = (p.z + 1) / 2
          const c = p.index % 9 === 0 ? BLUE : mix(LIME, VIOLET, p.hue)
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.25 + front * 0.75})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, (0.7 + front * 1.9) * p.s, 0, Math.PI * 2)
          ctx.fill()
        })

      if (running) frame = requestAnimationFrame(draw)
    }

    const start = () => {
      if (!ready || running || reduced || !visible || document.hidden) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const init = () => {
      ready = true
      setup()
      draw(performance.now())
      start()
    }
    // Initialise after the first paint so the sphere never competes with the page's
    // initial render (keeps Total Blocking Time low on mobile CPUs).
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(init, { timeout: 600 })
      : window.setTimeout(init, 120)

    const resize = new ResizeObserver(() => {
      if (!ready) return
      setup()
      if (!running) draw(performance.now())
    })
    resize.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    const fine = window.matchMedia('(pointer: fine)').matches
    const onPointer = (event: PointerEvent) => {
      tiltTarget = ((event.clientY / window.innerHeight) - 0.5) * 0.35
    }
    if (fine && !reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      stop()
      resize.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  if (!supported) return <OrbFallback className={className} />
  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />
}
