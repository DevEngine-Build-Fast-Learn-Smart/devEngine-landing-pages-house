import { projects } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

const INDEX = [
  { k: 'Index', v: `No. ${site.edition}` },
  { k: 'Practice', v: 'Independent creative studio' },
  { k: 'Disciplines', v: 'Brand · Digital · Direction · Motion' },
]

/** Circular type badge — the studio tagline set on a path, slowly rotating (static under reduced motion). */
function TaglineSeal({ className = 'size-28 md:size-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <path id="seal-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
      </defs>
      <g className="spin-slow origin-center [transform-box:fill-box]">
        <text fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="currentColor">
          <textPath href="#seal-path" textLength="286" lengthAdjust="spacing">
            IDEAS · MADE · UNMISTAKABLE ·
          </textPath>
        </text>
      </g>
      <rect x="50" y="50" width="20" height="20" fill="#304cff" />
    </svg>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col pt-(--nav-height)">
      {/* Index bar — the editorial header of every MONOGRAPH page */}
      <div className="wrap">
        <div className="fade-in flex flex-wrap justify-between gap-x-8 gap-y-1 border-b border-ink py-3" style={cssVars({ '--i': 0 })}>
          <dl className="contents">
            {INDEX.map((item, i) => (
              <div key={item.k} className={`flex gap-2 ${i === 2 ? 'hidden lg:flex' : i === 1 ? 'hidden sm:flex' : ''}`}>
                <dt className="label text-muted">{item.k}</dt>
                <dd className="label">{item.v}</dd>
              </div>
            ))}
          </dl>
          <p className="label">{site.tagline}</p>
        </div>
      </div>

      <div className="wrap flex flex-1 flex-col justify-center py-10 short:py-6 md:py-14">
        <div className="mb-8 flex justify-end short:hidden lg:hidden">
          <TaglineSeal className="size-20 sm:size-24" />
        </div>
        <h1 id="hero-title" className="display-mega">
          <span className="line-in">
            <span style={cssVars({ '--i': 0 })}>We make</span>
          </span>
          <span className="line-in">
            <span style={cssVars({ '--i': 1 })}>
              <span className="flex items-center gap-[0.18em]">
                <span className="serif text-[1.08em] leading-[0.9] text-cobalt lowercase">ideas</span>
                <span aria-hidden="true" className="hidden h-[0.06em] flex-1 bg-ink sm:block" />
                <span aria-hidden="true" className="mono hidden self-center text-[0.75rem] tracking-normal normal-case sm:block">
                  ( Fig. 01 )
                </span>
              </span>
            </span>
          </span>
          <span className="line-in">
            <span style={cssVars({ '--i': 2 })}>
              <span className="wordmark-in inline-block">Visible.</span>
            </span>
          </span>
        </h1>
      </div>

      <div className="wrap pb-8">
        <div className="grid items-end gap-8 border-t border-ink pt-6 md:grid-cols-12">
          <div className="fade-in md:col-span-6 lg:col-span-5" style={cssVars({ '--i': 2 })}>
            <p className="lede max-w-md">
              {site.statement} <span className="serif text-[1.15em] text-ink-2">{site.tagline}</span>
            </p>
          </div>
          <div className="fade-in flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-5" style={cssVars({ '--i': 3 })}>
            <a href="#work" onClick={go('work')} className="btn btn-ink" data-cursor="Archive">
              View selected work{' '}
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </a>
            <a href="#contact" onClick={go('contact')} className="btn btn-line" data-cursor="Inquire">
              Start a project{' '}
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </a>
          </div>
          <div className="fade-in hidden justify-end lg:col-span-2 lg:flex" style={cssVars({ '--i': 4 })}>
            <TaglineSeal />
          </div>
        </div>
      </div>

      {/* Running index of the archive */}
      <div className="marquee overflow-hidden border-y border-ink bg-ink py-2.5 text-paper" aria-hidden="true">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {[...projects, ...projects].map((p, i) => (
                <span key={`${p.id}-${i}`} className="label flex items-center gap-6 pr-6">
                  <span className="text-dim">{p.number}</span>
                  {p.title}
                  <span className="text-dim">{p.status}</span>
                  <span className="inline-block size-1.5 bg-cobalt-soft" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
