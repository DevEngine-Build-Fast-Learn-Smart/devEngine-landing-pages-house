import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { amenities, label, statuses } from '../data/categories.ts'
import { developmentByProperty } from '../data/developments.ts'
import { floorPlans, internalArea, outdoorArea, type PlanId } from '../data/floorplans.ts'
import { images } from '../data/images.ts'
import { locationById } from '../data/locations.ts'
import { disclosure, formatPrice, formatRange, listingLabel, priceLabel, properties, propertyById, type Property } from '../data/properties.ts'
import { FloorPlan } from '../components/ui/FloorPlan.tsx'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowLeft, ArrowRight, CalendarIcon, CheckIcon, CloseIcon, CompareIcon, ExpandIcon, HeartIcon, PinIcon, PlanIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'

import { scrollToSection } from '../lib/scroll.ts'
import { placeOf } from '../lib/format.ts'
import { MAX_COMPARE, useStore } from '../state/store.tsx'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const WAIT = 380

/** Remember the last non-null value so dialogs keep their content during the exit animation. */
function useLast<T>(value: T | null): T | null {
  const [last, setLast] = useState(value)
  if (value !== null && value !== last) setLast(value)
  return value ?? last
}

/* ==========================================================================
   Gallery (inside the detail drawer)
   ========================================================================== */

