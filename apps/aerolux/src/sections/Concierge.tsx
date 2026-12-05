import { useMemo, useState } from 'react'
import { Contours } from '../components/ui/Brand.tsx'
import { MinusIcon, PlusIcon } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { destinationById, type Environment } from '../data/destinations.ts'
import { images } from '../data/images.ts'
import { styleLabels, type TravelStyle } from '../data/properties.ts'
import { formatPrice, recommend, type Duration, type EscapeType, type Preferences } from '../lib/catalog.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const ESCAPES: { id: EscapeType; label: string }[] = [
  { id: 'island', label: 'Private island' },
  { id: 'coastal', label: 'By the sea' },
  { id: 'retreat', label: 'Wellness retreat' },
  { id: 'cultural', label: 'Boutique & cultural' },
  { id: 'alpine', label: 'Mountain lodge' },
]
const ENVIRONMENTS: { id: Environment; label: string }[] = [
  { id: 'ocean', label: 'Ocean' },
  { id: 'coast', label: 'Coastline' },
  { id: 'jungle', label: 'Jungle' },
  { id: 'desert', label: 'Desert' },
  { id: 'garden', label: 'Gardens' },
  { id: 'mountain', label: 'Mountains' },
]
const DURATIONS: { id: Duration; label: string }[] = [
  { id: 'short', label: 'A long weekend' },
  { id: 'week', label: 'About a week' },
  { id: 'long', label: 'Two weeks or more' },
]
const initial: Preferences = { escape: null, environment: null, style: null, guests: 2, duration: null }

function ChoiceGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: { id: T; label: string }[]
  value: T | null
  onChange: (v: T | null) => void
}) {
  return (
    <fieldset>
      <legend className="eyebrow text-gold-soft">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const pressed = value === o.id
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => onChange(pressed ? null : o.id)}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-[0.8125rem] transition-colors ${
                pressed ? 'border-ivory bg-ivory text-ocean' : 'border-ivory/30 text-pearl hover:border-ivory'
              }`}
            >
              {o.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Concierge() {
  const { dispatch } = useStore()
  const [prefs, setPrefs] = useState<Preferences>(initial)
  const set = (patch: Partial<Preferences>) => setPrefs((p) => ({ ...p, ...patch }))
  const chosen = [prefs.escape, prefs.environment, prefs.style, prefs.duration].filter(Boolean).length
  const results = useMemo(() => recommend(prefs), [prefs])
  const styles = (Object.keys(styleLabels) as TravelStyle[]).map((id) => ({ id, label: styleLabels[id] }))
  const resultKey = JSON.stringify(prefs)

  return (
    <section id="curated" aria-labelledby="curated-title" className="section on-dark relative overflow-hidden bg-teal text-ivory">
      <Contours className="pointer-events-none absolute -top-40 -right-56 size-[52rem] text-gold-soft/15" seed={7} />
      <div className="wrap relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-soft" data-reveal>
              <span>06</span>
              <span>A journey, personally curated</span>
            </p>
            <h2 id="curated-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Every journey begins <span className="italic-accent">with a feeling.</span>
            </h2>
          </div>
          <p className="max-w-md text-mist md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Tell us how you would like to feel, and we will suggest places from the collection that suit it.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="grid content-start gap-8 lg:col-span-5">
            <ChoiceGroup legend="Type of escape" options={ESCAPES} value={prefs.escape} onChange={(v) => set({ escape: v })} />
            <ChoiceGroup legend="Landscape" options={ENVIRONMENTS} value={prefs.environment} onChange={(v) => set({ environment: v })} />
            <ChoiceGroup legend="Travel style" options={styles} value={prefs.style} onChange={(v) => set({ style: v })} />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <fieldset>
                <legend className="eyebrow text-gold-soft">Guests</legend>
                <div className="mt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => set({ guests: Math.max(1, prefs.guests - 1) })}
                    disabled={prefs.guests <= 1}
                    className="flex size-10 items-center justify-center rounded-full border border-ivory/40 disabled:opacity-40"
                    aria-label="Fewer guests"
                  >
                    <MinusIcon size={16} />
                  </button>
                  <output className="display w-20 text-center text-[1.4rem]" aria-live="polite">
                    {prefs.guests} {prefs.guests === 1 ? 'guest' : 'guests'}
                  </output>
                  <button
                    type="button"
                    onClick={() => set({ guests: Math.min(4, prefs.guests + 1) })}
                    disabled={prefs.guests >= 4}
                    className="flex size-10 items-center justify-center rounded-full border border-ivory/40 disabled:opacity-40"
                    aria-label="More guests"
                  >
                    <PlusIcon size={16} />
                  </button>
                </div>
                <p className="meta mt-2 text-mist">Up to 4 per villa in this collection.</p>
              </fieldset>
              <ChoiceGroup legend="Duration" options={DURATIONS} value={prefs.duration} onChange={(v) => set({ duration: v })} />
            </div>
            <button type="button" className="action justify-self-start text-ivory disabled:opacity-40" disabled={chosen === 0 && prefs.guests === 2} onClick={() => setPrefs(initial)}>
              Reset selections <span aria-hidden="true">↺</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ivory/20 pb-3">
              <h3 className="eyebrow text-pearl" aria-live="polite">
                {chosen === 0 ? 'Suggested to begin with' : `An illustrative selection · ${chosen} ${chosen === 1 ? 'preference' : 'preferences'}`}
              </h3>
              <p className="meta text-mist">Matched from local sample data — not personalised advice or AI.</p>
            </div>
            <ol key={resultKey} className="mt-6 grid gap-5">
              {results.map((r, i) => {
                const d = destinationById(r.property.destinationId)
                return (
                  <li key={r.property.id} className="swap-in" style={cssVars({ '--i': i })}>
                    <article className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ivory/15 pb-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <div className="media grade aspect-[4/5] sm:aspect-[4/3]">
                        <Picture image={images[r.property.images[0].key]} alt="" sizes="11rem" />
                      </div>
                      <div className="min-w-0">
                        <p className="coord text-gold-soft">
                          {String(i + 1).padStart(2, '0')} · {d?.name}
                        </p>
                        <h4 className="display mt-1 text-[1.35rem] leading-tight sm:text-[1.6rem]">{r.property.name}</h4>
                        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                          {r.reasons.map((reason) => (
                            <li key={reason} className="meta text-mist">
                              {reason}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                          <span className="meta text-pearl">From {formatPrice(r.property.priceFrom)} / night · illustrative</span>
                          <button type="button" className="action text-ivory" onClick={() => dispatch({ type: 'open-property', id: r.property.id })}>
                            View stay <span aria-hidden="true" className="arrow">→</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
