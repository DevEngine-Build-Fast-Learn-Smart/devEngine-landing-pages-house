import { useEffect, useState } from 'react'
import { categoryBySlug, defaultVariant, money, productById, productBySlug, variantOf } from '../data/catalog.ts'
import { editorialImage, productPhoto } from '../data/images.ts'
import { faq } from '../data/content.ts'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'

const CATEGORY_LIFESTYLE: Record<string, string> = {
  'dog-food': 'ed-home-space',
  'cat-food': 'ed-cats-banner',
  treats: 'ed-moments',
  toys: 'ed-playtime',
  accessories: 'ed-walking',
  grooming: 'ed-grooming-moment',
  'beds-home': 'ed-home-space',
  travel: 'ed-pet-travel',
  'cat-litter': 'ed-cat-corner',
}

export function Product() {
  const route = useRoute()
  const product = productBySlug(route.value ?? '')
  const { add, setQty, qtyOf, isWishlisted, toggleWishlist, open, recordViewed } = useShop()

  const [prevSlug, setPrevSlug] = useState(product?.slug ?? '')
  const [selectedLabel, setSelectedLabel] = useState(() => (product ? defaultVariant(product).label : ''))
  const [galleryIdx, setGalleryIdx] = useState(0)
  const [addQty, setAddQty] = useState(1)

  if (product && product.slug !== prevSlug) {
    setPrevSlug(product.slug)
    setSelectedLabel(defaultVariant(product).label)
    setGalleryIdx(0)
    setAddQty(1)
  }

  useEffect(() => {
    if (product) recordViewed(product.id)
  }, [product, recordViewed])

  if (!product) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <h1 className="font-display text-[2rem] font-bold text-deep-ink">Product not found</h1>
        <a href={link('/shop')} className="mt-5 inline-block rounded-xl bg-deep-ink px-6 py-3 text-[0.82rem] font-bold text-soft-ivory">
          Return to Catalog
        </a>
      </main>
    )
  }

  const cat = categoryBySlug(product.category)
  const active = variantOf(product, selectedLabel)
  const inBag = qtyOf(product.id, active.label)
  const wishlisted = isWishlisted(product.id)

  const sceneSlug = CATEGORY_LIFESTYLE[product.category] ?? 'ed-hero-pets'
  const galleryItems = [
    productPhoto(product.slug, `${product.name} — primary studio photograph`),
    editorialImage(sceneSlug, `${product.name} lifestyle scene context`),
  ]
  const currentImg = galleryItems[galleryIdx] ?? galleryItems[0]
  const related = product.relatedIds.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))

  const needsSizeGuide = product.category === 'accessories' || product.category === 'beds-home' || product.category === 'travel'

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.76rem] text-muted">
          <a href={link('/')} className="hover:text-coral-ink">
            Home
          </a>
          <span>/</span>
          <a href={link(`/category/${product.category}`)} className="hover:text-coral-ink">
            {cat?.name ?? product.category}
          </a>
          <span>/</span>
          <span className="font-semibold text-deep-ink">{product.name}</span>
        </nav>

        {/* Main Presentation Grid */}
        <div className="mt-6 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Real Multi-Photo Gallery */}
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-soft-ivory shadow-sm">
              <Picture
                image={currentImg}
                priority
                sizes="(max-width: 768px) 94vw, 600px"
                className="panel-fade block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-soft-ivory/95 px-3 py-1 text-[0.71rem] font-bold text-deep-ink shadow-xs">
                {product.petType}
              </span>
              <button
                type="button"
                onClick={() =>
                  open({
                    kind: 'lightbox',
                    title: `${product.name} — Representative Real Photograph`,
                    image: {
                      src: `${import.meta.env.BASE_URL}${currentImg.src}-${currentImg.widths[currentImg.widths.length - 1]}.webp`,
                      alt: currentImg.alt,
                      caption: 'Representative product-category photography (fictional demonstration SKU).',
                    },
                  })
                }
                className="absolute bottom-3.5 right-3.5 rounded-full bg-soft-ivory/95 px-3.5 py-1.5 text-[0.72rem] font-semibold text-deep-ink shadow-sm hover:bg-deep-ink hover:text-soft-ivory"
              >
                Zoom Photo
              </button>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => setGalleryIdx((i) => (i === 0 ? galleryItems.length - 1 : i - 1))}
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-soft-ivory/90 text-deep-ink shadow-sm hover:bg-soft-ivory"
              >
                <Icon.ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setGalleryIdx((i) => (i === galleryItems.length - 1 ? 0 : i + 1))}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-soft-ivory/90 text-deep-ink shadow-sm hover:bg-soft-ivory"
              >
                <Icon.ChevronRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {galleryItems.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    galleryIdx === idx ? 'border-coral-ink ring-2 ring-coral/35' : 'border-line opacity-80 hover:opacity-100'
                  }`}
                >
                  <Picture
                    image={img}
                    sizes="280px"
                    className="block aspect-[16/9] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Merchandising Detail Sheet */}
          <div className="space-y-6">
            <div>
              <p className="eyebrow">
                {product.petType} · {product.subcategory} · {product.ageGroup}
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(2rem,3.8vw,2.9rem)] font-bold leading-tight text-deep-ink">
                {product.name}
              </h1>
              <p className="mt-1 text-[1rem] text-muted">{product.subtitle}</p>
              {product.demoRating && (
                <p className="mt-2 text-[0.75rem] font-medium text-muted">
                  Sample rating preview: {product.demoRating.score.toFixed(1)} / 5.0 ({product.demoRating.count} fictional demo entries)
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-line py-4 tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-[2rem] font-bold text-deep-ink">{money(active.price)}</span>
                {active.previousPrice && (
                  <span className="text-[1rem] text-muted line-through">{money(active.previousPrice)}</span>
                )}
              </div>
              <span className="rounded-full bg-sage-surface px-3 py-1 text-[0.74rem] font-semibold text-meadow-ink">
                {product.availability}
              </span>
            </div>

            <p className="text-[0.94rem] leading-relaxed text-deep-ink/90">{product.description}</p>

            {/* Variants / Sizes / Colors */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[0.78rem] font-bold uppercase tracking-[0.06em] text-muted">
                  Select Option / Size
                </p>
                {needsSizeGuide && (
                  <a href={link('/size-guide')} className="inline-flex items-center gap-1 text-[0.76rem] font-semibold text-coral-ink hover:underline">
                    <Icon.Ruler size={13} />
                    <span>Size Guide</span>
                  </a>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const selected = v.label === active.label
                  return (
                    <button
                      key={v.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedLabel(v.label)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[0.8rem] font-semibold transition-all ${
                        selected
                          ? 'border-deep-ink bg-deep-ink text-soft-ivory shadow-xs'
                          : 'border-line bg-soft-ivory text-deep-ink hover:border-coral-ink'
                      }`}
                    >
                      {v.colorHex && (
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: v.colorHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{v.label}</span>
                    </button>
                  )
                })}
              </div>
              {active.dimensionNote && (
                <p className="mt-2 text-[0.78rem] font-medium text-muted">Selected measurement: {active.dimensionNote}</p>
              )}
            </div>

            {/* Add to Bag & Wishlist */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex h-12 items-center overflow-hidden rounded-xl border border-line bg-soft-ivory">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => (inBag > 0 ? setQty(product.id, active.label, inBag - 1) : setAddQty((q) => Math.max(1, q - 1)))}
                  className="flex h-full w-10 items-center justify-center hover:bg-soft-peach"
                >
                  <Icon.Minus size={14} />
                </button>
                <span className="w-9 text-center text-[0.9rem] font-bold tabular-nums">{inBag > 0 ? inBag : addQty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => (inBag > 0 ? setQty(product.id, active.label, inBag + 1) : setAddQty((q) => Math.min(20, q + 1)))}
                  className="flex h-full w-10 items-center justify-center hover:bg-soft-peach"
                >
                  <Icon.Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => add(product, active.label, addQty)}
                className="btn-spring flex-1 rounded-xl bg-deep-ink py-3.5 text-[0.84rem] font-bold text-soft-ivory hover:bg-coral-ink"
              >
                {inBag > 0 ? `Add ${addQty} More to Bag (${inBag} in Bag)` : `Add to Bag · ${money(active.price * addQty)}`}
              </button>

              <button
                type="button"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product, active.label)}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-soft-ivory text-deep-ink hover:border-coral-ink"
              >
                <Icon.Heart size={18} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
              </button>
            </div>

            {/* Product Specs & Category-Specific Attributes */}
            <div className="space-y-4 rounded-2xl border border-line bg-soft-ivory p-5">
              <div>
                <p className="eyebrow">Key Highlights</p>
                <ul className="mt-2.5 space-y-1.5 text-[0.85rem] text-deep-ink/90">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Icon.Check size={14} className="mt-1 shrink-0 text-meadow-ink" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="grid gap-3 border-t border-line pt-4 text-[0.82rem] sm:grid-cols-2">
                {product.material && (
                  <div>
                    <dt className="font-bold text-muted">Material</dt>
                    <dd className="text-deep-ink">{product.material}</dd>
                  </div>
                )}
                {product.dimensions && (
                  <div>
                    <dt className="font-bold text-muted">Dimensions</dt>
                    <dd className="text-deep-ink">{product.dimensions}</dd>
                  </div>
                )}
                {product.weight && (
                  <div>
                    <dt className="font-bold text-muted">Weight / Capacity</dt>
                    <dd className="text-deep-ink">{product.weight}</dd>
                  </div>
                )}
                {product.care && (
                  <div>
                    <dt className="font-bold text-muted">Care Guidance</dt>
                    <dd className="text-deep-ink">{product.care}</dd>
                  </div>
                )}
                {product.storage && (
                  <div className="sm:col-span-2">
                    <dt className="font-bold text-muted">Storage Guidance</dt>
                    <dd className="text-deep-ink">{product.storage}</dd>
                  </div>
                )}
              </dl>

              <p className="border-t border-line pt-3 text-[0.73rem] text-muted">
                Demonstration disclosure: Fictional product specifications &amp; representative category photography preview only—not veterinary, safety-certification, or airline-approval guidance.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-line pt-12">
            <p className="eyebrow">Goes Well Together</p>
            <h2 className="mt-1 font-display text-[1.75rem] font-bold text-deep-ink">Companion picks</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.id} product={r} />
              ))}
            </div>
          </section>
        )}

        {/* Quick FAQ Subset */}
        <section className="mt-14 rounded-3xl border border-line bg-soft-ivory p-6 md:p-8">
          <p className="eyebrow">Questions</p>
          <div className="mt-4 divide-y divide-line">
            {faq.slice(0, 4).map((f) => (
              <details key={f.q} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-deep-ink">
                  <span>{f.q}</span>
                  <span className="text-coral-ink transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-[0.84rem] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
