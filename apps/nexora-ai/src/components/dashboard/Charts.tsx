import { useId } from 'react'

/** Tiny trend line used inside metric cards. */
export function Sparkline({ values, color = 'var(--color-lime)' }: { values: number[]; color?: string }) {
  const id = useId()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const points = values.map((v, i) => [(i / (values.length - 1)) * 100, 28 - ((v - min) / (max - min || 1)) * 24 - 2])
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-8 w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.3" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L100,30 L0,30 Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Labelled bar chart for the dashboard usage panel. Bars grow with a CSS transition. */
export function UsageBars({ data, unit }: { data: { label: string; value: number }[]; unit: string }) {
  const max = Math.max(...data.map((d) => d.value))
  const peak = data.findIndex((d) => d.value === max)
  return (
    <figure>
      <div className="flex h-36 items-end gap-1.5 sm:gap-2" role="img" aria-label={`Usage chart: ${data.map((d) => `${d.label} ${d.value} ${unit}`).join(', ')}`}>
        {data.map((d, i) => (
          <div key={d.label} className="flex h-full flex-1 flex-col justify-end">
            <div
              className={`bar-grow w-full rounded-t-md ${i === peak ? 'bg-lime' : 'bg-[linear-gradient(180deg,var(--color-violet),color-mix(in_oklab,var(--color-violet)_25%,transparent))]'}`}
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center font-mono text-[0.625rem] text-muted">
            {d.label}
          </span>
        ))}
      </div>
    </figure>
  )
}

/** Donut gauge for efficiency. */
export function Gauge({ value, label }: { value: number; label: string }) {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div className="relative size-28">
      <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--color-line)" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          className="transition-[stroke-dashoffset] duration-1000 ease-[var(--ease-out-expo)]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="num text-2xl font-semibold">{value}%</span>
        <span className="text-[0.625rem] text-muted">{label}</span>
      </div>
    </div>
  )
}
