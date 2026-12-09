import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { Picture } from '../components/Picture.tsx'
import { RoastMeter } from '../components/RoastMeter.tsx'
import {
  brewMethods,
  brewName,
  collectionName,
  defaultGrind,
  defaultSize,
  formatBDT,
  productById,
  type Grind,
  type Product,
} from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { MAX_QTY, unitPrice, useShop } from '../lib/shop.tsx'

export function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Icon name="minus" className="size-4" />
      </button>
      <output aria-live="polite" className="mono">
        {value}
      </output>
      <button type="button" aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  )
}

function QuickViewBody({ product }: { product: Product }) {
  const { add, isSaved, toggleSaved, close, open } = useShop()
  const [shot, setShot] = useState(0)
  const [size, setSize] = useState(defaultSize(product))
  const [grind, setGrind] = useState<Grind | undefined>(defaultGrind(product))
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const saved = isSaved(product.id)
  const price = unitPrice({ id: product.id, size })
  const suggested = product.brew[0] ? brewMethods.find((b) => b.id === product.brew[0]) : undefined

  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(timer)
  }, [added])

  return (
    <div className="qv">
      <div className="qv__gallery">
        <div className="qv__stage">
          <Picture key={shot} image={images[product.images[shot]]} sizes="(min-width: 900px) 44vw, 92vw" className="qv__img" />
        </div>
        {product.images.length > 1 && (
          <div className="qv__thumbs" role="group" aria-label="Choose photo">
            {product.images.map((key, i) => (
              <button
                key={key}
                type="button"
                className="qv__thumb"
                aria-pressed={i === shot}
                aria-label={`Photo ${i + 1} of ${product.images.length}`}
                onClick={() => setShot(i)}
              >
                <Picture image={images[key]} sizes="72px" decorative />
              </button>
            ))}
          </div>
        )}
        <p className="qv__disclaimer">Illustrative photography. Not the actual product or packaging.</p>
      </div>

      <div className="qv__info">
        <p className="eyebrow">
          {collectionName(product.collection)} · {product.format}
        </p>
        <h2 id="qv-title" className="display-3 mt-2">
          {product.name}
        </h2>
        <p className="qv__price mono" aria-live="polite">
          {formatBDT(price)}
          <span className="qv__per"> / {size}</span>
        </p>
        {product.roast && <RoastMeter roast={product.roast} />}
        <p className="qv__desc">{product.description}</p>
        <ul className="card__notes mt-4" aria-label={product.collection === 'brewing' ? 'Details' : 'Tasting notes'}>
          {product.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>

        <fieldset className="opts">
          <legend className="field-label">{product.sizeLabel}</legend>
          <div className="opts__row">
            {product.sizes.map((s) => (
              <label key={s.label} className="opt">
                <input type="radio" name="qv-size" value={s.label} checked={size === s.label} onChange={() => setSize(s.label)} />
                <span>
                  {s.label}
                  <span className="opt__price mono">{formatBDT(s.price)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {product.grinds && product.grinds.length > 1 && (
          <fieldset className="opts">
            <legend className="field-label">Grind</legend>
            <div className="opts__row">
              {product.grinds.map((g) => (
                <label key={g} className="opt">
                  <input type="radio" name="qv-grind" value={g} checked={grind === g} onChange={() => setGrind(g)} />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {product.grinds?.length === 1 && (
          <p className="qv__fixed">
            <span className="field-label">Grind</span> {product.grinds[0]} only
          </p>
        )}

        {suggested && (
          <p className="qv__brew">
            <span className="field-label">Suggested brew</span>
            {product.brew.map(brewName).join(', ')}. {suggested.name}: {suggested.grind.toLowerCase()} grind, {suggested.ratio.toLowerCase()}.
          </p>
        )}

        <div className="qv__actions">
          <Stepper value={qty} onChange={setQty} label="Quantity" />
          <button
            type="button"
            className="btn btn--dark grow"
            onClick={() => {
              add(product, size, grind, qty)
              setAdded(true)
            }}
          >
            {added ? <Icon name="check" className="size-4" /> : <Icon name="bag" className="size-4" />}
            {added ? 'Added to bag' : `Add to bag · ${formatBDT(price * qty)}`}
          </button>
          <button
            type="button"
            className={`icon-btn icon-btn--outline ${saved ? 'is-saved' : ''}`}
            aria-pressed={saved}
            aria-label={`Save ${product.name} to wishlist`}
            onClick={() => toggleSaved(product)}
          >
            <Icon name="heart" filled={saved} />
          </button>
        </div>
        <div className="qv__links">
          <button type="button" className="text-link" onClick={() => open({ type: 'bag' })}>
            View bag
          </button>
          <button type="button" className="text-link" onClick={close}>
            Continue shopping
          </button>
        </div>
        <p className="qv__stock">{product.availability}. Demonstration only.</p>
      </div>
    </div>
  )
}

export function QuickView() {
  const { dialog, close } = useShop()
  const id = dialog?.type === 'quick' ? dialog.id : null
  const product = useLatest(id ? productById(id) : null)

  return (
    <Modal open={!!id} onClose={close} labelledBy="qv-title" className="dialog--wide">
      <button type="button" className="dialog__close icon-btn" aria-label="Close quick view" onClick={close}>
        <Icon name="close" />
      </button>
      {product && <QuickViewBody key={product.id} product={product} />}
    </Modal>
  )
}