function Gallery({ p }: { p: Property }) {
  const { dispatch } = useStore()
  const [index, setIndex] = useState(0)
  const n = p.gallery.length
  const step = (d: number) => setIndex((i) => (i + d + n) % n)
  const touch = useRef<number | null>(null)
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else return
    e.preventDefault()
  }
  const onTouchEnd = (e: TouchEvent) => {
    if (touch.current === null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
    touch.current = null
  }
  return (
    <div role="group" aria-roledescription="gallery" aria-label={`${p.name} photographs`} onKeyDown={onKey}>
      <div
        className="frame relative aspect-[4/3] sm:aspect-[16/10]"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {p.gallery.map((k, i) => (
          <div key={k} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={i !== index}>
            <Picture image={images[k]} sizes="(min-width: 58rem) 54rem, 100vw" className="h-full w-full" priority={i === 0} />
          </div>
        ))}
        <button
          type="button"
          className="absolute inset-0 z-[1] cursor-zoom-in"
          aria-label={`Open image ${index + 1} of ${n} full screen`}
          onClick={() => dispatch({ type: 'lightbox', value: { id: p.id, index } })}
        />
        <div className="absolute right-3 bottom-3 z-[2] flex items-center gap-2">
          <span className="num bg-ink/80 px-2.5 py-1 text-[0.75rem] font-semibold text-ivory" aria-live="polite">
            {index + 1} / {n}
          </span>
          <button type="button" className="icon-btn" aria-label="Previous image" onClick={() => step(-1)}>
            <ArrowLeft size={17} />
          </button>
          <button type="button" className="icon-btn" aria-label="Next image" onClick={() => step(1)}>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {p.gallery.map((k, i) => (
          <button key={k} type="button" className={`frame aspect-[4/3] outline-offset-2 transition-opacity ${i === index ? 'ring-2 ring-ink' : 'opacity-70 hover:opacity-100'}`} aria-label={`Show image ${i + 1} of ${n}`} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <Picture image={images[k]} sizes="160px" className="h-full w-full" alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}

/* ==========================================================================
   Property detail drawer
   ========================================================================== */

function Spec({ term, value }: { term: string; value: string }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="label muted">{term}</dt>
      <dd className="num mt-1 font-semibold">{value}</dd>
    </div>
  )
}

function DetailBody({ p }: { p: Property }) {
  const { state, dispatch } = useStore()
  const loc = locationById[p.location]
  const dev = developmentByProperty[p.id]
  const plan = floorPlans[p.plan]
  const saved = state.saved.includes(p.id)
  const comparing = state.compare.includes(p.id)
  const amen = amenities.filter((a) => p.amenities.includes(a.id))
  const close = () => dispatch({ type: 'detail', id: null })
  const goPlans = () => {
    close()
    dispatch({ type: 'plan', propertyId: p.id })
    window.setTimeout(() => scrollToSection('floor-plans'), WAIT)
  }
  return (
    <>
      <div className="sticky top-0 z-[5] flex items-center justify-between gap-3 border-b border-line bg-ivory/95 px-5 py-3 backdrop-blur sm:px-8">
        <p className="ref">
          {p.ref} · {listingLabel[p.listingType]}
        </p>
        <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close property details">
          <CloseIcon size={20} />
        </button>
      </div>

      <div className="px-5 pt-5 pb-12 sm:px-8">
        <Gallery p={p} />

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="tag">{p.listingType === 'development' ? 'Concept Development' : 'Concept Property'}</span>
          <span className="tag">Illustrative Listing</span>
          <span className="tag tag-sage">{label(statuses, p.status)}</span>
        </div>
        <p className="meta muted mt-5">{p.type}</p>
        <h2 id="detail-title" className="display d-lg mt-2">
          {p.name}
        </h2>
        <p className="muted mt-3 inline-flex items-center gap-1.5">
          <PinIcon size={15} /> {p.neighborhood} · {placeOf(p)}
        </p>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-y border-line py-5">
          <p>
            <span className="label muted block">{priceLabel(p.listingType)}</span>
            <span className="num display d-md">{formatPrice(p)}</span>
          </p>
          <p className="muted max-w-xs text-[0.8125rem]">Demonstration currency (USD). Not an offer, valuation or availability.</p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {p.listingType === 'development' ? (
            <button type="button" className="btn btn-ink" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'development', propertyId: p.id } })}>
              <CalendarIcon size={17} /> Development inquiry
            </button>
          ) : (
            <button type="button" className="btn btn-ink" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'viewing', propertyId: p.id } })}>
              <CalendarIcon size={17} /> Request a private viewing
            </button>
          )}
          <button type="button" className="btn btn-line" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'property', propertyId: p.id } })}>
            Ask about this property
          </button>
          <button type="button" className="btn btn-line" aria-pressed={saved} onClick={() => dispatch({ type: 'save', id: p.id })}>
            <HeartIcon size={17} filled={saved} /> {saved ? 'Saved' : 'Save residence'}
          </button>
          <button
            type="button"
            className="btn btn-line"
            aria-pressed={comparing}
            onClick={() => dispatch({ type: 'compare', id: p.id })}
            aria-describedby={!comparing && state.compare.length >= MAX_COMPARE ? 'compare-full-hint' : undefined}
          >
            <CompareIcon size={17} /> {comparing ? 'In comparison' : `Compare (${state.compare.length}/${MAX_COMPARE})`}
          </button>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          <Spec term="Bedrooms" value={formatRange(p.beds)} />
          <Spec term="Bathrooms" value={formatRange(p.baths)} />
          <Spec term="Internal area" value={`≈ ${formatRange(p.area, ' m²')}`} />
          {p.outdoor !== undefined && <Spec term="Outdoor space" value={`≈ ${formatRange(p.outdoor, ' m²')}`} />}
          {p.floors !== undefined && <Spec term="Levels" value={String(p.floors)} />}
          <Spec term="Listing" value={listingLabel[p.listingType]} />
          <Spec term="Reference" value={p.ref} />
        </dl>

        <div className="mt-12 grid gap-8">
          {p.description.map((d) => (
            <div key={d.title} className="grid gap-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
              <h3 className="label bronze pt-1">{d.title}</h3>
              <p className="leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="label bronze">Highlights</h3>
            <ul className="mt-4 grid gap-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <CheckIcon size={16} className="mt-1 shrink-0 text-slate" /> {f}
                </li>
              ))}
            </ul>
          </div>
          {amen.length > 0 && (
            <div>
              <h3 className="label bronze">Amenities</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {amen.map((a) => (
                  <li key={a.id} className="tag">
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {dev && (
          <div className="mt-12">
            <h3 className="label bronze">Unit configurations</h3>
            <p className="muted mt-2 text-[0.875rem]">
              Stage: <strong className="text-ink">{dev.stage}</strong> (illustrative). {dev.concept}
            </p>
            <table className="num mt-4 w-full text-left text-[0.875rem]">
              <thead>
                <tr className="label muted">
                  <th scope="col" className="pb-2 font-bold">
                    Configuration
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    Beds / baths
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    Area
                  </th>
                  <th scope="col" className="pb-2 text-right font-bold">
                    From
                  </th>
                </tr>
              </thead>
              <tbody>
                {dev.units.map((u) => (
                  <tr key={u.id} className="border-t border-line">
                    <th scope="row" className="py-3 pr-3 font-semibold">
                      {u.label}
                    </th>
                    <td className="py-3 pr-3">
                      {u.beds} / {u.baths}
                    </td>
                    <td className="py-3 pr-3 whitespace-nowrap">≈ {u.area} m²</td>
                    <td className="py-3 text-right whitespace-nowrap">{usd.format(u.from)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <h3 className="label bronze">{plan.mode === 'units' ? 'Illustrative unit plan' : 'Illustrative floor plan'}</h3>
            <div className="blueprint mt-4 border border-line p-3">
              <FloorPlan option={plan.options[0]} title={p.name} animate={false} />
            </div>
            <button type="button" className="text-link mt-2" onClick={goPlans}>
              <PlanIcon size={16} />
              <span>Explore floor plans</span>
            </button>
          </div>
          <div>
            <h3 className="label bronze">Location overview</h3>
            <div className="frame mt-4 aspect-[4/3]">
              <Picture image={images[loc.image]} sizes="(min-width: 640px) 26rem, 90vw" className="h-full w-full" />
            </div>
            <p className="display d-sm mt-4">
              {loc.name}, <span className="muted">{loc.country}</span>
            </p>
            <p className="muted mt-2 text-[0.9375rem]">{loc.description}</p>
            <p className="muted mt-3 text-[0.75rem]">Neighbourhood labels are descriptive. Exact addresses are never shown.</p>
          </div>
        </div>

        <p className="mt-12 border-t border-line pt-5 text-[0.8125rem] muted">{dev ? dev.disclosure : disclosure[p.listingType]}</p>
      </div>
    </>
  )
}

export function PropertyDialog() {
  const { state, dispatch } = useStore()
  const id = useLast(state.detailId)
  const p = id ? propertyById[id] : null
  return (
    <Modal open={state.detailId !== null} onClose={() => dispatch({ type: 'detail', id: null })} labelledBy="detail-title" className="is-scroll">
      <div className="drawer">{p && <DetailBody key={p.id} p={p} />}</div>
    </Modal>
  )
}

/* ==========================================================================
   Lightbox
   ========================================================================== */

export function Lightbox() {
  const { state, dispatch } = useStore()
  const value = useLast(state.lightbox)
  const touch = useRef<number | null>(null)
  if (!value && !state.lightbox) return null
  const p = value ? propertyById[value.id] : null
  const n = p?.gallery.length ?? 1
  const index = value?.index ?? 0
  const set = (i: number) => p && dispatch({ type: 'lightbox', value: { id: p.id, index: (i + n) % n } })
  const close = () => dispatch({ type: 'lightbox', value: null })
  return (
    <Modal open={state.lightbox !== null} onClose={close} labelledBy="lightbox-title" className="is-dark">
      {p && (
        <div
          className="sheet on-dark flex h-full flex-col"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') set(index + 1)
            if (e.key === 'ArrowLeft') set(index - 1)
          }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return
            const dx = e.changedTouches[0].clientX - touch.current
            if (Math.abs(dx) > 40) set(index + (dx < 0 ? 1 : -1))
            touch.current = null
          }}
        >
          <div className="wrap flex items-center justify-between gap-4 py-3">
            <h2 id="lightbox-title" className="min-w-0 truncate text-[0.875rem] font-semibold">
              {p.name} <span className="num muted font-normal">· {index + 1} / {n}</span>
            </h2>
            <button type="button" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ivory/10" aria-label="Close full-screen gallery">
              <CloseIcon size={20} />
            </button>
          </div>
          <div className="relative min-h-0 flex-1 px-(--gutter) pb-4">
            <div key={index} className="fade-in flex h-full items-center justify-center [&_img]:max-h-full [&_img]:w-auto [&_img]:object-contain [&_picture]:contents">
              <Picture image={images[p.gallery[index]]} sizes="100vw" className="max-h-full" priority />
            </div>
            <button type="button" className="icon-btn absolute top-1/2 left-[max(0.75rem,var(--gutter))] -translate-y-1/2" aria-label="Previous image" onClick={() => set(index - 1)}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="icon-btn absolute top-1/2 right-[max(0.75rem,var(--gutter))] -translate-y-1/2" aria-label="Next image" onClick={() => set(index + 1)}>
              <ArrowRight size={18} />
            </button>
          </div>
          <p className="muted wrap pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-[0.8125rem]">{images[p.gallery[index]].alt}</p>
        </div>
      )}
    </Modal>
  )
}

/* ==========================================================================
   Floor plans section
   ========================================================================== */

const PLAN_PROPS = properties.filter((p) => p.plan in floorPlans).sort((a, b) => a.rank - b.rank)

export function FloorPlans() {
  const { state, dispatch } = useStore()
  const [propertyId, setPropertyId] = useState(state.plan.propertyId)
  const [optionId, setOptionId] = useState<string | null>(state.plan.option)
  const [key, setKey] = useState(state.planKey)
  if (key !== state.planKey) {
    setKey(state.planKey)
    setPropertyId(state.plan.propertyId)
    setOptionId(state.plan.option)
  }
  const p = propertyById[propertyId]
  const plan = floorPlans[p.plan as PlanId]
  const option = plan.options.find((o) => o.id === optionId) ?? plan.options[0]
  const total = internalArea(option)
  const outdoor = outdoorArea(option)

  return (
    <section id="floor-plans" aria-labelledby="plans-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading
            id="plans-title"
            eyebrow="Floor plans"
            title={
              <>
                Every detail <em>has its place.</em>
              </>
            }
            className="lg:col-span-8"
          />
          <p className="muted lg:col-span-4" data-reveal="">
            Original schematic plans for each residence and development configuration — switch between levels and unit types to understand how a home is arranged.
          </p>
        </div>

        <div className="no-scrollbar -mx-(--gutter) mt-10 overflow-x-auto px-(--gutter)">
          <div className="flex w-max gap-2 pb-1" role="group" aria-label="Choose a residence">
            {PLAN_PROPS.map((x) => (
              <button
                key={x.id}
                type="button"
                className="chip"
                aria-pressed={x.id === propertyId}
                onClick={() => {
                  setPropertyId(x.id)
                  setOptionId(null)
                }}
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="blueprint relative border border-line p-4 sm:p-8 lg:col-span-8">
            <FloorPlan key={`${p.id}-${option.id}`} option={option} title={p.name} className="mx-auto max-h-[34rem]" />
            <button type="button" className="icon-btn absolute top-3 right-3" aria-label="Open larger plan view" onClick={() => dispatch({ type: 'planZoom', open: true })}>
              <ExpandIcon size={17} />
            </button>
          </div>
          <div className="lg:col-span-4">
            <p className="ref">
              {p.ref} · {p.type}
            </p>
            <h3 className="display d-md mt-2">{p.name}</h3>
            <p className="meta muted mt-2">{placeOf(p)}</p>

            {plan.options.length > 1 && (
              <div className="mt-6">
                <p className="field-label">{plan.mode === 'units' ? 'Unit configuration' : 'Level'}</p>
                <div className="segmented flex-wrap" role="group" aria-label={plan.mode === 'units' ? 'Unit configuration' : 'Level'}>
                  {plan.options.map((o) => (
                    <button key={o.id} type="button" aria-pressed={o.id === option.id} onClick={() => setOptionId(o.id)}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <dl className="num mt-6 grid grid-cols-2 gap-4">
              <div className="border-t border-line pt-3">
                <dt className="label muted">Internal ({option.label.toLowerCase()})</dt>
                <dd className="display d-sm mt-1">≈ {total} m²</dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="label muted">Outdoor</dt>
                <dd className="display d-sm mt-1">{outdoor ? `≈ ${outdoor} m²` : '—'}</dd>
              </div>
            </dl>

            <ul className="num mt-5 grid gap-1.5 text-[0.875rem]" aria-label="Rooms">
              {option.rooms
                .filter((r) => r.kind !== 'void')
                .map((r, i) => (
                  <li key={`${r.label}-${i}`} className="flex justify-between gap-3 border-b border-line pb-1.5">
                    <span>
                      {r.label}
                      {r.kind === 'outdoor' && <span className="muted"> (outdoor)</span>}
                    </span>
                    <span className="muted">≈ {r.area} m²</span>
                  </li>
                ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn-ink" onClick={() => dispatch({ type: 'detail', id: p.id })}>
                View residence <ArrowRight className="arrow" />
              </button>
              <button type="button" className="btn btn-line" onClick={() => dispatch({ type: 'planZoom', open: true })}>
                <ExpandIcon size={16} /> Larger view
              </button>
            </div>
            <p className="muted mt-6 text-[0.75rem]">
              Illustrative Floor Plan — conceptual, not to scale and not a construction drawing. Areas are approximate.
            </p>
          </div>
        </div>
      </div>

      <Modal open={state.planZoom} onClose={() => dispatch({ type: 'planZoom', open: false })} labelledBy="plan-zoom-title" className="is-scroll">
        <div className="dialog-center">
          <div className="dialog-card w-full max-w-6xl border border-line bg-ivory">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
              <h2 id="plan-zoom-title" className="min-w-0 text-[0.9375rem] font-semibold">
                {p.name} · {option.label} <span className="muted font-normal">· ≈ {total} m²</span>
              </h2>
              <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ink/5" aria-label="Close larger plan view" onClick={() => dispatch({ type: 'planZoom', open: false })}>
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="blueprint overflow-x-auto p-4 sm:p-8">
              <div className="min-w-[40rem]">
                <FloorPlan option={option} title={p.name} animate={false} />
              </div>
            </div>
            <p className="muted px-5 py-3 text-[0.75rem]">Illustrative Floor Plan — not to scale, not a construction drawing. Areas are approximate.</p>
          </div>
        </div>
      </Modal>
    </section>
  )
}
