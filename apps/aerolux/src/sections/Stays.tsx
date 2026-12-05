import { useMemo, useState } from 'react'
import { StayCard } from '../components/properties/StayCard.tsx'
import { CloseIcon, SearchIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { destinations, type DestinationId } from '../data/destinations.ts'
import { experienceLabels, properties, typeLabels, type ExperienceId, type PropertyType } from '../data/properties.ts'
import { applyFilters, isFiltered, priceBands, sortLabels, visibleStays, type PriceBand, type SortKey } from '../lib/catalog.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const TYPES = Object.keys(typeLabels) as PropertyType[]

/**
 * Editorial grid rhythm on a 6-column desktop grid: wide + narrow, narrow + wide, then two halves,
 * repeating. The last item in an unfinished row stretches to fill it, so rows never end ragged.
 */
const PATTERN = [4, 2, 2, 4, 3, 3]
const VARIANT: Record<number, 'feature' | 'tall' | 'standard'> = { 2: 'tall', 3: 'standard', 4: 'feature', 6: 'feature' }
const LG_SPAN: Record<number, string> = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6' }

function gridLayout(count: number) {
  const spans = Array.from({ length: count }, (_, i) => PATTERN[i % PATTERN.length])
  let used = 0
  spans.forEach((s) => (used = (used + s) % 6))
  if (used !== 0 && count > 0) spans[count - 1] += 6 - used
  return spans.map((s, i) => ({
    variant: count === 1 ? 'standard' : VARIANT[s],
    className: `${LG_SPAN[s]} ${s >= 4 || (count % 2 === 1 && i === count - 1) ? 'md:col-span-2' : ''}`,
  }))
}

function FilterControls({ idPrefix }: { idPrefix: string }) {
  const { state, dispatch } = useStore()
  const f = state.filters
  const set = (patch: Partial<typeof f>) => dispatch({ type: 'filter', patch })
  const typeCount = (t: PropertyType | 'all') => applyFilters(properties, { ...f, type: t }, undefined).length

  return (
    <div className="grid gap-5">
      <div role="group" aria-label="Property type" className="flex flex-wrap gap-2">
        <button type="button" className="chip" aria-pressed={f.type === 'all'} onClick={() => set({ type: 'all' })}>
          All Properties <span className="count">{typeCount('all')}</span>
        </button>
        {TYPES.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={f.type === t} onClick={() => set({ type: f.type === t ? 'all' : t })}>
            {typeLabels[t]} <span className="count">{typeCount(t)}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor={`${idPrefix}-dest`} className="field-label">
            Destination
          </label>
          <select
            id={`${idPrefix}-dest`}
            className="field"
            value={f.destination ?? ''}
            onChange={(e) => set({ destination: (e.target.value || null) as DestinationId | null })}
          >
            <option value="">All destinations</option>
            {destinations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-exp`} className="field-label">
            Experience
          </label>
          <select id={`${idPrefix}-exp`} className="field" value={f.experience} onChange={(e) => set({ experience: e.target.value as ExperienceId | 'all' })}>
            <option value="all">Any experience</option>
            {(Object.keys(experienceLabels) as ExperienceId[]).map((x) => (
              <option key={x} value={x}>
                {experienceLabels[x]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-price`} className="field-label">
            Illustrative nightly rate
          </label>
          <select id={`${idPrefix}-price`} className="field" value={f.price} onChange={(e) => set({ price: e.target.value as PriceBand })}>
            {priceBands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export function Stays() {
  const { state, dispatch } = useStore()
  const f = state.filters
  const [sheetOpen, setSheetOpen] = useState(false)
  const results = useMemo(() => visibleStays(f), [f])
  const filtered = isFiltered(f)
  const activeCount = [f.destination, f.type !== 'all', f.experience !== 'all', f.price !== 'all'].filter(Boolean).length
  const open = (id: string) => dispatch({ type: 'open-property', id })
  const layoutKey = JSON.stringify(f)

  const layout = useMemo(() => gridLayout(results.length), [results.length])

  return (
    <section id="stays" aria-labelledby="stays-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>03</span>
              <span>Curated stays</span>
            </p>
            <h2 id="stays-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Places worth <span className="italic-accent">travelling for.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            The AEROLUX collection of conceptual properties. Rates are illustrative samples, not live prices or availability.
          </p>
        </div>

        {/* Toolbar */}
        <div className="mt-10 border-y border-stone py-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label htmlFor="stay-search" className="field-label">
                Search stays
              </label>
              <div className="relative">
                <SearchIcon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
                <input
                  id="stay-search"
                  type="search"
                  className="field pl-11"
                  placeholder="Property, destination, country or category"
                  value={f.query}
                  onChange={(e) => dispatch({ type: 'filter', patch: { query: e.target.value } })}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="button" className="btn btn-line min-h-[3.1rem] flex-1 px-5 md:hidden" onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
                Filters{activeCount > 0 && ` · ${activeCount}`}
              </button>
              <div className="flex-1 md:w-56 md:flex-none">
                <label htmlFor="stay-sort" className="field-label">
                  Sort by
                </label>
                <select id="stay-sort" className="field" value={f.sort} onChange={(e) => dispatch({ type: 'filter', patch: { sort: e.target.value as SortKey } })}>
                  {(Object.keys(sortLabels) as SortKey[]).map((s) => (
                    <option key={s} value={s}>
                      {sortLabels[s]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="mt-5 hidden md:block">
            <FilterControls idPrefix="inline" />
          </div>
          <div className="mt-5 flex min-h-10 flex-wrap items-center justify-between gap-3">
            <p className="meta text-muted" aria-live="polite">
              {results.length} of {properties.length} {properties.length === 1 ? 'stay' : 'stays'}
              {filtered && ' match your selection'}
            </p>
            {filtered && (
              <button type="button" className="action" onClick={() => dispatch({ type: 'reset-filters' })}>
                Clear all filters <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="display d-md">No stays match these choices — yet.</p>
            <p className="mx-auto mt-3 max-w-md text-muted">Try another destination or rate, or clear the filters to see the whole collection.</p>
            <button type="button" className="btn btn-ocean mt-8" onClick={() => dispatch({ type: 'reset-filters' })}>
              Show all stays
            </button>
          </div>
        ) : (
          <ul key={layoutKey} className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
            {results.map((p, i) => (
              <li key={p.id} className={`swap-in ${layout[i].className}`} style={cssVars({ '--i': i })}>
                <StayCard property={p} variant={layout[i].variant} onOpen={open} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Mobile filter sheet */}
      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} labelledBy="filters-title" className="is-scroll">
        <div className="panel-sheet flex flex-col bg-ivory">
          <div className="wrap flex h-(--header-h) items-center justify-between border-b border-sand">
            <h2 id="filters-title" className="eyebrow">
              Filter stays
            </h2>
            <button type="button" className="flex size-11 items-center justify-center" onClick={() => setSheetOpen(false)} aria-label="Close filters">
              <CloseIcon />
            </button>
          </div>
          <div className="wrap flex-1 py-6">
            <FilterControls idPrefix="sheet" />
          </div>
          <div className="wrap sticky bottom-0 flex gap-3 border-t border-sand bg-ivory py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button type="button" className="btn btn-line flex-1 px-4" onClick={() => dispatch({ type: 'reset-filters' })} disabled={!filtered}>
              Clear
            </button>
            <button type="button" className="btn btn-ocean flex-[2] px-4" onClick={() => setSheetOpen(false)}>
              Show {results.length} {results.length === 1 ? 'stay' : 'stays'}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
