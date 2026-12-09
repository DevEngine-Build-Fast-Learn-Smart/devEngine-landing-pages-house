import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { ChoiceGroup, SwatchGroup } from '../components/Options.tsx'
import { Picture } from '../components/Picture.tsx'
import {
  UNVERIFIED_PET,
  categoryById,
  defaultConfig,
  describe,
  formatBDT,
  needsFinish,
  normalise,
  priceOf,
  productById,
  sizeOf,
  type Config,
  type PotMode,
  type Product,
} from '../data/catalog.ts'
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

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const start = useRef<number | null>(null)
  const count = product.images.length
  const go = (n: number) => {
    setZoom(null)
    setIndex((n + count) % count)
  }

  const onPointerDown = (e: PointerEvent) => {
    start.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const dx = start.current === null ? 0 : e.clientX - start.current
    start.current = null
    if (count > 1 && Math.abs(dx) > 40) return go(index + (dx < 0 ? 1 : -1))
    const box = e.currentTarget.getBoundingClientRect()
    setZoom((z) => (z ? null : { x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 }))
  }

  return (
    <div className="gallery">
      <button
        type="button"
        className={`gallery__stage ${zoom ? 'is-zoomed' : ''}`}
        aria-label={zoom ? 'Zoom out of photo' : 'Zoom into photo'}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(index + 1)
          if (e.key === 'ArrowLeft') go(index - 1)
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setZoom((z) => (z ? null : { x: 50, y: 50 }))
          }
        }}
        style={zoom ? { '--zx': `${zoom.x}%`, '--zy': `${zoom.y}%` } as CSSProperties : undefined}
      >
        <Picture key={index} image={images[product.images[index]]} sizes="(min-width: 900px) 46vw, 92vw" className="gallery__img" />
        <span className="gallery__zoom" aria-hidden="true"><Icon name="zoom" className="size-4" /></span>
      </button>
      {count > 1 && (
        <>
          <div className="gallery__nav">
            <button type="button" className="icon-btn icon-btn--paper" aria-label="Previous photo" onClick={() => go(index - 1)}>
              <Icon name="left" />
            </button>
            <span className="mono" aria-live="polite">{index + 1} / {count}</span>
            <button type="button" className="icon-btn icon-btn--paper" aria-label="Next photo" onClick={() => go(index + 1)}>
              <Icon name="right" />
            </button>
          </div>
          <div className="gallery__thumbs" role="group" aria-label="Choose photo">
            {product.images.map((key, i) => (
              <button key={key} type="button" className="gallery__thumb" aria-pressed={i === index} aria-label={`Photo ${i + 1} of ${count}`} onClick={() => go(i)}>
                <Picture image={images[key]} sizes="72px" decorative />
              </button>
            ))}
          </div>
        </>
      )}
      <p className="gallery__note">Real photography of the species or product style — not the individual plant or item you would receive.</p>
    </div>
  )
}

function CarePanel({ product }: { product: Product }) {
  const care = product.care
  if (!care) return null
  const pet = product.pet
  return (
    <section className="care" aria-labelledby="qv-care">
      <h3 id="qv-care" className="care__title">Care notes</h3>
      <dl className="care__grid">
        <div>
          <dt><Icon name="sun" className="size-4" /> Light</dt>
          <dd>
            {care.light ? <strong>{care.light.join(' · ')}</strong> : <strong className="care__pending">Not verified</strong>}
            <span>{care.lightNote}</span>
          </dd>
        </div>
        <div>
          <dt><Icon name="drop" className="size-4" /> Water</dt>
          <dd><span>{care.water}</span></dd>
        </div>
        {care.humidity && (
          <div>
            <dt><Icon name="info" className="size-4" /> Humidity</dt>
            <dd><span>{care.humidity}</span></dd>
          </div>
        )}
        <div>
          <dt><Icon name="check" className="size-4" /> Care level</dt>
          <dd>
            <strong>{care.difficulty ?? 'Not rated'}</strong>
            {!care.difficulty && <span>We haven’t confirmed a species-level care rating yet.</span>}
          </dd>
        </div>
        <div>
          <dt><Icon name="pot" className="size-4" /> Placement</dt>
          <dd><span>{care.placement}</span></dd>
        </div>
        <div>
          <dt><Icon name="paw" className="size-4" /> Pets</dt>
          <dd>
            {pet && pet.status !== 'unverified' ? (
              <>
                <strong className={pet.status === 'toxic' ? 'care__warn' : ''}>{pet.status === 'toxic' ? 'Toxic to cats and dogs' : 'Listed as non-toxic'}</strong>
                <span>{pet.note} <a href={pet.source.url} target="_blank" rel="noreferrer">Source</a></span>
              </>
            ) : (
              <><strong className="care__pending">Not verified</strong><span>{UNVERIFIED_PET}</span></>
            )}
          </dd>
        </div>
      </dl>
      <ul className="care__notes">
        {care.notes.map((n) => <li key={n}>{n}</li>)}
      </ul>
      <p className="care__sources">
        Sources:{' '}
        {care.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && ' · '}
            <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          </span>
        ))}
        . General information, not a guarantee of growth or survival, and not veterinary advice.
      </p>
    </section>
  )
}

