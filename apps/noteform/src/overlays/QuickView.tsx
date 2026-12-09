import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { ChoiceGroup, SwatchGroup } from '../components/Options.tsx'
import { Picture } from '../components/Picture.tsx'
import { CoverPreview, PagePreview } from '../components/Previews.tsx'
import {
  categoryById,
  defaultConfig,
  describe,
  formatBDT,
  priceOf,
  productById,
  type Config,
  type Ink,
  type PlanLayout,
  type Product,
  type Ruling,
} from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { MAX_QTY, TEXT_MAX, TEXT_PATTERN, lineKey, useShop, type CartLine } from '../lib/shop.tsx'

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
      <p className="gallery__note">Representative photography — not the actual NOTEFORM product or cover colour.</p>
    </div>
  )
}

function Body({ product, editing }: { product: Product; editing?: CartLine }) {
  const { add, replace, isSaved, toggleSaved, open, close } = useShop()
  const [config, setConfig] = useState<Config>(() => (editing ? { ...editing } : defaultConfig(product)))
  const [qty, setQty] = useState(editing?.qty ?? 1)
  const [personalise, setPersonalise] = useState(!!editing?.text)
  const [text, setText] = useState(editing?.text ?? '')
  const [added, setAdded] = useState(false)
  const saved = isSaved(product.id)
  const price = priceOf(product, config.format)
  const set = <K extends keyof Config>(k: K, v: Config[K]) => setConfig((c) => ({ ...c, [k]: v }))
  const textError = !TEXT_PATTERN.test(text) ? 'Use letters, numbers, spaces and . & \' - only.' : ''
  const color = product.colors?.find((c) => c.name === config.color)

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(t)
  }, [added])

  const submit = () => {
    if (personalise && textError) return
    const final: Config = { ...config, text: personalise ? text : undefined }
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
        <p className="qv__price" aria-live="polite">
          <span className="mono">{formatBDT(price)}</span>
          <span className="qv__per">{describe(product, config)}</span>
        </p>
        <p className="qv__desc">{product.description}</p>

        <ChoiceGroup
          name="qv-format"
          legend={product.formatLabel}
          choices={product.formats.map((f) => ({ value: f.label, label: f.label, hint: [f.detail, formatBDT(f.price)].filter(Boolean).join(' · ') }))}
          value={config.format}
          onChange={(v) => set('format', v)}
        />
        {product.layouts && (
          <ChoiceGroup name="qv-layout" legend="Layout" choices={product.layouts.map((l) => ({ value: l, label: l }))} value={config.layout} onChange={(v) => set('layout', v as PlanLayout)} />
        )}
        {product.rulings && (
          <div className="qv__ruling">
            <ChoiceGroup name="qv-ruling" legend="Paper" choices={product.rulings.map((r) => ({ value: r, label: r }))} value={config.ruling} onChange={(v) => set('ruling', v as Ruling)} />
            {config.ruling && <PagePreview ruling={config.ruling} />}
          </div>
        )}
        {product.colors && (
          <SwatchGroup name="qv-color" legend={product.colorLabel ?? 'Colour'} swatches={product.colors} value={config.color} onChange={(v) => set('color', v)} />
        )}
        {product.inks && (
          <ChoiceGroup name="qv-ink" legend="Ink" choices={product.inks.map((i) => ({ value: i, label: i }))} value={config.ink} onChange={(v) => set('ink', v as Ink)} />
        )}

        {product.customizable && color && (
          <div className="personal">
            <label className="personal__toggle">
              <input type="checkbox" checked={personalise} onChange={(e) => setPersonalise(e.target.checked)} />
              <span>Personalise the cover <span className="tag">Preview</span></span>
            </label>
            {personalise && (
              <div className="personal__body">
                <CoverPreview color={color} text={text.trim()} label={product.colorLabel ?? 'Cover'} />
                <div className="personal__form">
                  <label htmlFor="qv-text" className="field-label">Cover text</label>
                  <input
                    id="qv-text"
                    className="input"
                    value={text}
                    maxLength={TEXT_MAX}
                    autoComplete="off"
                    placeholder="e.g. Morning Pages"
                    onChange={(e) => setText(e.target.value)}
                    aria-invalid={!!textError}
                    aria-describedby="qv-text-help"
                  />
                  <p id="qv-text-help" className={textError ? 'field-error' : 'field-hint'}>
                    {textError || `${text.length}/${TEXT_MAX} characters. A visual preview only — no personalised item is made.`}
                  </p>
                  <button type="button" className="text-link" onClick={() => setText('')}>Reset preview</button>
                </div>
              </div>
            )}
          </div>
        )}

        <details className="specs">
          <summary>Specifications <Icon name="plus" className="specs__icon size-4" /></summary>
          <dl>
            {product.specs.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
          <p className="field-hint">Sample specifications for a fictional product.</p>
        </details>

        <div className="qv__actions">
          <Stepper value={qty} onChange={setQty} label="Quantity" />
          <button type="button" className={`btn btn--ink grow ${added ? 'is-added' : ''}`} onClick={submit} disabled={personalise && !!textError}>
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
