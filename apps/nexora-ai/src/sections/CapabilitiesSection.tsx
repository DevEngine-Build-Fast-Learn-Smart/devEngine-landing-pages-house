import type { ReactNode } from 'react'
import { AgentGlyph } from '../components/ui/AgentGlyph.tsx'
import { ConnectIcon, DocIcon, SearchIcon, UsersIcon } from '../components/ui/Icons.tsx'
import { SectionHeader } from '../components/ui/SectionHeader.tsx'
import { capabilities, type CapabilityId } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

/* ---- Mini product visuals (pure SVG/HTML, decorative) ---------------------- */

function OrchestrationVisual() {
  const nodes = [
    { id: 'atlas', tone: 'blue', x: 18, y: 22 },
    { id: 'nova', tone: 'violet', x: 82, y: 22 },
    { id: 'orbit', tone: 'lime', x: 82, y: 78 },
    { id: 'pulse', tone: 'white', x: 18, y: 78 },
  ] as const
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[4/3] w-full max-w-md">
      <svg viewBox="0 0 100 75" className="absolute inset-0 size-full">
        {nodes.map((n) => (
          <g key={n.id}>
            <line x1="50" y1="37.5" x2={n.x} y2={n.y * 0.75} stroke="var(--color-line-strong)" strokeWidth="0.4" />
            <line x1="50" y1="37.5" x2={n.x} y2={n.y * 0.75} stroke="var(--color-lime)" strokeWidth="0.6" strokeDasharray="2 4" className="flow-line" />
          </g>
        ))}
        <path d="M18 16.5 Q50 4 82 16.5" fill="none" stroke="var(--color-violet)" strokeWidth="0.4" strokeDasharray="1 2" opacity="0.7" />
      </svg>
      <div className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-lime/50 bg-deep shadow-[0_0_50px_-12px_var(--color-lime)]">
        <span className="eyebrow text-[0.5625rem] text-lime">Goal</span>
      </div>
      {nodes.map((n) => (
        <div key={n.id} className="absolute flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-line-strong bg-surface" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <AgentGlyph id={n.id} tone={n.tone} size={28} />
        </div>
      ))}
    </div>
  )
}

function AutomationVisual() {
  const steps = ['Trigger', 'Decide', 'Act', 'Approve']
  return (
    <div aria-hidden="true" className="flex items-center gap-1.5 overflow-hidden">
      {steps.map((s, i) => (
        <div key={s} className="flex flex-1 items-center gap-1.5">
          <span className={`flex-1 rounded-lg border px-2 py-2 text-center font-mono text-[0.6875rem] ${i === 3 ? 'border-lime/50 text-lime' : 'border-line-strong text-fg-2'}`}>{s}</span>
          {i < steps.length - 1 && <span className="relative h-px w-3 shrink-0 overflow-hidden bg-line-strong sm:w-5"><span className="pulse-run absolute inset-y-0 w-2 bg-lime" /></span>}
        </div>
      ))}
    </div>
  )
}

function ResearchVisual() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-line bg-void/60 p-3.5">
      <div className="flex items-center gap-2 text-xs text-fg-2">
        <DocIcon size={15} className="text-blue" /> Brief · Logistics market
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="h-1.5 w-full rounded bg-line" />
        <div className="h-1.5 w-11/12 rounded bg-blue/40" />
        <div className="h-1.5 w-4/5 rounded bg-line" />
        <div className="h-1.5 w-2/3 rounded bg-line" />
      </div>
      <div className="mt-3 flex gap-1.5 font-mono text-[0.625rem]">
        {['[1]', '[2]', '[3]'].map((c) => (
          <span key={c} className="rounded border border-blue/40 px-1.5 py-0.5 text-blue">{c}</span>
        ))}
      </div>
    </div>
  )
}

function AnalyticsVisual() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 80" className="h-20 w-full">
      <defs>
        <linearGradient id="cap-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-violet)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--color-violet)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 62 C25 58 35 40 60 44 S100 26 125 30 S170 12 200 14 L200 80 L0 80 Z" fill="url(#cap-area)" />
      <path d="M0 62 C25 58 35 40 60 44 S100 26 125 30 S170 12 200 14" fill="none" stroke="var(--color-violet)" strokeWidth="2" pathLength={1} className="draw-on-reveal" />
      <circle cx="200" cy="14" r="3.5" fill="var(--color-lime)" />
    </svg>
  )
}

