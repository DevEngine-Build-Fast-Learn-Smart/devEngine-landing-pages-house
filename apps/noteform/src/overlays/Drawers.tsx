import { useState } from 'react'
import { Icon, Wordmark } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { Picture } from '../components/Picture.tsx'
import { categoryById, defaultConfig, describe, formatBDT, fromPrice, productById, products, setPrice, sets } from '../data/catalog.ts'
import { navLinks } from '../data/content.ts'
import { images } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { lineKey, linePrice, useShop } from '../lib/shop.tsx'
import { useAddSet } from '../lib/useAddSet.ts'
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
              <button type="button" onClick={() => shop(l.filter)}>
                <span className="mono">0{i + 1}</span> {l.label}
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
        [p.name, p.type, categoryById(p.category).name, ...p.tags, ...(p.rulings ?? []), ...(p.colors?.map((c) => c.name) ?? [])]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
    : []
  const suggestions = ['dot grid', 'planner', 'pen', 'gift', 'desk mat']

  return (
    <Modal open={dialog?.type === 'search'} onClose={close} labelledBy="search-title" className="dialog--search">
      <div className="search">
        <div className="search__bar">
          <h2 id="search-title" className="sr-only">Search stationery</h2>
          <Icon name="search" className="size-5 shrink-0" />
          <label htmlFor="search-input" className="sr-only">Search by name, collection, ruling or colour</label>
          {/* type="text": a native search field swallows the first Escape inside a dialog. */}
          <input
            id="search-input"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoFocus
            placeholder="Search notebooks, pens, planners…"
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
                  <Picture image={images[p.images[0]]} sizes="64px" className="row__img" decorative />
                  <span className="row__main">
                    <span className="row__name">{p.name}</span>
                    <span className="row__meta">{categoryById(p.category).short} · {p.type}</span>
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
            <button type="button" className="btn btn--ink" onClick={() => { close(); window.requestAnimationFrame(() => document.getElementById('shop')?.scrollIntoView()) }}>Browse stationery</button>
          </div>
        ) : (
          <ul className="lines">
            {items.map((p) => (
              <li key={p.id} className="line">
                <Picture image={images[p.images[0]]} sizes="80px" className="line__img" decorative />
                <div className="line__main">
                  <p className="line__name">{p.name}</p>
                  <p className="line__meta">{p.type} · from {formatBDT(fromPrice(p))}</p>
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
                    <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: p.id })}>Options</button>
                    <button type="button" className="text-link" onClick={() => toggleSaved(p)}>
                      Remove<span className="sr-only"> {p.name}</span>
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
            <p>Your bag is a blank page. Fill it with something good.</p>
            <button type="button" className="btn btn--ink" onClick={() => { close(); window.requestAnimationFrame(() => document.getElementById('shop')?.scrollIntoView()) }}>Shop stationery</button>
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
                  <Picture image={images[p.images[0]]} sizes="80px" className="line__img" decorative />
                  <div className="line__main">
                    <p className="line__name">{p.name}</p>
                    <p className="line__meta">{describe(p, l)}</p>
                    {l.text && <p className="line__personal">Cover text (preview): “{l.text}”</p>}
                    <p className="line__meta">{formatBDT(unit)} each</p>
                    <div className="line__actions">
                      <Stepper value={l.qty} onChange={(n) => setQty(key, n)} label={`Quantity of ${p.name}`} />
                      <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: p.id, editKey: key })}>
                        <Icon name="edit" className="size-3.5" /> Edit<span className="sr-only"> {p.name} options</span>
                      </button>
                      <button type="button" className="text-link" onClick={() => remove(key)}>
                        Remove<span className="sr-only"> {p.name}</span>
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
            <div className="totals__note"><dt>Delivery</dt><dd>Calculated at checkout (demo)</dd></div>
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

export function SetView() {
  const { dialog, close, open } = useShop()
  const addSet = useAddSet()
  const id = useLatest(dialog?.type === 'set' ? dialog.id : null)
  const set = sets.find((s) => s.id === id)
  return (
    <Modal open={dialog?.type === 'set'} onClose={close} labelledBy="set-title" className="dialog--set">
      <button type="button" className="dialog__close icon-btn" aria-label="Close set" onClick={close}><Icon name="close" /></button>
      {set && (
        <div className="setview">
          <Picture image={images[set.image]} sizes="(min-width: 700px) 640px, 92vw" className="setview__img" />
          <div className="setview__body">
            <p className="eyebrow">Curated set</p>
            <h2 id="set-title" className="display-3">{set.name}</h2>
            <p className="qv__desc">{set.line}</p>
            <ul className="lines">
              {set.items.map((pid) => {
                const p = productById(pid)
                if (!p) return null
                const c = defaultConfig(p)
                return (
                  <li key={pid} className="line line--compact">
                    <Picture image={images[p.images[0]]} sizes="64px" className="line__img" decorative />
                    <div className="line__main">
                      <p className="line__name">{p.name}</p>
                      <p className="line__meta">{describe(p, c)}</p>
                      <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: pid })}>View options</button>
                    </div>
                    <p className="line__price mono">{formatBDT(linePrice({ id: pid, format: c.format }))}</p>
                  </li>
                )
              })}
            </ul>
            <dl className="totals">
              <div className="totals__grand"><dt>Combined sample price</dt><dd className="mono">{formatBDT(setPrice(set))}</dd></div>
            </dl>
            <p className="field-hint">The set price is simply the sum of its items. No discount is applied or implied.</p>
            <button type="button" className="btn btn--ink mt-4 w-full" onClick={() => { addSet(set.id); open({ type: 'bag' }) }}>
              Add set to bag
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
