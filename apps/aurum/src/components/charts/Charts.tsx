import { useState } from 'react'
import type { CategoryId } from '../../data/categories.ts'
import type { Bar } from '../../lib/finance.ts'
import { money, moneyShort, percent } from '../../lib/finance.ts'

/* ------------------------------------------------------------------ */
/* Bar chart — keyboard and pointer interactive, with a text summary   */
/* ------------------------------------------------------------------ */
interface BarChartProps {
  bars: Bar[]
  caption: string
  showIncome?: boolean
  height?: number
  dark?: boolean
}

function niceMax(v: number) {
  if (v <= 0) return 100
  const p = Math.pow(10, Math.floor(Math.log10(v)))
  const n = v / p
  return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((step) => n <= step) ?? 10) * p
}

export function BarChart({ bars, caption, showIncome = false, height = 220, dark = false }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const max = niceMax(Math.max(...bars.map((b) => Math.max(b.spending, showIncome ? b.income : 0))))
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const sel = active ?? bars.reduce((best, b, i) => (b.spending > bars[best].spending ? i : best), 0)
  const current = bars[sel]
  const grid = dark ? 'rgba(255,255,255,0.1)' : '#e3e7e5'
  const label = dark ? 'text-mist' : 'text-muted'

  return (
    <figure className="w-full">
      <figcaption className="sr-only">{caption}</figcaption>
      <div className="mb-3 flex min-h-11 items-baseline justify-between gap-3" aria-live="polite">
        <p className={`text-[0.8125rem] ${label}`}>{current.label}</p>
        <p className="text-right text-[0.8125rem]">
          <span className={label}>Spent </span>
          <span className="num font-semibold">{money(current.spending)}</span>
          {showIncome && current.income > 0 && (
            <>
              <span className={label}> · In </span>
              <span className="num font-semibold">{money(current.income)}</span>
            </>
          )}
        </p>
      </div>
      <div className="relative" style={{ height }}>
        {/* gridlines */}
        <div className="absolute inset-0 flex flex-col-reverse justify-between pl-12" aria-hidden="true">
          {ticks.map((t) => (
            <div key={t} className="relative border-t" style={{ borderColor: grid }}>
              <span className={`num absolute -top-2.5 -left-12 w-10 text-right text-[0.6875rem] ${label}`}>{moneyShort(t)}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex items-end gap-[clamp(4px,1.5%,14px)] pl-12" role="list" aria-label={caption}>
          {bars.map((b, i) => {
            const isActive = i === sel
            return (
              <div key={b.key} role="listitem" className="flex h-full min-w-0 flex-1 flex-col justify-end">
                <button
                  type="button"
                  className="group relative flex h-full w-full items-end justify-center gap-[2px] rounded-t-md focus-visible:outline-offset-2"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-label={`${b.label}: spent ${money(b.spending)}${showIncome ? `, incoming ${money(b.income)}` : ''}`}
                  aria-pressed={isActive}
                >
                  <span
                    className="bar-grow block w-full max-w-10 rounded-t-[5px] transition-colors duration-300"
                    style={{
                      height: `${Math.max(1.5, (b.spending / max) * 100)}%`,
                      background: isActive ? (dark ? '#b5f2d2' : '#101b2a') : dark ? 'rgba(181,242,210,0.35)' : '#8aa3bd',
                      ['--i' as string]: i,
                    }}
                  />
                  {showIncome && b.income > 0 && (
                    <span
                      className="bar-grow block w-full max-w-3 rounded-t-[4px]"
                      style={{ height: `${Math.max(1.5, (b.income / max) * 100)}%`, background: '#4dad83', ['--i' as string]: i }}
                    />
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-2 flex gap-[clamp(4px,1.5%,14px)] pl-12" aria-hidden="true">
        {bars.map((b, i) => (
          <span key={b.key} className={`num min-w-0 flex-1 truncate text-center text-[0.6875rem] ${i === sel ? 'font-semibold' : label}`}>
            {b.label}
          </span>
        ))}
      </div>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Donut chart — segments are buttons; centre states the selection     */
/* ------------------------------------------------------------------ */
export interface Slice {
  id: CategoryId
  label: string
  color: string
  amount: number
  share: number
}

interface DonutProps {
  slices: Slice[]
  total: number
  selected: CategoryId | null
  caption: string
  size?: number
}

export function Donut({ slices, total, selected, caption, size = 220 }: DonutProps) {
  const r = 42
  const c = 2 * Math.PI * r
  // Cumulative start of each slice, computed up front (no mutation during render).
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((a, x) => a + x.share * c, 0))
  const focus = slices.find((s) => s.id === selected)
  return (
    <figure className="relative mx-auto w-full" style={{ maxWidth: size }}>
      <figcaption className="sr-only">{caption}</figcaption>
      <svg viewBox="0 0 100 100" className="block w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e3e7e5" strokeWidth="11" />
        {slices.map((s, i) => {
          const len = Math.max(0, s.share * c - 0.8)
          return (
            <circle
              key={s.id}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={selected === s.id ? 13 : 11}
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-starts[i]}
              opacity={selected && selected !== s.id ? 0.35 : 1}
              style={{ transition: 'opacity .3s, stroke-width .3s' }}
            />
          )
        })}
      </svg>
      <div className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full text-center" aria-live="polite">
        <span className="text-[0.75rem] text-muted">{focus ? focus.label : 'Total spending'}</span>
        <span className="num font-display text-[clamp(1rem,0.8rem+0.8vw,1.25rem)] font-semibold tracking-tight">{money(focus ? focus.amount : total)}</span>
        {focus && <span className="num text-[0.75rem] text-muted">{percent(focus.share, 1)} of total</span>}
      </div>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Sparkline                                                           */
/* ------------------------------------------------------------------ */
export function Sparkline({ values, className = '', stroke = '#101b2a' }: { values: number[]; className?: string; stroke?: string }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26 - 2}`).join(' ')
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={className} aria-hidden="true">
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
