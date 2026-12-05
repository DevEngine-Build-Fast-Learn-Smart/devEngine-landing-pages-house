import { useState } from 'react'
import type { AgentId } from '../../data/content.ts'
import { cssVars } from '../../lib/style.ts'
import { toneColor } from '../../lib/tones.ts'
import { AgentGlyph } from '../ui/AgentGlyph.tsx'
import { CheckIcon } from '../ui/Icons.tsx'
import { Gauge, Sparkline, UsageBars } from './Charts.tsx'
import {
  dashAgents,
  dashWorkflows,
  metrics,
  operations,
  reports,
  usage,
  type OperationStatus,
  type Period,
} from './dashboardData.ts'

const statusStyle: Record<OperationStatus, { label: string; cls: string }> = {
  done: { label: 'Done', cls: 'bg-lime/12 text-lime' },
  review: { label: 'Needs review', cls: 'bg-violet/15 text-violet' },
  running: { label: 'Running', cls: 'bg-blue/15 text-blue' },
}

const matches = (query: string, ...fields: string[]) =>
  !query.trim() || fields.some((f) => f.toLowerCase().includes(query.trim().toLowerCase()))

function Empty({ query }: { query: string }) {
  return <p className="px-4 py-6 text-center text-sm text-muted">No results for “{query}”.</p>
}

