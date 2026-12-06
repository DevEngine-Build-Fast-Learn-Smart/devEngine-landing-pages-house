import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { categories, categoryById, type CategoryId } from '../../data/categories.ts'
import { courses, type Level } from '../../data/courses.ts'
import { instructorById } from '../../data/instructors.ts'
import {
  activeFilterCount,
  durationOptions,
  emptyFilters,
  filterCourses,
  levelOptions,
  priceOptions,
  sortOptions,
  type CatalogFilters,
  type DurationBucket,
  type SortKey,
} from '../../lib/catalog.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { CourseCard } from '../ui/CourseCard.tsx'
import { Modal } from '../ui/Modal.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

const PAGE = 9
const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

function FilterPanel({ filters, set, idPrefix }: { filters: CatalogFilters; set: (fn: (f: CatalogFilters) => CatalogFilters) => void; idPrefix: string }) {
  const counts = useMemo(() => {
    const base = { ...filters, categories: [] as CategoryId[] }
    return Object.fromEntries(categories.map((c) => [c.id, filterCourses({ ...base, categories: [c.id] }).length]))
  }, [filters])

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="label text-muted">Category</legend>
        <ul className="mt-3 space-y-1">
          {categories.map((c) => (
            <li key={c.id}>
              <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-white">
                <input type="checkbox" className="check" checked={filters.categories.includes(c.id)} onChange={() => set((f) => ({ ...f, categories: toggle(f.categories, c.id) }))} />
                <span className="size-2.5 rounded-full" style={{ background: c.ink }} aria-hidden="true" />
                <span className="flex-1 text-sm font-medium">{c.short}</span>
                <span className="num text-xs text-muted">{counts[c.id]}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="label text-muted">Level</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {levelOptions.map((l) => (
            <button key={l.id} type="button" className="chip" aria-pressed={filters.levels.includes(l.id)} onClick={() => set((f) => ({ ...f, levels: toggle<Level>(f.levels, l.id) }))}>
              {l.label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label text-muted">Duration</legend>
        <ul className="mt-3 space-y-1">
          {durationOptions.map((d) => (
            <li key={d.id}>
              <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-white">
                <input type="checkbox" className="check" checked={filters.durations.includes(d.id)} onChange={() => set((f) => ({ ...f, durations: toggle<DurationBucket>(f.durations, d.id) }))} />
                <span className="text-sm font-medium">{d.label}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="label text-muted">Price</legend>
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-white p-1 ring-1 ring-line">
          {priceOptions.map((p) => (
            <label key={p.id} className={`grid min-h-9 cursor-pointer place-items-center rounded-full text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cobalt ${filters.price === p.id ? 'bg-ink text-white' : 'hover:bg-paper'}`}>
              <input type="radio" name={`${idPrefix}-price`} className="sr-only" checked={filters.price === p.id} onChange={() => set((f) => ({ ...f, price: p.id }))} />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

export function Catalog() {
  const { filters, setFilters } = useUi()
  const { state } = useProgress()
  const [limit, setLimit] = useState(PAGE)
  const [drawer, setDrawer] = useState(false)
  const deferred = useDeferredValue(filters)
  const results = useMemo(() => filterCourses(deferred), [deferred])
  const active = activeFilterCount(filters)
  const set = (fn: (f: CatalogFilters) => CatalogFilters) => setFilters(fn)

  // New filters → back to the first page of results.
  const [lastFilters, setLastFilters] = useState(filters)
  if (lastFilters !== filters) {
    setLastFilters(filters)
    setLimit(PAGE)
  }

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...(filters.query.trim() ? [{ key: 'q', label: `“${filters.query.trim()}”`, remove: () => set((f) => ({ ...f, query: '' })) }] : []),
    ...filters.categories.map((id) => ({ key: id, label: categoryById[id].short, remove: () => set((f) => ({ ...f, categories: f.categories.filter((x) => x !== id) })) })),
    ...filters.levels.map((id) => ({ key: id, label: levelOptions.find((l) => l.id === id)!.label, remove: () => set((f) => ({ ...f, levels: f.levels.filter((x) => x !== id) })) })),
    ...filters.durations.map((id) => ({ key: id, label: durationOptions.find((d) => d.id === id)!.label, remove: () => set((f) => ({ ...f, durations: f.durations.filter((x) => x !== id) })) })),
    ...(filters.price !== 'all' ? [{ key: 'price', label: filters.price === 'free' ? 'Free' : 'Paid', remove: () => set((f) => ({ ...f, price: 'all' })) }] : []),
    ...(filters.instructor ? [{ key: 'inst', label: `Instructor: ${instructorById[filters.instructor].name}`, remove: () => set((f) => ({ ...f, instructor: null })) }] : []),
  ]

  // Keep the drawer from staying open when resizing up to desktop.
  useEffect(() => {
    if (!drawer) return
    const mq = window.matchMedia('(min-width: 64rem)')
    const onChange = () => mq.matches && setDrawer(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [drawer])

  const reset = () => setFilters({ ...emptyFilters, sort: filters.sort })

  return (
    <section id="explore" aria-labelledby="explore-title" className="section">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Course catalog"
          id="explore-title"
          title="Explore courses made for your next step."
          align="split"
          intro={`${courses.length} illustrative courses across six categories. Search by title, topic, skill or instructor, then narrow by level, duration and price.`}
        />

        <div className="mt-12 flex flex-col gap-3 sm:flex-row" data-reveal>
          <div className="relative flex-1">
            <label htmlFor="catalog-query" className="sr-only">
              Search courses
            </label>
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
            <input
              id="catalog-query"
              type="search"
              value={filters.query}
              onChange={(e) => set((f) => ({ ...f, query: e.target.value }))}
              placeholder="Search courses, topics, skills or instructors"
              className="field !min-h-[3.25rem] !rounded-full pr-12 pl-12"
              autoComplete="off"
              enterKeyHint="search"
            />
            {filters.query && (
              <button type="button" onClick={() => set((f) => ({ ...f, query: '' }))} className="icon-btn absolute top-1/2 right-1.5 size-10 -translate-y-1/2" aria-label="Clear search">
                <Icon name="close" className="size-4" />
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setDrawer(true)} className="btn btn-secondary flex-1 lg:hidden" aria-haspopup="dialog">
              <Icon name="filter" className="size-4" /> Filters {active > 0 && <span className="num grid size-5 place-items-center rounded-full bg-cobalt text-[0.6875rem] text-white">{active}</span>}
            </button>
            <label className="relative flex-1 sm:w-60 sm:flex-none">
              <span className="sr-only">Sort courses</span>
              <select value={filters.sort} onChange={(e) => set((f) => ({ ...f, sort: e.target.value as SortKey }))} className="field !min-h-[3.25rem] !rounded-full">
                {sortOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    Sort: {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block" aria-label="Course filters">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)] rounded-[1.5rem] bg-blue-soft/40 p-5 ring-1 ring-line">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="heading text-lg">Filters</h3>
                <button type="button" onClick={reset} disabled={active === 0} className="text-sm font-semibold text-cobalt disabled:text-muted disabled:opacity-60">
                  Reset
                </button>
              </div>
              <FilterPanel filters={filters} set={set} idPrefix="side" />
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
              <p className="mr-2 text-sm" role="status" aria-live="polite">
                <span className="num font-semibold">{results.length}</span> <span className="text-muted">{results.length === 1 ? 'course' : 'courses'}</span>
              </p>
              {chips.map((c) => (
                <button key={c.key} type="button" onClick={c.remove} className="tag min-h-8 bg-ink py-1 pr-2 pl-3 text-white hover:bg-ink-soft" aria-label={`Remove filter ${c.label}`}>
                  {c.label} <Icon name="close" className="size-3.5" />
                </button>
              ))}
              {chips.length > 1 && (
                <button type="button" onClick={reset} className="ml-1 text-sm font-semibold text-cobalt hover:underline">
                  Clear all
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="fade-in mt-6 rounded-[1.5rem] border-2 border-dashed border-line-strong p-10 text-center">
                <svg viewBox="0 0 64 64" className="mx-auto size-16 text-cobalt" aria-hidden="true">
                  <path d="M12 50h40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path d="M14 40A24 24 0 0 1 38 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="3 7" />
                  <circle cx="14" cy="40" r="3" fill="currentColor" />
                </svg>
                <h3 className="heading mt-4 text-xl">No courses match these filters yet</h3>
                <p className="mx-auto mt-2 max-w-md text-muted">Try removing a filter or searching for a broader topic, such as “design”, “data” or “writing”.</p>
                <button type="button" onClick={reset} className="btn btn-primary mt-6">
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {results.slice(0, limit).map((c, i) => (
                    <li key={c.id} className="rise-in" style={cssVars({ '--i': i % PAGE })}>
                      <CourseCard course={c} />
                    </li>
                  ))}
                </ul>
                {results.length > limit && (
                  <div className="mt-10 text-center">
                    <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-secondary">
                      Show more courses <span className="num text-muted">({results.length - limit} more)</span>
                    </button>
                  </div>
                )}
              </>
            )}
            {state.wishlist.length > 0 && (
              <p className="mt-8 flex items-center gap-2 text-sm text-muted">
                <Icon name="heart" className="size-4 fill-cobalt text-cobalt" />
                <span className="num">{state.wishlist.length}</span> saved to your demo wishlist — see the dashboard’s My Learning tab.
              </p>
            )}
          </div>
        </div>
      </div>

      <Modal open={drawer} onClose={() => setDrawer(false)} labelledBy="filters-title">
        <div className="drawer flex flex-col !bg-paper" style={cssVars({ '--drawer-w': '26rem' })}>
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 id="filters-title" className="heading text-xl">
              Filters
            </h2>
            <button type="button" onClick={() => setDrawer(false)} className="icon-btn" aria-label="Close filters">
              <Icon name="close" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">
            <FilterPanel filters={filters} set={set} idPrefix="drawer" />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-line p-4">
            <button type="button" onClick={reset} className="btn btn-secondary">
              Reset
            </button>
            <button type="button" onClick={() => setDrawer(false)} className="btn btn-primary">
              Show {results.length} {results.length === 1 ? 'course' : 'courses'}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
