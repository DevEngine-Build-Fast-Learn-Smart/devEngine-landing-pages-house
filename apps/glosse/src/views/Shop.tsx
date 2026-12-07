import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import {
  categories,
  categoryBySlug,
  productById,
  products,
  type CategorySlug,
  type Undertone,
} from '../data/catalog.ts'
import { categoryFaq, collections } from '../data/content.ts'
import { images, type ImageKey } from '../data/images.ts'
import {
  activeFilterChips,
  DEFAULT_FILTERS,
  filterProducts,
  type FeelFilter,
  type FilterState,
  type PriceBand,
  type ScentPref,
  type SizeBucket,
  type SortKey,
} from '../lib/filters.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

const CAT_BANNER: Record<CategorySlug, ImageKey> = {
  skincare: 'catSkincare',
  makeup: 'catMakeup',
  fragrance: 'catFragrance',
  'body-hair': 'catBodyHair',
  'tools-accessories': 'catTools',
}

type FilterControlsProps = {
  lockedCategory?: CategorySlug
  activeCat: '' | CategorySlug
  filters: FilterState
  setFilters: Dispatch<SetStateAction<FilterState>>
  types: string[]
  families: string[]
  finishes: string[]
  coverages: string[]
  formats: string[]
  scentProfiles: string[]
  shadeFamilies: string[]
}

