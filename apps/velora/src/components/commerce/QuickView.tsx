import { useId, useState } from 'react'
import { categoryLabels } from '../../data/collections.ts'
import { images } from '../../data/images.ts'
import { isUnavailable, productById, type Product } from '../../data/products.ts'
import { MAX_QTY } from '../../lib/bag.ts'
import { formatPrice } from '../../lib/money.ts'
import { useStore } from '../../state/store.tsx'
import { CloseIcon, MinusIcon, PlusIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'
import { WishlistButton } from './WishlistButton.tsx'

/** Quick view dialog. Remounts per product (keyed) so selections reset cleanly. */
export function QuickView() {
  const { quickView, dispatch } = useStore()
  const product = quickView ? productById(quickView) : undefined
  const close = () => dispatch({ type: 'quickView', id: null })
  const titleId = useId()

  return (
    <Modal open={!!product} onClose={close} labelledBy={titleId} className="is-scroll">
      <div className="flex min-h-full items-end justify-center sm:items-center sm:p-6">
        {product && <QuickViewPanel key={product.id} product={product} titleId={titleId} onClose={close} />}
      </div>
    </Modal>
  )
}

function QuickViewPanel({ product, titleId, onClose }: { product: Product; titleId: string; onClose: () => void }) {
  const { dispatch, openPanel } = useStore()
  const [imageIndex, setImageIndex] = useState(0)
  const [colorId, setColorId] = useState(product.colors[0].id)
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null)
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const color = product.colors.find((c) => c.id === colorId)!
  const sizeGroup = useId()

  const chooseColor = (id: string) => {
    setColorId(id)
    if (size && isUnavailable(product, id, size)) setSize(null)
  }

  const add = () => {
    if (!size) {
      setSizeError(true)
      document.getElementById(`${sizeGroup}-label`)?.scrollIntoView({ block: 'nearest' })
      return
    }
    dispatch({ type: 'add', item: { productId: product.id, colorId, size, quantity: qty }, productName: product.name })
    onClose()
    window.setTimeout(() => openPanel('bag'), 360)
  }

  return (
    <article className="panel-center relative grid w-full max-w-5xl bg-paper text-ink md:grid-cols-[1.1fr_1fr]">
      <button type="button" onClick={onClose} autoFocus aria-label="Close quick view" className="icon-btn absolute top-2 right-2 z-10 bg-paper/80">
        <CloseIcon />
      </button>

      {/* Gallery */}
      <div className="bg-ivory">
        <div className="media grade aspect-[4/5] max-h-[62dvh] w-full md:max-h-none">
          <Picture key={imageIndex} image={images[product.images[imageIndex]]} sizes="(min-width: 768px) 50vw, 100vw" className="gallery-swap" />
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-2 p-3" role="group" aria-label="Product images">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setImageIndex(i)}
                aria-pressed={imageIndex === i}
                aria-label={`View image ${i + 1} of ${product.images.length}`}
                className={`media grade aspect-square w-16 ring-offset-2 transition-shadow ${imageIndex === i ? 'ring-1 ring-ink' : 'opacity-70 hover:opacity-100'}`}
              >
                <Picture image={images[img]} sizes="64px" alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 lg:p-10">
        <p className="caps text-muted">{categoryLabels[product.category]}</p>
        <h2 id={titleId} className="display-md mt-3 pr-8">
          {product.name}
        </h2>
        <p className="price mt-3 text-lg">
          {formatPrice(product.price)} <span className="demo-tag ml-1 align-middle">· illustrative price</span>
        </p>
        <p className="mt-5 text-muted">{product.description}</p>

        <fieldset className="mt-7">
          <legend className="caps">
            Colour — <span className="text-muted normal-case tracking-normal">{color.name}</span>
          </legend>
          <div className="mt-3 flex gap-3">
            {product.colors.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => chooseColor(c.id)}
                aria-pressed={colorId === c.id}
                aria-label={c.name}
                className={`size-11 rounded-full p-1 ring-1 transition-shadow ${colorId === c.id ? 'ring-ink' : 'ring-stone hover:ring-muted'}`}
              >
                <span className="block size-full rounded-full" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
          {colorId !== product.colors[0].id && <p className="demo-tag mt-2">Photography shows {product.colors[0].name}.</p>}
        </fieldset>

        <fieldset className="mt-6" aria-describedby={sizeError ? `${sizeGroup}-error` : undefined}>
          <legend id={`${sizeGroup}-label`} className="caps">
            Size {size && <span className="text-muted normal-case tracking-normal">— {size}</span>}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const unavailable = isUnavailable(product, colorId, s)
              return (
                <button
                  key={s}
                  type="button"
                  disabled={unavailable}
                  onClick={() => {
                    setSize(s)
                    setSizeError(false)
                  }}
                  aria-pressed={size === s}
                  aria-label={unavailable ? `${s}, unavailable in ${color.name}` : s}
                  className={`min-h-11 min-w-12 border px-3 text-sm transition-colors ${
                    size === s
                      ? 'border-ink bg-ink text-paper'
                      : unavailable
                        ? 'cursor-not-allowed border-stone text-stone line-through'
                        : 'border-stone hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              )
            })}
          </div>
          {sizeError && (
            <p id={`${sizeGroup}-error`} role="alert" className="mt-2 text-sm text-oxblood">
              Please select a size.
            </p>
          )}
        </fieldset>

        <div className="mt-7 flex items-stretch gap-3">
          <div className="flex items-center border border-stone" role="group" aria-label="Quantity">
            <button type="button" className="icon-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
              <MinusIcon size={16} />
            </button>
            <output className="price w-8 text-center" aria-live="polite" aria-label={`Quantity ${qty}`}>
              {qty}
            </output>
            <button type="button" className="icon-btn" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} disabled={qty >= MAX_QTY} aria-label="Increase quantity">
              <PlusIcon size={16} />
            </button>
          </div>
          <button type="button" onClick={add} className="btn btn-ink flex-1">
            Add to bag
          </button>
          <WishlistButton product={product} className="border border-stone" />
        </div>

        <details className="group mt-8 border-t border-stone pt-4">
          <summary className="caps flex cursor-pointer list-none items-center justify-between py-1">
            Details & material
            <PlusIcon size={16} className="transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-sm">{product.material}</p>
          <ul className="mt-2 grid gap-1 text-sm text-muted">
            {product.details.map((d) => (
              <li key={d}>— {d}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  )
}
