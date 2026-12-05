import { useMemo, useState, type PointerEvent } from 'react'
import { getDataset, ranges, segments, type Range, type Segment } from '../../data/analytics.ts'
import { useTween } from '../../hooks/useTween.ts'
import { SparkIcon } from '../ui/Icons.tsx'
import { SectionHeader } from '../ui/SectionHeader.tsx'

function Kpi({ label, value, format, note }: { label: string; value: number; format: (n: number) => string; note?: string }) {
  const animated = useTween(value)
  return (
    <div className="panel-flat p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="num mt-1.5 text-2xl font-semibold sm:text-[1.75rem]">{format(animated)}</p>
      {note && <p className="mt-1 font-mono text-[0.625rem] text-muted">{note}</p>}
    </div>
  )
}

const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US')

/**
 * Section 07 — analytics showcase. Range and team controls genuinely change the
 * sample dataset; the line chart redraws, bars resize and KPIs count to new values.
 */
export function AnalyticsSection() {
  const [range, setRange] = useState<Range>('30d')
  const [segment, setSegment] = useState<Segment>('all')
  const [hover, setHover] = useState<number | null>(null)
  const data = useMemo(() => getDataset(range, segment), [range, segment])

  const { series } = data
  const max = Math.max(...series.map((d) => Math.max(d.tasks, d.previous))) * 1.12
  const x = (i: number) => (series.length === 1 ? 50 : (i / (series.length - 1)) * 100)
  const y = (v: number) => 100 - (v / max) * 100
  const line = (key: 'tasks' | 'previous') => series.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)},${y(d[key]).toFixed(2)}`).join(' ')
  const area = `${line('tasks')} L100,100 L0,100 Z`
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t))
  const labelEvery = Math.ceil(series.length / 6)
  const maxRuns = Math.max(...data.workflows.map((w) => w.runs))
  const chartKey = `${range}-${segment}`

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    setHover(Math.max(0, Math.min(series.length - 1, Math.round(ratio * (series.length - 1)))))
  }

  return (
    <section id="analytics" aria-labelledby="analytics-title" className="section relative">
      <div className="container-wide">
        <SectionHeader
          id="analytics-title"
          index="06"
          label="Analytics & intelligence"
          align="split"
          title={
            <>
              Turn information into <span className="text-signal">direction.</span>
            </>
          }
          lede="Pulse watches the numbers so your team can watch the meaning. Change the range or team below — every chart responds."
        />

        <div className="panel edge-light mt-12 p-4 sm:mt-16 sm:p-6 lg:p-8" data-reveal="scale">
          {/* Controls */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Team filter">
              {segments.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={segment === s.id}
                  onClick={() => setSegment(s.id)}
                  className={`min-h-9 rounded-full border px-3.5 text-[0.8125rem] font-medium transition-colors ${
                    segment === s.id ? 'border-lime/60 bg-lime/10 text-lime' : 'border-line text-fg-2 hover:border-line-strong hover:text-fg'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="segmented self-start md:self-auto" role="group" aria-label="Date range">
              {ranges.map((r) => (
                <button key={r.id} type="button" aria-pressed={range === r.id} onClick={() => setRange(r.id)}>
                  {r.label}
                  <span className="sr-only"> — last {r.days} days</span>
                </button>
              ))}
            </div>
          </div>

          {/* KPIs */}
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Kpi label="Tasks automated" value={data.totals.tasks} format={fmtInt} />
            <Kpi label="Hours saved (est.)" value={data.totals.hoursSaved} format={fmtInt} note="≈ 3.5 min per task" />
            <Kpi label="Avg. completion" value={data.totals.avgMinutes} format={(n) => `${n.toFixed(1)} min`} />
            <Kpi label="Success rate" value={data.totals.successRate} format={(n) => `${Math.round(n)}%`} />
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-[1.75fr_1fr]">
            {/* Line chart */}
            <figure className="panel-flat p-4 sm:p-5">
              <figcaption className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold">Automated tasks per day</span>
                <span className="flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="h-0.5 w-4 rounded bg-lime" /> This period
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="h-0 w-4 border-t border-dashed border-violet" /> Previous
                  </span>
                </span>
              </figcaption>

              <div className="mt-4 grid grid-cols-[2.5rem_1fr] gap-2">
                <div className="relative h-56 sm:h-64 xl:h-80" aria-hidden="true">
                  {ticks.map((t) => (
                    <span key={t} className="absolute right-0 -translate-y-1/2 font-mono text-[0.625rem] text-muted" style={{ top: `${y(t)}%` }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div>
                  <div
                    className="relative h-56 touch-pan-y sm:h-64 xl:h-80"
                    onPointerMove={onPointer}
                    onPointerLeave={() => setHover(null)}
                    role="img"
                    aria-label={`Line chart of automated tasks per day for ${segments.find((s) => s.id === segment)!.label}, last ${ranges.find((r) => r.id === range)!.days} days. Total ${fmtInt(data.totals.tasks)} versus ${fmtInt(data.totals.previous)} in the previous period.`}
                  >
                    {ticks.map((t) => (
                      <span key={t} aria-hidden="true" className="absolute inset-x-0 border-t border-line/70" style={{ top: `${y(t)}%` }} />
                    ))}
                    <svg key={chartKey} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                      <defs>
                        <linearGradient id="an-area" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="var(--color-lime)" stopOpacity="0.22" />
                          <stop offset="1" stopColor="var(--color-lime)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={area} fill="url(#an-area)" className="chart-fade" />
                      <path d={line('previous')} fill="none" stroke="var(--color-violet)" strokeWidth="1.4" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className="chart-fade" />
                      <path d={line('tasks')} fill="none" stroke="var(--color-lime)" strokeWidth="2.2" vectorEffect="non-scaling-stroke" pathLength={1} className="chart-draw" />
                    </svg>
                    {hover !== null && (
                      <>
                        <span aria-hidden="true" className="absolute inset-y-0 w-px bg-fg/30" style={{ left: `${x(hover)}%` }} />
                        <span aria-hidden="true" className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-midnight bg-lime" style={{ left: `${x(hover)}%`, top: `${y(series[hover].tasks)}%` }} />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 z-10 rounded-lg border border-line-strong bg-surface-2 px-3 py-2 text-xs shadow-xl"
                          style={x(hover) > 60 ? { right: `${100 - x(hover) + 2}%` } : { left: `${x(hover) + 2}%` }}
                        >
                          <p className="font-mono text-muted">{series[hover].label}</p>
                          <p className="mt-0.5 text-fg">
                            <span className="text-lime">●</span> {series[hover].tasks} tasks
                          </p>
                          <p className="text-fg-2">
                            <span className="text-violet">●</span> {series[hover].previous} previous
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="relative mt-2 h-4" aria-hidden="true">
                    {series.map((d, i) =>
                      i % labelEvery === 0 || i === series.length - 1 ? (
                        <span
                          key={d.label + i}
                          className={`absolute font-mono text-[0.625rem] whitespace-nowrap text-muted ${i === 0 ? '' : i === series.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
                          style={{ left: `${x(i)}%` }}
                        >
                          {d.label}
                        </span>
                      ) : null,
                    )}
                  </div>
                </div>
              </div>

              <div className="sr-only">
              <table>
                <caption>Automated tasks per day (sample data)</caption>
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Tasks</th>
                    <th scope="col">Previous period</th>
                  </tr>
                </thead>
                <tbody>
                  {series.map((d, i) => (
                    <tr key={d.label + i}>
                      <td>{d.label}</td>
                      <td>{d.tasks}</td>
                      <td>{d.previous}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </figure>

            <div className="grid gap-4">
              {/* Workflow performance bars */}
              <figure className="panel-flat p-4 sm:p-5">
                <figcaption className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold">Workflow performance</span>
                  <span className="font-mono text-[0.625rem] text-muted">runs · success</span>
                </figcaption>
                <ul className="mt-4 grid gap-3">
                  {data.workflows.map((w) => (
                    <li key={w.name}>
                      <div className="flex items-baseline justify-between gap-3 text-[0.8125rem]">
                        <span className="text-fg-2">{w.name}</span>
                        <span className="font-mono text-xs text-fg">
                          {w.runs.toLocaleString('en-US')} <span className="text-muted">· {w.success}%</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-deep" aria-hidden="true">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-blue),var(--color-violet))] transition-[width] duration-700 ease-[var(--ease-out-expo)]"
                          style={{ width: `${(w.runs / maxRuns) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </figure>

              {/* Insight */}
              <div className="relative overflow-hidden rounded-[0.875rem] border border-lime/30 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-lime)_10%,var(--color-surface)),var(--color-surface))] p-4 sm:p-5">
                <p className="eyebrow flex items-center gap-2 text-[0.6875rem] text-lime">
                  <SparkIcon size={14} /> Insight · Pulse
                </p>
                <p key={chartKey} className="chart-fade mt-2 text-[0.9375rem] leading-relaxed text-fg" aria-live="polite">
                  {data.insight}
                </p>
              </div>
            </div>
          </div>

          <p className="demo-note mt-5">Illustrative sample dataset generated locally — not real performance data.</p>
        </div>
      </div>
    </section>
  )
}
