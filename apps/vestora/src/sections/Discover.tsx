import { useId, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { amenities, categories, statuses, styles, views, type CategoryId } from '../data/categories.ts'
import { images } from '../data/images.ts'
import { locationById, regions, type LocationId, type RegionId } from '../data/locations.ts'
import { formatShortPrice, type Property } from '../data/properties.ts'
import { Heading } from '../components/ui/Heading.tsx'
import {
  ArrowRight,
  CloseIcon,
  FilterIcon,
  ListIcon,
  MapIcon,
  MinusIcon,
  PinIcon,
  PlusIcon,
  ResetIcon,
  SearchIcon,
} from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { Price, ShortlistToggles, Specs, StatusTag } from '../components/ui/PropertyBits.tsx'
import {
  activeLabels,
  areaSteps,
  clearFilters,
  countActive,
  defaultFilters,
  filterProperties,
  formatBudget,
  modes,
  priceSteps,
  sortProperties,
  sorts,
  withMode,
  type Filters,
  type Mode,
  type SortId,
} from '../lib/search.ts'
import { cssVars } from '../lib/style.ts'
import { placeOf } from '../lib/format.ts'
import { useStore } from '../state/store.tsx'

type SetFilters = Dispatch<SetStateAction<Filters>>

const noun = (mode: Mode, n: number) => (mode === 'development' ? (n === 1 ? 'development' : 'developments') : n === 1 ? 'residence' : 'residences')
const numOrNull = (v: string) => (v ? Number(v) : null)

/* ==========================================================================
   Filter fields (shared by the inline panel and the mobile drawer)
   ========================================================================== */

function PrimaryFields({ f, set, prefix }: { f: Filters; set: SetFilters; prefix: string }) {
  const steps = priceSteps[f.mode]
  return (
    <>
      <div>
        <label htmlFor={`${prefix}-location`} className="field-label">
          Location
        </label>
        <select id={`${prefix}-location`} className="field" value={f.location} onChange={(e) => set((x) => ({ ...x, location: e.target.value as Filters['location'] }))}>
          <option value="all">All locations</option>
          {Object.values(locationById).map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-type`} className="field-label">
          Type
        </label>
        <select
          id={`${prefix}-type`}
          className="field"
          value={f.category}
          disabled={f.mode === 'development'}
          onChange={(e) => set((x) => ({ ...x, category: e.target.value as Filters['category'] }))}
        >
          <option value="all">{f.mode === 'development' ? 'New developments' : 'All types'}</option>
          {categories
            .filter((c) => c.id !== 'development')
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-min`} className="field-label">
          Min {f.mode === 'rent' ? 'rent' : 'price'}
        </label>
        <select id={`${prefix}-min`} className="field" value={f.minPrice ?? ''} onChange={(e) => set((x) => ({ ...x, minPrice: numOrNull(e.target.value) }))}>
          <option value="">No min</option>
          {steps.map((v) => (
            <option key={v} value={v} disabled={f.maxPrice !== null && v > f.maxPrice}>
              {formatBudget(v, f.mode)}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-max`} className="field-label">
          Max {f.mode === 'rent' ? 'rent' : 'price'}
        </label>
        <select id={`${prefix}-max`} className="field" value={f.maxPrice ?? ''} onChange={(e) => set((x) => ({ ...x, maxPrice: numOrNull(e.target.value) }))}>
          <option value="">No max</option>
          {steps.map((v) => (
            <option key={v} value={v} disabled={f.minPrice !== null && v < f.minPrice}>
              {formatBudget(v, f.mode)}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-beds`} className="field-label">
          Beds
        </label>
        <select id={`${prefix}-beds`} className="field" value={f.beds} onChange={(e) => set((x) => ({ ...x, beds: Number(e.target.value) }))}>
          <option value={0}>Any</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-baths`} className="field-label">
          Baths
        </label>
        <select id={`${prefix}-baths`} className="field" value={f.baths} onChange={(e) => set((x) => ({ ...x, baths: Number(e.target.value) }))}>
          <option value={0}>Any</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </div>
    </>
  )
}

function MoreFields({ f, set, prefix }: { f: Filters; set: SetFilters; prefix: string }) {
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <div>
          <label htmlFor={`${prefix}-amin`} className="field-label">
            Min area
          </label>
          <select id={`${prefix}-amin`} className="field" value={f.minArea ?? ''} onChange={(e) => set((x) => ({ ...x, minArea: numOrNull(e.target.value) }))}>
            <option value="">No min</option>
            {areaSteps.map((v) => (
              <option key={v} value={v} disabled={f.maxArea !== null && v > f.maxArea}>
                {v} m²
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${prefix}-amax`} className="field-label">
            Max area
          </label>
          <select id={`${prefix}-amax`} className="field" value={f.maxArea ?? ''} onChange={(e) => set((x) => ({ ...x, maxArea: numOrNull(e.target.value) }))}>
            <option value="">No max</option>
            {areaSteps.map((v) => (
              <option key={v} value={v} disabled={f.minArea !== null && v < f.minArea}>
                {v} m²
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${prefix}-status`} className="field-label">
            Status
          </label>
          <select id={`${prefix}-status`} className="field" value={f.status} onChange={(e) => set((x) => ({ ...x, status: e.target.value as Filters['status'] }))}>
            <option value="all">Any status</option>
            {statuses
              .filter((s) => (f.mode === 'development' ? s.id === 'concept' : s.id !== 'concept'))
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${prefix}-view`} className="field-label">
            View
          </label>
          <select id={`${prefix}-view`} className="field" value={f.view} onChange={(e) => set((x) => ({ ...x, view: e.target.value as Filters['view'] }))}>
            <option value="all">Any view</option>
            {views.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2 md:col-span-1">
          <label htmlFor={`${prefix}-style`} className="field-label">
            Style
          </label>
          <select id={`${prefix}-style`} className="field" value={f.style} onChange={(e) => set((x) => ({ ...x, style: e.target.value as Filters['style'] }))}>
            <option value="all">Any style</option>
            {styles.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <fieldset>
        <legend className="field-label">Amenities</legend>
        <div className="flex flex-wrap gap-2">
          {amenities.map((a) => {
            const on = f.amenities.includes(a.id)
            return (
              <button
                key={a.id}
                type="button"
                className="chip"
                aria-pressed={on}
                onClick={() => set((x) => ({ ...x, amenities: on ? x.amenities.filter((y) => y !== a.id) : [...x.amenities, a.id] }))}
              >
                {a.label}
              </button>
            )
          })}
        </div>
      </fieldset>
    </div>
  )
}

/* ==========================================================================
   Result card (list) and schematic map
   ========================================================================== */

function ResultCard({ p, active, onHover, index }: { p: Property; active: boolean; onHover: (loc: LocationId | null) => void; index: number }) {
  const { dispatch } = useStore()
  const open = () => dispatch({ type: 'detail', id: p.id })
  return (
    <li
      className={`rise-in group relative grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border bg-paper p-3 transition-colors sm:gap-5 ${active ? 'border-ink' : 'border-line'}`}
      style={cssVars({ '--i': index })}
      onMouseEnter={() => onHover(p.location)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(p.location)}
      onBlur={() => onHover(null)}
    >
      <div className="frame zoom aspect-[16/10] cursor-pointer sm:aspect-[4/3]" onClick={open}>
        <Picture image={images[p.image]} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 38vw, 90vw" className="h-full w-full" />
      </div>
      <div className="flex min-w-0 flex-col py-1 pr-1">
        <div className="flex items-start justify-between gap-2">
          <p className="ref">{p.ref}</p>
          <ShortlistToggles p={p} tone="plain" className="-mt-1 -mr-1" />
        </div>
        <h3 className="display d-sm mt-1 break-words">{p.name}</h3>
        <p className="meta muted mt-1.5 inline-flex items-center gap-1">
          <PinIcon size={13} /> {placeOf(p)}
        </p>
        <p className="muted mt-1 text-[0.8125rem]">
          {p.type} · {p.neighborhood}
        </p>
        <div className="mt-auto pt-3">
          <Specs p={p} size="sm" />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <Price p={p} className="font-semibold" />
            <StatusTag p={p} />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <button type="button" onClick={open} className="text-link" aria-label={`Explore Property, ${p.name}`}>
              <span>Explore Property</span>
              <ArrowRight size={15} className="arrow" />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}

const MAP_W = 1000
const MAP_H = 580
type View = { x: number; y: number; w: number }
const clampView = (v: View): View => {
  const w = Math.min(MAP_W, Math.max(180, v.w))
  const h = (w * MAP_H) / MAP_W
  return { w, x: Math.min(MAP_W - w, Math.max(0, v.x)), y: Math.min(MAP_H - h, Math.max(0, v.y)) }
}

const REGION_LABELS = [
  { label: 'Europe', x: 175, y: 145, rx: 150, ry: 105 },
  { label: 'Gulf', x: 598, y: 335, rx: 80, ry: 52 },
  { label: 'South Asia', x: 803, y: 345, rx: 70, ry: 52 },
  { label: 'Southeast Asia', x: 905, y: 505, rx: 75, ry: 50 },
]

export function SchematicMap({ items, highlight, selected, onSelect }: { items: readonly Property[]; highlight: LocationId | null; selected: LocationId | null; onSelect: (id: LocationId | null) => void }) {
  const { dispatch } = useStore()
  const [view, setView] = useState<View>(regions[0].view)
  const [region, setRegion] = useState<RegionId | 'all'>('all')
  const groups = useMemo(() => {
    const m = new Map<LocationId, Property[]>()
    for (const p of items) m.set(p.location, [...(m.get(p.location) ?? []), p])
    return [...m.entries()]
  }, [items])
  const scale = MAP_W / view.w
  const h = (view.w * MAP_H) / MAP_W
  const zoom = (factor: number) => {
    const focus = selected ? locationById[selected].map : { x: view.x + view.w / 2, y: view.y + h / 2 }
    const w = view.w * factor
    setView(clampView({ w, x: focus.x - w / 2, y: focus.y - (w * MAP_H) / MAP_W / 2 }))
    setRegion('all')
  }
  const sel = selected ? groups.find(([id]) => id === selected) : undefined
  const pos = (x: number, y: number) => ({ left: `${((x - view.x) / view.w) * 100}%`, top: `${((y - view.y) / h) * 100}%` })
  const inView = (x: number, y: number) => x >= view.x && x <= view.x + view.w && y >= view.y && y <= view.y + h

  return (
    <div className="relative">
      <div className="relative aspect-[1000/580] overflow-hidden border border-line bg-paper max-sm:aspect-[4/3]">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <g className="map-g" style={{ transform: `scale(${scale}) translate(${-view.x}px, ${-view.y}px)` }}>
            {Array.from({ length: 21 }, (_, i) => (
              <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={MAP_H} stroke="#222522" strokeOpacity={i % 4 ? 0.05 : 0.1} vectorEffect="non-scaling-stroke" />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 50} x2={MAP_W} y2={i * 50} stroke="#222522" strokeOpacity={i % 4 ? 0.05 : 0.1} vectorEffect="non-scaling-stroke" />
            ))}
            {REGION_LABELS.map((r) => (
              <ellipse key={r.label} cx={r.x} cy={r.y} rx={r.rx} ry={r.ry} fill="#e3e7df" fillOpacity={0.55} stroke="#a6b0a1" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
            ))}
            <path
              d="M88 212 C 120 200, 150 195, 178 190 M160 103 C 200 80, 230 70, 262 68 M178 190 C 350 260, 480 330, 572 350 M572 350 C 590 340, 610 325, 625 318 M625 318 C 700 320, 760 335, 803 342 M803 342 C 860 400, 890 460, 910 520"
              fill="none"
              stroke="#9c8667"
              strokeOpacity={0.5}
              strokeDasharray="2 6"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>

        {REGION_LABELS.map((r) =>
          inView(r.x, r.y - r.ry) ? (
            <span key={r.label} aria-hidden="true" className="map-g pointer-events-none absolute -translate-x-1/2 text-[0.625rem] font-bold tracking-[0.2em] text-muted uppercase" style={pos(r.x, r.y - r.ry - 16)}>
              {r.label}
            </span>
          ) : null,
        )}

        {groups.map(([id, list]) => {
          const loc = locationById[id]
          const visible = inView(loc.map.x, loc.map.y)
          const active = selected === id || highlight === id
          return (
            <button
              key={id}
              type="button"
              className="map-pin absolute z-[2] -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-700"
              style={pos(loc.map.x, loc.map.y)}
              data-active={active}
              tabIndex={visible ? 0 : -1}
              aria-hidden={visible ? undefined : true}
              aria-pressed={selected === id}
              onClick={() => onSelect(selected === id ? null : id)}
            >
              <span className="relative grid size-11 place-items-center">
                <span className={`pin-ring absolute inset-0 rounded-full border ${active ? 'border-ink' : 'border-ink/40'}`} style={{ opacity: active ? 1 : undefined }} />
                <span className={`num grid size-7 place-items-center rounded-full text-[0.75rem] font-bold transition-colors ${active ? 'bg-ink text-ivory' : 'bg-ivory text-ink shadow-[0_0_0_1px_#222522]'}`}>
                  {list.length}
                </span>
              </span>
              <span className="sr-only"> {list.length === 1 ? 'property' : 'properties'} in </span>
              <span className={`absolute top-full left-1/2 -mt-1 -translate-x-1/2 bg-ivory/90 px-1.5 text-[0.6875rem] font-semibold whitespace-nowrap ${active ? 'text-ink' : 'text-muted'}`}>
                {loc.name}
              </span>
              <span className="sr-only">, {loc.country}</span>
            </button>
          )
        })}

        <div className="absolute top-3 right-3 z-[3] grid gap-1">
          <button type="button" className="icon-btn" aria-label="Zoom in" onClick={() => zoom(0.65)} disabled={view.w <= 180}>
            <PlusIcon size={17} />
          </button>
          <button type="button" className="icon-btn" aria-label="Zoom out" onClick={() => zoom(1 / 0.65)} disabled={view.w >= MAP_W}>
            <MinusIcon size={17} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Reset map view"
            onClick={() => {
              setView(regions[0].view)
              setRegion('all')
            }}
          >
            <ResetIcon size={16} />
          </button>
        </div>
        <p className="absolute bottom-2 left-3 z-[1] text-[0.625rem] font-bold tracking-[0.16em] text-muted uppercase">Illustrative map · not to scale</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Map region">
        {regions.map((r) => (
          <button
            key={r.id}
            type="button"
            className="chip"
            aria-pressed={region === r.id}
            onClick={() => {
              setRegion(r.id)
              setView(r.view)
            }}
          >
            {r.label}
          </button>
        ))}
      </div>

      {sel && (
        <div className="fade-in mt-3 border border-ink bg-paper p-4" aria-live="polite">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="label muted">Selected location</p>
              <p className="display d-sm mt-1">
                {locationById[sel[0]].name}, <span className="muted">{locationById[sel[0]].country}</span>
              </p>
            </div>
            <button type="button" className="icon-btn plain" aria-label="Clear map selection" onClick={() => onSelect(null)}>
              <CloseIcon size={16} />
            </button>
          </div>
          <ul className="mt-3 grid gap-2">
            {sel[1].map((p) => (
              <li key={p.id} className="flex items-center gap-3 border-t border-line pt-2">
                <div className="frame aspect-square w-14 shrink-0">
                  <Picture image={images[p.image]} sizes="56px" className="h-full w-full" alt="" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="num muted text-[0.8125rem]">{formatShortPrice(p)} · {p.type}</p>
                </div>
                <button type="button" className="btn btn-sm btn-line shrink-0" onClick={() => dispatch({ type: 'detail', id: p.id })} aria-label={`View ${p.name}`}>
                  View
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   Discovery section
   ========================================================================== */

export function Discover() {
  const { state, dispatch } = useStore()
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [sort, setSort] = useState<SortId>('featured')
  const [view, setView] = useState<'list' | 'map'>('list')
  const [more, setMore] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [hover, setHover] = useState<LocationId | null>(null)
  const [selected, setSelected] = useState<LocationId | null>(null)
  const moreId = useId()

  // Apply filters pushed from elsewhere (hero search, locations, menu search) — adjusting state during render.
  const [presetKey, setPresetKey] = useState(state.presetKey)
  if (state.presetKey !== presetKey) {
    setPresetKey(state.presetKey)
    setFilters({ ...defaultFilters, ...state.preset })
    setSelected(null)
  }

  const results = useMemo(() => sortProperties(filterProperties(filters), sort), [filters, sort])
  const labels = activeLabels(filters)
  const active = countActive(filters)
  const otherModes = modes
    .filter((m) => m.id !== filters.mode)
    .map((m) => ({ ...m, n: filterProperties(withMode({ ...filters, minPrice: null, maxPrice: null }, m.id)).length }))
    .filter((m) => m.n > 0)

  // When results change, a map selection that no longer matches is dropped.
  const visibleSelected = selected && results.some((p) => p.location === selected) ? selected : null

  const setChip = (id: CategoryId | 'all') =>
    setFilters((x) =>
      id === 'development' ? withMode(x, 'development') : { ...(x.mode === 'development' ? withMode(x, 'sale') : x), category: id },
    )
  const chipPressed = (id: CategoryId | 'all') => (id === 'development' ? filters.mode === 'development' : filters.mode !== 'development' && filters.category === id)

  const list = (
    <>
      {results.length ? (
        <ul className="grid gap-3" aria-label="Results">
          {results.map((p, i) => (
            <ResultCard key={`${p.id}-${state.presetKey}`} p={p} index={i} active={visibleSelected === p.location || hover === p.location} onHover={setHover} />
          ))}
        </ul>
      ) : (
        <div className="border border-dashed border-field bg-paper px-6 py-12 text-center">
          <SearchIcon size={28} className="mx-auto text-muted" />
          <p className="display d-sm mt-4">No {noun(filters.mode, 2)} match these preferences.</p>
          <p className="muted mx-auto mt-2 max-w-md">Try removing a filter, widening your budget or exploring another location.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {labels.length > 0 && (
              <button type="button" className="btn btn-ink" onClick={() => setFilters(clearFilters)}>
                Clear all filters
              </button>
            )}
            {otherModes.map((m) => (
              <button key={m.id} type="button" className="btn btn-line" onClick={() => setFilters((x) => withMode(x, m.id))}>
                {m.n} in {m.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )

  return (
    <section id="search" aria-labelledby="search-title" className="section bg-limestone">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading id="search-title" eyebrow="Search the collection" title="Begin with what matters to you." className="lg:col-span-8" />
          <p className="muted lg:col-span-4" data-reveal="">
            Search by residence, city, country, neighbourhood, type or reference number — then refine by budget, space and the details that matter.
          </p>
        </div>

        {/* Filter panel */}
        <div className="mt-10 border border-line bg-paper p-4 sm:p-5 lg:mt-14" data-reveal="">
          <div className="flex flex-wrap items-center gap-3">
            <div className="segmented max-sm:w-full max-sm:justify-between" role="group" aria-label="Listing type">
              {modes.map((m) => (
                <button key={m.id} type="button" aria-pressed={filters.mode === m.id} onClick={() => setFilters((x) => withMode(x, m.id))} className="max-sm:flex-1 max-sm:px-2">
                  {m.label}
                </button>
              ))}
            </div>
            <div className="relative min-w-0 flex-1 basis-64">
              <label htmlFor="discover-query" className="sr-only">
                Search by name, city, country, neighbourhood, type or reference
              </label>
              <SearchIcon size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
              <input
                id="discover-query"
                type="search"
                className="field pl-10"
                placeholder="Residence, city, neighbourhood or reference (e.g. VS-104)"
                value={filters.query}
                onChange={(e) => setFilters((x) => ({ ...x, query: e.target.value }))}
                autoComplete="off"
              />
            </div>
            <button type="button" className="btn btn-line md:hidden max-sm:w-full" onClick={() => setDrawer(true)} aria-haspopup="dialog">
              <FilterIcon size={17} /> Filters{active ? ` (${active})` : ''}
            </button>
          </div>

          <div className="mt-4 hidden gap-3 md:grid md:grid-cols-3 lg:grid-cols-[repeat(6,minmax(0,1fr))_auto] lg:items-end">
            <PrimaryFields f={filters} set={setFilters} prefix="df" />
            <button type="button" className="btn btn-line md:col-span-3 lg:col-span-1" aria-expanded={more} aria-controls={moreId} onClick={() => setMore((v) => !v)}>
              <FilterIcon size={17} /> {more ? 'Fewer filters' : 'More filters'}
            </button>
          </div>
          <div id={moreId} hidden={!more} className="mt-5 hidden border-t border-line pt-5 md:block">
            {more && <MoreFields f={filters} set={setFilters} prefix="dm" />}
          </div>
        </div>

        {/* Type chips */}
        <div className="no-scrollbar -mx-(--gutter) mt-5 overflow-x-auto px-(--gutter)">
          <div className="flex w-max gap-2 pb-1" role="group" aria-label="Property type">
            <button type="button" className="chip" aria-pressed={chipPressed('all')} onClick={() => setChip('all')}>
              All types
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={chipPressed(c.id)} onClick={() => setChip(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div id="results" className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4" tabIndex={-1}>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <p className="num mr-2 font-semibold" role="status" aria-live="polite">
              {results.length} {noun(filters.mode, results.length)}
              <span className="muted font-normal"> · {modes.find((m) => m.id === filters.mode)?.label}</span>
            </p>
            {labels.map((l) => (
              <button key={l.key} type="button" className="chip min-h-9 py-1 pr-2.5 text-[0.75rem]" onClick={() => setFilters(l.clear)} aria-label={`Remove filter: ${l.text}`}>
                {l.text} <CloseIcon size={13} />
              </button>
            ))}
            {labels.length > 0 && (
              <button type="button" className="text-link ml-1 min-h-9" onClick={() => setFilters(clearFilters)}>
                <span>Clear all</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="sr-only">
              Sort results
            </label>
            <select id="sort" className="field min-h-10 w-auto py-1.5 text-[0.875rem]" value={sort} onChange={(e) => setSort(e.target.value as SortId)}>
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <div className="segmented lg:hidden" role="group" aria-label="Results view">
              <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className="px-3" aria-label="List view">
                <ListIcon size={17} />
              </button>
              <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className="px-3" aria-label="Map view">
                <MapIcon size={17} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className={`lg:col-span-7 ${view === 'map' ? 'max-lg:hidden' : ''}`}>{list}</div>
          <div className={`lg:col-span-5 ${view === 'list' ? 'max-lg:hidden' : ''}`}>
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <SchematicMap items={results} highlight={hover} selected={visibleSelected} onSelect={setSelected} />
              <p className="muted mt-3 text-[0.75rem]">
                Markers group the results above by city. Positions are schematic — no addresses, live maps or location services are used.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Modal open={drawer} onClose={() => setDrawer(false)} labelledBy="filters-title" className="is-scroll">
        <div className="drawer flex min-h-full flex-col" style={cssVars({ '--drawer-w': '30rem' })}>
          <div className="sticky top-0 z-[2] flex items-center justify-between border-b border-line bg-ivory px-5 py-3">
            <h2 id="filters-title" className="display d-sm">
              Filters
            </h2>
            <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close filters" onClick={() => setDrawer(false)}>
              <CloseIcon size={20} />
            </button>
          </div>
          <div className="grid flex-1 gap-6 px-5 py-6">
            <div className="grid grid-cols-2 gap-3">
              <PrimaryFields f={filters} set={setFilters} prefix="mf" />
            </div>
            <MoreFields f={filters} set={setFilters} prefix="mm" />
          </div>
          <div className="sticky bottom-0 grid grid-cols-2 gap-3 border-t border-line bg-ivory px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" className="btn btn-line" onClick={() => setFilters(clearFilters)} disabled={!labels.length}>
              Clear all
            </button>
            <button
              type="button"
              className="btn btn-ink"
              onClick={() => {
                setDrawer(false)
                dispatch({ type: 'say', text: `${results.length} ${noun(filters.mode, results.length)} shown.` })
              }}
            >
              Show {results.length}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
