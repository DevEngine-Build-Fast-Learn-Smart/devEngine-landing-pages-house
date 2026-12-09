import { COLLECTIONS, sneakers } from '../data/catalog.ts'
import { useStore, type CollectionFilter } from '../hooks/useStore.tsx'
import { SneakerCard } from '../components/products/SneakerCard.tsx'

export function FeaturedGrid() {
  const { activeCollection, setActiveCollection, newDropsOnly, setNewDropsOnly, showAll, setShowAll } = useStore()

  const filtered = sneakers.filter((s) => {
    if (activeCollection !== 'all' && s.collection !== activeCollection) return false
    if (newDropsOnly && !s.isNew) return false
    return true
  })

  const isFiltered = activeCollection !== 'all' || newDropsOnly
  const visible = isFiltered || showAll ? filtered : filtered.slice(0, 8)
  const hasMore = !isFiltered && !showAll && filtered.length > 8

  const tabs: Array<{ slug: CollectionFilter; label: string }> = [
    { slug: 'all', label: `All (${sneakers.length})` },
    ...COLLECTIONS.map((c) => ({ slug: c.slug, label: c.name })),
  ]

  return (
    <section id="featured-grid" data-reveal className="border-b border-light-gray bg-pure-white py-14 md:py-18">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-gray pb-6">
          <div>
            <p className="spec-label text-orange-ink">Curated Footwear Roster</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold tracking-[-0.03em] text-stride-black">
              THE NEXT PAIR.
            </h2>
            <p className="mt-1 text-[0.94rem] text-warm-gray">
              Find your everyday favorite. Sample BDT pricing — tap any pair to choose UK size.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Collection Pills */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sneakers by collection">
              {tabs.map((t) => {
                const active = activeCollection === t.slug
                return (
                  <button
                    key={t.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCollection(t.slug)}
                    className={`rounded-full px-3.5 py-1.5 text-[0.76rem] font-semibold transition-colors ${
                      active
                        ? 'bg-stride-black text-pure-white'
                        : 'border border-light-gray bg-off-white text-stride-black hover:border-stride-black'
                    }`}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>

            {/* Compact New Drops Filter */}
            <button
              type="button"
              aria-pressed={newDropsOnly}
              onClick={() => setNewDropsOnly(!newDropsOnly)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.72rem] font-semibold transition-colors ${
                newDropsOnly
                  ? 'border-electric-orange bg-electric-orange text-stride-black'
                  : 'border-light-gray bg-pure-white text-stride-black hover:border-electric-orange'
              }`}
            >
              New Drops Only
            </button>
          </div>
        </div>

        {/* Product Grid: 1 col @320px, 2 col sm+, 4 col lg */}
        {visible.length === 0 ? (
          <div className="my-12 rounded-2xl border border-light-gray bg-off-white p-8 text-center">
            <p className="font-display text-[1.1rem] font-bold">No sneakers match this filter combination.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCollection('all')
                setNewDropsOnly(false)
              }}
              className="mt-3 rounded-full bg-stride-black px-5 py-2 text-[0.8rem] font-semibold text-pure-white"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <SneakerCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Reveal Remaining Pairs Inline */}
        {(hasMore || (!isFiltered && showAll)) && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="stride-btn rounded-full border border-stride-black bg-off-white px-7 py-3 text-[0.82rem] font-bold text-stride-black hover:bg-stride-black hover:text-pure-white"
            >
              {hasMore ? `Show All ${sneakers.length} Pairs (+${filtered.length - 8})` : 'Show Fewer (8 Pairs)'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
