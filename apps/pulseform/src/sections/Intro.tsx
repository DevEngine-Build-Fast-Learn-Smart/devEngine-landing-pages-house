import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ClockIcon, LevelMeter } from '../components/ui/Icons.tsx'
import { Heading } from '../components/ui/Heading.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { classes, dayById, endTime, featured } from '../data/classes.ts'
import { coachById, coaches } from '../data/coaches.ts'
import { images } from '../data/images.ts'
import { programById, programs, type Program, type ProgramId, type ProgramTone } from '../data/programs.ts'
import { go, scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/* ==========================================================================
   03 — Hero
   ========================================================================== */
export function Hero() {
  const meta = [
    ['06', 'training programs'],
    [String(classes.length), 'sample sessions a week'],
    ['40–55', 'minute sessions'],
  ]
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-carbon">
      <div className="hero-image absolute inset-0 -z-10">
        <Picture
          image={images.hero}
          mobile={images.heroMobile}
          sizes="100vw"
          priority
          className="h-full w-full object-cover md:-scale-x-100"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(9_11_9/0.55)_0%,rgb(9_11_9/0.2)_30%,rgb(9_11_9/0.82)_70%,rgb(9_11_9/0.96)_100%)] md:bg-[linear-gradient(90deg,rgb(9_11_9/0.92)_0%,rgb(9_11_9/0.65)_42%,rgb(9_11_9/0.05)_75%),linear-gradient(0deg,rgb(9_11_9/0.85)_0%,transparent_40%)]" />
      </div>

      <div className="wrap flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+var(--announce-h)+2rem)] pb-8 sm:pb-12">
        <p className="eyebrow enter" style={cssVars({ '--i': 0 })}>
          Boutique training studio — a concept
        </p>
        <h1 id="hero-title" className="display d-hero mt-5 max-w-[11ch] text-white">
          <span className="hero-line" style={cssVars({ '--i': 0 })}>
            Find your
          </span>
          <span className="hero-line" style={cssVars({ '--i': 1 })}>
            Stronger<span className="text-lime">.</span>
          </span>
        </h1>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="lede enter max-w-md text-white/90" style={cssVars({ '--i': 1 })}>
              Training built around movement, intention, and the power of showing up.
            </p>
            <div className="enter mt-7 flex flex-wrap gap-3" style={cssVars({ '--i': 2 })}>
              <a href="#schedule" onClick={go('schedule')} className="btn btn-lime group">
                Explore Classes <ArrowRight className="arrow" />
              </a>
              <a href="#first-visit" onClick={go('first-visit')} className="btn btn-line">
                Start Your First Session
              </a>
            </div>
          </div>
          <dl className="enter flex gap-6 border-t border-white/20 pt-5 sm:gap-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8" style={cssVars({ '--i': 3 })}>
            {meta.map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="display num block text-[clamp(1.9rem,1.4rem+1.8vw,2.9rem)] text-lime">{value}</span>
                  <span className="mt-1 block max-w-[9rem] text-[0.75rem] leading-snug text-white/75">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <a
          href="#manifesto"
          onClick={go('manifesto')}
          className="enter mt-10 hidden items-center gap-4 self-start text-[0.6875rem] font-bold tracking-[0.18em] text-white/70 uppercase hover:text-white md:inline-flex"
          style={cssVars({ '--i': 4 })}
        >
          <span className="scroll-cue" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}

/* ==========================================================================
   04 — Manifesto
   ========================================================================== */
