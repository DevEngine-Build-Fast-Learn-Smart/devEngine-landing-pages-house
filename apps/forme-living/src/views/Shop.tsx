import { useState } from 'react'
import {
  categories,
  categoryBySlug,
  productById,
  products,
  type CategorySlug,
  type MaterialSlug,
  type RoomSlug,
  type StyleSlug,
} from '../data/catalog.ts'
import { collections, materialsList, rooms, stylesList } from '../data/content.ts'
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
  type WidthBand,
} from '../lib/filters.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

type FilterControlsProps = {
  filters: FilterState
  update: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  lockedCategory?: CategorySlug
}

/** Top-level FilterControls component (required by React Compiler rules). */
function FilterControls({ filters, update, lockedCategory }: FilterControlsProps) {
  const effectiveCategory = lockedCategory || filters.category

  return (
    <div className="space-y-6 text-[0.84rem]">
      {!lockedCategory && (
        <div>
          <label htmlFor="flt-cat" className="eyebrow block">
            Category
          </label>
          <select
            id="flt-cat"
            value={filters.category}
            onChange={(e) => update('category', e.target.value as '' | CategorySlug)}
            className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
          >
            <option value="">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="flt-room" className="eyebrow block">
          Room
        </label>
        <select
          id="flt-room"
          value={filters.room}
          onChange={(e) => update('room', e.target.value as '' | RoomSlug)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
        >
          <option value="">All Rooms</option>
          {rooms.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="flt-mat" className="eyebrow block">
          Primary Material
        </label>
        <select
          id="flt-mat"
          value={filters.material}
          onChange={(e) => update('material', e.target.value as '' | MaterialSlug)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
        >
          <option value="">All Materials</option>
          {materialsList.map((m) => (
            <option key={m.slug} value={m.slug}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="flt-style" className="eyebrow block">
          Interior Style
        </label>
        <select
          id="flt-style"
          value={filters.style}
          onChange={(e) => update('style', e.target.value as '' | StyleSlug)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
        >
          <option value="">All Styles</option>
          {stylesList.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="flt-col" className="eyebrow block">
          Collection
        </label>
        <select
          id="flt-col"
          value={filters.collection}
          onChange={(e) => update('collection', e.target.value)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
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
        <label htmlFor="flt-width" className="eyebrow block">
          Footprint Width (cm)
        </label>
        <select
          id="flt-width"
          value={filters.widthBand}
          onChange={(e) => update('widthBand', e.target.value as WidthBand)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
        >
          <option value="">Any Width</option>
          <option value="compact">Compact (&le; 90 cm)</option>
          <option value="medium">Medium (91–165 cm)</option>
          <option value="wide">Statement (&gt; 165 cm)</option>
        </select>
      </div>

      <div>
        <label htmlFor="flt-price" className="eyebrow block">
          Sample Price Band (৳)
        </label>
        <select
          id="flt-price"
          value={filters.priceBand}
          onChange={(e) => update('priceBand', e.target.value as PriceBand)}
          className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
        >
          <option value="">All Prices</option>
          <option value="under-25000">Under ৳25,000</option>
          <option value="25000-75000">৳25,000 – ৳75,000</option>
          <option value="over-75000">Above ৳75,000</option>
        </select>
      </div>

      {/* Category-specific contextual filters */}
      {effectiveCategory === 'sofas-seating' && (
        <div>
          <label htmlFor="flt-seats" className="eyebrow block">
            Seating Capacity
          </label>
          <select
            id="flt-seats"
            value={filters.seats}
            onChange={(e) => update('seats', e.target.value)}
            className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
          >
            <option value="">All Capacities</option>
            <option value="1">Single Lounge / Dining</option>
            <option value="2+">2+ Seaters &amp; Modular</option>
          </select>
        </div>
      )}

      {effectiveCategory === 'tables' && (
        <div>
          <label htmlFor="flt-shape" className="eyebrow block">
            Table Silhouette
          </label>
          <select
            id="flt-shape"
            value={filters.shapeType}
            onChange={(e) => update('shapeType', e.target.value)}
            className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
          >
            <option value="">All Shapes</option>
            <option value="Rectangular">Rectangular</option>
            <option value="Round">Round</option>
          </select>
        </div>
      )}

      {effectiveCategory === 'lighting' && (
        <div>
          <label htmlFor="flt-mount" className="eyebrow block">
            Mounting Style
          </label>
          <select
            id="flt-mount"
            value={filters.mountingType}
            onChange={(e) => update('mountingType', e.target.value)}
            className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
          >
            <option value="">All Mountings</option>
            <option value="Floor">Floor Lamp</option>
            <option value="Table">Table / Desk</option>
            <option value="Ceiling">Ceiling Pendant</option>
            <option value="Wall">Wall Sconce</option>
          </select>
        </div>
      )}

      {effectiveCategory === 'bedroom' && (
        <div>
          <label htmlFor="flt-bed" className="eyebrow block">
            Bed Proportion
          </label>
          <select
            id="flt-bed"
            value={filters.bedSize}
            onChange={(e) => update('bedSize', e.target.value)}
            className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-ink"
          >
            <option value="">All Bedroom Pieces</option>
            <option value="Queen & King">Queen &amp; King Frames</option>
            <option value="Single / Companion">Companion Tables &amp; Storage</option>
          </select>
        </div>
      )}
    </div>
  )
}

export function Shop() {
  const route = useRoute()
  const { recentlyViewed } = useShop()
  const initialCategory = route.page === 'category' ? (route.value as CategorySlug) : ''
  const searchQuery =
    route.page === 'search' ? new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('q') ?? '' : ''

  const [prevSig, setPrevSig] = useState(`${route.page}:${route.value ?? ''}:${searchQuery}`)
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: initialCategory,
    term: searchQuery,
  })
  const [mobileFilters, setMobileFilters] = useState(false)

  const currentSig = `${route.page}:${route.value ?? ''}:${searchQuery}`
  if (prevSig !== currentSig) {
    setPrevSig(currentSig)
    setFilters({
      ...DEFAULT_FILTERS,
      category: initialCategory,
      term: searchQuery,
    })
  }

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearAll = () => {
    setFilters({ ...DEFAULT_FILTERS, category: initialCategory })
  }

  const activeCategory = categoryBySlug(initialCategory || filters.category)
  const visible = filterProducts(products, filters)
  const chips = activeFilterChips(filters)
  const recentItems = recentlyViewed
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4)

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-10 md:py-14">
      <div className="shell">
        {/* Page Header */}
        <div className="border-b border-line pb-8">
          <p className="eyebrow">
            {route.page === 'search' ? 'Catalog Search' : activeCategory ? activeCategory.tone : 'All Furniture & Objects'}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.04] text-ink">
            {route.page === 'search' && searchQuery
              ? `Results for "${searchQuery}"`
              : activeCategory
                ? activeCategory.name
                : 'Shop Architecture & Living'}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            {activeCategory
              ? activeCategory.lead
              : 'Filter 31 architectural pieces by room, material, style, footprint width and category-specific attributes.'}
          </p>

          {/* Top search + category pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={link('/shop')}
              className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-medium ${
                !initialCategory ? 'border-ink bg-ink text-ivory' : 'border-line bg-surface text-ink hover:border-ink'
              }`}
            >
              All ({products.length})
            </a>
            {categories.map((cat) => (
              <a
                key={cat.slug}
                href={link(`/category/${cat.slug}`)}
                className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-medium ${
                  initialCategory === cat.slug
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-line bg-surface text-ink hover:border-ink'
                }`}
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>

        {/* Utility Row: count, active chips, sort, mobile drawer toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="inline-flex items-center gap-2 border border-line bg-surface px-3.5 py-2 text-[0.76rem] font-medium uppercase tracking-[0.1em] text-ink lg:hidden"
            >
              <Icon.Sliders size={14} />
              <span>Filters</span>
            </button>
            <span className="text-[0.84rem] text-muted">
              Showing <strong className="font-semibold text-ink">{visible.length}</strong>{' '}
              {visible.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              inputMode="search"
              aria-label="Filter within results"
              value={filters.term}
              onChange={(e) => update('term', e.target.value)}
              placeholder="Keyword or cm size..."
              className="w-44 rounded-sm border border-line bg-surface px-3 py-1.5 text-[0.82rem] text-ink focus:border-forest focus:outline-none sm:w-52"
            />
            <select
              aria-label="Sort products"
              value={filters.sort}
              onChange={(e) => update('sort', e.target.value as SortKey)}
              className="rounded-sm border border-line bg-surface px-3 py-1.5 text-[0.82rem] text-ink"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="material">Material Family</option>
            </select>
          </div>
        </div>

        {/* Removable Filter Chips */}
        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilters(chip.clear)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[0.75rem] text-ink hover:border-ink"
              >
                <span>{chip.label}</span>
                <Icon.Close size={12} />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="px-2 py-1 text-[0.75rem] font-medium text-forest underline underline-offset-4"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Sidebar + Product Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[15.5rem_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-sm border border-line bg-surface p-5">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="text-[0.78rem] font-semibold uppercase tracking-[0.12em]">Refine Pieces</span>
                {chips.length > 0 && (
                  <button type="button" onClick={clearAll} className="text-[0.72rem] text-forest hover:underline">
                    Reset
                  </button>
                )}
              </div>
              <div className="mt-4">
                <FilterControls filters={filters} update={update} lockedCategory={initialCategory || undefined} />
              </div>
            </div>
          </aside>

          <div>
            {visible.length === 0 ? (
              <div className="rounded-sm border border-line bg-surface p-10 text-center">
                <p className="font-display text-[1.5rem] text-ink">No furniture matches those filters.</p>
                <p className="mt-2 text-[0.88rem] text-muted">
                  Try widening your width band, material filter or keyword query.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recently Viewed */}
        {recentItems.length > 0 && (
          <section className="mt-16 border-t border-line pt-12">
            <p className="eyebrow">Recently Inspected</p>
            <h2 className="mt-1 font-display text-[1.75rem] font-medium text-ink">Pieces you opened recently</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recentItems.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        open={mobileFilters}
        onClose={() => setMobileFilters(false)}
        labelledBy="mob-flt-title"
        className="w-[min(94vw,26rem)] rounded-sm border border-line bg-ivory p-5 text-ink"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h2 id="mob-flt-title" className="font-display text-[1.35rem] font-medium">
            Filter Catalog
          </h2>
          <button
            type="button"
            onClick={() => setMobileFilters(false)}
            aria-label="Close filters"
            className="flex h-8 w-8 items-center justify-center border border-line"
          >
            <Icon.Close size={16} />
          </button>
        </div>
        <div className="mt-4 max-h-[65vh] overflow-y-auto pr-1">
          <FilterControls filters={filters} update={update} lockedCategory={initialCategory || undefined} />
        </div>
        <div className="mt-5 flex gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={clearAll}
            className="flex-1 border border-line py-2.5 text-[0.74rem] uppercase tracking-[0.1em]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setMobileFilters(false)}
            className="flex-1 bg-ink py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-ivory"
          >
            Show {visible.length} Pieces
          </button>
        </div>
      </Modal>
    </main>
  )
}
