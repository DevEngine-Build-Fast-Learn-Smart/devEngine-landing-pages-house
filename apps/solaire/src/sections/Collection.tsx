import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { products, styles } from '../data/catalog.ts'
import { useShop, type Filter } from '../lib/shop.tsx'

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
  { id: 'new', label: 'New arrivals' },
] as const
type Sort = (typeof SORTS)[number]['id']

const FILTERS: Array<{ id: Filter; label: string }> = [{ id: 'all', label: 'All frames' }, ...styles.map((s) => ({ id: s.id, label: s.name }))]

export function Collection() {
  const { filter, setFilter } = useShop()
  const [sort, setSort] = useState<Sort>('featured')

  const list = useMemo(() => {
    const base = products.filter((p) => filter === 'all' || p.style === filter)
    const order = new Map(products.map((p, i) => [p.id, i]))
    const byIndex = (a: (typeof base)[number], b: (typeof base)[number]) => order.get(a.id)! - order.get(b.id)!
    switch (sort) {
      case 'low':
        return [...base].sort((a, b) => a.price - b.price || byIndex(a, b))
      case 'high':
        return [...base].sort((a, b) => b.price - a.price || byIndex(a, b))
      case 'new':
        return [...base].sort((a, b) => (a.newRank ?? 99) - (b.newRank ?? 99) || byIndex(a, b))
      default:
        return base
    }
  }, [filter, sort])

  const label = FILTERS.find((f) => f.id === filter)?.label ?? 'All frames'

  return (
    <section id="collection" className="section collection" aria-labelledby="collection-title">
      <div className="shell">
        <div className="collection__head" data-reveal>
          <div>
            <p className="eyebrow"><span className="num">02</span> The collection</p>
            <h2 id="collection-title" className="display-2">Find Your <em>Frame.</em></h2>
            <p className="section-lede">Explore silhouettes made to complement your own sense of style.</p>
          </div>
        </div>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter by silhouette">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="sort">
            <Icon name="sort" className="size-4" />
            <label htmlFor="sort" className="sr-only">Sort frames</label>
            <select id="sort" className="sort__select" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>
        <p className="collection__status" aria-live="polite">
          {label} · <span className="num">{list.length}</span> {list.length === 1 ? 'frame' : 'frames'}
        </p>

        <div key={`${filter}-${sort}`} className="grid">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <p className="collection__note">
          Illustrative concept catalogue. Photography shows a comparable real frame, not the exact SOLAIRE colourway;
          measurements are examples. No lens protection or prescription claim is made.
        </p>
      </div>
    </section>
  )
}
