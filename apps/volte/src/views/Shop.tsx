import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { categories, products, type Category, type CategoryInfo } from '../data/catalog.ts'
import { budgets, type BudgetId } from '../data/content.ts'
import { link } from '../lib/router.ts'

type Sort = 'featured' | 'low' | 'high' | 'rating' | 'name'
const SORTS: Array<[Sort, string]> = [
  ['featured', 'Featured'],
  ['low', 'Price: low to high'],
  ['high', 'Price: high to low'],
  ['rating', 'Demo rating'],
  ['name', 'Name: A–Z'],
]

const haystack = (p: (typeof products)[number]) => `${p.name} ${p.family} ${p.category} ${p.subcategory} ${p.short} ${p.highlights.join(' ')}`.toLowerCase()

/** Shop, category and search results share one view; the route only sets the starting filters. */
export function Shop({ category, query }: { category?: CategoryInfo; query?: string }) {
  const [term, setTerm] = useState(query ?? '')
  const [active, setActive] = useState<Category | 'All'>(category?.name ?? 'All')
  const [budget, setBudget] = useState<BudgetId>('any')
  const [ready, setReady] = useState(false)
  const [sort, setSort] = useState<Sort>('featured')

  const shown = useMemo(() => {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean)
    const range = budgets.find((b) => b.id === budget) ?? budgets[0]
    return products
      .filter((p) => active === 'All' || p.category === active)
      .filter((p) => p.price >= range.min && p.price < range.max)
      .filter((p) => !ready || p.availability === 'Ready to explore')
      .filter((p) => words.every((w) => haystack(p).includes(w)))
      .sort((a, b) => {
        if (sort === 'low') return a.price - b.price
        if (sort === 'high') return b.price - a.price
        if (sort === 'rating') return b.rating - a.rating
        if (sort === 'name') return a.name.localeCompare(b.name)
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      })
  }, [active, budget, ready, sort, term])

  const filtered = Boolean(term) || active !== 'All' || budget !== 'any' || ready
  const reset = () => {
    setTerm('')
    setActive('All')
    setBudget('any')
    setReady(false)
  }
  const title = active !== 'All' ? `${active}` : query ? `Results for “${query}”` : 'Shop all technology'
  const info = categories.find((c) => c.name === active)

  return (
    <section className="page shell" aria-labelledby="shop-title">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        {active !== 'All' ? (
          <>
            <a href={link('shop')}>Shop</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{active}</span>
          </>
        ) : (
          <span aria-current="page">Shop</span>
        )}
      </nav>
      <header className="page-head">
        <div>
          <p className="kicker">{info ? info.lead : 'Technology catalogue'}</p>
          <h1 id="shop-title" className="display-lg">
            {title}
          </h1>
          <p className="page-intro">{info ? info.phrase : 'Every product in the VOLTÉ concept range.'} Prices, ratings and availability are illustrative.</p>
        </div>
      </header>

      <div className="toolbar">
        <label className="field field-search">
          <span className="field-label">Search</span>
          <span className="field-control">
            <Icon name="search" className="icon icon-sm" />
            <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Try “noise”, “OLED” or “watch”" />
          </span>
        </label>
        <label className="field">
          <span className="field-label">Budget</span>
          <select value={budget} onChange={(e) => setBudget(e.target.value as BudgetId)}>
            {budgets.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {SORTS.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={ready} onChange={() => setReady(!ready)} />
          <span>Ready to explore only</span>
        </label>
      </div>

      <div className="chips" role="group" aria-label="Filter by category">
        <button type="button" className="chip" aria-pressed={active === 'All'} onClick={() => setActive('All')}>
          All
        </button>
        {categories.map((c) => (
          <button key={c.slug} type="button" className="chip" aria-pressed={active === c.name} onClick={() => setActive(c.name)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="results-bar">
        <p role="status">
          <strong>{shown.length}</strong> {shown.length === 1 ? 'product' : 'products'}
        </p>
        {filtered && (
          <button type="button" className="text-link" onClick={reset}>
            Clear all filters
          </button>
        )}
      </div>

      <h2 className="sr-only">Products</h2>
      {shown.length ? (
        <div className="product-grid">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="search" className="icon icon-lg" />
          <h2>No products match this combination.</h2>
          <p>Try a broader budget, another category or a shorter search.</p>
          <button type="button" className="btn btn-ink" onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
