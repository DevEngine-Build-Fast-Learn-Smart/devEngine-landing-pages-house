import { useState } from 'react'
import { Wordmark } from '../components/Header.tsx'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { Picture } from '../components/Picture.tsx'
import { RoastMeter } from '../components/RoastMeter.tsx'
import { collectionName, formatBDT, fromPrice, productById, products } from '../data/catalog.ts'
import { navLinks } from '../data/content.ts'
import { images } from '../data/images.ts'
import { lineKey, unitPrice, useShop } from '../lib/shop.tsx'
import { Stepper } from './QuickView.tsx'

function DrawerHead({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  return (
    <div className="drawer__head">
      <h2 id={id} className="drawer__title">
        {title}
      </h2>
      <button type="button" className="icon-btn" aria-label={`Close ${title.toLowerCase()}`} onClick={onClose}>
        <Icon name="close" />
      </button>
    </div>
  )
}

export function MenuDrawer() {
  const { dialog, close, open } = useShop()
  return (
    <Modal open={dialog?.type === 'menu'} onClose={close} labelledBy="menu-title" className="drawer drawer--left">
      <div className="drawer__head">
        <h2 id="menu-title" className="sr-only">
          Menu
        </h2>
        <Wordmark />
        <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
          <Icon name="close" />
        </button>
      </div>
      <nav aria-label="Mobile" className="drawer__body">
        <ul className="menu-list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close}>
                {link.label}
                <Icon name="arrow" className="size-4" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <button type="button" className="btn btn--outline" onClick={() => open({ type: 'search' })}>
            <Icon name="search" className="size-4" /> Search
          </button>
          <button type="button" className="btn btn--outline" onClick={() => open({ type: 'wishlist' })}>
            <Icon name="heart" className="size-4" /> Wishlist
          </button>
        </div>
      </nav>
    </Modal>
  )
}

export function SearchOverlay() {
  const { dialog, close, open } = useShop()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = q
    ? products.filter((p) =>
        [p.name, p.format, collectionName(p.collection), p.roast ?? '', ...p.notes].join(' ').toLowerCase().includes(q),
      )
    : []

  return (
    <Modal open={dialog?.type === 'search'} onClose={close} labelledBy="search-title" className="dialog--search">
      <div className="search">
        <div className="search__bar">
          <h2 id="search-title" className="sr-only">
            Search coffee and tools
          </h2>
          <Icon name="search" className="size-5 shrink-0 text-taupe" />
          <label htmlFor="search-input" className="sr-only">
            Search by name, roast or tasting note
          </label>
          {/* type="text": a native search field swallows the first Escape inside a dialog. */}
          <input
            id="search-input"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoFocus
            placeholder="Search by name, roast or note"
            className="search__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-describedby="search-status"
          />
          {query && (
            <button type="button" className="text-link shrink-0" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
          <button type="button" className="icon-btn" aria-label="Close search" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <p id="search-status" className="search__status" aria-live="polite">
          {!q
            ? 'Try “chocolate”, “decaf”, “light” or “press”.'
            : results.length
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query.trim()}”`
              : `No results for “${query.trim()}”. Try a tasting note like “caramel”, or browse all coffee.`}
        </p>
        {q && results.length === 0 && (
          <button type="button" className="btn btn--outline mx-5 mb-5" onClick={() => {
            setQuery('')
            close()
          }}>
            Browse everything
          </button>
        )}
        {results.length > 0 && (
          <ul className="search__list">
            {results.map((p) => (
              <li key={p.id}>
                <button type="button" className="row" onClick={() => open({ type: 'quick', id: p.id })}>
                  <Picture image={images[p.images[0]]} sizes="64px" className="row__img" decorative />
                  <span className="row__main">
                    <span className="row__name">{p.name}</span>
                    <span className="row__meta">
                      {collectionName(p.collection)} · {p.roast ?? p.format} · {p.notes.slice(0, 2).join(', ')}
                    </span>
                  </span>
                  <span className="row__price mono">from {formatBDT(fromPrice(p))}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  )
}

export function WishlistDrawer() {
  const { dialog, close, wishlist, toggleSaved, open } = useShop()
  const items = wishlist.map(productById).filter((p) => !!p)
  return (
    <Modal open={dialog?.type === 'wishlist'} onClose={close} labelledBy="wish-title" className="drawer">
      <DrawerHead id="wish-title" title="Wishlist" onClose={close} />
      <div className="drawer__body">
        {items.length === 0 ? (
          <div className="drawer__empty">
            <Icon name="heart" className="size-8" />
            <p>Nothing saved yet. Tap the heart on any coffee to keep it here.</p>
            <a href="#shop" className="btn btn--dark" onClick={close}>
              Browse coffee
            </a>
          </div>
        ) : (
          <ul className="lines">
            {items.map((p) => (
              <li key={p.id} className="line">
                <Picture image={images[p.images[0]]} sizes="80px" className="line__img" decorative />
                <div className="line__main">
                  <p className="line__name">{p.name}</p>
                  <p className="line__meta">{p.format}</p>
                  {p.roast && <RoastMeter roast={p.roast} compact />}
                  <div className="line__actions">
                    <button type="button" className="btn btn--dark btn--sm" onClick={() => open({ type: 'quick', id: p.id })}>
                      Choose options
                    </button>
                    <button type="button" className="text-link" onClick={() => toggleSaved(p)}>
                      Remove<span className="sr-only"> {p.name}</span>
                    </button>
                  </div>
                </div>
                <p className="line__price mono">from {formatBDT(fromPrice(p))}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {items.length > 0 && <p className="drawer__foot drawer__foot--note">Saved in this browser only.</p>}
    </Modal>
  )
}

export function BagDrawer() {
  const { dialog, close, cart, setQty, remove, clear, subtotal, count, open } = useShop()
  const [confirmClear, setConfirmClear] = useState(false)

  return (
    <Modal open={dialog?.type === 'bag'} onClose={close} labelledBy="bag-title" className="drawer">
      <DrawerHead id="bag-title" title={`Bag (${count})`} onClose={close} />
      <div className="drawer__body">
        {cart.length === 0 ? (
          <div className="drawer__empty">
            <Icon name="bag" className="size-8" />
            <p>Your bag is empty. Find a coffee for tomorrow morning.</p>
            <a href="#shop" className="btn btn--dark" onClick={close}>
              Shop coffee
            </a>
          </div>
        ) : (
          <ul className="lines">
            {cart.map((line) => {
              const p = productById(line.id)
              if (!p) return null
              const key = lineKey(line)
              const price = unitPrice(line)
              return (
                <li key={key} className="line">
                  <Picture image={images[p.images[0]]} sizes="80px" className="line__img" decorative />
                  <div className="line__main">
                    <p className="line__name">{p.name}</p>
                    <p className="line__meta">
                      {[line.size, line.grind].filter(Boolean).join(' · ')} · {formatBDT(price)} each
                    </p>
                    <div className="line__actions">
                      <Stepper value={line.qty} onChange={(n) => setQty(key, n)} label={`Quantity of ${p.name}`} />
                      <button type="button" className="text-link" onClick={() => remove(key)}>
                        Remove<span className="sr-only"> {p.name}</span>
                      </button>
                    </div>
                  </div>
                  <p className="line__price mono">{formatBDT(price * line.qty)}</p>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {cart.length > 0 && (
        <div className="drawer__foot">
          <dl className="totals">
            <div>
              <dt>Subtotal</dt>
              <dd className="mono">{formatBDT(subtotal)}</dd>
            </div>
            <div className="totals__note">
              <dt>Delivery</dt>
              <dd>Calculated at checkout (demo)</dd>
            </div>
          </dl>
          <button type="button" className="btn btn--dark w-full" onClick={() => open({ type: 'checkout' })}>
            Checkout · {formatBDT(subtotal)}
          </button>
          <div className="mt-3 flex items-center justify-between text-sm">
            <button type="button" className="text-link" onClick={close}>
              Continue shopping
            </button>
            {confirmClear ? (
              <span className="flex items-center gap-3">
                Clear the bag?
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    clear()
                    setConfirmClear(false)
                  }}
                >
                  Yes, clear
                </button>
                <button type="button" className="text-link" onClick={() => setConfirmClear(false)}>
                  Keep
                </button>
              </span>
            ) : (
              <button type="button" className="text-link" onClick={() => setConfirmClear(true)}>
                <Icon name="trash" className="size-4" /> Clear bag
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
