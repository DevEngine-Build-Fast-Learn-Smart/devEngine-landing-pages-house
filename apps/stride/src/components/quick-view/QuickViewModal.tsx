import { useState } from 'react'
import { money, SHOE_SIZES, sneakerById } from '../../data/catalog.ts'
import { productImage } from '../../data/images.ts'
import { useLatest } from '../../hooks/useLatest.ts'
import { useStore } from '../../hooks/useStore.tsx'
import type { ShoeSize, Sneaker } from '../../types/store.ts'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

export function QuickViewModal() {
  const { overlay, closeOverlay } = useStore()
  const isQuick = overlay?.kind === 'quick'
  const productId = useLatest(isQuick ? overlay.productId : null)
  const initialColor = useLatest(isQuick ? overlay.initialColor : null)
  const product = productId ? sneakerById(productId) : undefined

  if (!product) return null

  return (
    <Modal
      open={Boolean(isQuick)}
      onClose={closeOverlay}
      labelledBy="stride-qv-title"
      className="m-auto w-[min(96vw,56rem)] overflow-hidden rounded-3xl border border-light-gray bg-pure-white p-0 text-stride-black"
    >
      <QuickViewBody
        key={`${product.id}-${initialColor ?? ''}`}
        product={product}
        initialColor={initialColor ?? undefined}
      />
    </Modal>
  )
}

