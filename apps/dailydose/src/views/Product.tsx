import { useEffect, useState } from 'react'
import {
  categoryBySlug,
  defaultVariant,
  money,
  productById,
  productBySlug,
  variantOf,
} from '../data/catalog.ts'
import { images, productPhoto, type ImageKey } from '../data/images.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

export function Product() {
  const route = useRoute()
  const product = productBySlug(route.value ?? '')
  const { qtyOf, add, setQty, isWishlisted, toggleWishlist, recordViewed } = useShop()

  const [prevSlug, setPrevSlug] = useState(product?.slug ?? '')
  const [selectedLabel, setSelectedLabel] = useState(() => (product ? defaultVariant(product).label : ''))
  const [addQty, setAddQty] = useState(1)
  const [viewMode, setViewMode] = useState<'pack' | 'context'>('pack')

  if (product && prevSlug !== product.slug) {
    setPrevSlug(product.slug)
    setSelectedLabel(defaultVariant(product).label)
    setAddQty(1)
    setViewMode('pack')
  }

  useEffect(() => {
    if (product) recordViewed(product.id)
  }, [product, recordViewed])

  if (!product) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">404 · Not Found</p>
        <h1 className="mt-2 font-display text-[2rem] font-bold text-ink">Product not found.</h1>
        <a
          href={link('/shop')}
          className="mt-6 inline-block rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-semibold text-pure-white"
        >
          Browse All Groceries
        </a>
      </main>
    )
  }

  const activeVariant = variantOf(product, selectedLabel)
  const inBag = qtyOf(product.id, activeVariant.label)
  const wishlisted = isWishlisted(product.id)
  const cat = categoryBySlug(product.category)
  const substitutes = product.substitutes
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const contextImgMap: Record<string, ImageKey> = {
    fruits: 'fruitHarvest',
    vegetables: 'greensMarket',
    'dairy-eggs': 'bakeryBreakfast',
    bakery: 'bakeryBreakfast',
    'meat-seafood': 'greensMarket',
    'pantry-grains': 'pantryBottles',
    'snacks-beverages': 'heroMarket',
    household: 'pantryBottles',
  }
  const sceneKey: ImageKey = contextImgMap[product.category] ?? 'heroMarket'

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-8 md:py-14">
      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.78rem] text-muted">
          <a href={link('/')} className="hover:text-botanical">
            Home
          </a>
          <span>/</span>
          <a href={link(`/category/${product.category}`)} className="hover:text-botanical">
            {cat?.name ?? product.category}
          </a>
          <span>/</span>
          <span className="font-semibold text-ink">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Stage & Contextual Toggle */}
          <div className="space-y-3">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-soft-surface shadow-sm">
              {viewMode === 'pack' ? (
                <div key={activeVariant.label} className="panel-fade relative h-full w-full">
                  <Picture
                    image={productPhoto(product.slug, `${product.name} ${activeVariant.label}`)}
                    priority
                    sizes="(max-width: 768px) 94vw, 600px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                  <span className="absolute bottom-3.5 right-3.5 rounded-full border border-white/60 bg-pure-white/92 px-3 py-1 text-[0.72rem] font-bold text-ink shadow-xs backdrop-blur-md">
                    {activeVariant.label}
                  </span>
                </div>
              ) : (
                <Picture
                  image={images[sceneKey]}
                  sizes="(max-width: 768px) 94vw, 600px"
                  className="panel-fade absolute inset-0 block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              )}
              <span className="absolute left-3.5 top-3.5 rounded-full border border-white/60 bg-pure-white/92 px-3 py-1 text-[0.72rem] font-bold text-botanical shadow-xs backdrop-blur-md">
                {product.availability}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setViewMode('pack')}
                className={`rounded-xl border py-2.5 text-[0.78rem] font-semibold transition-colors ${
                  viewMode === 'pack' ? 'border-botanical bg-botanical text-pure-white' : 'border-line bg-soft-surface text-ink hover:border-botanical/40'
                }`}
              >
                Product Studio Photo
              </button>
              <button
                type="button"
                onClick={() => setViewMode('context')}
                className={`rounded-xl border py-2.5 text-[0.78rem] font-semibold transition-colors ${
                  viewMode === 'context'
                    ? 'border-botanical bg-botanical text-pure-white'
                    : 'border-line bg-soft-surface text-ink hover:border-botanical/40'
                }`}
              >
                Kitchen Context Mood
              </button>
            </div>
          </div>

          {/* Right Detail Panel */}
          <div className="space-y-6">
            <div>
              <p className="eyebrow">
                {product.family} · {product.subcategory}
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] font-bold leading-tight text-ink">
                {product.name}
              </h1>
              <p className="mt-1 text-[0.98rem] text-muted">{product.subtitle}</p>
              {product.rating && (
                <p className="mt-2 text-[0.76rem] font-medium text-muted">
                  Sample rating preview: {product.rating.score.toFixed(1)} / 5.0 ({product.rating.count} demo entries)
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-line py-4 tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-[1.95rem] font-bold text-ink">{money(activeVariant.price)}</span>
                {activeVariant.previousPrice && (
                  <span className="text-[1rem] text-muted line-through">{money(activeVariant.previousPrice)}</span>
                )}
              </div>
              <span className="rounded-lg bg-soft-mint px-3 py-1 text-[0.82rem] font-bold text-botanical">
                {activeVariant.label} · {activeVariant.unitRate}
              </span>
            </div>

            <p className="text-[0.94rem] leading-relaxed text-muted">{product.description}</p>

            {/* Pack Size / Weight Selection */}
            <div>
              <p className="eyebrow">
                {product.weightBased ? 'Select Weight Pack' : 'Select Pack Size'}
              </p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {product.variants.map((v) => {
                  const active = v.label === activeVariant.label
                  return (
                    <button
                      key={v.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedLabel(v.label)}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        active ? 'border-botanical bg-soft-mint/70' : 'border-line bg-soft-surface hover:border-botanical'
                      }`}
                    >
                      <span className="block text-[0.82rem] font-bold text-ink">{v.label}</span>
                      <span className="mt-0.5 block text-[0.78rem] font-bold tabular-nums text-botanical">
                        {money(v.price)} <span className="font-normal text-muted">({v.unitRate})</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Add or live basket quantity stepper */}
            <div className="space-y-3 pt-1">
              {inBag > 0 ? (
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex h-12 items-center rounded-xl bg-forest-deep text-pure-white">
                    <button
                      type="button"
                      aria-label="Decrease basket quantity"
                      onClick={() => setQty(product.id, activeVariant.label, inBag - 1)}
                      className="flex h-full w-12 items-center justify-center hover:bg-botanical"
                    >
                      <Icon.Minus size={15} />
                    </button>
                    <span className="px-4 text-[0.95rem] font-bold tabular-nums">{inBag} in basket</span>
                    <button
                      type="button"
                      aria-label="Increase basket quantity"
                      onClick={() => setQty(product.id, activeVariant.label, inBag + 1)}
                      className="flex h-full w-12 items-center justify-center hover:bg-botanical"
                    >
                      <Icon.Plus size={15} />
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    onClick={() => toggleWishlist(product, activeVariant.label)}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-soft-surface"
                  >
                    <Icon.Heart size={18} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 items-center rounded-xl border border-line bg-soft-surface">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setAddQty((q) => Math.max(1, q - 1))}
                      className="flex h-full w-10 items-center justify-center"
                    >
                      <Icon.Minus size={14} />
                    </button>
                    <span className="w-9 text-center font-bold tabular-nums">{addQty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setAddQty((q) => q + 1)}
                      className="flex h-full w-10 items-center justify-center"
                    >
                      <Icon.Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => add(product, activeVariant.label, addQty)}
                    className="btn-spring h-12 flex-1 rounded-xl bg-botanical px-6 text-[0.86rem] font-bold text-pure-white hover:bg-forest-deep"
                  >
                    Add to Basket — {money(activeVariant.price * addQty)}
                  </button>

                  <button
                    type="button"
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    onClick={() => toggleWishlist(product, activeVariant.label)}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-soft-surface"
                  >
                    <Icon.Heart size={18} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
                  </button>
                </div>
              )}
            </div>

            {/* Category-Adaptive Product Information (zero irrelevant specs) */}
            <div className="divide-y divide-line rounded-xl border border-line bg-soft-surface px-5 text-[0.84rem]">
              <div className="py-3">
                <p className="font-bold text-ink">Storage Guidance (Demo)</p>
                <p className="mt-1 text-muted">{product.storage}</p>
              </div>
              {product.handling && (
                <div className="py-3">
                  <p className="font-bold text-ink">Handling Note (Demo)</p>
                  <p className="mt-1 text-muted">{product.handling}</p>
                </div>
              )}
              {product.ingredients && (
                <div className="py-3">
                  <p className="font-bold text-ink">Sample Ingredients</p>
                  <p className="mt-1 text-muted">{product.ingredients}</p>
                </div>
              )}
              {product.allergens && (
                <div className="py-3">
                  <p className="font-bold text-coral-ink">Allergen Note (Sample)</p>
                  <p className="mt-1 text-muted">{product.allergens}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Substitute / Pair Suggestions */}
        {substitutes.length > 0 && (
          <section className="mt-14 border-t border-line pt-12">
            <p className="eyebrow">Substitute &amp; Pairing Candidates</p>
            <h2 className="mt-1 font-display text-[1.7rem] font-bold text-ink">
              Similar choices or pantry pairs
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {substitutes.map((s) => (
                <ProductCard key={s.id} product={s} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
