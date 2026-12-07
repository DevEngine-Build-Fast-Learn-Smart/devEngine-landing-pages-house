import { useId, useState } from 'react'
import { activeDimensions, type Product } from '../data/catalog.ts'
import { checkRoomFit } from '../lib/planner.ts'
import { link } from '../lib/router.ts'
import { Icon } from './Icon.tsx'

type Props = {
  product: Product
  activeConfigLabel?: string
}

const PRESETS = [
  { label: 'Compact Study (300×340)', w: 300, d: 340 },
  { label: 'Living Room (420×500)', w: 420, d: 500 },
  { label: 'Dining Zone (360×440)', w: 360, d: 440 },
  { label: 'Primary Suite (380×420)', w: 380, d: 420 },
]

export function RoomFitChecker({ product, activeConfigLabel }: Props) {
  const dims = activeDimensions(product, activeConfigLabel)
  const wId = useId()
  const dId = useId()
  const cId = useId()

  const [roomW, setRoomW] = useState(() => Math.max(360, Math.round((dims.width + 180) / 20) * 20))
  const [roomD, setRoomD] = useState(() => Math.max(340, Math.round((dims.depth + 200) / 20) * 20))
  const [clearance, setClearance] = useState(75)
  const [rotated, setRotated] = useState(false)

  const safeW = Math.max(120, Math.min(1200, Number.isFinite(roomW) ? roomW : 380))
  const safeD = Math.max(120, Math.min(1200, Number.isFinite(roomD) ? roomD : 420))

  const result = checkRoomFit({
    roomWidth: safeW,
    roomDepth: safeD,
    clearance,
    rotated,
    itemWidth: dims.width,
    itemDepth: dims.depth,
  })

  // Scale room to fit 320x220 drafting viewport cleanly
  const pad = 24
  const maxBoxW = 320 - pad * 2
  const maxBoxH = 220 - pad * 2
  const scale = Math.min(maxBoxW / safeW, maxBoxH / safeD)
  const rwPx = safeW * scale
  const rdPx = safeD * scale
  const rx = (320 - rwPx) / 2
  const ry = (220 - rdPx) / 2

  const iwPx = result.footprintW * scale
  const idPx = result.footprintD * scale
  const ix = rx + Math.max(0, (rwPx - iwPx) / 2)
  const iy = ry + Math.max(0, (rdPx - idPx) / 2)
  const clrPx = clearance * scale

  const badgeClass =
    result.status === 'fits-clearance'
      ? 'border-forest/30 bg-forest/10 text-forest'
      : result.status === 'tight-fit'
        ? 'border-clay/35 bg-clay/12 text-terracotta'
        : 'border-red-800/30 bg-red-900/10 text-red-900'

  const statusText =
    result.status === 'fits-clearance'
      ? `Fits comfortably with ${result.remainingW} cm width and ${result.remainingD} cm depth remaining (meets ${clearance} cm walkway target).`
      : result.status === 'tight-fit'
        ? `Tight placement: fits inside the room (${result.remainingW} cm W / ${result.remainingD} cm D remaining), below your ${clearance} cm walkway clearance.`
        : `Exceeds entered room dimensions by ${Math.max(0, -result.remainingW)} cm W / ${Math.max(0, -result.remainingD)} cm D.`

  return (
    <section aria-labelledby="fit-checker-title" className="rounded-sm border border-line bg-ivory p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Room Fit Checker</p>
          <h3 id="fit-checker-title" className="mt-1 font-display text-[1.45rem] font-medium text-ink">
            Will {product.name} fit your floor area?
          </h3>
        </div>
        <a
          href={link('/room-planner')}
          className="inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink"
        >
          <span>Open Full 2D Planner</span>
          <Icon.ArrowRight size={13} />
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setRoomW(preset.w)
              setRoomD(preset.d)
            }}
            className="rounded-full border border-line bg-surface px-3 py-1 text-[0.73rem] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label htmlFor={wId} className="block">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                Room Width (cm)
              </span>
              <input
                id={wId}
                type="number"
                min={120}
                max={1200}
                step={10}
                value={roomW}
                onChange={(e) => setRoomW(Number(e.target.value))}
                className="mt-1.5 w-full rounded-sm border border-line bg-surface px-3 py-2 font-mono text-[0.9rem] text-ink focus:border-forest focus:outline-none"
              />
            </label>
            <label htmlFor={dId} className="block">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                Room Depth (cm)
              </span>
              <input
                id={dId}
                type="number"
                min={120}
                max={1200}
                step={10}
                value={roomD}
                onChange={(e) => setRoomD(Number(e.target.value))}
                className="mt-1.5 w-full rounded-sm border border-line bg-surface px-3 py-2 font-mono text-[0.9rem] text-ink focus:border-forest focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-[1fr_auto] items-end gap-3">
            <label htmlFor={cId} className="block">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                Walkway Margin Target
              </span>
              <select
                id={cId}
                value={clearance}
                onChange={(e) => setClearance(Number(e.target.value))}
                className="mt-1.5 w-full rounded-sm border border-line bg-surface px-3 py-2 text-[0.84rem] text-ink focus:border-forest focus:outline-none"
              >
                <option value={45}>45 cm — Compact side clearance</option>
                <option value={75}>75 cm — Comfortable walkway (recommended)</option>
                <option value={95}>95 cm — Generous open circulation</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setRotated((v) => !v)}
              aria-pressed={rotated}
              className="inline-flex h-[38px] items-center gap-1.5 rounded-sm border border-line bg-surface px-3.5 text-[0.76rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink"
            >
              <Icon.Rotate size={14} />
              <span>Rotate 90°</span>
            </button>
          </div>

          <div role="status" className={`rounded-sm border p-3.5 text-[0.82rem] leading-relaxed ${badgeClass}`}>
            <p className="font-semibold">
              {result.status === 'fits-clearance'
                ? 'Fits with Clearance'
                : result.status === 'tight-fit'
                  ? 'Tight Floor Fit'
                  : 'Exceeds Room Dimensions'}
            </p>
            <p className="mt-1">{statusText}</p>
            {result.suggestRotate && (
              <p className="mt-1.5 font-medium underline underline-offset-4">
                Tip: Rotating this piece 90° achieves your {clearance} cm walkway clearance.
              </p>
            )}
          </div>

          <p className="text-[0.75rem] leading-relaxed text-muted">
            Note: Checks open floor footprint only ({result.footprintW} × {result.footprintD} cm{' '}
            {rotated ? 'rotated' : 'standard'}). Also measure doors and stairs against the packaged carton (
            {product.dimensions.packaged.width} × {product.dimensions.packaged.depth} × {product.dimensions.packaged.height}{' '}
            cm).
          </p>
        </div>

        {/* Live 2D Top-Down Blueprint Preview */}
        <div className="flex flex-col justify-between rounded-sm border border-line bg-surface p-4">
          <div className="flex items-center justify-between font-mono text-[0.72rem] text-muted">
            <span>TOP-DOWN SCALE PREVIEW</span>
            <span>
              {safeW} × {safeD} cm room
            </span>
          </div>
          <svg viewBox="0 0 320 220" className="my-2 w-full" aria-hidden="true">
            <rect x={rx} y={ry} width={rwPx} height={rdPx} fill="#F5F1EA" stroke="#1F2421" strokeWidth="1.5" />
            {/* Clearance dashed boundary around item */}
            {result.fitsRaw && (
              <rect
                x={Math.max(rx, ix - clrPx / 2)}
                y={Math.max(ry, iy - clrPx / 2)}
                width={Math.min(rwPx, iwPx + clrPx)}
                height={Math.min(rdPx, idPx + clrPx)}
                fill="none"
                stroke="#324B3F"
                strokeWidth="0.9"
                strokeDasharray="4 3"
                opacity="0.55"
              />
            )}
            {/* Furniture footprint */}
            <rect
              x={ix}
              y={iy}
              width={iwPx}
              height={idPx}
              fill={result.status === 'too-large' ? 'rgba(158, 99, 70, 0.38)' : 'rgba(50, 75, 63, 0.22)'}
              stroke={result.status === 'too-large' ? '#9E6346' : '#324B3F'}
              strokeWidth="1.4"
            />
            <text x="160" y="114" textAnchor="middle" fill="#1F2421" fontSize="10" fontFamily="monospace">
              {result.footprintW} × {result.footprintD} cm
            </text>
          </svg>
          <div className="flex items-center justify-between text-[0.74rem] text-muted">
            <span>Dashed border = walkway envelope</span>
            <span className="font-mono">{rotated ? 'Rotated 90°' : 'Standard'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