function FilterControls({
  lockedCategory,
  activeCat,
  filters,
  setFilters,
  types,
  families,
  finishes,
  coverages,
  formats,
  scentProfiles,
  shadeFamilies,
}: FilterControlsProps) {
  return (
    <div className="filters-stack">
      {!lockedCategory && (
        <div className="filter-group">
          <label htmlFor="f-cat">Category</label>
          <select
            id="f-cat"
            value={filters.category}
            onChange={(e) => setFilters((s) => ({ ...s, category: e.target.value as '' | CategorySlug, type: '' }))}
          >
            <option value="">All categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="filter-group">
        <label htmlFor="f-type">Product type</label>
        <select
          id="f-type"
          value={filters.type}
          onChange={(e) => setFilters((s) => ({ ...s, type: e.target.value }))}
        >
          <option value="">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="f-price">Sample price range</label>
        <select
          id="f-price"
          value={filters.priceBand}
          onChange={(e) => setFilters((s) => ({ ...s, priceBand: e.target.value as PriceBand }))}
        >
          <option value="">Any price</option>
          <option value="under-2000">Under ৳2,000</option>
          <option value="2000-4000">৳2,000 – ৳4,000</option>
          <option value="over-4000">Over ৳4,000</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="f-collection">Collection</label>
        <select
          id="f-collection"
          value={filters.collection}
          onChange={(e) => setFilters((s) => ({ ...s, collection: e.target.value }))}
        >
          <option value="">All collections</option>
          {collections.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="f-family">Product line</label>
        <select
          id="f-family"
          value={filters.family}
          onChange={(e) => setFilters((s) => ({ ...s, family: e.target.value }))}
        >
          <option value="">All lines</option>
          {families.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {(!activeCat || activeCat === 'skincare' || activeCat === 'body-hair' || activeCat === 'makeup') && (
        <div className="filter-group">
          <label htmlFor="f-feel">Texture</label>
          <select
            id="f-feel"
            value={filters.feel}
            onChange={(e) => setFilters((s) => ({ ...s, feel: e.target.value as FeelFilter }))}
          >
            <option value="">All textures</option>
            <option value="light">Light &amp; fluid</option>
            <option value="cream">Soft &amp; creamy</option>
            <option value="rich">Rich &amp; cushioned</option>
            <option value="oil">Silky oils</option>
          </select>
        </div>
      )}

      {(!activeCat || activeCat === 'skincare' || activeCat === 'body-hair') && (
        <div className="filter-group">
          <label htmlFor="f-scent-pref">Fragrance preference</label>
          <select
            id="f-scent-pref"
            value={filters.scentPref}
            onChange={(e) => setFilters((s) => ({ ...s, scentPref: e.target.value as ScentPref }))}
          >
            <option value="">Any</option>
            <option value="unscented">Without added fragrance</option>
            <option value="scented">Scented formulas</option>
          </select>
        </div>
      )}

      {(!activeCat || activeCat === 'makeup' || activeCat === 'tools-accessories') && shadeFamilies.length > 0 && (
        <div className="filter-group">
          <label htmlFor="f-shade-fam">Shade / colour family</label>
          <select
            id="f-shade-fam"
            value={filters.shadeFamily}
            onChange={(e) => setFilters((s) => ({ ...s, shadeFamily: e.target.value }))}
          >
            <option value="">All shade families</option>
            {shadeFamilies.map((fam) => (
              <option key={fam} value={fam}>
                {fam}
              </option>
            ))}
          </select>
        </div>
      )}

      {(!activeCat || activeCat === 'makeup') && (
        <>
          <div className="filter-group">
            <label htmlFor="f-undertone">Undertone</label>
            <select
              id="f-undertone"
              value={filters.undertone}
              onChange={(e) => setFilters((s) => ({ ...s, undertone: e.target.value as '' | Undertone }))}
            >
              <option value="">All undertones</option>
              <option value="cool">Cool</option>
              <option value="neutral">Neutral</option>
              <option value="warm">Warm</option>
            </select>
          </div>

          {finishes.length > 0 && (
            <div className="filter-group">
              <label htmlFor="f-finish">Finish</label>
              <select
                id="f-finish"
                value={filters.finish}
                onChange={(e) => setFilters((s) => ({ ...s, finish: e.target.value }))}
              >
                <option value="">All finishes</option>
                {finishes.map((fin) => (
                  <option key={fin} value={fin}>
                    {fin}
                  </option>
                ))}
              </select>
            </div>
          )}

          {coverages.length > 0 && (
            <div className="filter-group">
              <label htmlFor="f-cov">Coverage</label>
              <select
                id="f-cov"
                value={filters.coverage}
                onChange={(e) => setFilters((s) => ({ ...s, coverage: e.target.value }))}
              >
                <option value="">Any coverage</option>
                {coverages.map((cov) => (
                  <option key={cov} value={cov}>
                    {cov}
                  </option>
                ))}
              </select>
            </div>
          )}
        </>
      )}

      {(activeCat === 'fragrance' || !activeCat) && scentProfiles.length > 0 && (
        <div className="filter-group">
          <label htmlFor="f-scent-profile">Scent profile</label>
          <select
            id="f-scent-profile"
            value={filters.scentProfile}
            onChange={(e) => setFilters((s) => ({ ...s, scentProfile: e.target.value }))}
          >
            <option value="">All scent profiles</option>
            {scentProfiles.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="filter-group">
        <label htmlFor="f-format">Format</label>
        <select
          id="f-format"
          value={filters.format}
          onChange={(e) => setFilters((s) => ({ ...s, format: e.target.value }))}
        >
          <option value="">All formats</option>
          {formats.map((fmt) => (
            <option key={fmt} value={fmt}>
              {fmt}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="f-size">Size range</label>
        <select
          id="f-size"
          value={filters.sizeBucket}
          onChange={(e) => setFilters((s) => ({ ...s, sizeBucket: e.target.value as SizeBucket }))}
        >
          <option value="">All sizes</option>
          <option value="travel">Travel &amp; minis (≤35 ml / g)</option>
          <option value="standard">Standard (40–149 ml)</option>
          <option value="generous">Generous (150 ml+)</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="f-rating">Sample rating</label>
        <select
          id="f-rating"
          value={filters.minRating}
          onChange={(e) => setFilters((s) => ({ ...s, minRating: e.target.value as '' | '4.5' | '4.7' }))}
        >
          <option value="">Any sample rating</option>
          <option value="4.5">4.5★ &amp; up (illustrative)</option>
          <option value="4.7">4.7★ &amp; up (illustrative)</option>
        </select>
      </div>

      <div className="filter-toggles">
        <label className="check-row">
          <input
            type="checkbox"
            checked={filters.onlyNew}
            onChange={(e) => setFilters((s) => ({ ...s, onlyNew: e.target.checked }))}
          />
          <span>New arrivals only</span>
        </label>
        <label className="check-row">
          <input
            type="checkbox"
            checked={filters.onlyFeatured}
            onChange={(e) => setFilters((s) => ({ ...s, onlyFeatured: e.target.checked }))}
          />
          <span>Featured &amp; bestsellers</span>
        </label>
      </div>
    </div>
  )
}

export function ShopView({
  lockedCategory,
  initialTerm = '',
  mode = 'shop',
}: {
  lockedCategory?: CategorySlug
  initialTerm?: string
  mode?: 'shop' | 'category' | 'search'
}) {
  const { recentlyViewed, recentSearches, recordSearch } = useShop()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Read optional ?type=... from hash query if supplied by mega menu
  const initialType = (() => {
    const query = location.hash.split('?')[1]
    if (!query) return ''
    return new URLSearchParams(query).get('type') || ''
  })()

  const [filters, setFilters] = useState<FilterState>(() => ({
    ...DEFAULT_FILTERS,
    category: lockedCategory ?? '',
    term: initialTerm,
    type: initialType,
  }))

  // Sync lockedCategory / initialTerm when route changes
  const [prevKey, setPrevKey] = useState(`${lockedCategory ?? ''}|${initialTerm}|${initialType}`)
  const currentKey = `${lockedCategory ?? ''}|${initialTerm}|${initialType}`
  if (prevKey !== currentKey) {
    setPrevKey(currentKey)
    setFilters({
      ...DEFAULT_FILTERS,
      category: lockedCategory ?? '',
      term: initialTerm,
      type: initialType,
    })
  }

  const activeCategoryInfo = lockedCategory ? categoryBySlug(lockedCategory) : undefined
  const activeCat = lockedCategory || filters.category

  const baseList = useMemo(
    () => (activeCat ? products.filter((p) => p.category === activeCat) : products),
    [activeCat],
  )

  const types = useMemo(() => [...new Set(baseList.map((p) => p.type))].sort(), [baseList])
  const families = useMemo(() => [...new Set(baseList.map((p) => p.family))].sort(), [baseList])
  const finishes = useMemo(
    () => [...new Set(baseList.map((p) => p.finish).filter(Boolean) as string[])].sort(),
    [baseList],
  )
  const coverages = useMemo(
    () => [...new Set(baseList.map((p) => p.coverage).filter(Boolean) as string[])].sort(),
    [baseList],
  )
  const formats = useMemo(
    () => [...new Set(baseList.map((p) => p.format).filter(Boolean) as string[])].sort(),
    [baseList],
  )
  const scentProfiles = useMemo(
    () => [...new Set(baseList.map((p) => p.scent?.family).filter(Boolean) as string[])].sort(),
    [baseList],
  )
  const shadeFamilies = useMemo(
    () =>
      [...new Set(baseList.flatMap((p) => p.shades?.map((s) => s.family) ?? []))].sort(),
    [baseList],
  )

  const results = useMemo(() => filterProducts(products, filters), [filters])
  const chips = useMemo(() => activeFilterChips(filters, Boolean(lockedCategory)), [filters, lockedCategory])

  const resetAll = () => {
    setFilters({ ...DEFAULT_FILTERS, category: lockedCategory ?? '' })
  }

  const viewedProducts = recentlyViewed.map((id) => productById(id)).filter(Boolean)

  const filterProps: FilterControlsProps = {
    lockedCategory,
    activeCat,
    filters,
    setFilters,
    types,
    families,
    finishes,
    coverages,
    formats,
    scentProfiles,
    shadeFamilies,
  }

  return (
    <section className="shell page shop-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        {activeCategoryInfo ? (
          <>
            <a href={link('shop')}>Shop</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{activeCategoryInfo.name}</span>
          </>
        ) : (
          <span aria-current="page">{mode === 'search' ? 'Search' : 'Shop'}</span>
        )}
      </nav>

      <header className={`shop-hero ${activeCategoryInfo ? 'has-media' : ''}`}>
        <div>
          <p className="eyebrow">
            {activeCategoryInfo
              ? `${activeCategoryInfo.mood} · Category`
              : mode === 'search'
                ? 'Catalogue Search'
                : 'The GLOSSÉ Catalogue'}
          </p>
          <h1>
            {activeCategoryInfo
              ? activeCategoryInfo.name
              : mode === 'search'
                ? 'Search the collection.'
                : 'Every piece, thoughtfully arranged.'}
          </h1>
          <p className="page-lead">
            {activeCategoryInfo
              ? activeCategoryInfo.lead
              : 'All 29 sample products are fictional demonstration items. Filter by texture, shade, scent profile, or product line.'}
          </p>
        </div>

        {activeCategoryInfo && (
          <div className="shop-hero-media">
            <Picture image={images[CAT_BANNER[activeCategoryInfo.slug]]} sizes="(max-width: 800px) 100vw, 380px" priority />
          </div>
        )}
      </header>

      {/* Category quick nav rail */}
      <div className="filter-rail" role="navigation" aria-label="Category shortcuts">
        <a href={link('shop')} className={!activeCat ? 'is-active' : ''}>
          All ({products.length})
        </a>
        {categories.map((c) => (
          <a
            key={c.slug}
            href={link(`category/${c.slug}`)}
            className={activeCat === c.slug ? 'is-active' : ''}
          >
            {c.name} ({products.filter((p) => p.category === c.slug).length})
          </a>
        ))}
      </div>

      {/* Top search & sort toolbar */}
      <div className="shop-toolbar">
        <form
          className="shop-search-box"
          onSubmit={(e) => {
            e.preventDefault()
            if (filters.term.trim()) recordSearch(filters.term.trim())
          }}
        >
          <Icon name="search" className="icon icon-xs" />
          <label htmlFor="shop-search-input" className="sr-only">
            Filter products by keyword
          </label>
          <input
            id="shop-search-input"
            type="text"
            inputMode="search"
            value={filters.term}
            onChange={(e) => setFilters((s) => ({ ...s, term: e.target.value }))}
            placeholder="Filter by name, shade, scent or ingredient..."
          />
          {filters.term && (
            <button
              type="button"
              className="clear-inline"
              onClick={() => setFilters((s) => ({ ...s, term: '' }))}
            >
              Clear
            </button>
          )}
        </form>

        <div className="shop-toolbar-right">
          <button
            type="button"
            className="button button-outline mobile-filter-btn"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <Icon name="sliders" className="icon icon-xs" />
            Filters {chips.length > 0 ? `(${chips.length})` : ''}
          </button>

          <label className="sort-select">
            <span>Sort</span>
            <select
              value={filters.sort}
              onChange={(e) => setFilters((s) => ({ ...s, sort: e.target.value as SortKey }))}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="rating-desc">Sample rating</option>
            </select>
          </label>
        </div>
      </div>

      {mode === 'search' && recentSearches.length > 0 && !filters.term && (
        <div className="recent-search-strip">
          <span>Recent searches:</span>
          {recentSearches.map((term) => (
            <button
              key={term}
              type="button"
              className="chip-btn"
              onClick={() => setFilters((s) => ({ ...s, term }))}
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Applied filter chips */}
      {chips.length > 0 && (
        <div className="applied-chips" aria-label="Applied filters">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="applied-chip"
              onClick={() => setFilters((prev) => chip.clear(prev))}
            >
              <span>{chip.label}</span>
              <Icon name="close" className="icon icon-xs" />
            </button>
          ))}
          <button type="button" className="clear-all-link" onClick={resetAll}>
            Clear all
          </button>
        </div>
      )}

      <div className="shop-layout">
        <aside className="shop-sidebar" aria-label="Product filters">
          <div className="sidebar-head">
            <h2>Filters</h2>
            {chips.length > 0 && (
              <button type="button" onClick={resetAll} className="clear-all-link">
                Reset
              </button>
            )}
          </div>
          <FilterControls {...filterProps} />
        </aside>

        <div className="shop-main">
          <p className="result-count" aria-live="polite">
            Showing {results.length} {results.length === 1 ? 'sample product' : 'sample products'}
          </p>

          {results.length > 0 ? (
            <div className="product-grid shop-grid">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">No matches</p>
              <h2>Nothing matches that exact combination.</h2>
              <p>Try removing one or more filters or clearing your search query.</p>
              <button type="button" className="button button-dark" onClick={resetAll}>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Category FAQ when viewing a specific category */}
      {activeCategoryInfo && (
        <section className="category-faq-box">
          <p className="eyebrow">{activeCategoryInfo.name} · Questions</p>
          <div className="faq-list">
            {categoryFaq[activeCategoryInfo.slug].map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Recently viewed strip */}
      {viewedProducts.length > 0 && (
        <section className="recently-viewed">
          <p className="eyebrow">Recently Viewed</p>
          <div className="product-grid">
            {viewedProducts.slice(0, 4).map((p) => p && <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Mobile filter drawer */}
      <Modal
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        labelledBy="mobile-filter-title"
        className="dialog-drawer"
      >
        <div className="bag-drawer-inner">
          <header className="drawer-head">
            <div>
              <p className="eyebrow">Refine Catalogue</p>
              <h2 id="mobile-filter-title">Filters ({results.length})</h2>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
            >
              <Icon name="close" className="icon icon-sm" />
            </button>
          </header>
          <div className="drawer-body filter-drawer-body">
            <FilterControls {...filterProps} />
          </div>
          <div className="drawer-foot">
            <div className="drawer-actions">
              <button type="button" className="button button-outline" onClick={resetAll}>
                Clear all
              </button>
              <button
                type="button"
                className="button button-dark grow"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {results.length} results
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  )
}