const POT_HINT: Record<PotMode, string> = {
  'Plant only': 'Bare plant, wrapped for travel',
  'Nursery pot': 'Plastic grower pot with drainage',
  'Ceramic pot': 'Decorative ceramic pot, nursery pot inside',
}

function Body({ product, editing }: { product: Product; editing?: CartLine }) {
  const { add, replace, isSaved, toggleSaved, open, close } = useShop()
  const [config, setConfig] = useState<Config>(() => (editing ? { size: editing.size, pot: editing.pot, finish: editing.finish } : defaultConfig(product)))
  const [qty, setQty] = useState(editing?.qty ?? 1)
  const [added, setAdded] = useState(false)
  const saved = isSaved(product.id)
  const final = normalise(product, config)
  const price = priceOf(product, final)
  const size = sizeOf(product, final.size)
  const sizeIndex = product.sizes.indexOf(size)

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
      <Gallery product={product} />
      <div className="qv__info">
        <p className="eyebrow">{categoryById(product.category).name} · {product.type}</p>
        <h2 id="qv-title" className="display-3">{product.name}</h2>
        {product.botanical && <p className="qv__latin">{product.botanical}</p>}
        <p className="qv__price" aria-live="polite">
          <span className="num">{formatBDT(price)}</span>
          <span className="qv__per">{describe(product, final)}</span>
        </p>
        <p className="qv__desc">{product.description}</p>

        <ChoiceGroup
          name="qv-size"
          legend={product.sizeLabel}
          choices={product.sizes.map((s) => ({ value: s.label, label: s.label, hint: [s.plantHeight ?? s.detail, formatBDT(s.price)].join(' · ') }))}
          value={final.size}
          onChange={(v) => setConfig((c) => ({ ...c, size: v }))}
        />
        {(size.plantHeight || size.potSize) && (
          <dl className="measure" aria-label="Selected size details">
            {size.plantHeight && <div><dt>Plant</dt><dd>{size.plantHeight}</dd></div>}
            {size.potSize && <div><dt>Arrives in</dt><dd>{size.potSize}</dd></div>}
            <div><dt>Overall</dt><dd>{final.pot === 'Ceramic pot' ? 'Plant height + ceramic pot height' : 'Plant height + grower pot rim'}</dd></div>
          </dl>
        )}
        {product.pots && (
          <ChoiceGroup
            name="qv-pot"
            legend="Pot"
            choices={(['Plant only', 'Nursery pot', 'Ceramic pot'] as PotMode[]).map((m) => {
              const add = m === 'Plant only' ? 0 : m === 'Nursery pot' ? product.pots!.nursery : product.pots!.ceramic[sizeIndex]
              return { value: m, label: m === 'Plant only' ? 'Plant only' : m === 'Nursery pot' ? 'With nursery pot' : 'With ceramic pot', hint: `${POT_HINT[m]}${add ? ` · +${formatBDT(add)}` : ''}` }
            })}
            value={final.pot}
            onChange={(v) => setConfig((c) => ({ ...c, pot: v as PotMode }))}
          />
        )}
        {product.finishes && needsFinish(product, final) && (
          <SwatchGroup name="qv-finish" legend={product.pots ? 'Ceramic finish' : 'Finish'} swatches={product.finishes} value={final.finish} onChange={(v) => setConfig((c) => ({ ...c, finish: v }))} />
        )}

        <CarePanel product={product} />

        <details className="specs">
          <summary>Product details <Icon name="plus" className="specs__icon size-4" /></summary>
          <dl>
            {product.details.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
          <p className="field-hint">Sizes, prices and materials are sample content for a fictional store.</p>
        </details>

        <div className="qv__actions">
          <Stepper value={qty} onChange={setQty} label="Quantity" />
          <button type="button" className={`btn btn--forest grow ${added ? 'is-added' : ''}`} onClick={submit}>
            <Icon name={added ? 'check' : 'bag'} className="size-4" />
            {editing ? `Update bag item · ${formatBDT(price * qty)}` : added ? 'Added to bag' : `Add to bag · ${formatBDT(price * qty)}`}
          </button>
          <button
            type="button"
            className={`icon-btn icon-btn--line ${saved ? 'is-saved' : ''}`}
            aria-pressed={saved}
            aria-label={`Save ${product.name} to wishlist`}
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
      {product && <Body key={`${product.id}-${latest?.editKey ?? ''}`} product={product} editing={editing} />}
    </Modal>
  )
}