function KnowledgeVisual() {
  return (
    <div aria-hidden="true" className="space-y-2">
      <div className="flex items-center gap-2 rounded-lg border border-line-strong bg-void/60 px-3 py-2 text-xs text-fg-2">
        <SearchIcon size={14} className="text-lime" /> pricing decisions this year<span className="caret ml-0.5 h-3.5 w-px bg-lime" />
      </div>
      {['Q3 pricing review — decision log', 'Enterprise tier proposal', 'Customer interviews: willingness to pay'].map((r, i) => (
        <div key={r} className="flex items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-xs text-fg-2" style={{ opacity: 1 - i * 0.22 }}>
          <span className="truncate">{r}</span>
          <span className="font-mono text-[0.625rem] text-muted">{['Docs', 'Notes', 'Research'][i]}</span>
        </div>
      ))}
    </div>
  )
}

function CollaborationVisual() {
  return (
    <div aria-hidden="true" className="flex items-end justify-between gap-4">
      <div className="flex -space-x-2">
        {['#a48aff', '#7a9cff', '#c7ff4d', '#f5f7fa'].map((c, i) => (
          <span key={c} className="size-9 rounded-full border-2 border-surface" style={{ background: `linear-gradient(135deg, ${c}, #1b2230)`, zIndex: 4 - i }} />
        ))}
      </div>
      <div className="max-w-[13rem] rounded-xl rounded-br-sm border border-line-strong bg-surface-2 px-3 py-2 text-xs text-fg-2">
        Looks good — approve the reply and send. <span className="ml-1 rounded bg-lime/15 px-1 font-mono text-[0.625rem] text-lime">✓ approved</span>
      </div>
    </div>
  )
}

const visuals: Record<CapabilityId, ReactNode> = {
  orchestration: <OrchestrationVisual />,
  automation: <AutomationVisual />,
  research: <ResearchVisual />,
  analytics: <AnalyticsVisual />,
  knowledge: <KnowledgeVisual />,
  collaboration: <CollaborationVisual />,
}

const layout: Record<CapabilityId, string> = {
  orchestration: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
  automation: 'md:col-span-2 lg:col-span-2',
  research: '',
  analytics: '',
  knowledge: 'lg:col-span-2',
  collaboration: 'lg:col-span-2',
}

const icons: Partial<Record<CapabilityId, ReactNode>> = {
  automation: <ConnectIcon size={16} />,
  collaboration: <UsersIcon size={16} />,
}

export function CapabilitiesSection() {
  return (
    <section aria-labelledby="capabilities-title" className="section">
      <div className="container-wide">
        <SectionHeader
          id="capabilities-title"
          index="05"
          label="Platform capabilities"
          title={
            <>
              Everything connected. <span className="text-signal">Everything more intelligent.</span>
            </>
          }
        />

        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <li
              key={cap.id}
              className={`cap-tile panel edge-light group relative flex flex-col overflow-hidden p-5 sm:p-6 ${layout[cap.id]}`}
              data-reveal
              style={cssVars({ '--reveal-delay': i % 3 })}
            >
              <div aria-hidden="true" className="cap-glow pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className={`relative ${cap.id === 'orchestration' ? 'flex-1 py-4 lg:py-8' : 'mb-6'}`}>{visuals[cap.id]}</div>
              <div className={`relative ${cap.id === 'orchestration' ? '' : 'mt-auto'}`}>
                <p className="eyebrow flex items-center gap-2 text-[0.6875rem] text-muted">
                  <span className="text-lime">{icons[cap.id] ?? `0${i + 1}`}</span>
                </p>
                <h3 className={`mt-2 ${cap.id === 'orchestration' ? 'display-md' : 'display-sm'}`}>{cap.title}</h3>
                <p className="mt-2 text-sm text-fg-2">{cap.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
