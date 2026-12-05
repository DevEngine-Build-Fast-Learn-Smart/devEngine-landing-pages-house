import { useState } from 'react'
import { SectionHeader } from '../ui/SectionHeader.tsx'
import { AgentIcon, ChartIcon, FlowIcon, OverviewIcon } from '../ui/Icons.tsx'
import { DashTopbar } from './DashTopbar.tsx'
import { AgentsView, OverviewView, ReportsView, WorkflowsView } from './DashViews.tsx'
import { dashViews, type DashView } from './dashboardData.ts'

const icons: Record<DashView, typeof OverviewIcon> = {
  overview: OverviewIcon,
  agents: AgentIcon,
  workflows: FlowIcon,
  reports: ChartIcon,
}

/**
 * Section 04 — a working product mockup built from real components:
 * sidebar/tabs switch views, search filters lists, notifications and profile
 * popovers open, period toggles update metrics. All data is local sample data.
 */
export function DashboardShowcase() {
  const [view, setView] = useState<DashView>('overview')
  const [query, setQuery] = useState('')
  const title = dashViews.find((v) => v.id === view)!.label

  const nav = (variant: 'sidebar' | 'tabs') =>
    dashViews.map((v) => {
      const Icon = icons[v.id]
      const current = view === v.id
      return (
        <button
          key={v.id}
          type="button"
          role="tab"
          id={`dash-tab-${variant}-${v.id}`}
          aria-selected={current}
          aria-controls="dash-panel"
          tabIndex={current ? 0 : -1}
          onClick={() => setView(v.id)}
          onKeyDown={(event) => {
            const keys = variant === 'sidebar' ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']
            if (!keys.includes(event.key)) return
            event.preventDefault()
            const index = dashViews.findIndex((d) => d.id === view)
            const next = dashViews[(index + (event.key === keys[1] ? 1 : -1) + dashViews.length) % dashViews.length]
            setView(next.id)
            document.getElementById(`dash-tab-${variant}-${next.id}`)?.focus()
          }}
          className={
            variant === 'sidebar'
              ? `flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  current ? 'bg-surface-2 text-fg shadow-[inset_2px_0_0_var(--color-lime)]' : 'text-fg-2 hover:bg-surface hover:text-fg'
                }`
              : `flex flex-1 flex-col items-center gap-1 rounded-lg px-1 py-2 text-[0.6875rem] font-medium transition-colors ${
                  current ? 'bg-surface-2 text-fg' : 'text-muted'
                }`
          }
        >
          <Icon size={variant === 'sidebar' ? 17 : 16} className={current ? 'text-lime' : undefined} />
          {v.label}
        </button>
      )
    })

  return (
    <section id="platform" aria-labelledby="platform-title" className="section relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-[36rem] max-w-5xl rounded-full bg-[radial-gradient(closest-side,rgba(164,138,255,0.14),transparent)]" />
      <div className="container-wide">
        <SectionHeader
          id="platform-title"
          index="02"
          label="The intelligent workspace"
          align="center"
          title={
            <>
              One workspace where agents, workflows and <span className="text-signal">data</span> meet.
            </>
          }
          lede="Not another chat window — a command centre for the work your agents and your team do together. Try it: everything below is interactive."
        />

        <div className="dash-frame panel edge-light relative mx-auto mt-14 max-w-6xl overflow-hidden shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:mt-16" data-reveal="scale">
          {/* Window chrome */}
          <div className="flex items-center gap-3 border-b border-line bg-deep/80 px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
            </span>
            <span className="mx-auto truncate rounded-md bg-surface px-3 py-1 font-mono text-[0.6875rem] text-muted">
              NEXORA · Lumen Studio workspace — interactive demo
            </span>
          </div>

          <div className="grid md:grid-cols-[13.5rem_1fr]">
            <aside className="hidden flex-col border-r border-line bg-deep/50 p-3 md:flex">
              <div className="mb-4 flex items-center gap-2.5 rounded-lg px-2 py-2">
                <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-lime font-display text-sm font-bold text-lime-ink">L</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">Lumen Studio</span>
                  <span className="block text-[0.6875rem] text-muted">Demo workspace</span>
                </span>
              </div>
              <div role="tablist" aria-label="Dashboard views" aria-orientation="vertical" className="grid gap-1">
                {nav('sidebar')}
              </div>
              <div className="mt-auto rounded-lg border border-line p-3">
                <p className="text-xs font-semibold">Agent capacity</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full w-[62%] rounded-full bg-[linear-gradient(90deg,var(--color-lime),var(--color-violet))]" />
                </div>
                <p className="mt-1.5 font-mono text-[0.625rem] text-muted">5 of 8 agents in use</p>
              </div>
            </aside>

            <div className="min-w-0">
              <div role="tablist" aria-label="Dashboard views" className="flex gap-1 border-b border-line p-2 md:hidden">
                {nav('tabs')}
              </div>
              <DashTopbar title={title} query={query} onQuery={setQuery} />
              <div
                id="dash-panel"
                role="tabpanel"
                aria-labelledby={`dash-tab-sidebar-${view}`}
                key={view}
                className="min-h-[26rem]"
              >
                {view === 'overview' && <OverviewView query={query} />}
                {view === 'agents' && <AgentsView />}
                {view === 'workflows' && <WorkflowsView query={query} />}
                {view === 'reports' && <ReportsView />}
              </div>
            </div>
          </div>
        </div>
        <p className="demo-note mt-4 text-center">Interactive design demo · illustrative sample data · not connected to any service</p>
      </div>
    </section>
  )
}
