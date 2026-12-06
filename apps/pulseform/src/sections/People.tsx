import { useState } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, ChatIcon } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { classes } from '../data/classes.ts'
import { coaches, type CoachId } from '../data/coaches.ts'
import { images } from '../data/images.ts'
import { programById } from '../data/programs.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/* ==========================================================================
   09 — Coaches: a roster you scan by name, with one large profile at a time
   ========================================================================== */
export function Coaches() {
  const { dispatch } = useStore()
  const [active, setActive] = useState<CoachId>('alex')
  const coach = coaches.find((c) => c.id === active) ?? coaches[0]
  const count = classes.filter((c) => c.coachId === coach.id).length
  return (
    <section id="coaches" aria-labelledby="coaches-title" className="section bg-charcoal">
      <div className="wrap">
        <Heading
          id="coaches-title"
          eyebrow="Meet the coaches"
          title="Good coaching changes the experience."
          intro="Four fictional coach profiles show how PULSEFORM pairs each program with a distinct coaching style. Portraits are illustrative stock photography."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div role="group" aria-label="Choose a coach" className="lg:col-span-5">
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:block lg:space-y-0 lg:divide-y lg:divide-line lg:overflow-visible lg:border-y lg:border-line lg:px-0">
              {coaches.map((c) => {
                const on = c.id === active
                return (
                  <li key={c.id} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(c.id)}
                      onMouseEnter={() => setActive(c.id)}
                      className="group chip flex h-full items-center gap-3 text-left lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-5 lg:hover:bg-transparent lg:aria-pressed:bg-transparent lg:aria-pressed:text-white"
                    >
                      <span className="num hidden w-8 text-[0.8125rem] font-bold text-grey lg:inline group-aria-pressed:text-lime">{c.index}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold lg:font-display lg:text-[clamp(2rem,1.4rem+1.6vw,3rem)] lg:leading-none lg:uppercase lg:transition-transform lg:duration-300 lg:group-hover:translate-x-2 lg:group-aria-pressed:translate-x-2">
                          {c.name}
                        </span>
                        <span className="mt-1 hidden text-[0.8125rem] font-medium text-grey lg:block">{c.focus}</span>
                      </span>
                      <ArrowRight size={18} className="hidden text-lime opacity-0 transition-opacity group-aria-pressed:opacity-100 lg:block" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
          <article key={coach.id} className="swap-in grid gap-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:col-span-7" aria-labelledby="coach-name" aria-live="polite">
            <div className="frame relative aspect-[4/5]">
              <Picture image={coach.image} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 160vw" />
              <span className="absolute top-3 left-3 rounded-full bg-carbon/85 px-3 py-1 text-[0.6875rem] font-bold tracking-[0.1em] text-white uppercase">
                Fictional profile
              </span>
            </div>
            <div className="flex flex-col">
              <p className="num label accent">Coach {coach.index}</p>
              <h3 id="coach-name" className="display d-lg mt-2">
                {coach.name}
              </h3>
              <p className="mt-1 font-semibold text-white/85">{coach.focus}</p>
              <p className="mt-5 text-white/85">{coach.intro}</p>
              <h4 className="label mt-6 text-white">Coaching approach</h4>
              <p className="mt-2 text-grey">{coach.approach}</p>
              <blockquote className="mt-6 border-l-2 border-lime pl-4">
                <p className="display text-[1.6rem] leading-tight">“{coach.cue}”</p>
                <p className="mt-1 text-[0.75rem] text-grey">Illustrative coaching cue</p>
              </blockquote>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {coach.programs.map((p) => (
                  <span key={p} className="tag">
                    {programById[p].name} · {programById[p].category}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-line mt-auto self-start whitespace-normal text-left"
                onClick={() => {
                  dispatch({ type: 'schedule', program: 'all', coach: coach.id })
                  scrollToSection('schedule')
                }}
              >
                <span className="num">{count}</span> sample classes with {coach.name.split(' ')[0]} <ArrowRight size={14} className="arrow" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   10 — Studio
   ========================================================================== */
const ZONES = [
  { name: 'Strength Zone', image: images.studioStrength, copy: 'Squat stands, plates and a full dumbbell rack in natural light, laid out with room to move and learn.', span: 'lg:col-span-7 lg:row-span-2', ratio: 'aspect-[4/3] lg:aspect-auto lg:h-full' },
  { name: 'Functional Training Floor', image: images.studioFunctional, copy: 'Kettlebells, slam balls and plates within reach of open floor for circuits and carries.', span: 'lg:col-span-5', ratio: 'aspect-[16/10]' },
  { name: 'Cycling Studio', image: images.studioCycling, copy: 'Rows of studio bikes, focused lighting and sound designed around the ride.', span: 'lg:col-span-5', ratio: 'aspect-[16/10]' },
  { name: 'Movement Studio', image: images.studioMovement, copy: 'Bright and quiet, with mats and props laid out — home to FLOW.', span: 'lg:col-span-6', ratio: 'aspect-[16/10]' },
  { name: 'Recovery Space', image: images.studioRecovery, copy: 'Warm light, mats and bolsters for RESTORE and slower days.', span: 'lg:col-span-6', ratio: 'aspect-[16/10]' },
]

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section border-t border-line bg-charcoal">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading id="studio-title" eyebrow="The studio" title="Built for movement. Designed for progress." />
          <p className="max-w-sm text-grey lg:text-right" data-reveal="">
            Five connected training areas, each designed for a different way of moving. A conceptual brand showcase — not a real facility or address.
          </p>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {ZONES.map((z, i) => (
            <li key={z.name} className={`group relative overflow-hidden rounded-[var(--radius)] ${z.span} ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <div className={`frame zoom ${z.ratio}`} data-reveal="mask" style={cssVars({ '--reveal-delay': i % 3 })}>
                <Picture image={z.image} sizes={i === 0 ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw'} className={i === 0 ? 'lg:absolute lg:inset-0' : ''} />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(9_11_9/0.88)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="num label text-lime">Area 0{i + 1}</p>
                <h3 className={`display mt-1 text-white ${i === 0 ? 'd-lg' : 'd-sm'}`}>{z.name}</h3>
                <p className="mt-1.5 max-w-md text-[0.875rem] text-white/85">{z.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ==========================================================================
   13 — Personal training
   ========================================================================== */
const PT = [
  ['Personalised movement goals', 'Start with a conversation about what you want from training.'],
  ['Strength foundations', 'Build confidence with the core lifts at your own pace.'],
  ['Technique-focused sessions', 'Time and attention for the details of each movement.'],
  ['General training progression', 'A structure that evolves as your routine does.'],
  ['Trainer conversations', 'Regular check-ins about how training fits your week.'],
  ['Program exploration', 'Try formats across the studio with a coach beside you.'],
]

export function PersonalTraining() {
  const { dispatch } = useStore()
  return (
    <section id="personal-training" aria-labelledby="pt-title" className="section bg-carbon">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="relative lg:col-span-5">
          <div className="frame aspect-[4/5]" data-reveal="mask">
            <Picture image={images.personalTraining} sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
          <p aria-hidden="true" className="display absolute -right-2 -bottom-6 text-[clamp(4rem,3rem+5vw,8rem)] leading-none text-lime sm:-right-6">
            1:1
          </p>
        </div>
        <div className="lg:col-span-7">
          <Heading
            id="pt-title"
            eyebrow="Personal training"
            title="Your goals. A more personal approach."
            intro="A conceptual one-to-one coaching service for people who want more individual attention: the same studio, the same coaches, a schedule built around you."
          />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2">
            {PT.map(([title, copy], i) => (
              <li key={title} className="bg-carbon p-5" data-reveal="" style={cssVars({ '--reveal-delay': i % 2 })}>
                <p className="num label text-lime">0{i + 1}</p>
                <h3 className="mt-2 font-bold">{title}</h3>
                <p className="mt-1 text-[0.875rem] text-grey">{copy}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'consultation' } })} className="btn btn-lime group">
              <ChatIcon size={18} /> Request a consultation
            </button>
            <p className="max-w-xs text-[0.8125rem] text-grey">Illustrative service. No individual health or performance outcomes are promised.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   14 — Community
   ========================================================================== */
export function Community() {
  const values = [
    ['Every level, one room', 'Beginners and regulars train side by side, each at their own pace.'],
    ['Encouragement over comparison', 'The only benchmark is the person you were last session.'],
    ['Shared energy', 'Partner drills, team finishers and the sound of a room working together.'],
  ]
  return (
    <section id="community" aria-labelledby="community-title" className="on-light section overflow-hidden bg-neutral">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Heading id="community-title" eyebrow="Community & culture" title={<>Better when we <span className="mark">move together.</span></>} size="xl" />
            <p className="lede mt-6 max-w-xl text-charcoal/85" data-reveal="">
              Training alone builds discipline. Training together builds belonging. PULSEFORM imagines a studio where people with different
              backgrounds, bodies and goals share the same floor — and leave a little more connected than they arrived.
            </p>
            <ul className="mt-10 space-y-6">
              {values.map(([t, c], i) => (
                <li key={t} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-line-light pt-5" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
                  <span className="num display text-[2rem] leading-none text-lime-ink">0{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-slate">{c}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.8125rem] text-slate">An editorial community philosophy — no member testimonials or statistics are presented.</p>
          </div>
          <div className="grid grid-cols-6 gap-3 lg:col-span-6 lg:gap-4">
            <div className="frame col-span-6 aspect-[16/10]" data-reveal="mask">
              <Picture image={images.community1} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div className="frame col-span-4 col-start-3 aspect-[4/3] sm:col-span-4" data-reveal="mask" style={cssVars({ '--reveal-delay': 2 })}>
              <Picture image={images.community2} sizes="(min-width: 1024px) 30vw, 66vw" />
            </div>
            <p className="display col-span-2 col-start-1 row-start-2 self-end text-[clamp(1.4rem,1rem+1.4vw,2.2rem)] leading-[0.95]">
              Show up <span className="text-lime-ink">for each other.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   15 — Recovery: softer, warmer, quieter type
   ========================================================================== */
export function Recovery() {
  const { dispatch } = useStore()
  const items = ['Guided stretching', 'Mobility sessions', 'Gentle movement', 'Recovery-oriented classes', 'Rest & consistency']
  return (
    <section id="recovery" aria-labelledby="recovery-title" className="on-warm section bg-stone">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 lg:col-start-1">
          <p className="eyebrow plain" data-reveal="">
            Recovery & wellness
          </p>
          <h2 id="recovery-title" className="mt-4 font-display text-[clamp(2.2rem,1.5rem+2.8vw,4rem)] leading-[0.98] font-medium" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
            Strength includes the space to recover.
          </h2>
          <p className="lede mt-6 text-warm-muted" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
            Progress is not only made in the hardest sessions. Slower days — stretching, mobility, breathing and rest — help keep training
            sustainable and enjoyable over time.
          </p>
          <ul className="mt-8 grid gap-0 border-t border-warm-ink/15">
            {items.map((item) => (
              <li key={item} className="flex items-center justify-between border-b border-warm-ink/15 py-3 text-[1.0625rem]">
                {item}
                <span aria-hidden="true" className="size-2 rounded-full bg-warm-ink/25" />
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-line-dark mt-8"
            onClick={() => {
              dispatch({ type: 'schedule', program: 'restore' })
              scrollToSection('schedule')
            }}
          >
            View RESTORE sessions
          </button>
          <p className="mt-5 text-[0.8125rem] text-warm-muted">
            Recovery sessions are general fitness classes, not medical treatment or rehabilitation, and are not a guaranteed way to prevent injury.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="frame aspect-[4/5] rounded-[2rem] bg-[#ddd5c8] sm:aspect-[5/4] lg:aspect-[4/5]" data-reveal="fade">
            <Picture image={images.recovery} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  )
}
