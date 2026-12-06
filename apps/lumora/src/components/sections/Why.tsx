import { categories } from '../../data/categories.ts'
import { principles, type PrincipleId } from '../../data/site.ts'
import { cssVars } from '../../lib/style.ts'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'

/** Small product previews built from the same components the page uses. */
function Preview({ id }: { id: PrincipleId }) {
  switch (id) {
    case 'structured':
      return (
        <ol className="space-y-1.5 text-xs">
          {['Foundations', 'User research', 'Interface design'].map((m, i) => (
            <li key={m} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-line">
              <span className={`grid size-5 place-items-center rounded-full text-[0.625rem] font-semibold ${i < 2 ? 'bg-success-ink text-white' : 'bg-cobalt text-white'}`}>{i < 2 ? '✓' : 3}</span>
              <span className="font-medium">Module {i + 1} · {m}</span>
            </li>
          ))}
        </ol>
      )
    case 'projects':
      return (
        <div className="flex items-end gap-2">
          {[48, 72, 60].map((h, i) => (
            <span key={i} className="flex-1 rounded-lg bg-white ring-1 ring-line" style={{ height: h }}>
              <span className="m-2 block h-2 w-2/3 rounded bg-orange-soft" />
              <span className="mx-2 block h-1.5 w-1/2 rounded bg-line" />
            </span>
          ))}
        </div>
      )
    case 'pace':
      return (
        <div className="flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-line text-xs">
          <Icon name="clock" className="size-5 text-cobalt" />
          <div className="flex-1">
            <p className="font-semibold">12 min lesson</p>
            <p className="text-muted">Pick up where you left off</p>
          </div>
          <span className="rounded-full bg-blue-soft px-2 py-1 font-semibold text-cobalt-deep">Resume</span>
        </div>
      )
    case 'progress':
      return (
        <div className="space-y-2.5">
          {[0.62, 0.37, 0.18].map((s, i) => (
            <div key={i} className="bar !h-2 bg-white ring-1 ring-line">
              <span style={{ width: `${s * 100}%` }} />
            </div>
          ))}
        </div>
      )
    case 'discovery':
      return (
        <div>
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs text-muted ring-1 ring-line">
            <Icon name="search" className="size-3.5" /> interface design
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {categories.slice(0, 3).map((c) => (
              <span key={c.id} className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[0.6875rem] font-medium ring-1 ring-line">
                <CategoryGlyph id={c.id} className="size-3" color={c.ink} /> {c.short}
              </span>
            ))}
          </div>
        </div>
      )
    case 'accessible':
      return (
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-cobalt px-3 py-1.5 font-semibold text-white outline-2 outline-offset-2 outline-ink">Focused</span>
          <span className="rounded-lg bg-white px-2 py-1.5 font-semibold ring-1 ring-line">Aa 18px</span>
          <span className="rounded-lg bg-white px-2 py-1.5 font-semibold ring-1 ring-line">⌨ Tab</span>
        </div>
      )
  }
}

const tones = ['bg-blue-soft', 'bg-orange-soft', 'bg-violet-soft', 'bg-mint', 'bg-yellow-soft', 'bg-rose-soft']

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="marker" data-reveal>
              <span className="marker-num">13</span>
              Why LUMORA
            </p>
            <h2 id="why-title" className="h-section mt-5 lg:!text-[clamp(2.25rem,1.2rem+2.2vw,3.25rem)]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Designed around the way people learn.
            </h2>
            <p className="lead mt-5 text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
              Six principles shape every part of the experience — from how a course is organised to how a button looks when it has focus.
            </p>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {principles.map((p, i) => (
            <li key={p.id} className={`flex flex-col rounded-[1.5rem] bg-paper p-6 ring-1 ring-line ${i % 2 ? 'sm:translate-y-10' : ''}`} data-reveal style={cssVars({ '--reveal-delay': i % 2 })}>
              <div className={`rounded-2xl p-4 ${tones[i]}`} aria-hidden="true">
                <Preview id={p.id} />
              </div>
              <p className="num mt-6 font-display text-sm font-semibold text-cobalt">0{i + 1}</p>
              <h3 className="heading mt-1 text-xl">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