export function Manifesto() {
  const labels = ['Show up', 'Move with intention', 'Keep building']
  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="on-light section bg-neutral">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow" data-reveal="">
            The PULSEFORM manifesto
          </p>
          <h2 id="manifesto-title" className="display d-xl mt-5" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
            Strength is built <span className="mark">one session</span> at a time.
          </h2>
          <p className="lede mt-8 max-w-2xl text-charcoal/85" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
            We believe progress begins with showing up. Every movement, every session, and every small commitment becomes part of a stronger
            relationship with yourself. PULSEFORM brings movement, guidance, and community together in a space designed for you to keep moving
            forward.
          </p>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line-light bg-line-light sm:grid-cols-3" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
            {labels.map((label, i) => (
              <li key={label} className="bg-neutral p-5">
                <span className="num label text-lime-ink">0{i + 1}</span>
                <p className="display mt-2 text-[1.6rem] leading-none">{label}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative lg:col-span-5">
          <div className="frame aspect-[4/5] lg:h-full lg:aspect-auto lg:min-h-[34rem]" data-reveal="mask">
            <Picture image={images.manifesto} sizes="(min-width: 1024px) 38vw, 100vw" className="lg:absolute lg:inset-0" />
          </div>
          <p className="absolute bottom-4 left-4 rounded-full bg-carbon px-4 py-2 text-[0.75rem] font-bold tracking-[0.08em] text-white uppercase">
            “Strength is not a destination. It is a process.”
          </p>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   05 — Training system
   ========================================================================== */
const PATTERN: Record<ProgramId, string> = {
  form: 'pat-form',
  drive: 'pat-drive',
  base: 'pat-base',
  ride: 'pat-ride',
  flow: 'pat-flow',
  restore: 'pat-restore',
}

/** Tile surfaces per tone (text colours chosen for contrast on each ground). */
const TONE: Record<ProgramTone, { tile: string; muted: string; pattern: string; light: boolean }> = {
  carbon: { tile: 'bg-carbon text-white', muted: 'text-white/75', pattern: 'text-white/[0.07]', light: false },
  lime: { tile: 'bg-lime text-carbon', muted: 'text-carbon/80', pattern: 'text-carbon/[0.12]', light: true },
  graphite: { tile: 'bg-graphite text-white', muted: 'text-white/75', pattern: 'text-white/[0.08]', light: false },
  night: { tile: 'bg-carbon text-white', muted: 'text-white/75', pattern: 'text-lime/[0.18]', light: false },
  light: { tile: 'bg-neutral text-charcoal', muted: 'text-slate', pattern: 'text-charcoal/[0.12]', light: true },
  warm: { tile: 'bg-stone text-warm-ink', muted: 'text-warm-muted', pattern: 'text-warm-ink/[0.1]', light: true },
}

const TILE_LAYOUT: Record<ProgramId, string> = {
  form: 'lg:col-span-7 lg:row-span-2 min-h-[26rem] lg:min-h-[36rem]',
  drive: 'lg:col-span-5 min-h-[17rem]',
  base: 'lg:col-span-5 min-h-[17rem]',
  ride: 'lg:col-span-4 min-h-[22rem]',
  flow: 'lg:col-span-4 min-h-[22rem]',
  restore: 'lg:col-span-4 min-h-[22rem]',
}

function ProgramTile({ program, onSelect }: { program: Program; onSelect: (id: ProgramId) => void }) {
  const tone = TONE[program.tone]
  const photoFull = program.id === 'form' || program.id === 'ride'
  return (
    <article
      className={`group relative isolate flex flex-col overflow-hidden rounded-[var(--radius)] ${tone.tile} ${TILE_LAYOUT[program.id]}`}
      data-reveal=""
      aria-labelledby={`tile-${program.id}`}
    >
      {photoFull ? (
        <div className="zoom absolute inset-0 -z-10">
          <Picture image={program.image} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(9_11_9/0.15)_20%,rgb(9_11_9/0.9)_100%)]" />
        </div>
      ) : (
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${PATTERN[program.id]} ${tone.pattern}`} />
      )}

      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <span className={`num label ${photoFull ? 'text-lime' : ''}`}>
          P/{program.index} — {program.category}
        </span>
        <span className={`num inline-flex items-center gap-1.5 text-[0.8125rem] font-bold ${tone.muted}`}>
          <ClockIcon size={14} /> {program.duration} min
        </span>
      </div>

      {!photoFull && (
        <div className={`mx-5 mb-auto sm:mx-6 ${program.id === 'drive' ? 'hidden' : 'block'}`}>
          <div className="frame zoom aspect-[16/9] max-w-[22rem]">
            <Picture image={program.image} sizes="(min-width: 1024px) 24rem, 90vw" />
          </div>
        </div>
      )}
      {program.id === 'drive' && (
        <p aria-hidden="true" className="display num mx-5 mb-auto text-[clamp(5rem,4rem+5vw,9rem)] leading-[0.8] font-extrabold sm:mx-6">
          45<span className="text-[0.35em]">min</span>
        </p>
      )}

      <div className="mt-auto p-5 pt-6 sm:p-6">
        <h3 id={`tile-${program.id}`} className={`display ${program.id === 'form' ? 'd-xl' : 'd-lg'}`}>
          {program.name}
        </h3>
        <p className={`mt-2 max-w-sm text-[0.9375rem] ${photoFull ? 'text-white/85' : tone.muted}`}>{program.hook}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <LevelMeter level={program.level} className={`text-[0.8125rem] font-semibold ${tone.light ? 'on-light' : ''}`} />
          <button
            type="button"
            onClick={() => onSelect(program.id)}
            data-program-tile={program.id}
            className={`btn btn-sm group/btn ${program.tone === 'lime' ? 'btn-dark' : tone.light ? 'btn-dark' : 'btn-lime'}`}
          >
            View Program <span className="sr-only">{program.name}</span> <ArrowRight size={14} className="arrow" />
          </button>
        </div>
      </div>
    </article>
  )
}

function ProgramDetail({ program, onSelect, onBack }: { program: Program; onSelect: (id: ProgramId) => void; onBack: () => void }) {
  const { dispatch } = useStore()
  const entries = classes.filter((c) => c.programId === program.id)
  const programCoaches = coaches.filter((c) => c.programs.includes(program.id))
  const openSchedule = () => {
    dispatch({ type: 'schedule', program: program.id })
    scrollToSection('schedule')
  }
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3 sm:p-4">
        <button type="button" onClick={onBack} className="btn btn-sm btn-line">
          <ArrowLeft size={14} /> All programs
        </button>
        <div role="group" aria-label="Switch program" className="no-scrollbar -mx-1 flex max-w-full gap-1.5 overflow-x-auto px-1">
          {programs.map((p) => (
            <button key={p.id} type="button" className="chip" aria-pressed={p.id === program.id} onClick={() => onSelect(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div key={program.id} className="swap-in grid lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="frame aspect-[4/3] rounded-none lg:absolute lg:inset-0 lg:aspect-auto">
            <Picture image={program.image} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-16 ${PATTERN[program.id]} text-lime/50`} />
        </div>
        <div className="p-5 sm:p-8 lg:col-span-7 lg:p-10">
          <p className="num label accent">
            Program {program.index} — {program.category}
          </p>
          <h3 id="program-detail-title" tabIndex={-1} className="display d-xl mt-3">
            {program.name}
          </h3>
          <p className="lede mt-4 max-w-2xl text-white/85">{program.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line sm:grid-cols-4">
            <div className="bg-surface p-4">
              <dt className="label muted">Duration</dt>
              <dd className="display num mt-1 text-[1.8rem] text-lime">{program.duration} min</dd>
            </div>
            <div className="bg-surface p-4">
              <dt className="label muted">Level</dt>
              <dd className="mt-2 text-[0.9375rem] font-semibold">
                <LevelMeter level={program.level} />
              </dd>
            </div>
            <div className="col-span-2 bg-surface p-4">
              <dt className="label muted">Training focus</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {program.focus.map((f) => (
                  <span key={f} className="tag">
                    {f}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-[0.875rem] text-grey">{program.levelNote}</p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="label text-white">What to expect</h4>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-white/85">
                {program.expect.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-lime" />
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.875rem] text-grey">
                Coached by {programCoaches.map((c) => c.name).join(' & ')} <span className="text-white/60">(fictional profiles)</span>
              </p>
            </div>
            <div>
              <h4 className="label text-white">On the sample schedule</h4>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {entries.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'detail', detail: { kind: 'class', id: c.id } })}
                      className="group flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left text-[0.9375rem] hover:text-lime"
                    >
                      <span>
                        <span className="num font-bold">
                          {dayById[c.day].short} {c.start}
                        </span>
                        <span className="text-grey"> — {c.name}</span>
                      </span>
                      <ArrowRight size={14} className="arrow shrink-0 text-grey group-hover:text-lime" />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={openSchedule} className="btn btn-lime mt-5 w-full sm:w-auto">
                See {program.name} in the schedule <ArrowRight className="arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TrainingSystem() {
  const [selected, setSelected] = useState<ProgramId | null>(null)
  const lastTile = useRef<ProgramId | null>(null)
  const select = (id: ProgramId) => {
    lastTile.current = id
    setSelected(id)
    requestAnimationFrame(() => {
      document.getElementById('program-detail-title')?.focus({ preventScroll: true })
      document.getElementById('training-stage')?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior })
    })
  }
  const back = () => {
    setSelected(null)
    requestAnimationFrame(() => {
      const tile = document.querySelector<HTMLElement>(`[data-program-tile="${lastTile.current}"]`)
      tile?.focus({ preventScroll: true })
      tile?.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior })
    })
  }
  return (
    <section id="training" aria-labelledby="training-title" className="section bg-charcoal">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading
            id="training-title"
            eyebrow="The PULSEFORM training system"
            title={
              <>
                Find the way <br className="hidden sm:block" />
                you want to move.
              </>
            }
          />
          <p className="max-w-sm text-grey lg:text-right" data-reveal="">
            Six formats, one connected system: strength, conditioning, functional work, cycling, mobility and recovery. Select a program to explore
            it.
          </p>
        </div>
        <div id="training-stage" className="mt-12 scroll-mt-[calc(var(--header-h)+1rem)]" aria-live="polite">
          {selected ? (
            <ProgramDetail program={programById[selected]} onSelect={select} onBack={back} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
              {programs.map((p) => (
                <ProgramTile key={p.id} program={p} onSelect={select} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   06 — Featured sessions
   ========================================================================== */
const SPAN = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']

export function FeaturedSessions() {
  const { dispatch } = useStore()
  return (
    <section id="sessions" aria-labelledby="sessions-title" className="section border-t border-line bg-charcoal">
      <div className="wrap">
        <Heading
          id="sessions-title"
          eyebrow="Featured sessions"
          title="Every session has a purpose."
          intro="Six signature formats from the sample week. Each one is coached, scalable and built around a clear training focus."
        />
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {featured.map((s, i) => {
            const program = programById[s.programId]
            const coach = coachById[s.coachId]
            const first = classes.find((c) => c.id === s.classIds[0])
            return (
              <li key={s.id} className={`group card relative flex flex-col overflow-hidden ${SPAN[i]}`} data-reveal="" style={cssVars({ '--reveal-delay': i % 2 })}>
                <div aria-hidden="true" className={`h-14 border-b border-line ${PATTERN[s.programId]} text-lime/25 transition-colors duration-500 group-hover:text-lime/60`} />
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="tag tag-lime">{program.name}</span>
                    <span className="num display text-[2.4rem] leading-none text-[#7a8278]">0{i + 1}</span>
                  </div>
                  <h3 className="display d-md mt-4">{s.name}</h3>
                  <p className="mt-3 max-w-xl text-white/80">{s.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[0.875rem] sm:grid-cols-4">
                    <div>
                      <dt className="label muted">Duration</dt>
                      <dd className="num mt-1 font-bold">{program.duration} min</dd>
                    </div>
                    <div>
                      <dt className="label muted">Level</dt>
                      <dd className="mt-1 font-semibold">
                        <LevelMeter level={s.level} />
                      </dd>
                    </div>
                    <div>
                      <dt className="label muted">Coach</dt>
                      <dd className="mt-1 font-semibold">{coach.name}</dd>
                    </div>
                    <div>
                      <dt className="label muted">Focus</dt>
                      <dd className="mt-1 font-semibold">{s.focus}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                    {first && (
                      <p className="num text-[0.8125rem] text-grey">
                        In the sample week: {dayById[first.day].short} {first.start}–{endTime(first.start, first.duration)}
                      </p>
                    )}
                    <button type="button" className="btn btn-sm btn-line" onClick={() => dispatch({ type: 'detail', detail: { kind: 'featured', id: s.id } })}>
                      View Session <span className="sr-only">{s.name}</span>
                      <ArrowRight size={14} className="arrow" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