export function OverviewView({ query }: { query: string }) {
  const [period, setPeriod] = useState<Period>('today')
  const rows = operations.filter((op) => matches(query, op.title, op.agent))

  return (
    <div className="grid gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Good afternoon — here is your workspace at a glance. <span className="demo-note">(sample data)</span>
        </p>
        <div className="segmented" role="group" aria-label="Period">
          {(['today', 'week'] as const).map((p) => (
            <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}>
              {p === 'today' ? 'Today' : 'This week'}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics[period].map((m, i) => (
          <li key={`${period}-${m.label}`} className="dash-item panel-flat p-3.5 sm:p-4" style={cssVars({ '--i': i })}>
            <p className="text-[0.75rem] leading-tight text-muted">{m.label}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
              <span className="num text-[1.6rem] leading-none font-semibold sm:text-3xl">{m.value}</span>
              <span className="font-mono text-[0.6875rem] text-lime">{m.delta}</span>
            </p>
            <div className="mt-3">
              <Sparkline values={m.spark} color={i % 2 ? 'var(--color-violet)' : 'var(--color-lime)'} />
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
        <div className="panel-flat p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-semibold">Tasks processed</p>
            <p className="font-mono text-[0.6875rem] text-muted">{period === 'today' ? 'per hour' : 'per day'}</p>
          </div>
          <div className="mt-4">
            <UsageBars data={usage[period]} unit="tasks" />
          </div>
        </div>
        <div className="panel-flat flex items-center gap-4 p-4">
          <Gauge value={period === 'today' ? 94 : 92} label="efficiency" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">Workflow health</p>
            <ul className="mt-2 grid gap-1.5 text-[0.8125rem] text-fg-2">
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-lime" /> 46 healthy
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-violet" /> 2 awaiting approval
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-line-strong" /> 0 failing
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="panel-flat overflow-hidden">
        <p className="border-b border-line px-4 py-3 text-sm font-semibold">Recent operations</p>
        {rows.length === 0 ? (
          <Empty query={query} />
        ) : (
          <ul className="divide-y divide-line">
            {rows.map((op) => (
              <li key={op.id} className="flex items-center gap-3 px-4 py-2.5 text-[0.8125rem]">
                <span className="min-w-0 flex-1 truncate text-fg">{op.title}</span>
                <span className="hidden w-14 text-muted sm:block">{op.agent}</span>
                <span className="flex w-24 shrink-0 justify-end">
                  <span className={`rounded-full px-2 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap ${statusStyle[op.status].cls}`}>
                    {statusStyle[op.status].label}
                  </span>
                </span>
                <span className="hidden w-14 text-right font-mono text-[0.6875rem] text-muted md:block">{op.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export function AgentsView() {
  const [paused, setPaused] = useState<string[]>([])
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
      {dashAgents.map((a, i) => {
        const isPaused = paused.includes(a.name)
        return (
          <article key={a.name} className="dash-item panel-flat p-4" style={cssVars({ '--i': i })}>
            <div className="flex items-start gap-3">
              <AgentGlyph id={a.name.toLowerCase() as AgentId} tone={a.tone} size={36} />
              <div className="min-w-0 flex-1">
                <h4 className="font-display font-semibold">{a.name}</h4>
                <p className="text-xs text-muted">{a.role} intelligence</p>
              </div>
              <button
                type="button"
                onClick={() => setPaused((p) => (isPaused ? p.filter((n) => n !== a.name) : [...p, a.name]))}
                className="rounded-lg border border-line px-2.5 py-1.5 text-xs text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                {isPaused ? 'Resume' : 'Pause'}
                <span className="sr-only"> {a.name}</span>
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2" style={{ color: isPaused ? 'var(--color-muted)' : toneColor[a.tone] }}>
                <span className={`status-dot ${isPaused ? '' : 'is-live'}`} aria-hidden="true" />
                {isPaused ? 'Paused' : a.state}
              </span>
              <span className="font-mono text-muted">{isPaused ? 0 : a.load}% load</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-deep" aria-hidden="true">
              <div
                className="h-full rounded-full transition-[width] duration-700 ease-[var(--ease-out-expo)]"
                style={{ width: `${isPaused ? 0 : a.load}%`, background: toneColor[a.tone] }}
              />
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function WorkflowsView({ query }: { query: string }) {
  const [active, setActive] = useState(() => Object.fromEntries(dashWorkflows.map((w) => [w.name, w.active])))
  const rows = dashWorkflows.filter((w) => matches(query, w.name))
  return (
    <div className="p-4 sm:p-5">
      <div className="panel-flat overflow-hidden">
        <div className="hidden grid-cols-[1fr_5rem_5rem_4rem_3.5rem] gap-3 border-b border-line px-4 py-2.5 font-mono text-[0.6875rem] text-muted uppercase sm:grid">
          <span>Workflow</span>
          <span className="text-right">Runs</span>
          <span className="text-right">Success</span>
          <span className="text-right">Steps</span>
          <span className="text-right">On</span>
        </div>
        {rows.length === 0 ? (
          <Empty query={query} />
        ) : (
          <ul className="divide-y divide-line">
            {rows.map((w, i) => {
              const on = active[w.name]
              return (
                <li
                  key={w.name}
                  className="dash-item grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-3 text-[0.8125rem] sm:grid-cols-[1fr_5rem_5rem_4rem_3.5rem]"
                  style={cssVars({ '--i': i })}
                >
                  <span className="font-medium text-fg">{w.name}</span>
                  <span className="col-start-1 row-start-2 font-mono text-[0.6875rem] text-muted sm:col-auto sm:row-auto sm:text-right sm:text-[0.8125rem] sm:text-fg-2">
                    <span className="sm:hidden">{w.runs} runs · {w.success}% success</span>
                    <span className="hidden sm:inline">{w.runs}</span>
                  </span>
                  <span className="hidden text-right text-fg-2 sm:block">{w.success}%</span>
                  <span className="hidden text-right text-fg-2 sm:block">{w.steps}</span>
                  <span className="col-start-2 row-span-2 row-start-1 flex justify-end sm:col-auto sm:row-auto">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={`${w.name} active`}
                      onClick={() => setActive((s) => ({ ...s, [w.name]: !on }))}
                      className={`relative h-6 w-10 rounded-full transition-colors ${on ? 'bg-lime' : 'bg-line-strong'}`}
                    >
                      <span className={`absolute top-1 size-4 rounded-full bg-midnight transition-[left] duration-300 ${on ? 'left-5' : 'left-1'}`} />
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <p className="demo-note mt-3">Toggles change this demo only.</p>
    </div>
  )
}

export function ReportsView() {
  const [subscribed, setSubscribed] = useState<string[]>([reports[0].name])
  return (
    <div className="grid gap-3 p-4 sm:p-5 lg:grid-cols-2">
      {reports.map((r, i) => {
        const on = subscribed.includes(r.name)
        return (
          <article key={r.name} className="dash-item panel-flat flex flex-col p-4" style={cssVars({ '--i': i })}>
            <p className="font-mono text-[0.6875rem] text-muted uppercase">{r.format}</p>
            <h4 className="mt-1.5 font-display font-semibold">{r.name}</h4>
            <p className="mt-1 text-xs text-muted">
              Owner: {r.owner} · Updates {r.updated}
            </p>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setSubscribed((s) => (on ? s.filter((n) => n !== r.name) : [...s, r.name]))}
              className={`mt-4 inline-flex w-fit items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                on ? 'bg-lime/12 text-lime' : 'border border-line text-fg-2 hover:text-fg'
              }`}
            >
              {on && <CheckIcon size={14} />}
              {on ? 'Following' : 'Follow report'}
            </button>
          </article>
        )
      })}
    </div>
  )
}
