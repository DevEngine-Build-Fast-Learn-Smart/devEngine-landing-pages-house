import { useState } from 'react'
import {
  categories,
  categoryBySlug,
  productById,
  products,
  type CategorySlug,
} from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import {
  activeFilterChips,
  DEFAULT_FILTERS,
  filterProducts,
  type FilterState,
  type PriceBand,
  type SortKey,
} from '../lib/filters.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

type FilterPanelProps = {
  filters: FilterState
  update: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  lockedCategory?: CategorySlug
}

function FilterControls({ filters, update, lockedCategory }: FilterPanelProps) {
  const effectiveCategory = lockedCategory || filters.category
  const relevantProducts = effectiveCategory ? products.filter((p) => p.category === effectiveCategory) : products
  const subcats = Array.from(new Set(relevantProducts.map((p) => p.subcategory)))
  const families = Array.from(new Set(products.map((p) => p.family)))

  return (
    <div className="space-y-5 text-[0.84rem]">
      {!lockedCategory && (
        <div>
          <label htmlFor="dd-flt-cat" className="eyebrow block">
            Aisle
          </label>
          <select
            id="dd-flt-cat"
            value={filters.category}
            onChange={(e) => {
              update('category', e.target.value as '' | CategorySlug)
              update('subcategory', '')
            }}
            className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
          >
            <option value="">All Aisles ({products.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="dd-flt-sub" className="eyebrow block">
          Product Type
        </label>
        <select
          id="dd-flt-sub"
          value={filters.subcategory}
          onChange={(e) => update('subcategory', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">All Types</option>
          {subcats.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="dd-flt-col" className="eyebrow block">
          Curated Collection
        </label>
        <select
          id="dd-flt-col"
          value={filters.collection}
          onChange={(e) => update('collection', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">All Collections</option>
          {collections.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="dd-flt-fam" className="eyebrow block">
          Product Family
        </label>
        <select
          id="dd-flt-fam"
          value={filters.family}
          onChange={(e) => update('family', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">All Ranges</option>
          {families.map((fam) => (
            <option key={fam} value={fam}>
              {fam}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="dd-flt-diet" className="eyebrow block">
          Sample Food Tag
        </label>
        <select
          id="dd-flt-diet"
          value={filters.dietary}
          onChange={(e) => update('dietary', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">All Tags</option>
          <option value="Fresh Whole">Fresh Whole</option>
          <option value="Plant-Based">Plant-Based</option>
        </select>
      </div>

      <div>
        <label htmlFor="dd-flt-price" className="eyebrow block">
          Base Pack Price (৳)
        </label>
        <select
          id="dd-flt-price"
          value={filters.priceBand}
          onChange={(e) => update('priceBand', e.target.value as PriceBand)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">Any Price</option>
          <option value="under-100">Under ৳100</option>
          <option value="100-300">৳100 – ৳300</option>
          <option value="over-300">Over ৳300</option>
        </select>
      </div>

      <div>
        <label htmlFor="dd-flt-avail" className="eyebrow block">
          Demo Availability
        </label>
        <select
          id="dd-flt-avail"
          value={filters.availability}
          onChange={(e) => update('availability', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-pure-white px-3 py-2 text-ink"
        >
          <option value="">All Statuses</option>
          <option value="Available (Sample)">Available (Sample)</option>
          <option value="Limited Sample">Limited Sample</option>
        </select>
      </div>
    </div>
  )
}

export function Shop() {
  const route = useRoute()
  const { recentlyViewed } = useShop()
  const lockedCat = route.page === 'category' ? (route.value as CategorySlug) : undefined
  const urlQuery =
    route.page === 'search' ? new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('q') ?? '' : ''

  const [prevSig, setPrevSig] = useState(`${route.page}:${route.value ?? ''}:${urlQuery}`)
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: lockedCat ?? '',
    term: urlQuery,
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  const currentSig = `${route.page}:${route.value ?? ''}:${urlQuery}`
  if (prevSig !== currentSig) {
    setPrevSig(currentSig)
    setFilters({ ...DEFAULT_FILTERS, category: lockedCat ?? '', term: urlQuery })
  }

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetAll = () => setFilters({ ...DEFAULT_FILTERS, category: lockedCat ?? '' })

  const catInfo = categoryBySlug(lockedCat ?? filters.category)
  const visible = filterProducts(products, filters)
  const chips = activeFilterChips(filters, Boolean(lockedCat))
  const recent = recentlyViewed
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4)

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-8 md:py-12">
      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.78rem] text-muted">
          <a href={link('/')} className="hover:text-botanical">
            Home
          </a>
          <span>/</span>
          <span className="font-semibold text-ink">{catInfo?.name ?? (route.page === 'search' ? 'Search' : 'Shop All')}</span>
        </nav>

        <div className="mt-3 border-b border-line pb-6">
          <p className="eyebrow">{catInfo ? catInfo.tone : 'All 8 Grocery Aisles'}</p>
          <h1 className="mt-1 font-display text-[clamp(1.9rem,4vw,2.95rem)] font-bold text-ink">
            {route.page === 'search' && urlQuery
              ? `Search results for “${urlQuery}”`
              : catInfo?.name ?? 'Shop All Groceries'}
          </h1>
          <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
            {catInfo?.lead ?? 'Browse 51 everyday food, dairy, bakery, produce, pantry and household items with transparent pack-size unit rates.'}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={link('/shop')}
              className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold ${
                !lockedCat ? 'border-botanical bg-botanical text-pure-white' : 'border-line bg-soft-surface text-ink'
              }`}
            >
              All ({products.length})
            </a>
            {categories.map((c) => (
              <a
                key={c.slug}
                href={link(`/category/${c.slug}`)}
                className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold ${
                  lockedCat === c.slug
                    ? 'border-botanical bg-botanical text-pure-white'
                    : 'border-line bg-soft-surface text-ink hover:border-botanical'
                }`}
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>

        {/* Utility row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-soft-surface px-3.5 py-2 text-[0.78rem] font-semibold text-ink lg:hidden"
            >
              <Icon.Sliders size={14} />
              <span>Filters</span>
            </button>
            <p className="text-[0.84rem] text-muted">
              Showing <strong className="text-ink">{visible.length}</strong> {visible.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              inputMode="search"
              aria-label="Filter items by keyword"
              value={filters.term}
              onChange={(e) => update('term', e.target.value)}
              placeholder="Filter items..."
              className="w-40 rounded-lg border border-line bg-soft-surface px-3 py-1.5 text-[0.82rem] text-ink sm:w-48"
            />
            <select
              aria-label="Sort groceries"
              value={filters.sort}
              onChange={(e) => update('sort', e.target.value as SortKey)}
              className="rounded-lg border border-line bg-soft-surface px-3 py-1.5 text-[0.82rem] font-medium text-ink"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="category">Aisle</option>
            </select>
          </div>
        </div>

        {/* Active filter chips */}
        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {chips.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setFilters(ch.clear)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft-mint px-3 py-1 text-[0.74rem] font-semibold text-botanical"
              >
                <span>{ch.label}</span>
                <Icon.Close size={12} />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="px-2 py-1 text-[0.75rem] font-semibold text-coral-ink underline underline-offset-4"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="mt-7 grid gap-8 lg:grid-cols-[15.5rem_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-line bg-soft-surface p-5">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="text-[0.8rem] font-bold uppercase tracking-[0.08em]">Refine Aisle</span>
                {chips.length > 0 && (
                  <button type="button" onClick={resetAll} className="text-[0.74rem] font-semibold text-botanical">
                    Reset
                  </button>
                )}
              </div>
              <div className="mt-4">
                <FilterControls filters={filters} update={update} lockedCategory={lockedCat} />
              </div>
            </div>
          </aside>

          <div>
            {visible.length === 0 ? (
              <div className="rounded-xl border border-line bg-soft-surface p-10 text-center">
                <p className="font-display text-[1.45rem] font-bold text-ink">No matching groceries found</p>
                <p className="mt-2 text-[0.88rem] text-muted">Try clearing one of the active filters above.</p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="mt-5 rounded-xl bg-botanical px-5 py-2.5 text-[0.8rem] font-semibold text-pure-white"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>

        {recent.length > 0 && (
          <section className="mt-14 border-t border-line pt-10">
            <p className="eyebrow">Recently Viewed</p>
            <h2 className="mt-1 font-display text-[1.6rem] font-bold text-ink">Inspect again</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recent.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </section>
        )}
      </div>

      <Modal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        labelledBy="dd-mob-flt"
        className="w-[min(94vw,24rem)] rounded-2xl border border-line bg-pure-white p-5 text-ink"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h2 id="dd-mob-flt" className="font-display text-[1.3rem] font-bold">
            Filter Groceries
          </h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line"
          >
            <Icon.Close size={16} />
          </button>
        </div>
        <div className="mt-4 max-h-[65vh] overflow-y-auto pr-1">
          <FilterControls filters={filters} update={update} lockedCategory={lockedCat} />
        </div>
        <div className="mt-5 flex gap-2 border-t border-line pt-4">
          <button type="button" onClick={resetAll} className="flex-1 rounded-lg border border-line py-2.5 text-[0.78rem] font-semibold">
            Reset
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex-1 rounded-lg bg-botanical py-2.5 text-[0.78rem] font-bold text-pure-white"
          >
            Show {visible.length} Items
          </button>
        </div>
      </Modal>
    </main>
  )
}