function QuickViewBody({ product, initialColor }: { product: Sneaker; initialColor?: string }) {
  const { closeOverlay, openOverlay, addToBag, isWishlisted, toggleWishlist } = useStore()

  const startColor = initialColor ?? product.colors[0].name
  const initColorObj = product.colors.find((c) => c.name === startColor)
  const startFrame = initColorObj?.imageSlug
    ? Math.max(
        0,
        product.gallery.findIndex((g) => g.slug === initColorObj.imageSlug),
      )
    : 0

  const [selectedColor, setSelectedColor] = useState(startColor)
  const [selectedSize, setSelectedSize] = useState<ShoeSize | null>(null)
  const [sizeError, setSizeError] = useState(false)
  const [qty, setQty] = useState(1)
  const [frameIdx, setFrameIdx] = useState(startFrame)
  const [zoomed, setZoomed] = useState(false)

  const frames = product.gallery.length > 0 ? product.gallery : [{ slug: product.imageSlug, caption: product.name }]
  const activeFrame = frames[frameIdx % frames.length] ?? frames[0]
  const wishlisted = isWishlisted(product.id)

  const handleColorPick = (name: string, colorImageSlug?: string) => {
    setSelectedColor(name)
    if (colorImageSlug) {
      const idx = frames.findIndex((g) => g.slug === colorImageSlug)
      if (idx >= 0) setFrameIdx(idx)
    }
  }

  const handleAdd = () => {
    if (!selectedSize || !product.sizes[selectedSize]) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    addToBag(product, selectedColor || product.colors[0].name, selectedSize, qty)
    closeOverlay()
  }

  const related = product.relatedIds.map((id) => sneakerById(id)).filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <div className="grid max-h-[90dvh] overflow-y-auto md:grid-cols-[1.02fr_0.98fr]">
      {/* Left: Real Multi-Photo Sneaker Gallery */}
      <div className="flex flex-col justify-between bg-off-white p-4 sm:p-5">
        <div>
          <div className="relative overflow-hidden rounded-2xl border border-light-gray bg-pure-white">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reset image zoom' : 'Zoom sneaker photo'}
              className="block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
            >
              <Picture
                image={productImage(activeFrame.slug, `${product.name} — ${activeFrame.caption}`)}
                priority
                sizes="(max-width: 768px) 92vw, 440px"
                className={`block h-full w-full transition-transform duration-300 [&_img]:h-full [&_img]:w-full [&_img]:object-cover ${
                  zoomed ? 'scale-125 cursor-zoom-out' : ''
                }`}
              />
            </button>

            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
              <span className="rounded bg-stride-black px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-pure-white">
                {product.sku}
              </span>
              {product.isNew && (
                <span className="rounded bg-electric-orange px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-stride-black">
                  New Drop
                </span>
              )}
            </div>

            {frames.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setFrameIdx((i) => (i - 1 + frames.length) % frames.length)}
                  className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-stride-black/10 bg-pure-white/95 shadow-sm hover:border-stride-black"
                >
                  <Icon.ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setFrameIdx((i) => (i + 1) % frames.length)}
                  className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-stride-black/10 bg-pure-white/95 shadow-sm hover:border-stride-black"
                >
                  <Icon.ChevronRight size={15} />
                </button>
              </>
            )}
          </div>

          <p className="mt-2 text-[0.72rem] text-warm-gray">{activeFrame.caption}</p>

          {frames.length > 1 && (
            <div className="mt-3 flex gap-2">
              {frames.map((fr, idx) => (
                <button
                  key={fr.slug}
                  type="button"
                  aria-label={`View gallery photo ${idx + 1}: ${fr.caption}`}
                  onClick={() => {
                    setFrameIdx(idx)
                    setZoomed(false)
                  }}
                  className={`h-14 w-18 overflow-hidden rounded-xl border-2 transition-all ${
                    idx === frameIdx % frames.length ? 'border-stride-black' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Picture
                    image={productImage(fr.slug, fr.caption)}
                    sizes="96px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 hidden border-t border-light-gray pt-3 sm:block">
          <p className="spec-label text-warm-gray">Pair With</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {related.slice(0, 2).map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => openOverlay({ kind: 'quick', productId: rel.id })}
                className="flex items-center gap-2 rounded-xl border border-light-gray bg-pure-white p-1.5 text-left hover:border-stride-black"
              >
                <Picture
                  image={productImage(rel.imageSlug, rel.name)}
                  sizes="56px"
                  className="block h-10 w-12 shrink-0 overflow-hidden rounded-lg [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-[0.75rem] font-bold">{rel.name}</p>
                  <p className="font-mono text-[0.7rem] text-warm-gray">{money(rel.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Info, Colors, UK Size Buttons & Cart Trigger */}
      <div className="flex flex-col justify-between p-5 sm:p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="spec-label text-orange-ink">{product.category}</p>
              <h2 id="stride-qv-title" className="mt-1 font-display text-[1.55rem] font-extrabold tracking-[-0.03em]">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close Quick View"
              onClick={closeOverlay}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
            >
              <Icon.Close size={16} />
            </button>
          </div>

          <div className="flex items-baseline gap-2.5 border-b border-light-gray pb-3 font-mono">
            <span className="text-[1.4rem] font-bold text-stride-black">{money(product.price)}</span>
            {product.previousPrice && (
              <span className="text-[0.86rem] text-warm-gray line-through">{money(product.previousPrice)}</span>
            )}
            <span className="ml-auto rounded-full bg-pale-cream px-2.5 py-0.5 text-[0.68rem] font-semibold text-stride-black">
              {product.availability}
            </span>
          </div>

          <p className="text-[0.86rem] leading-relaxed text-warm-gray">{product.shortDescription}</p>
          <p className="text-[0.78rem] text-warm-gray">
            <strong className="font-semibold text-stride-black">Material:</strong> {product.material}
          </p>

          {/* Color Variants */}
          <div>
            <p className="spec-label text-stride-black">
              Colorway: <span className="text-orange-ink">{selectedColor}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => {
                const active = selectedColor === c.name
                return (
                  <button
                    key={c.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleColorPick(c.name, c.imageSlug)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.74rem] font-semibold transition-colors ${
                      active
                        ? 'border-stride-black bg-stride-black text-pure-white'
                        : 'border-light-gray bg-off-white text-stride-black hover:border-stride-black'
                    }`}
                  >
                    <span
                      className="block h-3 w-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor: c.hex,
                        boxShadow: active ? '0 0 0 1px rgba(255,255,255,0.45)' : 'inset 0 0 0 1px rgba(17,17,17,0.2)',
                      }}
                      aria-hidden="true"
                    />
                    <span>{c.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Required UK Size Selector */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="spec-label text-stride-black">Select Size (UK Standard Sample)</p>
              <button
                type="button"
                onClick={() => openOverlay({ kind: 'size-guide', returnProductId: product.id })}
                className="inline-flex items-center gap-1 text-[0.74rem] font-semibold text-orange-ink underline underline-offset-4 hover:text-stride-black"
              >
                <Icon.Ruler size={13} />
                <span>Size Guide</span>
              </button>
            </div>

            <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label={`UK shoe sizes for ${product.name}`}>
              {SHOE_SIZES.map((sz) => {
                const avail = product.sizes[sz]
                const active = selectedSize === sz
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!avail}
                    aria-disabled={!avail}
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedSize(sz)
                      setSizeError(false)
                    }}
                    className={`relative rounded-xl border py-2.5 font-mono text-[0.78rem] font-semibold transition-all ${
                      !avail
                        ? 'cursor-not-allowed border-dashed border-muted-sand bg-off-white/70 text-warm-gray/60 line-through'
                        : active
                          ? 'border-stride-black bg-stride-black text-pure-white shadow-xs'
                          : 'border-light-gray bg-pure-white text-stride-black hover:border-stride-black'
                    }`}
                  >
                    <span>{sz}</span>
                    {!avail && <span className="sr-only"> (Unavailable in demo)</span>}
                  </button>
                )
              })}
            </div>

            {sizeError && (
              <p role="alert" className="mt-2 text-[0.75rem] font-semibold text-orange-ink">
                Please choose an available UK size above before adding to your bag.
              </p>
            )}
          </div>

          {/* Key Specs Summary */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-light-gray bg-off-white p-3 text-[0.72rem]">
            {product.specs.map((sp) => (
              <div key={sp.label}>
                <p className="font-mono font-semibold text-warm-gray">{sp.label}</p>
                <p className="mt-0.5 font-semibold text-stride-black">{sp.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar: Qty + Add to Bag + Wishlist */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-light-gray pt-4">
          <div className="inline-flex h-11 items-center rounded-full border border-light-gray bg-off-white">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((n) => Math.max(1, n - 1))}
              className="flex h-full w-9 items-center justify-center rounded-l-full hover:bg-pale-cream"
            >
              <Icon.Minus size={14} />
            </button>
            <span className="w-7 text-center font-mono text-[0.84rem] font-semibold">{qty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((n) => Math.min(10, n + 1))}
              className="flex h-full w-9 items-center justify-center rounded-r-full hover:bg-pale-cream"
            >
              <Icon.Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="stride-btn flex-1 rounded-full bg-stride-black px-5 py-3 text-[0.82rem] font-bold text-pure-white hover:bg-orange-ink"
          >
            {selectedSize ? `Add to Bag · ${money(product.price * qty)}` : 'Select Size to Add'}
          </button>

          <button
            type="button"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-gray bg-pure-white text-stride-black hover:border-stride-black"
          >
            <Icon.Heart size={16} filled={wishlisted} className={wishlisted ? 'text-orange-ink' : ''} />
          </button>
        </div>
      </div>
    </div>
  )
}
