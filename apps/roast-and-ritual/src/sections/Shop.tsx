import { useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { brewName, collections, products } from '../data/catalog.ts'
import { useShop, type Filter } from '../lib/shop.tsx'

const INITIAL = 8
const chips: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'beans', label: 'Beans' },
  { id: 'ground', label: 'Ground & Instant' },
  { id: 'brewing', label: 'Brewing' },
]

export function Shop() {
  const { filter, setFilter, brew, clearBrew } = useShop()
  const [expanded, setExpanded] = useState(false)

  const list = products.filter((p) => (filter === 'all' || p.collection === filter) && (!brew || p.brew.includes(brew)))
  const visible = expanded ? list : list.slice(0, INITIAL)
  const hidden = list.length - visible.length
  const label = filter === 'all' ? 'all collections' : collections.find((c) => c.id === filter)?.name

  return (
    <section id="shop" className="section" aria-labelledby="shop-title">
      <div className="shell">
        <div className="shop-head">
          <div data-reveal>
            <p className="eyebrow">Featured coffee &amp; tools</p>
            <h2 id="shop-title" className="display-2">
              Find your daily ritual.
            </h2>
          </div>
          <div className="shop-filters">
            <div className="chips" role="group" aria-label="Filter by collection">
              {chips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className="chip"
                  aria-pressed={filter === chip.id}
                  onClick={() => {
                    setFilter(chip.id)
                    setExpanded(false)
                  }}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <p className="shop-count" aria-live="polite">
              <span className="mono">{String(list.length).padStart(2, '0')}</span> {list.length === 1 ? 'product' : 'products'} in{' '}
              {label}
              {brew && <> for {brewName(brew)}</>}
            </p>
            {brew && (
              <button type="button" className="brew-pill" onClick={clearBrew}>
                Brew method: {brewName(brew)}
                <Icon name="close" className="size-3.5" />
                <span className="sr-only">Clear brew method filter</span>
              </button>
            )}
          </div>
        </div>

        {list.length === 0 ? (
          <p className="empty">Nothing matches this combination yet. Try another collection.</p>
        ) : (
          <div key={`${filter}-${brew ?? 'any'}`} className="grid-products" data-filtered={filter !== 'all' || !!brew || undefined}>
            {visible.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        {hidden > 0 && (
          <div className="mt-10 flex justify-center">
            <button type="button" className="btn btn--outline" onClick={() => setExpanded(true)}>
              Show {hidden} more
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
