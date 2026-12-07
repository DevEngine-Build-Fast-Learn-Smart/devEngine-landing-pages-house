import { useState } from 'react'
import { categorySlug, finishes, money, productById, products, type Product } from '../data/catalog.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { link, navigate } from '../lib/router.ts'
import { bagTotals, useShop } from '../lib/shop.tsx'
import { LineItem } from '../views/Bag.tsx'
import { DeviceArt } from './DeviceArt.tsx'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'

function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" className="icon-btn dialog-close" onClick={onClick} aria-label={label}>
      <Icon name="close" />
    </button>
  )
}

export function Dialogs() {
  const { dialog, close } = useShop()
  const quickId = useLatest(dialog?.kind === 'quick' ? dialog.productId : null)
  const quick = quickId ? productById(quickId) : undefined
  return (
    <>
      <Modal open={dialog?.kind === 'quick'} onClose={close} labelledBy="quick-title" className="dialog-quick">
        {quick && <QuickView key={quick.id} product={quick} />}
      </Modal>
      <Modal open={dialog?.kind === 'bag'} onClose={close} labelledBy="bag-title" className="dialog-drawer">
        <BagDrawer />
      </Modal>
      <Modal open={dialog?.kind === 'search'} onClose={close} labelledBy="search-title" className="dialog-search">
        <SearchPanel />
      </Modal>
    </>
  )
}

function QuickView({ product }: { product: Product }) {
  const { add, close, toggleSaved, toggleCompare, saved, compared } = useShop()
  const [color, setColor] = useState(product.colors[0])
  const isSaved = saved.includes(product.id)
  const isCompared = compared.includes(product.id)
  return (
    <div className="quick">
      <CloseButton onClick={close} label="Close quick view" />
      <div className={`quick-stage tone-${categorySlug(product.category)}`}>
        <DeviceArt product={product} color={color} />
      </div>
      <div className="quick-copy">
        <p className="kicker">
          Quick view · {product.subcategory}
        </p>
        <h2 id="quick-title" className="display-sm">
          {product.name}
        </h2>
        <p className="muted">{product.short}</p>
        <p className="price price-lg">
          {money(product.price)}
          {product.previousPrice && <del>{money(product.previousPrice)}</del>}
        </p>
        <fieldset className="swatches">
          <legend>
            Finish: <strong>{color}</strong>
          </legend>
          <div className="swatch-row">
            {product.colors.map((item) => (
              <button key={item} type="button" className="swatch" aria-pressed={item === color} onClick={() => setColor(item)}>
                <span className="swatch-dot" style={{ background: finishes[item] }} aria-hidden="true" />
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="quick-actions">
          <button
            type="button"
            className="btn btn-blue btn-grow"
            onClick={() => {
              add(product, color)
              close()
            }}
          >
            <Icon name="bag" className="icon icon-sm" /> Add to bag
          </button>
          <button type="button" className={`icon-btn ${isSaved ? 'is-on' : ''}`} aria-pressed={isSaved} aria-label={`Save ${product.name}`} onClick={() => toggleSaved(product.id)}>
            <Icon name="heart" filled={isSaved} />
          </button>
          <button type="button" className={`icon-btn ${isCompared ? 'is-on' : ''}`} aria-pressed={isCompared} aria-label={`Compare ${product.name}`} onClick={() => toggleCompare(product.id)}>
            <Icon name="compare" />
          </button>
        </div>
        <a className="text-link" href={link(`product/${product.slug}`)} onClick={close}>
          View full details <Icon name="arrow" className="icon icon-sm" />
        </a>
      </div>
    </div>
  )
}

function BagDrawer() {
  const { bag, count, close } = useShop()
  const { subtotal } = bagTotals(bag)
  return (
    <div className="drawer">
      <div className="drawer-head">
        <h2 id="bag-title">
          Your bag <span className="muted">({count})</span>
        </h2>
        <CloseButton onClick={close} label="Close bag" />
      </div>
      {bag.length ? (
        <>
          <div className="drawer-lines">
            {bag.map((line) => (
              <LineItem key={`${line.id}-${line.color}`} line={line} compact />
            ))}
          </div>
          <div className="drawer-foot">
            <p>
              <span>Subtotal</span>
              <strong>{money(subtotal)}</strong>
            </p>
            <p className="form-note">Illustrative delivery and demo codes are applied in the bag.</p>
            <a className="btn btn-blue btn-block" href={link('cart')} onClick={close}>
              View bag and check out
            </a>
          </div>
        </>
      ) : (
        <div className="drawer-empty">
          <Icon name="bag" className="icon icon-lg" />
          <p>Your bag is empty.</p>
          <a className="btn btn-ink" href={link('shop')} onClick={close}>
            Explore the collection
          </a>
        </div>
      )}
    </div>
  )
}

const SUGGESTIONS = ['Headphones', 'OLED', 'Watch', 'Smart home']

function SearchPanel() {
  const { close } = useShop()
  const [term, setTerm] = useState('')
  const words = term.toLowerCase().split(/\s+/).filter(Boolean)
  const hits = words.length
    ? products.filter((p) => words.every((w) => `${p.name} ${p.category} ${p.subcategory} ${p.highlights.join(' ')}`.toLowerCase().includes(w))).slice(0, 6)
    : []
  return (
    <div className="search">
      <div className="search-head">
        <h2 id="search-title" className="sr-only">
          Search VOLTÉ
        </h2>
        <form
          className="search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            if (!term.trim()) return
            navigate(`search/${encodeURIComponent(term.trim())}`)
            close()
          }}
        >
          <Icon name="search" />
          <label htmlFor="search-input" className="sr-only">
            Search products
          </label>
          <input id="search-input" autoFocus type="text" inputMode="search" enterKeyHint="search" autoComplete="off" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search products, categories or features" />
        </form>
        <CloseButton onClick={close} label="Close search" />
      </div>
      {!term && (
        <div className="search-suggest">
          <p className="kicker">Popular searches</p>
          <div className="chips">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="chip" onClick={() => setTerm(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
      {term && (
        <div className="search-results">
          <p className="muted" role="status">
            {hits.length ? `${hits.length} quick ${hits.length === 1 ? 'result' : 'results'}` : `No products match “${term}”.`}
          </p>
          <ul>
            {hits.map((p) => (
              <li key={p.id}>
                <a href={link(`product/${p.slug}`)} onClick={close}>
                  <span className={`search-art tone-${categorySlug(p.category)}`}>
                    <DeviceArt product={p} />
                  </span>
                  <span>
                    <span className="search-name">{p.name}</span>
                    <span className="muted">
                      {p.subcategory} · {money(p.price)}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="text-link" href={link(`search/${encodeURIComponent(term.trim())}`)} onClick={close}>
            See all results for “{term}” <Icon name="arrow" className="icon icon-sm" />
          </a>
        </div>
      )}
    </div>
  )
}
