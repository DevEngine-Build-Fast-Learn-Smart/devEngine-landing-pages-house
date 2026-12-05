import { useEffect, useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts'
import { cssVars } from '../lib/style.ts'

/* ------------------------------------------------------------------ */
/* Type tuner — Archivo's variable axes, live                          */
/* ------------------------------------------------------------------ */
const PRESETS = [
  { label: 'Condensed', wdth: 62, wght: 800, track: -2 },
  { label: 'Regular', wdth: 100, wght: 500, track: 0 },
  { label: 'Expanded', wdth: 125, wght: 900, track: -4 },
]

function TypeTuner() {
  const reduced = usePrefersReducedMotion()
  const [wdth, setWdth] = useState(100)
  const [wght, setWght] = useState(700)
  const [track, setTrack] = useState(-2)
  const [playing, setPlaying] = useState(false)

  // "Breathe": oscillate the width axis. Never runs under reduced motion.
  useEffect(() => {
    if (!playing || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = (now - start) / 1000
      setWdth(Math.round(93.5 + 31.5 * Math.sin(t * 1.4)))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, reduced])

  const sliders = [
    { id: 'tt-wdth', label: 'Width', value: wdth, min: 62, max: 125, step: 1, set: setWdth, unit: '' },
    { id: 'tt-wght', label: 'Weight', value: wght, min: 100, max: 900, step: 10, set: setWght, unit: '' },
    { id: 'tt-track', label: 'Tracking', value: track, min: -8, max: 10, step: 1, set: setTrack, unit: '%' },
  ]

  return (
    <div className="border border-white/25 p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="label">E—01 · Type tuner</h3>
        <p className="mono text-dim">Drag the axes. Archivo is one font file with a range of widths and weights.</p>
      </div>

      {/* Container-query units keep the word inside its frame at every viewport width. */}
      <div className="@container mt-8 overflow-hidden border-y border-white/15 py-6">
        <p
          className="text-center leading-[0.9] whitespace-nowrap text-paper"
          style={{
            fontSize: `${(7.6 * 100) / Math.max(wdth, 62) + 1.2}cqw`,
            fontVariationSettings: `'wdth' ${wdth}`,
            fontWeight: wght,
            letterSpacing: `${track / 100}em`,
          }}
          aria-label="Unmistakable"
        >
          UNMISTAKABLE
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {sliders.map((s) => (
          <div key={s.id}>
            <div className="flex justify-between">
              <label htmlFor={s.id} className="label">
                {s.label}
              </label>
              <output htmlFor={s.id} className="mono text-cobalt-soft">
                {s.value}
                {s.unit}
              </output>
            </div>
            <input
              id={s.id}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.value}
              onChange={(event) => {
                if (s.id === 'tt-wdth') setPlaying(false)
                s.set(Number(event.target.value))
              }}
              className="range mt-3 w-full"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="chip chip-dark"
            aria-pressed={!playing && wdth === p.wdth && wght === p.wght && track === p.track}
            onClick={() => {
              setPlaying(false)
              setWdth(p.wdth)
              setWght(p.wght)
              setTrack(p.track)
            }}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className="chip chip-dark"
          aria-pressed={playing}
          disabled={reduced}
          onClick={() => setPlaying((v) => !v)}
        >
          {playing ? 'Pause' : 'Breathe'}
        </button>
        {reduced && <span className="mono text-dim">Animation off — reduced motion is enabled.</span>}
        <code className="mono ml-auto hidden text-dim md:block">
          font-variation-settings: &apos;wdth&apos; {wdth}; font-weight: {wght};
        </code>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Poster generator — seeded, reproducible compositions                */
/* ------------------------------------------------------------------ */
const PALETTES = [
  { name: 'cobalt', bg: '#304CFF', fg: '#F1EFE8', accent: '#F05A3A' },
  { name: 'paper', bg: '#F1EFE8', fg: '#171717', accent: '#304CFF' },
  { name: 'ink', bg: '#171717', fg: '#F1EFE8', accent: '#F05A3A' },
  { name: 'signal', bg: '#F05A3A', fg: '#171717', accent: '#F1EFE8' },
]
const WORDS = ['FORM', 'ECHO', 'OPEN', 'SEEN', 'MAKE', 'TONE', 'GRID', 'LOUD']

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Shape = { kind: 'square' | 'circle' | 'quarter' | 'half' | 'bar'; col: number; row: number; rot: number; accent: boolean }

function compose(seed: number) {
  const rand = mulberry32(seed * 9973)
  const palette = PALETTES[Math.floor(rand() * PALETTES.length)]
  const word = WORDS[Math.floor(rand() * WORDS.length)]
  const wdth = Math.round(62 + rand() * 63)
  const shapes: Shape[] = []
  const kinds: Shape['kind'][] = ['square', 'circle', 'quarter', 'half', 'bar']
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      if (rand() < 0.45) continue
      shapes.push({ kind: kinds[Math.floor(rand() * kinds.length)], col, row, rot: Math.floor(rand() * 4) * 90, accent: rand() < 0.18 })
    }
  }
  return { palette, word, wdth, shapes }
}

const CELL = 80
const OX = 40
const OY = 40

function ShapeEl({ s, fg, accent }: { s: Shape; fg: string; accent: string }) {
  const x = OX + s.col * CELL
  const y = OY + s.row * CELL
  const fill = s.accent ? accent : fg
  const c = CELL / 2
  const transform = `rotate(${s.rot} ${x + c} ${y + c})`
  switch (s.kind) {
    case 'square':
      return <rect x={x} y={y} width={CELL} height={CELL} fill={fill} />
    case 'circle':
      return <circle cx={x + c} cy={y + c} r={c} fill={fill} />
    case 'quarter':
      return <path d={`M${x} ${y}h${CELL}a${CELL} ${CELL} 0 0 1 -${CELL} ${CELL}z`} fill={fill} transform={transform} />
    case 'half':
      return <path d={`M${x} ${y + c}a${c} ${c} 0 0 1 ${CELL} 0z`} fill={fill} transform={transform} />
    case 'bar':
      return <rect x={x} y={y + c - 8} width={CELL} height={16} fill={fill} transform={transform} />
  }
}

function PosterGenerator() {
  const [seed, setSeed] = useState(4)
  const poster = useMemo(() => compose(seed), [seed])
  const { palette, word, wdth, shapes } = poster
  const no = String(seed).padStart(4, '0')

  return (
    <div className="grid gap-6 border border-white/25 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
      <div className="flex flex-col">
        <h3 className="label">E—02 · Poster generator</h3>
        <p className="mt-4 max-w-sm text-dim">
          A tiny generative system: a four-by-three module grid, five shapes, four palettes and one word set across Archivo&apos;s width
          range. Every number produces the same poster, every time.
        </p>
        <dl className="mono mt-8 grid grid-cols-2 gap-y-2 border-t border-white/15 pt-4">
          <dt className="text-dim">Study</dt>
          <dd>No. {no}</dd>
          <dt className="text-dim">Word</dt>
          <dd>{word}</dd>
          <dt className="text-dim">Width</dt>
          <dd>{wdth}</dd>
          <dt className="text-dim">Palette</dt>
          <dd className="capitalize">{palette.name}</dd>
          <dt className="text-dim">Modules</dt>
          <dd>{shapes.length} / 12</dd>
        </dl>
        <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
          <button type="button" className="btn btn-paper" onClick={() => setSeed((s) => (s % 9999) + 1)} data-cursor="Compose">
            Generate next <span aria-hidden="true" className="arrow">→</span>
          </button>
          <button type="button" className="btn btn-line-light" onClick={() => setSeed((s) => (s <= 1 ? 9999 : s - 1))}>
            <span aria-hidden="true">←</span> Previous
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          Poster study {no}: the word {word} on a {palette.name} ground with {shapes.length} shapes.
        </p>
      </div>

      <div className="mx-auto w-full max-w-md">
        <svg key={seed} viewBox="0 0 400 500" className="swap-in block w-full shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]" role="img" aria-label={`Generated poster study ${no}: ${word}`}>
          <rect width="400" height="500" fill={palette.bg} />
          {shapes.map((s, i) => (
            <ShapeEl key={i} s={s} fg={palette.fg} accent={palette.accent} />
          ))}
          <text
            x="40"
            y="420"
            fill={palette.fg}
            fontFamily="'Archivo Variable', sans-serif"
            fontWeight="800"
            fontSize={Math.round(118 - (wdth - 62) * 0.62)}
            letterSpacing="-3"
            textLength="320"
            lengthAdjust="spacingAndGlyphs"
            style={{ fontVariationSettings: `'wdth' ${wdth}` }}
          >
            {word}
          </text>
          <line x1="40" x2="360" y1="440" y2="440" stroke={palette.fg} strokeWidth="1" />
          <text x="40" y="460" fill={palette.fg} fontFamily="'IBM Plex Mono', monospace" fontSize="10">
            MONOGRAPH · POSTER STUDY
          </text>
          <text x="360" y="460" textAnchor="end" fill={palette.fg} fontFamily="'IBM Plex Mono', monospace" fontSize="10">
            NO. {no}
          </text>
        </svg>
      </div>
    </div>
  )
}

export function Experiments() {
  return (
    <section id="experiments" aria-labelledby="experiments-title" className="section bg-ink text-paper">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label text-dim" data-reveal>
              (06) Motion &amp; digital experiments
            </p>
            <h2 id="experiments-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Play is <span className="serif text-[1.08em] text-cobalt-soft">research</span>
            </h2>
          </div>
          <p className="max-w-sm text-dim md:col-span-4 md:justify-self-end" data-reveal>
            Small studio tools we build to test ideas in motion. Try them — nothing here is a video.
          </p>
        </div>
        <div className="mt-12 grid gap-6">
          <TypeTuner />
          <PosterGenerator />
        </div>
      </div>
    </section>
  )
}
