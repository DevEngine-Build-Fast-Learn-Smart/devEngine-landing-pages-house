import { useState } from 'react'
import { ProductCard } from '../components/ProductCard.tsx'
import { categories, products } from '../data/catalog.ts'
import { useShop, type Filter } from '../lib/shop.tsx'

const INITIAL = 8
const tabs: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  ...categories.map((c) => ({ id: c.id as Filter, label: c.short })),
]

export function Shop() {
  const { filter, setFilter } = useShop()
  const [expanded, setExpanded] = useState(false)
  const list = products.filter((p) => filter === 'all' || p.category === filter)
  const visible = expanded ? list : list.slice(0, INITIAL)
  const hidden = list.length - visible.length
  const label = filter === 'all' ? 'all collections' : categories.find((c) => c.id === filter)?.name

  return (
    <section id="shop" className="section section--cream" aria-labelledby="shop-title">
      <div className="shell">
        <div className="shop-head">
          <div data-reveal>
            <p className="eyebrow"><span className="num">02</span> Featured botanical collection</p>
            <h2 id="shop-title" className="display-2">Find your little <em>green corner.</em></h2>
            <p className="section-lede">Beautiful plants and thoughtful essentials for every kind of space.</p>
          </div>
          <div className="shop-filter">
            <div className="tabs" role="group" aria-label="Filter by collection">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="tab"
                  aria-pressed={filter === t.id}
                  onClick={() => {
                    setFilter(t.id)
                    setExpanded(false)
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="shop-count" aria-live="polite">
              <span className="num">{String(list.length).padStart(2, '0')}</span> {list.length === 1 ? 'item' : 'items'} in {label}
            </p>
          </div>
        </div>

        <div key={filter} className="grid-products">
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {hidden > 0 && (
          <div className="mt-12 flex justify-center">
            <button type="button" className="btn btn--line" onClick={() => setExpanded(true)}>
              Show {hidden} more
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
