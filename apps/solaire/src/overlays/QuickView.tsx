import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { SwatchGroup } from '../components/Options.tsx'
import { Picture } from '../components/Picture.tsx'
import { bandOf, defaultConfig, describe, formatBDT, measureLabel, normalise, productById, styleById, type Config, type Product } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { MAX_QTY, lineKey, useShop, type CartLine } from '../lib/shop.tsx'

export function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Icon name="minus" className="size-4" />
      </button>
      <output aria-live="polite" className="mono">{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  )
}

function Body({ product, editing, frame }: { product: Product; editing?: CartLine; frame?: string }) {
  const { add, replace, isSaved, toggleSaved, open, close } = useShop()
  const [config, setConfig] = useState<Config>(() => (editing ? normalise(product, editing) : defaultConfig(product, frame)))
  const [qty, setQty] = useState(editing?.qty ?? 1)
  const [added, setAdded] = useState(false)
  const saved = isSaved(product.id)
  const final = normalise(product, config)
  const m = product.measure
  const frameHex = product.frames.find((f) => f.name === final.frame)?.hex
  const tintHex = product.tints.find((t) => t.name === final.tint)?.hex

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(t)
  }, [added])

  const submit = () => {
    if (editing) {
      replace(lineKey(editing), product, final, qty)
      open({ type: 'bag' })
      return
    }
    add(product, final, qty)
    setAdded(true)
  }

  return (
    <div className="qv">
      <div className="qv__media">
        <Picture image={images[product.image]} sizes="(min-width: 900px) 46vw, 92vw" className="qv__img" />
        {product.badge && <span className="card__badge">{product.badge}</span>}
        <p className="qv__note">Photograph of a comparable real frame — not the exact SOLAIRE colourway.</p>
      </div>
      <div className="qv__info">
        <p className="eyebrow">{styleById(product.style).name} · {product.material}</p>
        <h2 id="qv-title" className="qv__title">
          {product.code} <span>{product.model}</span>
        </h2>
        <p className="qv__price" aria-live="polite">
          <span className="num">{formatBDT(product.price)}</span>
          <span className="qv__per">{describe(product, final)}</span>
        </p>
        <p className="qv__desc">{product.description}</p>

        <div className="qv__preview" aria-hidden="true">
          <svg viewBox="0 0 120 44" className="qv__glyph" style={{ color: frameHex }}>
            <defs>
              <linearGradient id="qv-tint" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={tintHex?.startsWith('linear') ? '#3d3a3a' : tintHex} />
                <stop offset="1" stopColor={tintHex?.startsWith('linear') ? '#c9bcae' : tintHex} />
              </linearGradient>
            </defs>
            <circle cx="32" cy="24" r="17" fill="url(#qv-tint)" stroke="currentColor" strokeWidth="4" />
            <circle cx="88" cy="24" r="17" fill="url(#qv-tint)" stroke="currentColor" strokeWidth="4" />
            <path d="M49 20c6-4 16-4 22 0" fill="none" stroke="currentColor" strokeWidth="3.5" />
          </svg>
          <span>Colour preview</span>
        </div>

        <SwatchGroup name="qv-frame" legend="Frame colour" swatches={product.frames} value={final.frame} onChange={(v) => setConfig((c) => ({ ...c, frame: v }))} />
        <SwatchGroup name="qv-tint" legend="Lens tint" swatches={product.tints} value={final.tint} onChange={(v) => setConfig((c) => ({ ...c, tint: v }))} />

        <section className="measure" aria-labelledby="qv-measure">
          <h3 id="qv-measure" className="field-label">Measurements <span className="measure__tag">Illustrative</span></h3>
          <dl>
            <div><dt>Lens width</dt><dd className="num">{m.lens} mm</dd></div>
            <div><dt>Bridge</dt><dd className="num">{m.bridge} mm</dd></div>
            <div><dt>Temple</dt><dd className="num">{m.temple} mm</dd></div>
            <div><dt>Lens height</dt><dd className="num">{m.height} mm</dd></div>
          </dl>
          <p className="field-hint">Printed on the arm as <span className="num">{measureLabel(m)}</span>. See the fit guide for how to read it.</p>
        </section>

        <details className="specs">
          <summary>Product details <Icon name="plus" className="specs__icon size-4" /></summary>
          <dl>
            <div><dt>Silhouette</dt><dd>{styleById(product.style).name}</dd></div>
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Collection tier</dt><dd>{bandOf(product.price)}</dd></div>
            <div><dt>Lenses</dt><dd>Tint options are shown for colour only. No UV, polarisation, impact or prescription specification is claimed for this concept.</dd></div>
          </dl>
        </details>

        <div className="qv__actions">
          <Stepper value={qty} onChange={setQty} label="Quantity" />
          <button type="button" className={`btn btn--ink grow ${added ? 'is-added' : ''}`} onClick={submit}>
            <Icon name={added ? 'check' : 'bag'} className="size-4" />
            {editing ? `Update bag · ${formatBDT(product.price * qty)}` : added ? 'Added to bag' : `Add to Bag · ${formatBDT(product.price * qty)}`}
          </button>
          <button
            type="button"
            className={`icon-btn icon-btn--line ${saved ? 'is-saved' : ''}`}
            aria-pressed={saved}
            aria-label={`Save ${product.code} to wishlist`}
            onClick={() => toggleSaved(product)}
          >
            <Icon name="heart" filled={saved} />
          </button>
        </div>
        <div className="qv__links">
          <button type="button" className="text-link" onClick={() => open({ type: 'bag' })}>View bag</button>
          <button type="button" className="text-link" onClick={close}>Continue shopping</button>
        </div>
      </div>
    </div>
  )
}

export function QuickView() {
  const { dialog, close, cart } = useShop()
  const target = dialog?.type === 'quick' ? dialog : null
  const latest = useLatest(target)
  const product = latest ? productById(latest.id) : undefined
  const editing = latest?.editKey ? cart.find((l) => lineKey(l) === latest.editKey) : undefined

  return (
    <Modal open={!!target} onClose={close} labelledBy="qv-title" className="dialog--wide">
      <button type="button" className="dialog__close icon-btn" aria-label="Close quick view" onClick={close}>
        <Icon name="close" />
      </button>
      {product && <Body key={`${product.id}-${latest?.editKey ?? ''}-${latest?.frame ?? ''}`} product={product} editing={editing} frame={latest?.frame} />}
    </Modal>
  )
}
