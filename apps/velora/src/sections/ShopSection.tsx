import { categoryLabels, filterCategories } from '../data/collections.ts'
import { allColors } from '../data/products.ts'
import { activeFilterCount, priceBands, sortOptions, type SortId } from '../lib/catalog.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'
import { ProductCard } from '../components/commerce/ProductCard.tsx'
import { CloseIcon, FilterIcon, SearchIcon } from '../components/ui/Icons.tsx'

/**
 * Section 07 — collection browsing. Category, search, sort and the filter sheet all
 * feed one pure `applyFilters` function in the store; results update live.
 */
export function ShopSection() {
  const { filters, results, dispatch, openPanel } = useStore()
  const set = (patch: Partial<typeof filters>) => dispatch({ type: 'filters', patch })
  const extra = filters.sizes.length + filters.colors.length + (filters.price ? 1 : 0)
  const anyActive = activeFilterCount(filters) > 0 || filters.sort !== 'featured'
  const heading = filters.category === 'all' ? 'All pieces' : categoryLabels[filters.category]

  const activeChips = [
    ...filters.sizes.map((s) => ({ label: `Size ${s}`, remove: () => set({ sizes: filters.sizes.filter((x) => x !== s) }) })),
    ...filters.colors.map((id) => ({
      label: allColors.find((c) => c.id === id)?.name ?? id,
      remove: () => set({ colors: filters.colors.filter((x) => x !== id) }),
    })),
    ...(filters.price ? [{ label: priceBands.find((b) => b.id === filters.price)!.label, remove: () => set({ price: null }) }] : []),
  ]

  return (
    <section id="shop" aria-labelledby="shop-title" className="section border-t border-stone">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="caps text-muted">The collection</p>
            <h2 id="shop-title" className="display-lg mt-3">
              {heading}
            </h2>
          </div>
          <label className="relative block w-full md:max-w-sm">
            <span className="sr-only">Search the collection</span>
            <SearchIcon size={18} className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-muted" />
            <input
              id="shop-search"
              type="search"
              value={filters.query}
              onChange={(event) => set({ query: event.target.value })}
              placeholder="Search by name, material or category"
              className="field pr-8 pl-7"
              autoComplete="off"
            />
            {filters.query && (
              <button type="button" onClick={() => set({ query: '' })} className="icon-btn absolute top-1/2 -right-2 size-10 -translate-y-1/2" aria-label="Clear search">
                <CloseIcon size={16} />
              </button>
            )}
          </label>
        </div>

        {/* Category chips — horizontally scrollable on small screens */}
        <div className="-mx-[var(--gutter)] mt-8 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
          <div className="flex w-max gap-2" role="group" aria-label="Category">
            <button type="button" className="chip" aria-pressed={filters.category === 'all'} onClick={() => set({ category: 'all' })}>
              All
            </button>
            {filterCategories.map((id) => (
              <button key={id} type="button" className="chip" aria-pressed={filters.category === id} onClick={() => set({ category: id })}>
                {categoryLabels[id]}
              </button>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-stone py-3">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => openPanel('filters')} className="caps flex min-h-11 items-center gap-2" aria-haspopup="dialog">
              <FilterIcon size={18} /> Filter{extra ? ` (${extra})` : ''}
            </button>
            <p className="text-[0.8125rem] text-muted" aria-live="polite">
              {results.length} {results.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {anyActive && (
              <button type="button" className="link-under min-h-11 text-[0.8125rem]" onClick={() => dispatch({ type: 'resetFilters' })}>
                Reset all
              </button>
            )}
            <label className="flex items-center gap-2">
              <span className="caps text-muted">Sort</span>
              <select className="field min-h-11 w-auto border-b-0 py-1 text-[0.875rem]" value={filters.sort} onChange={(e) => set({ sort: e.target.value as SortId })}>
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {activeChips.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Active filters">
            {activeChips.map((chip) => (
              <li key={chip.label}>
                <button type="button" onClick={chip.remove} className="chip normal-case tracking-normal" aria-label={`Remove filter ${chip.label}`}>
                  {chip.label} <CloseIcon size={13} />
                </button>
              </li>
            ))}
          </ul>
        )}

        {results.length === 0 ? (
          <div className="py-24 text-center">
            <p className="display-md">No pieces match your selection.</p>
            <p className="mt-3 text-muted">Try a different search, or clear some filters.</p>
            <button type="button" className="btn btn-ink mt-8" onClick={() => dispatch({ type: 'resetFilters' })}>
              Reset filters
            </button>
          </div>
        ) : (
          <ul key={JSON.stringify(filters)} className="grid-fade mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {results.map((p, i) => (
              <li key={p.id} style={cssVars({ '--i': i })}>
                <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw" />
              </li>
            ))}
          </ul>
        )}
        <p className="demo-tag mt-10">Illustrative catalogue and prices for a fictional fashion house. No live inventory.</p>
      </div>
    </section>
  )
}
