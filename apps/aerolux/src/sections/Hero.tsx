import { useRef, useState, type FormEvent } from 'react'
import { destinations, type DestinationId } from '../data/destinations.ts'
import { images } from '../data/images.ts'
import { site } from '../data/site.ts'
import { useParallax } from '../hooks/useParallax.ts'
import { asset } from '../lib/asset.ts'
import { requestStay } from '../lib/actions.ts'
import { addDays, today } from '../lib/dates.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'
import { CalendarIcon, GuestsIcon, PinIcon } from '../components/ui/Icons.tsx'

const srcSet = (src: string, widths: readonly number[], ext: string) => widths.map((w) => asset(`${src}-${w}.${ext}`) + ` ${w}w`).join(', ')

/** Art-directed hero photograph: portrait crop on phones, cinematic landscape from 768px. */
function HeroPicture() {
  const d = images.hero
  const m = images.heroMobile
  return (
    <picture>
      <source media="(max-width: 767px)" type="image/avif" srcSet={srcSet(m.src, m.widths, 'avif')} sizes="100vw" />
      <source media="(max-width: 767px)" type="image/webp" srcSet={srcSet(m.src, m.widths, 'webp')} sizes="100vw" />
      <source type="image/avif" srcSet={srcSet(d.src, d.widths, 'avif')} sizes="100vw" />
      <source type="image/webp" srcSet={srcSet(d.src, d.widths, 'webp')} sizes="100vw" />
      <img
        src={asset(`${d.src}-1600.webp`)}
        width={d.width}
        height={d.height}
        alt={d.alt}
        fetchPriority="high"
        decoding="async"
        className="hero-img absolute inset-0 size-full object-cover"
        style={{ objectPosition: d.focus, filter: 'saturate(0.82) contrast(1.03)' }}
      />
    </picture>
  )
}

function PlanBar() {
  const { dispatch } = useStore()
  const [destination, setDestination] = useState<DestinationId | ''>('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [error, setError] = useState('')
  const min = today()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError('Check-out must be after check-in.')
      return
    }
    setError('')
    requestStay(dispatch, { destinationId: destination, checkIn, checkOut, adults: guests, propertyId: '' })
  }

  return (
    <form
      onSubmit={submit}
      aria-label="Plan your escape"
      className="fade-up grid gap-px bg-sand text-charcoal shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.8fr_auto]"
      style={cssVars({ '--i': 3 })}
      noValidate
    >
      <label className="flex flex-col gap-1 bg-ivory px-5 py-3">
        <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-muted">
          <PinIcon size={14} /> Destination
        </span>
        <select value={destination} onChange={(e) => setDestination(e.target.value as DestinationId | '')} className="w-full bg-transparent py-1 text-[0.9375rem] focus:outline-none">
          <option value="">Anywhere in the collection</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}, {d.country}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 bg-ivory px-5 py-3">
        <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-muted">
          <CalendarIcon size={14} /> Check-in
        </span>
        <input
          type="date"
          min={min}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value)
            if (e.target.value && (!checkOut || checkOut <= e.target.value)) setCheckOut(addDays(e.target.value, 3))
          }}
          className="w-full bg-transparent py-1 text-[0.9375rem] focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 bg-ivory px-5 py-3">
        <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-muted">
          <CalendarIcon size={14} /> Check-out
        </span>
        <input
          type="date"
          min={checkIn ? addDays(checkIn, 1) : addDays(min, 1)}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'planbar-error' : undefined}
          className="w-full bg-transparent py-1 text-[0.9375rem] focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 bg-ivory px-5 py-3">
        <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-muted">
          <GuestsIcon size={14} /> Guests
        </span>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full bg-transparent py-1 text-[0.9375rem] focus:outline-none">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'adult' : 'adults'}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-ocean min-h-16 md:col-span-2 lg:col-span-1">
        Plan your escape <span aria-hidden="true" className="arrow">→</span>
      </button>
      {error && (
        <p id="planbar-error" role="alert" className="bg-ivory px-5 py-2 text-[0.8125rem] text-terra-ink md:col-span-2 lg:col-span-5">
          {error}
        </p>
      )}
    </form>
  )
}

export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null)
  useParallax(mediaRef, 0.12)

  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[calc(100svh-var(--announce-h,0px))] flex-col overflow-hidden bg-ocean text-ivory">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={mediaRef} className="absolute -inset-y-[6%] inset-x-0">
          <HeroPicture />
        </div>
        {/* Contrast scrims: top for the header, lower-left for the headline. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,25,29,0.82)_0%,rgba(10,25,29,0.35)_45%,rgba(10,25,29,0.15)_70%,rgba(10,25,29,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_85%,rgba(10,25,29,0.55),transparent_60%)]" />
      </div>

      <div className="wrap-wide flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+3rem)] pb-8 short:pt-[calc(var(--header-h)+1rem)] md:pb-10">
        <p className="fade-up eyebrow flex items-center gap-3 text-pearl" style={cssVars({ '--i': 0 })}>
          <span aria-hidden="true" className="h-px w-10 bg-gold-soft" />
          Luxury travel &amp; hospitality · Collection {site.edition}
        </p>
        <h1 id="hero-title" className="display d-hero mt-5 max-w-[14ch]">
          <span className="rise">
            <span style={cssVars({ '--i': 0 })}>Find your</span>
          </span>
          <span className="rise">
            <span style={cssVars({ '--i': 1 })} className="italic-accent">
              extraordinary.
            </span>
          </span>
        </h1>
        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="fade-up lede max-w-xl text-pearl md:col-span-6" style={cssVars({ '--i': 1 })}>
            Discover exceptional places, unforgettable experiences, and stays designed around the art of getting away.
          </p>
          <div className="fade-up flex flex-wrap gap-3 md:col-span-6 md:justify-end" style={cssVars({ '--i': 2 })}>
            <a href="#destinations" onClick={go('destinations')} className="btn btn-ivory">
              Discover destinations <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href="#stays" onClick={go('stays')} className="btn btn-line-light">
              Explore stays
            </a>
          </div>
        </div>

        <div className="mt-10 hidden md:block short:hidden">
          <PlanBar />
        </div>

        <div className="mt-6 flex items-end justify-between gap-6 border-t border-ivory/20 pt-4">
          <p className="coord text-pearl">
            <span className="text-ivory">Azure Cay</span> · The Maldives · <span className="text-mist">Conceptual property</span>
          </p>
          <a href="#introduction" onClick={go('introduction')} className="scroll-cue coord hidden items-center gap-3 text-pearl sm:flex">
            Scroll
            <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-ivory/25 after:absolute after:inset-0 after:bg-ivory" />
          </a>
        </div>
      </div>
    </section>
  )
}
