import { useRef, useState, type KeyboardEvent } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowLeft, ArrowRight, CupIcon, GlassIcon, Lozenge } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { journey } from '../data/dishes.ts'
import { images } from '../data/images.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[max(40rem,100svh)] flex-col overflow-hidden bg-wine">
      <div className="absolute inset-0 -z-10">
        <Picture
          image={images.hero}
          mobile={images.heroMobile}
          sizes="100vw"
          priority
          alt=""
          className="hero-image size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(25_23_22/0.55)_0%,rgb(25_23_22/0.2)_22%,rgb(40_19_24/0.78)_44%,rgb(40_19_24/0.96)_70%)] md:bg-[linear-gradient(90deg,rgb(40_19_24/0.92)_0%,rgb(40_19_24/0.6)_42%,rgb(25_23_22/0.05)_75%),linear-gradient(0deg,rgb(40_19_24/0.75),transparent_40%)]" />
      </div>

      <div className="wrap mt-auto pt-[calc(var(--announce-h)+var(--header-h)+3rem)] pb-14 sm:pb-20 lg:pb-24">
        <p className="eyebrow enter" style={cssVars({ '--i': 0 })}>
          Contemporary fine dining · A concept
        </p>
        <h1 id="hero-title" className="display d-hero mt-6 max-w-[12ch] enter" style={cssVars({ '--i': 1 })}>
          An Experience <em className="text-gold">Beyond</em> the Plate.
        </h1>
        <p className="lede mt-7 max-w-xl text-ivory/85 enter" style={cssVars({ '--i': 2 })}>
          A contemporary expression of season, artistry, and the pleasure of dining.
        </p>
        <div className="mt-9 flex flex-wrap gap-3 enter" style={cssVars({ '--i': 3 })}>
          <a href="#menu" onClick={go('menu')} className="btn btn-ivory">
            Explore the Menu <ArrowRight className="arrow" />
          </a>
          <a href="#reservation" onClick={go('reservation')} className="btn btn-line-light">
            Reserve an Experience
          </a>
        </div>

        <div className="mt-14 hidden items-end justify-between gap-8 border-t border-line-dark pt-6 text-[0.8125rem] text-mist md:flex enter" style={cssVars({ '--i': 4 })}>
          <p className="max-w-sm">An evening composed in eight courses — from the garden, to the shore, to the hearth.</p>
          <ul className="flex gap-8">
            {['Seasonal', 'Considered', 'Unhurried'].map((w) => (
              <li key={w} className="flex items-center gap-2">
                <Lozenge size={6} className="text-copper" /> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section grain relative overflow-hidden">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-5">
          <Heading
            id="philosophy-title"
            eyebrow="Our Philosophy"
            title={
              <>
                Great dining begins long <em>before</em> the first bite.
              </>
            }
          />
          <div className="mt-8 max-w-xl space-y-5 text-[1.0625rem]" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
            <p>
              At SAVORÉ, every plate is the final sentence of a longer story — one that begins with the season, passes through patient
              preparation and ends in a moment shared at the table.
            </p>
            <p className="muted">
              We believe in ingredients chosen at their peak, techniques that serve flavour rather than spectacle, and hospitality that feels
              personal rather than performed. The result is not simply a meal, but an evening that lingers.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
            {[
              ['Season', 'Led by what is ripe'],
              ['Artistry', 'Precise, never fussy'],
              ['Pleasure', 'Warm and generous'],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="display text-[1.35rem] sm:text-[1.6rem]">{t}</dt>
                <dd className="muted mt-1 text-[0.8125rem] leading-snug">{d}</dd>
              </div>
            ))}
          </dl>
          <a href="#ingredients" onClick={go('ingredients')} className="text-link mt-8" data-reveal="" style={cssVars({ '--reveal-delay': 4 })}>
            <span>Explore the Philosophy</span> <ArrowRight />
          </a>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
          <div className="frame arch mx-auto aspect-[4/5] w-[min(100%,30rem)] lg:mr-0 lg:ml-auto" data-reveal="mask">
            <Picture image={images.philosophy} sizes="(min-width: 1024px) 30rem, 90vw" />
          </div>
          <div className="frame absolute bottom-[-2rem] left-0 hidden aspect-square w-[38%] max-w-[13rem] border-[6px] border-ivory shadow-[0_30px_60px_-30px_rgb(40_19_24/0.5)] sm:block lg:left-[2%]" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
            <Picture image={images.ingSpice} sizes="13rem" alt="" />
          </div>
          <p className="mono absolute top-6 right-0 hidden origin-top-right translate-x-full -rotate-90 text-[0.6875rem] tracking-[0.3em] text-copper-ink uppercase xl:block">
            Season · Artistry · Pleasure
          </p>
        </div>
      </div>
    </section>
  )
}

