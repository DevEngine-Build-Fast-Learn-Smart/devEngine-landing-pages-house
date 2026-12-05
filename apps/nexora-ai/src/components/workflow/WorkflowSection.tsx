import { useEffect, useState } from 'react'
import { agents, workflow } from '../../data/content.ts'
import { AgentGlyph } from '../ui/AgentGlyph.tsx'
import { CheckIcon, PlayIcon, ResetIcon, SparkIcon } from '../ui/Icons.tsx'
import { SectionHeader } from '../ui/SectionHeader.tsx'

type Phase = 'idle' | 'running' | 'done'

/**
 * Section 06 — runnable workflow demonstration.
 * "Run workflow" walks each node through pending → running → done with animated
 * connectors; any node can be inspected. Purely a frontend simulation.
 */
export function WorkflowSection() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [step, setStep] = useState(0) // number of completed nodes
  const [selected, setSelected] = useState(workflow[0].id)
  const node = workflow.find((n) => n.id === selected)!
  const total = workflow.reduce((sum, n) => sum + n.durationMs, 0)

  useEffect(() => {
    if (phase !== 'running') return
    if (step >= workflow.length) {
      queueMicrotask(() => setPhase('done'))
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setStep((s) => s + 1), reduced ? 80 : workflow[step].durationMs)
    return () => window.clearTimeout(timer)
  }, [phase, step])

  const start = () => {
    setStep(0)
    setPhase('running')
  }
  const reset = () => {
    setStep(0)
    setPhase('idle')
  }

  const statusOf = (index: number) =>
    phase === 'idle' ? 'pending' : index < step ? 'done' : index === step && phase === 'running' ? 'running' : 'pending'

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="section relative overflow-hidden border-y border-line bg-deep/50">
      <div aria-hidden="true" className="grid-texture absolute inset-0 opacity-70" />
      <div className="container-wide relative">
        <SectionHeader
          id="workflow-title"
          index="04"
          label="Workflow automation"
          align="split"
          title={
            <>
              From repetitive tasks to <span className="text-signal">intelligent workflows.</span>
            </>
          }
          lede="Watch a new customer inquiry travel from first message to weekly report — researched, qualified, recorded and answered by agents, with a person approving the reply."
        />

        {/* Controls */}
        <div className="mt-12 flex flex-wrap items-center gap-3 sm:mt-16" data-reveal>
          <button type="button" onClick={start} disabled={phase === 'running'} className="btn btn-primary disabled:opacity-70">
            {phase === 'done' ? <ResetIcon size={16} /> : <PlayIcon size={15} />}
            {phase === 'running' ? 'Running workflow…' : phase === 'done' ? 'Run again' : 'Run workflow'}
          </button>
          {phase !== 'idle' && (
            <button type="button" onClick={reset} className="btn btn-secondary btn-sm">
              Reset
            </button>
          )}
          <p className="flex items-center gap-2 text-sm text-fg-2" aria-live="polite">
            <span className={`status-dot ${phase === 'running' ? 'is-live text-lime' : phase === 'done' ? 'text-lime' : 'text-muted'}`} aria-hidden="true" />
            {phase === 'idle' && 'Ready · 6 steps'}
            {phase === 'running' && `Step ${Math.min(step + 1, workflow.length)} of ${workflow.length}: ${workflow[Math.min(step, workflow.length - 1)].title}`}
            {phase === 'done' && `Completed 6 steps in ${(total / 1000).toFixed(1)}s — reply awaiting approval`}
          </p>
          <span className="demo-note sm:ml-auto">Simulated demo · no data leaves your browser</span>
        </div>

        {/* Nodes: vertical rail on small screens, horizontal pipeline from lg */}
        <ol className="workflow relative mt-8 grid gap-3 lg:grid-cols-6 lg:gap-4" aria-label="Workflow steps">
          {workflow.map((n, index) => {
            const status = statusOf(index)
            const isSelected = n.id === selected
            const agent = n.agent ? agents.find((a) => a.id === n.agent) : undefined
            return (
              <li key={n.id} className="relative pl-10 lg:pt-10 lg:pl-0" data-status={status}>
                {/* Connector to the next node */}
                {index < workflow.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="wf-connector"
                    data-filled={phase !== 'idle' && index < step}
                    data-flowing={phase === 'running' && index === step - 1}
                  />
                )}
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`wf-marker absolute top-5 left-2 flex size-6 items-center justify-center rounded-full border text-[0.625rem] lg:top-1 lg:left-1/2 lg:-translate-x-1/2 ${
                    status === 'done'
                      ? 'border-lime bg-lime text-lime-ink'
                      : status === 'running'
                        ? 'border-lime bg-deep text-lime'
                        : 'border-line-strong bg-deep text-muted'
                  }`}
                >
                  {status === 'done' ? <CheckIcon size={12} strokeWidth={2.4} /> : <span className="font-mono">{index + 1}</span>}
                </span>

                <button
                  type="button"
                  onClick={() => setSelected(n.id)}
                  aria-pressed={isSelected}
                  aria-controls="workflow-detail"
                  className={`wf-card flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
                    isSelected ? 'border-lime/60 bg-surface-2' : 'border-line bg-surface/80 hover:border-line-strong'
                  } ${status === 'running' ? 'shadow-[0_0_0_1px_var(--color-lime),0_0_40px_-12px_var(--color-lime)]' : ''}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-[0.625rem] text-muted">{n.kind}</span>
                    {agent ? <AgentGlyph id={agent.id} tone={agent.tone} size={22} /> : <SparkIcon size={16} className="text-lime" />}
                  </span>
                  <span className="mt-3 block font-display text-[0.9375rem] leading-snug font-semibold">{n.title}</span>
                  <span className="mt-auto pt-3 text-xs text-muted">
                    {status === 'done' ? 'Done' : status === 'running' ? 'Running…' : 'Pending'}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* Inspector */}
        <div id="workflow-detail" className="panel edge-light mt-6 grid gap-6 p-5 sm:p-7 md:grid-cols-[1.3fr_1fr]" aria-live="polite">
          <div key={node.id} className="agent-swap">
            <p className="eyebrow text-lime">Step inspector · {node.kind}</p>
            <h3 className="display-sm mt-2">{node.title}</h3>
            <p className="mt-3 max-w-xl text-fg-2">{node.detail}</p>
          </div>
          <dl className="grid gap-3 self-start rounded-xl border border-line bg-void/60 p-4 font-mono text-[0.8125rem]">
            <div className="grid grid-cols-[4.5rem_1fr] gap-3">
              <dt className="text-muted">Input</dt>
              <dd className="text-fg-2">{node.input}</dd>
            </div>
            <div className="grid grid-cols-[4.5rem_1fr] gap-3">
              <dt className="text-muted">Output</dt>
              <dd className="text-fg-2">{node.output}</dd>
            </div>
            <div className="grid grid-cols-[4.5rem_1fr] gap-3">
              <dt className="text-muted">Time</dt>
              <dd className="text-fg-2">≈ {(node.durationMs / 1000).toFixed(1)}s (simulated)</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
