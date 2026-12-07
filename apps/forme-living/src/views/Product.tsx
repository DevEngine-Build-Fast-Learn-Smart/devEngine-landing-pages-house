import { useEffect, useState } from 'react'
import {
  activeDimensions,
  categoryBySlug,
  defaultFinish,
  finishOf,
  formatDims,
  money,
  productById,
  productBySlug,
} from '../data/catalog.ts'
import { images, type ImageKey } from '../data/images.ts'
import { DimensionDiagram } from '../components/DimensionDiagram.tsx'
import { FurnitureArt } from '../components/FurnitureArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { RoomFitChecker } from '../components/RoomFitChecker.tsx'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

type GalleryView = 'studio' | 'detail' | 'dimensions' | 'context'

export function Product() {
  const route = useRoute()
  const product = productBySlug(route.value ?? '')
  const { add, isSaved, toggleSaved, compared, toggleCompare, recordViewed, open } = useShop()

  const [prevSlug, setPrevSlug] = useState(product?.slug ?? '')
  const [finishCode, setFinishCode] = useState(() => (product ? defaultFinish(product) : ''))
  const [configLabel, setConfigLabel] = useState(() => product?.configs[0]?.label ?? 'Standard')
  const [qty, setQty] = useState(1)
  const [galleryView, setGalleryView] = useState<GalleryView>('studio')

  if (product && prevSlug !== product.slug) {
    setPrevSlug(product.slug)
    setFinishCode(defaultFinish(product))
    setConfigLabel(product.configs[0]?.label ?? 'Standard')
    setQty(1)
    setGalleryView('studio')
  }

  useEffect(() => {
    if (product) recordViewed(product.id)
  }, [product, recordViewed])

  if (!product) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">404 · Not Found</p>
        <h1 className="mt-2 font-display text-[2.2rem] font-medium text-ink">Piece could not be found.</h1>
        <a
          href={link('/shop')}
          className="mt-6 inline-block bg-ink px-6 py-3 text-[0.76rem] uppercase tracking-[0.14em] text-ivory"
        >
          Return to Catalog
        </a>
      </main>
    )
  }

  const activeFinish = finishOf(product, finishCode)
  const activeConfig = product.configs.find((c) => c.label === configLabel) ?? product.configs[0]
  const dims = activeDimensions(product, activeConfig?.label)
  const saved = isSaved(product.id)
  const isCompared = compared.includes(product.id)
  const cat = categoryBySlug(product.category)
  const related = product.related.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))

  const roomSceneMap: Record<string, ImageKey> = {
    'living-room': 'heroLiving',
    'dining-room': 'dining',
    bedroom: 'bedroom',
    'home-office': 'office',
    'reading-corner': 'lighting',
  }
  const sceneKey: ImageKey = roomSceneMap[product.rooms[0]] ?? 'heroLiving'

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-8 md:py-14">
      <div className="shell">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.78rem] text-muted">
          <a href={link('/')} className="hover:text-ink">
            Home
          </a>
          <span>/</span>
          <a href={link(`/category/${product.category}`)} className="hover:text-ink">
            {cat?.name ?? product.category}
          </a>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        {/* Main Hero Split */}
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Multi-View Gallery (Elevation / Detail / Dimension Blueprint / In-Room Scene) */}
          <div className="space-y-3">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm border border-line bg-limestone/70">
              {(galleryView === 'studio' || galleryView === 'detail') && (
                <div key={galleryView} className="panel-enter h-full w-full p-6 md:p-10">
                  <FurnitureArt
                    shape={product.shape}
                    primaryHex={activeFinish.hex}
                    accentHex={activeFinish.accentHex}
                    mode={galleryView}
                    title={`${product.name} in ${activeFinish.name}`}
                  />
                </div>
              )}

              {galleryView === 'dimensions' && (
                <div key="dimensions" className="panel-enter flex h-full w-full items-center justify-center bg-ivory p-4 md:p-6">
                  <div className="w-full max-w-md space-y-3 text-center">
                    <p className="eyebrow">Quick Footprint Envelope</p>
                    <p className="font-mono text-[1.45rem] font-semibold text-ink">{formatDims(dims)}</p>
                    <p className="text-[0.82rem] text-muted">
                      Packaged Box ({product.dimensions.packaged.boxes}): {product.dimensions.packaged.width} ×{' '}
                      {product.dimensions.packaged.depth} × {product.dimensions.packaged.height} cm
                    </p>
                    <p className="text-[0.76rem] text-forest">Full orthographic blueprint below ↓</p>
                  </div>
                </div>
              )}

              {galleryView === 'context' && (
                <button
                  key="context"
                  type="button"
                  onClick={() =>
                    open({
                      kind: 'lightbox',
                      title: product.name,
                      items: [
                        {
                          key: sceneKey,
                          alt: images[sceneKey].alt,
                          caption: `Room context for ${product.name} (${product.rooms[0].replace('-', ' ')})`,
                        },
                      ],
                      index: 0,
                    })
                  }
                  className="panel-enter group relative h-full w-full text-left"
                >
                  <Picture
                    image={images[sceneKey]}
                    sizes="(max-width: 768px) 94vw, 680px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                  <span className="absolute bottom-3 right-3 rounded-sm bg-ink/85 px-3 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-ivory">
                    Expand Photo
                  </span>
                </button>
              )}

              <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-line bg-ivory/90 px-2.5 py-1 font-mono text-[0.72rem] text-ink">
                {dims.width} × {dims.depth} × {dims.height} cm
              </span>
            </div>

            {/* Thumbnail View Switcher */}
            <div className="grid grid-cols-4 gap-2.5" role="tablist" aria-label="Product views">
              {[
                { id: 'studio' as const, label: 'Elevation' },
                { id: 'detail' as const, label: 'Close-Up' },
                { id: 'dimensions' as const, label: 'Scale Readout' },
                { id: 'context' as const, label: 'Room Mood' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={galleryView === tab.id}
                  onClick={() => setGalleryView(tab.id)}
                  className={`rounded-sm border py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.1em] transition-colors ${
                    galleryView === tab.id
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-line bg-surface text-ink hover:border-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Purchase & Spec Panel */}
          <div className="space-y-6">
            <div>
              <p className="eyebrow">{product.subcategory}</p>
              <h1 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.06] text-ink">
                {product.name}
              </h1>
              <p className="mt-1.5 text-[0.95rem] text-muted">{product.subtitle}</p>
              {product.rating && (
                <p className="mt-2 font-mono text-[0.76rem] text-muted">
                  Sample rating cue: {product.rating.score.toFixed(1)} / 5.0 ({product.rating.count} demo entries)
                </p>
              )}
            </div>

            <div className="flex items-baseline gap-3 border-y border-line py-4">
              <span className="font-mono text-[1.45rem] font-semibold text-ink">
                {money(activeConfig?.price ?? product.price)}
              </span>
              {product.previousPrice && (
                <span className="font-mono text-[0.95rem] text-muted line-through">{money(product.previousPrice)}</span>
              )}
              <span className="ml-auto text-[0.75rem] text-muted">Illustrative BDT sample price</span>
            </div>

            <p className="text-[0.92rem] leading-relaxed text-muted">{product.description}</p>

            {/* Finish Swatches */}
            <div>
              <p className="text-[0.76rem] font-medium uppercase tracking-[0.12em] text-muted">
                Selected Finish: <span className="text-ink">{activeFinish.name}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.finishes.map((fin) => {
                  const selected = fin.code === activeFinish.code
                  return (
                    <button
                      key={fin.code}
                      type="button"
                      aria-label={fin.name}
                      aria-pressed={selected}
                      onClick={() => setFinishCode(fin.code)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.78rem] transition-colors ${
                        selected ? 'border-ink bg-surface font-medium text-ink' : 'border-line bg-ivory text-muted hover:border-ink'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-ink/25"
                        style={{ backgroundColor: fin.hex }}
                      />
                      <span>{fin.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Configuration Size / Span */}
            {product.configs.length > 0 && (
              <div>
                <p className="text-[0.76rem] font-medium uppercase tracking-[0.12em] text-muted">Configuration</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.configs.map((cfg) => (
                    <button
                      key={cfg.label}
                      type="button"
                      onClick={() => setConfigLabel(cfg.label)}
                      className={`rounded-sm border px-3.5 py-2 text-[0.8rem] transition-colors ${
                        cfg.label === activeConfig.label
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-line bg-surface text-ink hover:border-ink'
                      }`}
                    >
                      {cfg.label} · {money(cfg.price)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Primary Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 items-center border border-line bg-surface">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                    className="flex h-full w-10 items-center justify-center hover:bg-limestone"
                  >
                    <Icon.Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-mono text-[0.9rem]">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((n) => n + 1)}
                    className="flex h-full w-10 items-center justify-center hover:bg-limestone"
                  >
                    <Icon.Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => add(product, activeConfig.label, activeFinish.code, qty)}
                  className="h-12 flex-1 bg-ink px-6 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest"
                >
                  Add to Bag — {money(activeConfig.price * qty)}
                </button>

                <button
                  type="button"
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={saved}
                  onClick={() => toggleSaved(product, activeConfig.label, activeFinish.code)}
                  className="flex h-12 w-12 items-center justify-center border border-line bg-surface text-ink hover:border-ink"
                >
                  <Icon.Heart size={18} filled={saved} className={saved ? 'text-terracotta' : ''} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`flex w-full items-center justify-center gap-2 border py-2.5 text-[0.76rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isCompared ? 'border-forest bg-forest/10 text-forest' : 'border-line bg-surface text-ink hover:border-ink'
                }`}
              >
                <Icon.Compare size={15} />
                <span>{isCompared ? 'Included in Comparison' : 'Add to Compare (Up to 3)'}</span>
              </button>
            </div>

            {/* Key Delivery / Assembly / Care Notes */}
            <div className="grid gap-3 rounded-sm border border-line bg-surface p-4 text-[0.82rem]">
              <div>
                <span className="font-semibold text-ink">Assembly Note: </span>
                <span className="text-muted">{product.assembly}</span>
              </div>
              <div>
                <span className="font-semibold text-ink">Care Guidance: </span>
                <span className="text-muted">{product.care}</span>
              </div>
              <div>
                <span className="font-semibold text-ink">Sample Delivery Window: </span>
                <span className="text-muted">{product.deliveryEstimate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dimensions & Clearances Blueprint */}
        <section className="mt-14 border-t border-line pt-12">
          <div className="mb-6">
            <p className="eyebrow">Measurements &amp; Package Sizing</p>
            <h2 className="mt-1 font-display text-[2rem] font-medium text-ink">Orthographic Dimensions</h2>
          </div>
          <DimensionDiagram product={product} activeConfigLabel={activeConfig.label} />
        </section>

        {/* Interactive Room Fit Checker */}
        <div className="mt-12">
          <RoomFitChecker product={product} activeConfigLabel={activeConfig.label} />
        </div>

        {/* Editorial Notes & Specs */}
        <section className="mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="eyebrow">Design &amp; Construction Story</p>
            <h2 className="font-display text-[1.9rem] font-medium text-ink">Proportion Notes</h2>
            {product.long.map((p) => (
              <p key={p} className="text-[0.94rem] leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <ul className="space-y-2 pt-2 text-[0.86rem] text-ink">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Icon.Check size={14} className="mt-1 shrink-0 text-forest" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-line bg-surface p-6">
            <p className="eyebrow">Technical Specifications (Illustrative)</p>
            <h3 className="mt-1 font-display text-[1.5rem] font-medium text-ink">Piece Details</h3>
            <dl className="mt-4 divide-y divide-line text-[0.86rem]">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Coordinated Companion Pieces */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-line pt-12">
            <p className="eyebrow">Proportional Companions</p>
            <h2 className="mt-1 font-display text-[1.9rem] font-medium text-ink">
              Pieces scaled to sit beside {product.name}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
