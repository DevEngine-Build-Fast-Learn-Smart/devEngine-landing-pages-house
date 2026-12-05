import type { MouseEvent } from 'react'
import { site } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { ArrowRight } from '../ui/Icons.tsx'
import { NeuralOrb } from './NeuralOrb.tsx'

export function HeroSection() {
  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Atmosphere: fine grid, two light sources, and a horizon line. */}
      <div aria-hidden="true" className="grid-texture absolute inset-0 -z-20" />
      <div aria-hidden="true" className="absolute top-[-18rem] left-1/2 -z-10 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(164,138,255,0.18),transparent)]" />
      <div aria-hidden="true" className="absolute right-[-10rem] bottom-[-14rem] -z-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(199,255,77,0.08),transparent)]" />

      <div className="container-wide grid min-h-[100svh] items-center gap-8 pt-[calc(var(--nav-height)+2rem)] pb-14 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <p className="hero-in chip w-fit" style={cssVars({ '--i': 0 })}>
            <span className="status-dot is-live text-lime" aria-hidden="true" />
            <span className="eyebrow text-[0.6875rem] text-fg-2">Agent orchestration · concept preview</span>
          </p>

          <h1 id="hero-title" className="display-xl hero-in mt-6" style={cssVars({ '--i': 1 })}>
            Your intelligence.
            <br />
            <span className="text-signal">Amplified.</span>
          </h1>

          <p className="lede hero-in mt-6 max-w-xl" style={cssVars({ '--i': 2 })}>
            Meet the intelligent workspace that connects AI agents, automates your workflows, and turns complex
            operations into effortless progress.
          </p>

          <div className="hero-in mt-9 flex flex-col gap-3 xs:flex-row" style={cssVars({ '--i': 3 })}>
            <a href="#platform" onClick={(event) => go(event, 'platform')} className="btn btn-primary">
              Explore the Platform <ArrowRight className="btn-arrow" />
            </a>
            <a href="#how-it-works" onClick={(event) => go(event, 'how-it-works')} className="btn btn-secondary">
              See How It Works
            </a>
          </div>

          <dl className="hero-in mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6" style={cssVars({ '--i': 4 })}>
            {[
              ['4', 'specialised agents'],
              ['6-step', 'workflow demo'],
              ['1', 'unified workspace'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="num block text-2xl font-semibold text-fg">{value}</span>
                  <span className="mt-1 block text-[0.8125rem] leading-snug text-muted">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Signature visual — decorative; headline above never waits for it. */}
        <div className="relative lg:col-span-6 lg:-mr-[6vw] xl:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none">
            <NeuralOrb />
            <div aria-hidden="true" className="hero-in absolute top-[12%] left-[2%] hidden sm:block" style={cssVars({ '--i': 5 })}>
              <div className="panel-flat flex items-center gap-2.5 px-3 py-2 text-[0.8125rem] shadow-2xl shadow-black/40">
                <span className="status-dot is-live text-lime" />
                <span className="text-fg-2">Orbit routed 9 requests</span>
              </div>
            </div>
            <div aria-hidden="true" className="hero-in absolute right-[4%] bottom-[14%] hidden sm:block" style={cssVars({ '--i': 6 })}>
              <div className="panel-flat px-3.5 py-2.5 shadow-2xl shadow-black/40">
                <p className="eyebrow text-[0.625rem] text-muted">Insight · Pulse</p>
                <p className="mt-0.5 text-[0.8125rem] text-fg">Support volume ↓ 12% w/w</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#ecosystem"
        onClick={(event) => go(event, 'ecosystem')}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-fg lg:flex"
      >
        <span className="eyebrow text-[0.625rem]">Scroll</span>
        <span aria-hidden="true" className="flex h-9 w-5 justify-center rounded-full border border-line-strong pt-1.5">
          <span className="scroll-wheel h-1.5 w-1 rounded-full bg-lime" />
        </span>
        <span className="sr-only">to the ecosystem introduction</span>
      </a>
      <span className="sr-only">{site.supporting}</span>
    </section>
  )
}
