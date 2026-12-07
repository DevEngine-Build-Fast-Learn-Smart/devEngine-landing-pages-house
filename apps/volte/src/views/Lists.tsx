import { useState } from 'react'
import { DeviceArt } from '../components/DeviceArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { categorySlug, money, productById, type Product } from '../data/catalog.ts'
import { link } from '../lib/router.ts'
import { COMPARE_LIMIT, useShop } from '../lib/shop.tsx'

function Crumbs({ here }: { here: string }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href={link('')}>Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{here}</span>
    </nav>
  )
}

export function Empty({ title, text, cta = 'Explore the collection' }: { title: string; text: string; cta?: string }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="btn btn-ink" href={link('shop')}>
        {cta}
      </a>
    </div>
  )
}

export function Compare() {
  const { compared, toggleCompare, clearCompare, add } = useShop()
  const [differences, setDifferences] = useState(false)
  const selected = compared.map(productById).filter((p): p is Product => Boolean(p))
  const keys = Array.from(new Set(selected.flatMap((p) => Object.keys(p.specs))))
  const differs = (key: string) => new Set(selected.map((p) => p.specs[key] ?? '—')).size > 1
  const rows = differences ? keys.filter(differs) : keys

  return (
    <section className="page shell" aria-labelledby="compare-title">
      <Crumbs here="Compare" />
      <SectionHead
        as="h1"
        id="compare-title"
        kicker={`Comparison · ${selected.length} of ${COMPARE_LIMIT}`}
        title="Every detail, side by side."
        intro="Only sample catalogue data appears here. Rows that differ are highlighted."
      />
      {selected.length ? (
        <>
          <div className="results-bar">
            <label className="check">
              <input type="checkbox" checked={differences} onChange={() => setDifferences(!differences)} disabled={selected.length < 2} />
              <span>Show differences only</span>
            </label>
            <button type="button" className="text-link" onClick={clearCompare}>
              Clear comparison
            </button>
          </div>
          <div className="compare-table" role="region" aria-label="Product comparison table" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Specification</span>
                  </th>
                  {selected.map((p) => (
                    <th key={p.id} scope="col">
                      <div className={`compare-art tone-${categorySlug(p.category)}`}>
                        <DeviceArt product={p} />
                      </div>
                      <a className="compare-name" href={link(`product/${p.slug}`)}>
                        {p.name}
                      </a>
                      <button type="button" className="text-link" onClick={() => toggleCompare(p.id)}>
                        Remove<span className="sr-only"> {p.name}</span>
                      </button>
                    </th>
                  ))}
                  {selected.length < COMPARE_LIMIT && (
                    <th scope="col" className="compare-add">
                      <a href={link('shop')}>
                        <Icon name="plus" />
                        Add a product
                      </a>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Sample price</th>
                  {selected.map((p) => (
                    <td key={p.id}>
                      <strong>{money(p.price)}</strong>
                      <button type="button" className="btn btn-ink btn-sm" onClick={() => add(p)}>
                        Add to bag<span className="sr-only"> {p.name}</span>
                      </button>
                    </td>
                  ))}
                  {selected.length < COMPARE_LIMIT && <td />}
                </tr>
                <tr>
                  <th scope="row">Category</th>
                  {selected.map((p) => (
                    <td key={p.id}>{p.subcategory}</td>
                  ))}
                  {selected.length < COMPARE_LIMIT && <td />}
                </tr>
                {rows.map((key) => (
                  <tr key={key} className={selected.length > 1 && differs(key) ? 'is-diff' : ''}>
                    <th scope="row">{key}</th>
                    {selected.map((p) => (
                      <td key={p.id}>{p.specs[key] ?? '—'}</td>
                    ))}
                    {selected.length < COMPARE_LIMIT && <td />}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {differences && rows.length === 0 && <p className="muted center">These products share every listed specification.</p>}
        </>
      ) : (
        <Empty title="Your comparison is waiting." text={`Choose up to ${COMPARE_LIMIT} products with the compare button on any card or product page.`} />
      )}
    </section>
  )
}

export function Saved() {
  const { saved } = useShop()
  const selected = saved.map(productById).filter((p): p is Product => Boolean(p))
  return (
    <section className="page shell" aria-labelledby="saved-title">
      <Crumbs here="Saved" />
      <SectionHead as="h1" id="saved-title" kicker={`Saved · ${selected.length}`} title="Your saved products" intro="Saved products stay in this browser only." />
      {selected.length ? (
        <div className="product-grid">
          <h2 className="sr-only">Saved products</h2>
          {selected.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <Empty title="Nothing saved yet." text="Tap the heart on any product to keep it here for later." />
      )}
    </section>
  )
}
