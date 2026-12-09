import { useState } from 'react'
import { money, sneakerById } from '../../data/catalog.ts'
import { productImage } from '../../data/images.ts'
import { bagTotals, useStore } from '../../hooks/useStore.tsx'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

export function CartDrawer() {
  const {
    overlay,
    closeOverlay,
    openOverlay,
    bag,
    updateBagQty,
    removeBagItem,
    clearBag,
    promoCode,
    applyPromo,
    clearPromo,
    jumpToSection,
  } = useStore()
  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoMsg, setPromoMsg] = useState<string | null>(null)

  const open = overlay?.kind === 'bag'
  const totals = bagTotals(bag, promoCode)

  const submitPromo = (e: React.FormEvent) => {
    e.preventDefault()
    const res = applyPromo(promoInput)
    setPromoMsg(res.note)
  }

  return (
    <Modal
      open={open}
      onClose={closeOverlay}
      labelledBy="stride-bag-title"
      className="dialog-drawer ml-auto h-dvh w-[min(100vw,28rem)] border-l border-light-gray bg-pure-white p-0 text-stride-black"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-light-gray px-5 py-4">
          <div>
            <p className="spec-label text-orange-ink">Demo Rotation</p>
            <h2 id="stride-bag-title" className="font-display text-[1.28rem] font-extrabold">
              Shopping Bag ({bag.reduce((s, l) => s + l.qty, 0)})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {bag.length > 0 && (
              <button
                type="button"
                onClick={clearBag}
                className="text-[0.73rem] font-semibold text-warm-gray hover:text-orange-ink"
              >
                Clear Bag
              </button>
            )}
            <button
              type="button"
              aria-label="Close shopping bag"
              onClick={closeOverlay}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
            >
              <Icon.Close size={15} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {bag.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-[1.15rem] font-bold text-stride-black">Your shopping bag is empty.</p>
              <p className="mt-1.5 max-w-xs text-[0.82rem] text-warm-gray">
                Select any sneaker and choose your UK shoe size to build a sample order.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeOverlay()
                  jumpToSection('featured-grid', 'all', false)
                }}
                className="stride-btn mt-5 rounded-full bg-stride-black px-6 py-2.5 text-[0.8rem] font-semibold text-pure-white hover:bg-orange-ink"
              >
                Browse Featured Pairs
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-light-gray">
              {bag.map((line, index) => {
                const product = sneakerById(line.productId)
                if (!product) return null
                const colorObj = product.colors.find((c) => c.name === line.colorName)
                const imgSlug = colorObj?.imageSlug ?? product.imageSlug
                return (
                  <li key={`${line.productId}-${line.colorName}-${line.size}`} className="flex gap-3.5 py-4">
                    <button
                      type="button"
                      onClick={() => openOverlay({ kind: 'quick', productId: product.id, initialColor: line.colorName })}
                      className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-pale-cream"
                    >
                      <Picture
                        image={productImage(imgSlug, `${product.name} — ${line.colorName}`)}
                        sizes="110px"
                        className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display text-[0.95rem] font-bold text-stride-black">
                            {product.name}
                          </p>
                          <p className="font-mono text-[0.72rem] text-warm-gray">
                            {line.size} · {line.colorName}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${product.name} ${line.size} from bag`}
                          onClick={() => removeBagItem(index)}
                          className="p-1 text-warm-gray hover:text-orange-ink"
                        >
                          <Icon.Trash size={14} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex h-8 items-center rounded-full border border-light-gray bg-off-white">
                          <button
                            type="button"
                            aria-label={`Decrease quantity for ${product.name}`}
                            onClick={() => updateBagQty(index, line.qty - 1)}
                            className="flex h-full w-7 items-center justify-center rounded-l-full hover:bg-pale-cream"
                          >
                            <Icon.Minus size={12} />
                          </button>
                          <span className="w-6 text-center font-mono text-[0.78rem] font-semibold">{line.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity for ${product.name}`}
                            onClick={() => updateBagQty(index, line.qty + 1)}
                            className="flex h-full w-7 items-center justify-center rounded-r-full hover:bg-pale-cream"
                          >
                            <Icon.Plus size={12} />
                          </button>
                        </div>
                        <span className="font-mono text-[0.88rem] font-semibold text-stride-black">
                          {money(product.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {bag.length > 0 && (
          <div className="space-y-3 border-t border-light-gray bg-off-white px-5 py-4">
            <form onSubmit={submitPromo} className="flex gap-2">
              <label htmlFor="stride-bag-promo" className="sr-only">
                Demo promo code
              </label>
              <input
                id="stride-bag-promo"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Demo code: STRIDE10 or STEP5"
                className="min-w-0 flex-1 rounded-full border border-light-gray bg-pure-white px-3.5 py-2 font-mono text-[0.76rem]"
              />
              <button
                type="submit"
                className="rounded-full border border-stride-black bg-pure-white px-4 py-2 text-[0.74rem] font-bold hover:bg-stride-black hover:text-pure-white"
              >
                Apply
              </button>
              {promoCode && (
                <button
                  type="button"
                  onClick={() => {
                    clearPromo()
                    setPromoInput('')
                    setPromoMsg(null)
                  }}
                  className="text-[0.72rem] text-warm-gray hover:text-orange-ink"
                >
                  Clear
                </button>
              )}
            </form>
            {promoMsg && <p className="text-[0.73rem] font-medium text-orange-ink">{promoMsg}</p>}

            <div className="space-y-1.5 font-mono text-[0.82rem]">
              <div className="flex justify-between text-warm-gray">
                <span>Subtotal</span>
                <span>{money(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-orange-ink">
                  <span>Demo discount ({totals.promoCode})</span>
                  <span>−{money(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-light-gray pt-2 text-[0.98rem] font-bold text-stride-black">
                <span>Demo Total</span>
                <span>{money(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openOverlay({ kind: 'checkout' })}
              className="stride-btn w-full rounded-full bg-stride-black py-3.5 text-[0.84rem] font-bold text-pure-white hover:bg-orange-ink"
            >
              Simulated Checkout →
            </button>
          </div>
        )}
      </div>
    </Modal>
  )
}
