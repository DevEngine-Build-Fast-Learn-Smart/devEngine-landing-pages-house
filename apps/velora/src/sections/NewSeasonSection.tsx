import { ProductCard } from '../components/commerce/ProductCard.tsx'
import { products } from '../data/products.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const newSeason = products.filter((p) => p.categories.includes('new-arrivals')).sort((a, b) => b.added - a.added)

/** Section 06 — eight new arrivals; on phones the first spans both columns as a lead image. */
export function NewSeasonSection() {
  const { showCategory } = useStore()
  return (
    <section id="new-season" aria-labelledby="new-season-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="caps text-oxblood" data-reveal>
              New arrivals
            </p>
            <h2 id="new-season-title" className="display-xl mt-5" data-reveal>
              The New <em>Season.</em>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9" data-reveal>
            <p className="text-muted">Sculpted outerwear, fluid shirting and quiet leather — the first pieces of Collection 01.</p>
            <button type="button" className="caps link-line mt-5 py-2" onClick={() => showCategory('new-arrivals')}>
              View all new arrivals
            </button>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:mt-16 lg:grid-cols-4">
          {newSeason.slice(0, 8).map((p, i) => (
            <li key={p.id} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''} data-reveal style={cssVars({ '--reveal-delay': i % 4 })}>
              <ProductCard
                product={p}
                ratio={i === 0 ? 'aspect-[4/5] lg:aspect-[3/4]' : 'aspect-[3/4]'}
                priority={i === 0}
                sizes={i === 0 ? '(min-width: 1024px) 24vw, 100vw' : '(min-width: 1024px) 24vw, 48vw'}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
