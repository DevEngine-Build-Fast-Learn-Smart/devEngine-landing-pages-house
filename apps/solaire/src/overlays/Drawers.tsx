import { useState } from 'react'
import { Icon, Wordmark } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { Picture } from '../components/Picture.tsx'
import { defaultConfig, describe, descriptor, formatBDT, productById, products, styleById } from '../data/catalog.ts'
import { navLinks } from '../data/content.ts'
import { images } from '../data/images.ts'
import { lineKey, linePrice, scrollToId, useShop } from '../lib/shop.tsx'
import { Stepper } from './QuickView.tsx'

function DrawerHead({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  return (
    <div className="drawer__head">
      <h2 id={id} className="drawer__title">{title}</h2>
      <button type="button" className="icon-btn" aria-label={`Close ${title.replace(/\s*\(\d+\)$/, '').toLowerCase()}`} onClick={onClose}>
        <Icon name="close" />
      </button>
    </div>
  )
}

export function MenuDrawer() {
  const { dialog, close, open, shop } = useShop()
  return (
    <Modal open={dialog?.type === 'menu'} onClose={close} labelledBy="menu-title" className="drawer drawer--left">
      <div className="drawer__head">
        <h2 id="menu-title" className="sr-only">Menu</h2>
        <Wordmark />
        <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}><Icon name="close" /></button>
      </div>
      <nav aria-label="Mobile" className="drawer__body">
        <ul className="menu-list">
          {navLinks.map((l, i) => (
            <li key={l.label}>
              <button type="button" onClick={() => { if (l.all) shop('all'); else { close(); window.requestAnimationFrame(() => scrollToId(l.target)) } }}>
                <span className="num">0{i + 1}</span> {l.label}
                <Icon name="arrow" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <button type="button" className="btn btn--line" onClick={() => open({ type: 'search' })}><Icon name="search" className="size-4" /> Search</button>
          <button type="button" className="btn btn--line" onClick={() => open({ type: 'wishlist' })}><Icon name="heart" className="size-4" /> Wishlist</button>
        </div>
      </nav>
    </Modal>
  )
}

export function SearchOverlay() {
  const { dialog, close, open, shop } = useShop()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = q
    ? products.filter((p) =>
        [p.code, p.code.replace(' ', ''), p.model, styleById(p.style).name, p.material, ...p.frames.map((f) => f.name), ...p.tints.map((t) => t.name)]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
    : []
  const suggestions = ['aviator', 'gold', 'tortoise', 'acetate', 'smoke']

  return (
    <Modal open={dialog?.type === 'search'} onClose={close} labelledBy="search-title" className="dialog--search">
      <div className="search">
        <div className="search__bar">
          <h2 id="search-title" className="sr-only">Search frames</h2>
          <Icon name="search" className="size-5 shrink-0" />
          <label htmlFor="search-input" className="sr-only">Search by name, style, material, frame colour or lens tint</label>
          {/* type="text": a native search field swallows the first Escape inside a dialog. */}
          <input
            id="search-input"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoFocus
            placeholder="Search aviator, gold, tortoise, smoke…"
            className="search__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-describedby="search-status"
          />
          {query && <button type="button" className="text-link shrink-0" onClick={() => setQuery('')}>Clear</button>}
          <button type="button" className="icon-btn" aria-label="Close search" onClick={close}><Icon name="close" /></button>
        </div>
        <p id="search-status" className="search__status" aria-live="polite">
          {!q
            ? 'Suggestions'
            : results.length
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query.trim()}”`
              : `Nothing found for “${query.trim()}”. Try a suggestion below or browse everything.`}
        </p>
        {(!q || results.length === 0) && (
          <div className="search__suggest">
            {suggestions.map((s) => (
              <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>{s}</button>
            ))}
            {q && <button type="button" className="chip chip--ink" onClick={() => { setQuery(''); shop('all') }}>Browse everything</button>}
          </div>
        )}
        {results.length > 0 && (
          <ul className="search__list">
            {results.map((p) => (
              <li key={p.id}>
                <button type="button" className="row" onClick={() => open({ type: 'quick', id: p.id })}>
                  <Picture image={images[p.image]} sizes="64px" className="row__img" decorative />
                  <span className="row__main">
                    <span className="row__name">{p.code}</span>
                    <span className="row__meta">{descriptor(p)} · {p.frames.map((f) => f.name).join(', ')}</span>
                  </span>
                  <span className="row__price mono">{formatBDT(p.price)}</span>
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
  const { dialog, close, wishlist, toggleSaved, open, add } = useShop()
  const items = wishlist.map(productById).filter((p) => !!p)
  return (
    <Modal open={dialog?.type === 'wishlist'} onClose={close} labelledBy="wish-title" className="drawer">
      <DrawerHead id="wish-title" title="Wishlist" onClose={close} />
      <div className="drawer__body">
        {items.length === 0 ? (
          <div className="drawer__empty">
            <span className="empty-sheet" aria-hidden="true"><Icon name="heart" className="size-7" /></span>
            <p>Nothing saved yet. Tap the heart on anything you’d like to come back to.</p>
            <button type="button" className="btn btn--ink" onClick={() => { close(); window.requestAnimationFrame(() => document.getElementById('collection')?.scrollIntoView()) }}>Browse frames</button>
          </div>
        ) : (
          <ul className="lines">
            {items.map((p) => (
              <li key={p.id} className="line">
                <Picture image={images[p.image]} sizes="80px" className="line__img" decorative />
                <div className="line__main">
                  <p className="line__name">{p.code} <span>{p.model}</span></p>
                  <p className="line__meta">{p.material} · {formatBDT(p.price)}</p>
                  <div className="line__actions">
                    <button
                      type="button"
                      className="btn btn--ink btn--sm"
                      onClick={() => {
                        add(p, defaultConfig(p))
                        toggleSaved(p)
                      }}
                    >
                      Move to bag
                    </button>
                    <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: p.id })}>Quick view</button>
                    <button type="button" className="text-link" onClick={() => toggleSaved(p)}>
                      Remove<span className="sr-only"> {p.code}</span>
                    </button>
                  </div>
                  <p className="line__hint">Moves with: {describe(p, defaultConfig(p))}</p>
                </div>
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
  const [confirm, setConfirm] = useState(false)
  return (
    <Modal open={dialog?.type === 'bag'} onClose={close} labelledBy="bag-title" className="drawer">
      <DrawerHead id="bag-title" title={`Bag (${count})`} onClose={close} />
      <div className="drawer__body">
        {cart.length === 0 ? (
          <div className="drawer__empty">
            <span className="empty-sheet" aria-hidden="true"><Icon name="bag" className="size-7" /></span>
            <p>Your bag is empty. Find a frame that feels like you.</p>
            <button type="button" className="btn btn--ink" onClick={() => { close(); window.requestAnimationFrame(() => document.getElementById('collection')?.scrollIntoView()) }}>Shop frames</button>
          </div>
        ) : (
          <ul className="lines">
            {cart.map((l) => {
              const p = productById(l.id)
              if (!p) return null
              const key = lineKey(l)
              const unit = linePrice(l)
              return (
                <li key={key} className="line">
                  <Picture image={images[p.image]} sizes="80px" className="line__img" decorative />
                  <div className="line__main">
                    <p className="line__name">{p.code} <span>{p.model}</span></p>
                    <p className="line__meta">{describe(p, l)}</p>
                    <p className="line__meta">{formatBDT(unit)} each</p>
                    <div className="line__actions">
                      <Stepper value={l.qty} onChange={(n) => setQty(key, n)} label={`Quantity of ${p.code}`} />
                      <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: p.id, editKey: key })}>
                        <Icon name="edit" className="size-3.5" /> Edit<span className="sr-only"> {p.code} options</span>
                      </button>
                      <button type="button" className="text-link" onClick={() => remove(key)}>
                        Remove<span className="sr-only"> {p.code}</span>
                      </button>
                    </div>
                  </div>
                  <p className="line__price mono">{formatBDT(unit * l.qty)}</p>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {cart.length > 0 && (
        <div className="drawer__foot">
          <dl className="totals">
            <div><dt>Subtotal</dt><dd className="mono">{formatBDT(subtotal)}</dd></div>
            <div className="totals__note"><dt>Delivery</dt><dd>Illustrative, shown at checkout</dd></div>
          </dl>
          <button type="button" className="btn btn--ink w-full" onClick={() => open({ type: 'checkout' })}>
            Checkout · {formatBDT(subtotal)}
          </button>
          <div className="mt-3 flex items-center justify-between text-sm">
            <button type="button" className="text-link" onClick={close}>Continue shopping</button>
            {confirm ? (
              <span className="flex items-center gap-3">
                Clear the bag?
                <button type="button" className="text-link" onClick={() => { clear(); setConfirm(false) }}>Yes, clear</button>
                <button type="button" className="text-link" onClick={() => setConfirm(false)}>Keep</button>
              </span>
            ) : (
              <button type="button" className="text-link" onClick={() => setConfirm(true)}><Icon name="trash" className="size-4" /> Clear bag</button>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