export function TastingJourney() {
  const { dispatch } = useStore()
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const course = journey[index]
  const total = journey.length
  const pad = (n: number) => String(n).padStart(2, '0')

  const select = (next: number, focus = false) => {
    const i = (next + total) % total
    setIndex(i)
    if (focus) tabs.current[i]?.focus()
  }
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: total - 1 }
    if (e.key in map) {
      e.preventDefault()
      select(map[e.key], true)
    }
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className="section on-dark relative overflow-hidden bg-wine">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -left-[20vw] size-[60vw] max-w-[56rem] -translate-y-1/2 rounded-full border border-copper/15" />
      <div className="wrap relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading
            id="journey-title"
            eyebrow="The SAVORÉ Journey"
            title={
              <>
                A sequence of moments. <em className="text-gold">A story of flavor.</em>
              </>
            }
          />
          <p className="demo-note shrink-0" data-reveal="">
            <Lozenge size={6} /> Conceptual · Illustrative
          </p>
        </div>

        <div role="tablist" aria-label="Courses of the tasting journey" className="no-scrollbar mt-12 -mx-(--gutter) flex gap-1 overflow-x-auto px-(--gutter) lg:mx-0 lg:grid lg:grid-cols-8 lg:overflow-visible lg:px-0">
          {journey.map((c, i) => (
            <button
              key={c.number}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`course-tab-${i}`}
              aria-selected={i === index}
              aria-controls="course-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={onKey}
              className="group relative min-w-[8.5rem] shrink-0 border-t border-line-dark pt-4 pb-2 text-left transition-colors aria-selected:border-gold lg:min-w-0"
            >
              <span className="mono block text-[0.75rem] text-mist group-aria-selected:text-gold">{c.number}</span>
              <span className="mt-1 block text-[0.8125rem] leading-snug text-mist transition-colors group-hover:text-ivory group-aria-selected:text-ivory">
                {c.moment}
              </span>
            </button>
          ))}
        </div>

        <div id="course-panel" role="tabpanel" aria-labelledby={`course-tab-${index}`} className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-[min(100%,34rem)]">
              <div aria-hidden="true" className="absolute inset-0 rounded-full border border-gold/30" />
              <div className="frame dark absolute inset-[5%] rounded-full!">
                <Picture key={course.number} image={course.image} sizes="(min-width: 1024px) 32rem, 88vw" className="swap-in" />
              </div>
              <p className="mono absolute right-[4%] bottom-[6%] grid size-20 place-items-center rounded-full bg-ivory text-[0.8125rem] text-wine sm:size-24" aria-hidden="true">
                {course.number}/{pad(total)}
              </p>
            </div>
          </div>
          <div key={course.number} className="swap-in lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <p className="mono text-[0.8125rem] text-gold" aria-live="polite">
              Course {course.number} / {pad(total)} · {course.moment}
            </p>
            <h3 className="display d-md mt-4 text-[clamp(2rem,1.3rem+2.4vw,3.25rem)]">{course.name}</h3>
            <p className="lede mt-5 text-ivory/85">{course.description}</p>
            <dl className="mt-8 grid gap-5 border-t border-line-dark pt-6 sm:grid-cols-3">
              <div>
                <dt className="eyebrow plain flex min-h-4 items-center text-[0.625rem]">Key ingredient</dt>
                <dd className="mt-2 text-[0.9375rem]">{course.ingredient}</dd>
              </div>
              <div>
                <dt className="eyebrow plain flex min-h-4 items-center gap-1.5 text-[0.625rem]">
                  <GlassIcon size={14} /> Cellar
                </dt>
                <dd className="mt-2 text-[0.9375rem]">{course.pairing.cellar}</dd>
              </div>
              <div>
                <dt className="eyebrow plain flex min-h-4 items-center gap-1.5 text-[0.625rem]">
                  <CupIcon size={14} /> Garden (0%)
                </dt>
                <dd className="mt-2 text-[0.9375rem]">{course.pairing.garden}</dd>
              </div>
            </dl>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => select(index - 1)} className="grid size-12 place-items-center rounded-full border border-line-dark transition-colors hover:border-ivory" aria-label="Previous course">
                <ArrowLeft />
              </button>
              <button type="button" onClick={() => select(index + 1)} className="grid size-12 place-items-center rounded-full border border-line-dark transition-colors hover:border-ivory" aria-label="Next course">
                <ArrowRight />
              </button>
              <button type="button" onClick={() => dispatch({ type: 'dish', id: course.dishId })} className="text-link ml-2" aria-haspopup="dialog">
                <span>View dish details</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
