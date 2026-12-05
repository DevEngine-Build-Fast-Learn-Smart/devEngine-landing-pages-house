import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { agents, type AgentId } from '../../data/content.ts'
import { cssVars } from '../../lib/style.ts'
import { toneColor } from '../../lib/tones.ts'
import { AgentGlyph } from '../ui/AgentGlyph.tsx'
import { CheckIcon, PlayIcon, ResetIcon } from '../ui/Icons.tsx'
import { SectionHeader } from '../ui/SectionHeader.tsx'

/** Position of each agent around the constellation core (percent of the square). */
const orbitPositions: Record<AgentId, { x: number; y: number }> = {
  atlas: { x: 22, y: 24 },
  nova: { x: 78, y: 20 },
  orbit: { x: 82, y: 74 },
  pulse: { x: 20, y: 78 },
}

/**
 * Section 05 — agent selector as a constellation (desktop) / segmented list (mobile),
 * with a detail console that can run a clearly-labelled simulated task.
 */
export function AgentsSection() {
  const [selected, setSelected] = useState<AgentId>('atlas')
  const [run, setRun] = useState<{ agent: AgentId; step: number } | null>(null)
  const tabs = useRef<Partial<Record<AgentId, HTMLButtonElement | null>>>({})
  const agent = agents.find((a) => a.id === selected)!
  const color = toneColor[agent.tone]
  const running = run?.agent === selected && run.step < agent.log.length
  const finished = run?.agent === selected && run.step >= agent.log.length

  // Advance the simulated log one line at a time.
  useEffect(() => {
    if (!run) return
    const current = agents.find((a) => a.id === run.agent)!
    if (run.step >= current.log.length) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setRun({ ...run, step: run.step + 1 }), reduced ? 60 : 650)
    return () => window.clearTimeout(timer)
  }, [run])

  const choose = (id: AgentId) => {
    setSelected(id)
    if (run && run.agent !== id) setRun(null)
  }

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0
    if (!delta) return
    event.preventDefault()
    const next = agents[(index + delta + agents.length) % agents.length]
    choose(next.id)
    tabs.current[next.id]?.focus()
  }

  return (
    <section id="agents" aria-labelledby="agents-title" className="section relative">
      <div className="container-wide">
        <SectionHeader
          id="agents-title"
          index="03"
          label="AI agents"
          align="split"
          title={
            <>
              Meet your new <span className="text-signal">intelligent workforce.</span>
            </>
          }
          lede="Four specialised agents, each with a clear role and boundaries. They hand work to each other — and to you — exactly when they should."
        />

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Selector */}
          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Agents" className="relative">
              {/* Constellation (≥ lg) */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
                <svg viewBox="0 0 100 100" className="size-full" preserveAspectRatio="none">
                  <circle cx="50" cy="50" r="30" fill="none" stroke="var(--color-line)" strokeWidth="0.3" />
                  <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-line)" strokeWidth="0.3" strokeDasharray="1 1.5" />
                  {agents.map((a) => (
                    <line
                      key={a.id}
                      x1="50"
                      y1="50"
                      x2={orbitPositions[a.id].x}
                      y2={orbitPositions[a.id].y}
                      stroke={a.id === selected ? toneColor[a.tone] : 'var(--color-line-strong)'}
                      strokeWidth={a.id === selected ? 0.5 : 0.3}
                      className="transition-[stroke] duration-500"
                    />
                  ))}
                </svg>
                <div className="absolute top-1/2 left-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-deep shadow-[0_0_60px_-10px_var(--glow)]" style={cssVars({ '--glow': color })}>
                  <span className="eyebrow text-[0.625rem] text-fg-2">NEXORA</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 lg:block lg:aspect-square">
                {agents.map((a, index) => {
                  const isSelected = a.id === selected
                  return (
                    <button
                      key={a.id}
                      ref={(el) => {
                        tabs.current[a.id] = el
                      }}
                      type="button"
                      role="tab"
                      id={`agent-tab-${a.id}`}
                      aria-selected={isSelected}
                      aria-controls="agent-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => choose(a.id)}
                      onKeyDown={(event) => onKey(event, index)}
                      className={`agent-node group flex items-center gap-3 rounded-2xl border p-3 text-left transition-[border-color,background-color,transform] duration-300 lg:absolute lg:w-44 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:flex-col lg:p-4 lg:text-center ${
                        isSelected ? 'border-line-strong bg-surface-2' : 'border-line bg-surface/60 hover:border-line-strong'
                      }`}
                      style={{ left: `${orbitPositions[a.id].x}%`, top: `${orbitPositions[a.id].y}%` }}
                    >
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-deep transition-transform duration-500 lg:size-14 ${isSelected ? 'scale-105' : 'group-hover:scale-105'}`}
                        style={isSelected ? { boxShadow: `0 0 0 1px ${toneColor[a.tone]}, 0 0 28px -6px ${toneColor[a.tone]}` } : undefined}
                      >
                        <AgentGlyph id={a.id} tone={a.tone} size={30} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display font-semibold">{a.name}</span>
                        <span className="block truncate text-xs text-muted">
                          <span className="lg:hidden">{a.role.replace(' Intelligence', '')}</span>
                          <span className="hidden lg:inline">{a.role}</span>
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Detail console */}
          <div
            id="agent-panel"
            role="tabpanel"
            aria-labelledby={`agent-tab-${agent.id}`}
            className="panel edge-light relative overflow-hidden p-5 sm:p-8 lg:col-span-7"
            data-reveal
          >
            <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full opacity-25 blur-3xl transition-colors duration-700" style={{ background: color }} />

            <div key={agent.id} className="agent-swap relative">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <AgentGlyph id={agent.id} tone={agent.tone} size={52} />
                  <div>
                    <p className="eyebrow text-muted">
                      {agent.number} · {agent.role}
                    </p>
                    <h3 className="display-md mt-1">{agent.name}</h3>
                  </div>
                </div>
                <p className="chip" style={{ color }}>
                  <span className={`status-dot ${running ? 'is-live' : ''}`} aria-hidden="true" />
                  <span className="text-fg-2">{running ? 'Working on sample task' : finished ? 'Task complete' : agent.status}</span>
                </p>
              </div>

              <p className="lede mt-5 max-w-xl">{agent.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {agent.capabilities.map((c) => (
                  <li key={c} className="chip">
                    {c}
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl border border-line bg-void/70 p-4 font-mono text-[0.8125rem]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                  <p className="min-w-0 text-fg-2">
                    <span className="text-muted">task › </span>
                    {agent.sampleTask}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRun({ agent: agent.id, step: 0 })}
                    disabled={running}
                    className="btn btn-sm shrink-0 bg-surface-2 font-sans text-fg ring-1 ring-line-strong hover:bg-surface disabled:opacity-60"
                  >
                    {finished ? <ResetIcon size={15} /> : <PlayIcon size={14} />}
                    {running ? 'Running…' : finished ? 'Run again' : 'Run sample task'}
                  </button>
                </div>
                <ol className="mt-3 grid min-h-[9.5rem] gap-1.5" aria-live="polite">
                  {!run || run.agent !== agent.id ? (
                    <li className="text-muted">Press “Run sample task” to watch {agent.name} work through a simulated task.</li>
                  ) : (
                    agent.log.slice(0, run.step).map((line, i) => (
                      <li key={line} className="log-line flex gap-3">
                        <span className="text-muted">{String(i + 1).padStart(2, '0')}</span>
                        <span className={i === agent.log.length - 1 ? 'text-lime' : 'text-fg-2'}>{line}</span>
                        {i < run.step - 1 || finished ? <CheckIcon size={14} className="mt-0.5 ml-auto shrink-0 text-lime" /> : null}
                      </li>
                    ))
                  )}
                </ol>
                <p className="demo-note mt-3 border-t border-line pt-3">Simulated in your browser — no AI service is called.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
