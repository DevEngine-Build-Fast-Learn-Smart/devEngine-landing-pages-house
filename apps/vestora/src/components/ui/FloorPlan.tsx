import { useId } from 'react'
import { internalArea, outdoorArea, type PlanOption, type Room } from '../../data/floorplans.ts'
import { cssVars } from '../../lib/style.ts'

const U = 10 // SVG units per (approximate) metre
const PAD = 14

const FILL: Record<Room['kind'], string> = {
  living: '#ffffff',
  sleep: '#f2f0e9',
  wet: '#e3e7df',
  service: '#f8f7f2',
  outdoor: '',
  void: '#ffffff',
}

/** Fit a room label: shrink to the room width, rotate in tall narrow rooms, or fall back to area only. */
function labelFor(r: Room) {
  const w = r.w * U
  const h = r.h * U
  const vertical = w < 26 && h > w * 1.4
  const span = (vertical ? h : w) - 6
  const size = Math.min(5.6, span / (r.label.length * 0.58))
  return { vertical, size, showName: size >= 3.1 }
}

/**
 * Original schematic floor plan drawn from data. Not to scale and not a construction drawing —
 * rooms carry approximate area labels. The SVG is described for assistive tech, and callers
 * also render a room list alongside.
 */
export function FloorPlan({ option, title, className = '', animate = true }: { option: PlanOption; title: string; className?: string; animate?: boolean }) {
  const uid = useId().replace(/:/g, '')
  const W = Math.max(...option.rooms.map((r) => r.x + r.w)) * U
  const H = Math.max(...option.rooms.map((r) => r.y + r.h)) * U
  const vbW = W + PAD * 2
  const vbH = H + PAD * 2 + 16
  const total = internalArea(option)
  const outdoor = outdoorArea(option)
  const desc = `${option.label}: approximately ${total} m² internal${outdoor ? ` and ${outdoor} m² outdoor` : ''}. ${option.rooms
    .filter((r) => r.kind !== 'void')
    .map((r) => `${r.label} approx. ${r.area} m²`)
    .join(', ')}.`

  return (
    <svg
      key={option.id}
      viewBox={`0 0 ${vbW} ${vbH}`}
      role="img"
      aria-labelledby={`${uid}-t ${uid}-d`}
      className={`h-auto w-full ${animate ? 'plan-draw' : ''} ${className}`}
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      <title id={`${uid}-t`}>{`Illustrative floor plan — ${title}, ${option.label}`}</title>
      <desc id={`${uid}-d`}>{desc}</desc>
      <defs>
        <pattern id={`${uid}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#f8f7f2" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#a6b0a1" strokeWidth="0.8" />
        </pattern>
      </defs>
      <g transform={`translate(${PAD} ${PAD})`}>
        {option.rooms.map((r, i) => {
          const x = r.x * U
          const y = r.y * U
          const w = r.w * U
          const h = r.h * U
          const outdoor = r.kind === 'outdoor'
          const { vertical, size, showName } = labelFor(r)
          const cx = x + w / 2
          const cy = y + h / 2
          return (
            <g key={`${r.label}-${i}`} className="plan-room" style={cssVars({ '--i': i })}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                fill={outdoor ? `url(#${uid}-hatch)` : FILL[r.kind]}
                stroke="#222522"
                strokeWidth={outdoor ? 0.8 : 2.2}
                strokeDasharray={outdoor ? '3 2.5' : undefined}
              />
              {r.kind === 'void' && (
                <path d={`M${x + 4} ${y + 4}L${x + w - 4} ${y + h - 4}M${x + w - 4} ${y + 4}L${x + 4} ${y + h - 4}`} stroke="#a6b0a1" strokeWidth="0.7" />
              )}
              <title>{r.kind === 'void' ? r.label : `${r.label} · approx. ${r.area} m²`}</title>
              <g transform={vertical ? `rotate(-90 ${cx} ${cy})` : undefined} aria-hidden="true">
                {showName && (
                  <text x={cx} y={cy - (r.kind === 'void' ? -size / 3 : size * 0.35)} textAnchor="middle" fontSize={size} fontWeight={600} fill="#222522">
                    {r.label}
                  </text>
                )}
                {r.kind !== 'void' && (
                  <text x={cx} y={showName ? cy + size * 1.05 : cy + 1.6} textAnchor="middle" fontSize={Math.max(3.3, Math.min(4.6, size * 0.82))} fill="#5c5f58">
                    ≈{r.area} m²
                  </text>
                )}
              </g>
            </g>
          )
        })}
        {/* north arrow + indicative scale */}
        <g transform={`translate(0 ${H + 9})`} aria-hidden="true" fill="#5c5f58">
          <line x1="0" y1="3" x2={5 * U} y2="3" stroke="#222522" strokeWidth="0.8" />
          <line x1="0" y1="0.5" x2="0" y2="5.5" stroke="#222522" strokeWidth="0.8" />
          <line x1={5 * U} y1="0.5" x2={5 * U} y2="5.5" stroke="#222522" strokeWidth="0.8" />
          <text x={5 * U + 4} y="5" fontSize="4.2">
            ≈ 5 m · indicative only
          </text>
        </g>
        <g transform={`translate(${W - 6} ${H + 3})`} aria-hidden="true">
          <path d="M3 10 L3 0 M0 3.5 L3 0 L6 3.5" fill="none" stroke="#222522" strokeWidth="0.8" />
          <text x="3" y="15.5" fontSize="4" textAnchor="middle" fill="#5c5f58">
            N
          </text>
        </g>
      </g>
    </svg>
  )
}
