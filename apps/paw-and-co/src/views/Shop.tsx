import { useState } from 'react'
import {
  categories,
  categoryBySlug,
  money,
  products,
  type AgeGroup,
  type CategorySlug,
  type PetSize,
} from '../data/catalog.ts'
import { editorialImage } from '../data/images.ts'
import { filterCatalog, type CatalogQuery, type PetFilter, type SortKey } from '../lib/filters.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'

const SIZES: Array<PetSize | 'all'> = ['all', 'Small', 'Medium', 'Large', 'One Size']
const AGES: Array<AgeGroup | 'all'> = ['all', 'Puppy', 'Kitten', 'Adult', 'Senior']

export function Shop() {
  const route = useRoute()
  const { activePet } = useShop()

  const isDogs = route.page === 'dogs'
  const isCats = route.page === 'cats'
  const activeCat = route.page === 'category' ? categoryBySlug(route.value) : undefined
  const urlSearch =
    route.query && new URLSearchParams(route.query).get('q')
      ? decodeURIComponent(new URLSearchParams(route.query).get('q')!)
      : ''

  const [pet, setPet] = useState<PetFilter>(() => (isDogs ? 'Dog' : isCats ? 'Cat' : 'all'))
  const [catSlug, setCatSlug] = useState<CategorySlug | 'all'>(() => activeCat?.slug ?? 'all')
  const [size, setSize] = useState<PetSize | 'all'>('all')
  const [age, setAge] = useState<AgeGroup | 'all'>('all')
  const [availability, setAvailability] = useState<'all' | 'Sample In Stock' | 'Limited Demo'>('all')
  const [maxPrice, setMaxPrice] = useState<number>(10000)
  const [search, setSearch] = useState(urlSearch)
  const [sort, setSort] = useState<SortKey>('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Sync route-driven presets cleanly when navigating between /dogs, /cats, /category/:slug
  const effectivePet: PetFilter = isDogs ? 'Dog' : isCats ? 'Cat' : pet
  const effectiveCategory: CategorySlug | 'all' = activeCat ? activeCat.slug : catSlug

  const query: CatalogQuery = {
    pet: effectivePet,
    category: effectiveCategory,
    size,
    age,
    availability,
    maxPrice: maxPrice < 10000 ? maxPrice : undefined,
    search,
    sort,
  }

  const list = filterCatalog(products, query)

  const clearAll = () => {
    setPet('all')
    setCatSlug('all')
    setSize('all')
    setAge('all')
    setAvailability('all')
    setMaxPrice(10000)
    setSearch('')
  }

  const applyActivePet = () => {
    if (!activePet) return
    setPet(activePet.type)
    setSize(activePet.size)
    setAge(activePet.ageGroup)
    if (activePet.favoriteCategory !== 'all' && !activeCat) {
      setCatSlug(activePet.favoriteCategory)
    }
  }

  const heading = isDogs
    ? 'Shop for Dogs'
    : isCats
      ? 'Shop for Cats'
      : activeCat
        ? activeCat.name
        : route.page === 'search' && search
          ? `Search: “${search}”`
          : 'Shop All Pet Essentials'

  const intro = isDogs
    ? 'Balanced dry & wet dog food, walk kits, measured harnesses, tough fetch toys and plush rest cushions.'
    : isCats
      ? 'Indoor kibble, flaked bowls, feather wands, window baskets, architectural cat trees and low-tracking litter.'
      : activeCat
        ? activeCat.tone
        : `Explore all ${products.length} dog & cat sample essentials with transparent variant pricing.`

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.76rem] text-muted">
          <a href={link('/')} className="hover:text-coral-ink">
            Home
          </a>
          <span>/</span>
          <a href={link('/shop')} className="hover:text-coral-ink">
            Shop
          </a>
          {(isDogs || isCats || activeCat) && (
            <>
              <span>/</span>
              <span className="font-semibold text-deep-ink">{heading}</span>
            </>
          )}
        </nav>

        {/* Species Hero Banner when on /dogs or /cats */}
        {(isDogs || isCats) && (
          <div
            className={`mt-5 grid items-center gap-6 overflow-hidden rounded-3xl border border-line p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8 ${
              isDogs ? 'bg-soft-peach/65' : 'bg-lavender/45'
            }`}
          >
            <div>
              <p className="eyebrow">{isDogs ? 'Canine Aisle' : 'Feline Aisle'}</p>
              <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">{heading}</h1>
              <p className="mt-2 max-w-xl text-[0.94rem] text-muted">{intro}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={link('/pet-finder')}
                  className="rounded-full bg-deep-ink px-4 py-2 text-[0.76rem] font-semibold text-soft-ivory hover:bg-coral-ink"
                >
                  Open Pet Finder →
                </a>
                <a
                  href={link('/size-guide')}
                  className="rounded-full border border-line bg-soft-ivory px-4 py-2 text-[0.76rem] font-semibold text-deep-ink"
                >
                  Measurement Guide
                </a>
              </div>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-soft-ivory">
              <Picture
                image={editorialImage(
                  isDogs ? 'ed-dogs-banner' : 'ed-cats-banner',
                  isDogs ? 'Happy golden dog outdoors in park' : 'Domestic cat resting in natural window light',
                )}
                priority
                sizes="(max-width: 768px) 92vw, 480px"
                className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
          </div>
        )}

        {!isDogs && !isCats && (
          <div className="mt-4 border-b border-line pb-6">
            <p className="eyebrow">PAW &amp; CO. Catalog</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">{heading}</h1>
            <p className="mt-1.5 max-w-2xl text-[0.94rem] text-muted">{intro}</p>
          </div>
        )}

        {/* Quick Category Shortcut Chips */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          <a
            href={link('/shop')}
            onClick={() => {
              setCatSlug('all')
              setPet('all')
            }}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold transition-colors ${
              effectiveCategory === 'all' && effectivePet === 'all'
                ? 'border-deep-ink bg-deep-ink text-soft-ivory'
                : 'border-line bg-soft-ivory text-deep-ink hover:border-coral-ink'
            }`}
          >
            All ({products.length})
          </a>
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={link(`/category/${cat.slug}`)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold transition-colors ${
                effectiveCategory === cat.slug
                  ? 'border-deep-ink bg-deep-ink text-soft-ivory'
                  : 'border-line bg-soft-ivory text-deep-ink hover:border-coral-ink'
              }`}
            >
              {cat.shortName}
            </a>
          ))}
        </div>

        {/* Active Local Pet Profile Shortcut Bar */}
        {activePet && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-soft-ivory px-4 py-3 text-[0.8rem]">
            <div className="flex items-center gap-2">
              <Icon.Sparkle size={15} className="text-coral-ink" />
              <span>
                Shopping with <strong>{activePet.name}</strong> ({activePet.type} · {activePet.size} · {activePet.ageGroup} demo profile)
              </span>
            </div>
            <button
              type="button"
              onClick={applyActivePet}
              className="rounded-full bg-butter px-3.5 py-1 text-[0.74rem] font-bold text-deep-ink hover:bg-coral"
            >
              Apply {activePet.name}&rsquo;s Filters
            </button>
          </div>
        )}

        {/* Toolbar: Count, Filter Search, Sort & Mobile Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.84rem] text-muted">
            Showing <strong className="text-deep-ink">{list.length}</strong> sample items
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-soft-ivory px-3.5 py-2 text-[0.78rem] font-semibold lg:hidden"
            >
              <Icon.Sliders size={14} />
              <span>Filters</span>
            </button>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter items..."
              aria-label="Filter visible products"
              className="w-44 rounded-xl border border-line bg-soft-ivory px-3 py-2 text-[0.8rem] sm:w-56"
            />

            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-xl border border-line bg-soft-ivory px-3 py-2 text-[0.78rem] font-semibold"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {((effectivePet !== 'all' && !isDogs && !isCats) ||
          (effectiveCategory !== 'all' && !activeCat) ||
          size !== 'all' ||
          age !== 'all' ||
          availability !== 'all' ||
          maxPrice < 10000 ||
          search) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {effectivePet !== 'all' && !isDogs && !isCats && (
              <button
                type="button"
                onClick={() => setPet('all')}
                className="rounded-full bg-soft-peach px-3 py-1 text-[0.73rem] font-semibold text-deep-ink"
              >
                Pet: {effectivePet} ×
              </button>
            )}
            {size !== 'all' && (
              <button
                type="button"
                onClick={() => setSize('all')}
                className="rounded-full bg-soft-peach px-3 py-1 text-[0.73rem] font-semibold text-deep-ink"
              >
                Size: {size} ×
              </button>
            )}
            {age !== 'all' && (
              <button
                type="button"
                onClick={() => setAge('all')}
                className="rounded-full bg-lavender/70 px-3 py-1 text-[0.73rem] font-semibold text-deep-ink"
              >
                Age: {age} ×
              </button>
            )}
            {maxPrice < 10000 && (
              <button
                type="button"
                onClick={() => setMaxPrice(10000)}
                className="rounded-full bg-butter/60 px-3 py-1 text-[0.73rem] font-semibold text-deep-ink"
              >
                Under {money(maxPrice)} ×
              </button>
            )}
            <button type="button" onClick={clearAll} className="text-[0.74rem] font-semibold text-coral-ink underline">
              Reset filters
            </button>
          </div>
        )}

        {/* Sidebar Filters + Product Grid */}
        <div className="mt-7 grid gap-8 lg:grid-cols-[16.5rem_1fr]">
          <aside className={`${mobileFiltersOpen ? 'block' : 'hidden'} space-y-5 rounded-2xl border border-line bg-soft-ivory p-5 self-start lg:block`}>
            <div>
              <p className="eyebrow">Refine Results</p>
            </div>

            {!isDogs && !isCats && (
              <div>
                <p className="text-[0.75rem] font-bold text-deep-ink">Pet Suitability</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(['all', 'Dog', 'Cat', 'Dog and Cat'] as PetFilter[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPet(opt)}
                      className={`rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold ${
                        effectivePet === opt ? 'border-deep-ink bg-deep-ink text-soft-ivory' : 'border-line bg-light-surface text-deep-ink'
                      }`}
                    >
                      {opt === 'all' ? 'All Pets' : opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="paw-f-cat" className="block text-[0.75rem] font-bold text-deep-ink">
                Category
              </label>
              <select
                id="paw-f-cat"
                value={effectiveCategory}
                onChange={(e) => setCatSlug(e.target.value as CategorySlug | 'all')}
                disabled={Boolean(activeCat)}
                className="mt-1.5 w-full rounded-xl border border-line bg-light-surface px-3 py-2 text-[0.78rem]"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-[0.75rem] font-bold text-deep-ink">Size Range</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-2.5 py-1 text-[0.71rem] font-semibold ${
                      size === s ? 'border-deep-ink bg-deep-ink text-soft-ivory' : 'border-line bg-light-surface text-deep-ink'
                    }`}
                  >
                    {s === 'all' ? 'Any' : s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="paw-f-age" className="block text-[0.75rem] font-bold text-deep-ink">
                General Age Group (Filter Only)
              </label>
              <select
                id="paw-f-age"
                value={age}
                onChange={(e) => setAge(e.target.value as AgeGroup | 'all')}
                className="mt-1.5 w-full rounded-xl border border-line bg-light-surface px-3 py-2 text-[0.78rem]"
              >
                {AGES.map((a) => (
                  <option key={a} value={a}>
                    {a === 'all' ? 'All Life Stages' : a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="paw-f-price" className="block text-[0.75rem] font-bold text-deep-ink">
                Price Ceiling: {maxPrice >= 10000 ? 'Any' : money(maxPrice)}
              </label>
              <input
                id="paw-f-price"
                type="range"
                min={600}
                max={10000}
                step={400}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2 w-full accent-coral-ink"
              />
            </div>

            <div>
              <label htmlFor="paw-f-avail" className="block text-[0.75rem] font-bold text-deep-ink">
                Demo Availability
              </label>
              <select
                id="paw-f-avail"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as typeof availability)}
                className="mt-1.5 w-full rounded-xl border border-line bg-light-surface px-3 py-2 text-[0.78rem]"
              >
                <option value="all">All Statuses</option>
                <option value="Sample In Stock">Sample In Stock</option>
                <option value="Limited Demo">Limited Demo</option>
              </select>
            </div>
          </aside>

          <div>
            {list.length === 0 ? (
              <div className="rounded-3xl border border-line bg-soft-ivory p-10 text-center">
                <p className="font-display text-[1.4rem] font-bold text-deep-ink">No matching pet items found.</p>
                <p className="mt-1.5 text-[0.86rem] text-muted">Try resetting filters or broadening your price ceiling.</p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 rounded-xl bg-deep-ink px-5 py-2.5 text-[0.8rem] font-bold text-soft-ivory"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
