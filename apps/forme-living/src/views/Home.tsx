import { useState } from 'react'
import {
  categories,
  defaultFinish,
  finishOf,
  money,
  productById,
  products,
  productsIn,
} from '../data/catalog.ts'
import {
  articles,
  collections,
  faq,
  lookbookStories,
  materialsList,
  rooms,
  roomSets,
  stylesList,
} from '../data/content.ts'
import { images } from '../data/images.ts'
import { site } from '../data/site.ts'
import { FurnitureArt } from '../components/FurnitureArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

export function Home() {
  const { add, addMany, open } = useShop()
  const signatureSofa = productById('arden-modular-sofa')!
  const [sofaFinishCode, setSofaFinishCode] = useState(defaultFinish(signatureSofa))
  const activeSofaFinish = finishOf(signatureSofa, sofaFinishCode)

  const [activeMaterialSlug, setActiveMaterialSlug] = useState(materialsList[0].slug)
  const activeMaterial = materialsList.find((m) => m.slug === activeMaterialSlug) ?? materialsList[0]
  const materialMatches = products.filter((p) => p.materials.includes(activeMaterial.slug)).slice(0, 3)

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4)
  const newArrivals = [...products].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4)

  const diningTable = productById('atelier-dining-table')!
  const diningBench = productById('ellis-dining-bench')!
  const sereneBed = productById('sora-upholstered-bed')!
  const officeDesk = productById('linea-writing-desk')!

  return (
    <main id="main-content" className="overflow-x-clip">
      {/* 1. Architectural Daylight Hero */}
      <section className="relative border-b border-line bg-limestone">
        <div className="shell py-10 md:py-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="hero-stagger-1 eyebrow">FORME LIVING — Design #013</p>
              <h1 className="hero-stagger-2 mt-3 font-display text-[clamp(2.5rem,6vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.02em] text-ink">
                {site.tagline}
              </h1>
            </div>
            <div className="hero-stagger-3 space-y-4">
              <p className="text-[0.98rem] leading-relaxed text-muted">
                Architectural furniture, lighting, storage and tactile objects curated by room proportion, natural timber grain and measured spatial fit.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={link('/shop')}
                  className="btn-lift inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
                >
                  <span>Shop Living Pieces</span>
                  <Icon.ArrowRight size={15} />
                </a>
                <a
                  href={link('/room-planner')}
                  className="btn-lift inline-flex items-center gap-2 border border-ink bg-ivory px-6 py-3.5 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-ink hover:bg-limestone"
                >
                  <Icon.Ruler size={15} />
                  <span>Open 2D Room Planner</span>
                </a>
              </div>
            </div>
          </div>

          {/* Full-bleed Framed Architectural Photograph */}
          <div className="hero-frame-settle relative mt-8 overflow-hidden rounded-sm border border-line bg-sand">
            <Picture
              image={images.heroLiving}
              priority
              sizes="(max-width: 768px) 96vw, 1280px"
              className="arch-parallax block aspect-[16/9] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
            />
            <div className="hero-badge-enter border-t border-line bg-ivory/95 px-5 py-4 backdrop-blur-xs md:absolute md:bottom-5 md:right-5 md:max-w-md md:border">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Featured Room Composition</p>
                  <p className="mt-1 font-display text-[1.2rem] font-medium text-ink">
                    Arden Bouclé Sofa &amp; Noma Travertine Table
                  </p>
                  <p className="mt-1 text-[0.79rem] text-muted">
                    Designed for living rooms 420 × 500 cm and upward with 45 cm walkway margin.
                  </p>
                </div>
                <a
                  href={link('/rooms/living-room')}
                  aria-label="Explore Living Room composition"
                  className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  <Icon.ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Room-Based Discovery Mosaic */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Room-Based Discovery"
            title="Shop by the room you are shaping"
            note="Each interior environment pairs seating, surfaces and lighting proportioned to work together."
            ctaLabel="All Rooms"
            ctaTo="/rooms"
          />
          <div data-stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, idx) => (
              <a
                key={room.slug}
                href={link(`/rooms/${room.slug}`)}
                className={`group relative overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-ink ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={idx === 0 ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'}>
                  <Picture
                    image={images[room.image]}
                    sizes="(max-width: 768px) 94vw, 600px"
                    className="block h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 border-t border-line bg-ivory p-5">
                  <div>
                    <p className="eyebrow">{room.phrase}</p>
                    <h3 className="mt-1 font-display text-[1.45rem] font-medium text-ink group-hover:text-forest">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-[0.82rem] text-muted">{room.featuredCategories.join(' · ')}</p>
                  </div>
                  <Icon.ArrowRight size={16} className="shrink-0 text-ink transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Categories Directory */}
      <section data-reveal className="border-b border-line bg-surface py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Furniture &amp; Object Taxonomy"
            title="Six structured architectural categories"
            ctaLabel="Browse Complete Catalog"
            ctaTo="/shop"
          />
          <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const items = productsIn(cat.slug)
              const sample = items[0]
              const finish = sample ? finishOf(sample, defaultFinish(sample)) : undefined
              return (
                <a
                  key={cat.slug}
                  href={link(`/category/${cat.slug}`)}
                  className="group flex items-center justify-between gap-4 rounded-sm border border-line bg-ivory p-5 transition-colors hover:border-ink"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="eyebrow">{items.length} pieces</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-[1.45rem] font-medium text-ink group-hover:text-forest">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">{cat.short}</p>
                  </div>
                  {sample && finish && (
                    <div className="h-20 w-24 shrink-0 rounded-sm border border-line bg-limestone/70 p-2">
                      <FurnitureArt shape={sample.shape} primaryHex={finish.hex} accentHex={finish.accentHex} />
                    </div>
                  )}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Signature Piece Feature Band — ARDEN Modular Sofa */}
      <section data-reveal className="border-b border-line bg-limestone py-14 md:py-20">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-sm border border-line bg-ivory p-6 md:p-10">
              <div className="aspect-[4/3] w-full">
                <FurnitureArt
                  shape={signatureSofa.shape}
                  primaryHex={activeSofaFinish.hex}
                  accentHex={activeSofaFinish.accentHex}
                  title={`${signatureSofa.name} in ${activeSofaFinish.name}`}
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                <div className="flex items-center gap-2">
                  {signatureSofa.finishes.map((fin) => (
                    <button
                      key={fin.code}
                      type="button"
                      aria-label={fin.name}
                      aria-pressed={fin.code === activeSofaFinish.code}
                      onClick={() => setSofaFinishCode(fin.code)}
                      className={`h-6 w-6 rounded-full border ${
                        fin.code === activeSofaFinish.code
                          ? 'ring-2 ring-ink ring-offset-2 ring-offset-ivory'
                          : 'border-ink/25'
                      }`}
                      style={{ backgroundColor: fin.hex }}
                    />
                  ))}
                  <span className="ml-2 text-[0.8rem] text-muted">{activeSofaFinish.name}</span>
                </div>
                <span className="font-mono text-[0.78rem] text-muted">
                  240 × 98 × 76 cm · Seat H {signatureSofa.dimensions.seatHeight} cm
                </span>
              </div>
            </div>

            <div className="space-y-5">
              <p className="eyebrow">Signature Silhouette · Seating Study</p>
              <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-medium leading-[1.05] text-ink">
                {signatureSofa.name}
              </h2>
              <p className="text-[1rem] leading-relaxed text-muted">{signatureSofa.description}</p>
              <ul className="space-y-2 border-y border-line py-4 text-[0.86rem] text-ink">
                {signatureSofa.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Icon.Check size={14} className="mt-1 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-[1.25rem] font-semibold text-ink">{money(signatureSofa.price)}</span>
                <button
                  type="button"
                  onClick={() => add(signatureSofa, signatureSofa.configs[0].label, activeSofaFinish.code)}
                  className="bg-ink px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
                >
                  Add to Bag
                </button>
                <a
                  href={link(`/product/${signatureSofa.slug}`)}
                  className="text-[0.78rem] font-medium uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-forest"
                >
                  Test in Room Fit Checker
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Furniture Selection */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Curated Furniture Edit"
            title="Key architectural pieces"
            ctaLabel="Shop Featured"
            ctaTo="/shop"
          />
          <div data-stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Curated Room Collections */}
      <section data-reveal className="border-b border-line bg-surface py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Curated Editions"
            title="Six cohesive living &amp; spatial collections"
            ctaLabel="Explore Collections"
            ctaTo="/collections"
          />
          <div data-stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((col) => (
              <a
                key={col.slug}
                href={link(`/collections/${col.slug}`)}
                className="group flex flex-col justify-between rounded-sm border border-line bg-ivory p-6 transition-colors hover:border-ink"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-sm border border-line bg-limestone">
                    <Picture
                      image={images[col.image]}
                      sizes="(max-width: 768px) 92vw, 400px"
                      className="block h-full w-full transition-transform duration-500 group-hover:scale-[1.03] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </div>
                  <p className="eyebrow mt-5">{col.phrase}</p>
                  <h3 className="mt-1.5 font-display text-[1.45rem] font-medium text-ink group-hover:text-forest">
                    {col.name}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{col.description}</p>
                </div>
                <p className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink">
                  <span>View {col.products.length} pieces</span>
                  <Icon.ArrowRight size={13} />
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interior Styles Showcase */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Interior Aesthetics"
            title="Six architectural design directions"
            note="Filter our catalog directly by stylistic vocabulary and surface warmth."
          />
          <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stylesList.map((st) => (
              <a
                key={st.slug}
                href={link(`/styles/${st.slug}`)}
                className="group rounded-sm border border-line bg-surface p-5 transition-colors hover:border-ink"
              >
                <p className="eyebrow">{st.direction}</p>
                <h3 className="mt-2 font-display text-[1.4rem] font-medium text-ink group-hover:text-forest">
                  {st.name}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{st.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Interactive Material Library Preview */}
      <section data-reveal className="border-b border-line bg-sand/45 py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Tactile Materiality"
            title="Explore finishes, grain &amp; textile character"
            ctaLabel="Full Material Library"
            ctaTo="/materials"
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {materialsList.map((m) => (
              <button
                key={m.slug}
                type="button"
                aria-pressed={m.slug === activeMaterial.slug}
                onClick={() => setActiveMaterialSlug(m.slug)}
                className={`rounded-full border px-4 py-2 text-[0.78rem] font-medium transition-colors ${
                  m.slug === activeMaterial.slug
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-line bg-ivory text-ink hover:border-ink'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-sm border border-line bg-ivory">
              <Picture
                image={images.materials}
                sizes="(max-width: 768px) 94vw, 520px"
                className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
              <div key={activeMaterial.slug} className="panel-enter p-5">
                <p className="eyebrow">{activeMaterial.finishes.join(' · ')}</p>
                <h3 className="mt-1 font-display text-[1.55rem] font-medium text-ink">{activeMaterial.name}</h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{activeMaterial.character}</p>
                <p className="mt-2 text-[0.82rem] text-ink">
                  <strong className="font-medium">Texture:</strong> {activeMaterial.texture}
                </p>
                <p className="mt-1 text-[0.82rem] text-muted">
                  <strong className="font-medium text-ink">Used across:</strong> {activeMaterial.usage}
                </p>
              </div>
            </div>

            <div key={`mats-${activeMaterial.slug}`} className="panel-enter grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {materialMatches.map((prod) => (
                <ProductCard key={prod.id} product={prod} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Coordinated Room Sets */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Coordinated Room Sets"
            title="Complete room compositions at transparent set totals"
            note="No fabricated bundle markups — every set totals the real catalog sample prices of its included pieces."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {roomSets.slice(0, 4).map((set) => {
              const items = set.products.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))
              const sum = items.reduce((s, item) => s + item.price, 0)
              return (
                <article key={set.slug} className="flex flex-col justify-between rounded-sm border border-line bg-surface p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow">{set.phrase}</p>
                        <h3 className="mt-1 font-display text-[1.5rem] font-medium text-ink">{set.name}</h3>
                      </div>
                      <span className="font-mono text-[1.05rem] font-semibold text-ink">{money(sum)}</span>
                    </div>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{set.lead}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-2 text-[0.78rem] text-ink">
                      {items.map((item) => (
                        <li key={item.id} className="truncate rounded-sm border border-line bg-ivory px-2.5 py-1.5">
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                    <a
                      href={link(`/rooms/${set.room}`)}
                      className="text-[0.76rem] font-medium uppercase tracking-[0.12em] text-muted hover:text-ink"
                    >
                      Inspect {set.room.replace('-', ' ')}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        addMany(
                          items.map((item) => ({
                            product: item,
                            config: item.configs[0].label,
                            finish: defaultFinish(item),
                          })),
                        )
                      }
                      className="bg-ink px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                    >
                      Add Complete Set ({items.length} Pieces)
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 10 & 11. Interactive Room Planner + Orthographic Dimension Clarity Spotlight */}
      <section data-reveal className="border-b border-line bg-forest py-14 text-ivory md:py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-sand">
              Spatial Planning &amp; Orthographic Specs
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-medium leading-[1.06]">
              Know whether a sofa or table fits before delivery day.
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-ivory/82">
              Test individual piece clearances in our PDP Room Fit Checker, arrange multiple catalog silhouettes in a scaled 2D room boundary, and read assembled dimensions separately from packaged cartons.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={link('/room-planner')}
                className="bg-ivory px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink hover:bg-sand"
              >
                Open Interactive 2D Planner
              </a>
              <a
                href={link('/compare')}
                className="border border-ivory/40 px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory hover:border-ivory"
              >
                Compare Dimensions Side-by-Side
              </a>
            </div>
          </div>

          <div className="rounded-sm border border-ivory/20 bg-ivory p-6 text-ink">
            <div className="flex items-center justify-between font-mono text-[0.74rem] text-muted">
              <span>ORTHOGRAPHIC SPECIFICATION</span>
              <span>CM SCALE · DEMO</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-line bg-surface p-4">
                <p className="eyebrow">Assembled Footprint</p>
                <p className="mt-1.5 font-mono text-[1.15rem] font-semibold text-ink">240 × 98 × 76 cm</p>
                <p className="mt-1 text-[0.78rem] text-muted">43 cm seat height · 62 cm seat depth</p>
              </div>
              <div className="rounded-sm border border-line bg-surface p-4">
                <p className="eyebrow">Delivery Box Spec</p>
                <p className="mt-1.5 font-mono text-[1.15rem] font-semibold text-ink">128 × 104 × 58 cm</p>
                <p className="mt-1 text-[0.78rem] text-muted">2 flat cartons · check stair turns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Lighting Moods Band */}
      <section data-reveal className="border-b border-line bg-ink py-14 text-ivory md:py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="arch-window overflow-hidden rounded-sm border border-ivory/15">
            <Picture
              image={images.lighting}
              sizes="(max-width: 768px) 94vw, 640px"
              className="arch-parallax block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-sand">
              2700K Ambient Lighting
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-[1.06]">
              Warm sculptural light shaped for quiet evenings.
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-ivory/80">
              Brushed bronze floor arcs, honed alabaster accents, and matte ceramic table lamps cast soft overhead pools without harsh glare.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={link('/category/lighting')}
                className="bg-ivory px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink hover:bg-sand"
              >
                Explore Lighting
              </a>
              <a
                href={link('/rooms/reading-corner')}
                className="border border-ivory/40 px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory hover:border-ivory"
              >
                Reading Corner Edit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Editorial Lookbook Trio */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Lookbook Studies"
            title="Measured compositions in daylight"
            ctaLabel="All 6 Stories"
            ctaTo="/lookbook"
          />
          <div data-stagger className="mt-10 grid gap-6 lg:grid-cols-3">
            {lookbookStories.slice(0, 3).map((story) => (
              <article key={story.slug} className="group flex flex-col border border-line bg-surface">
                <button
                  type="button"
                  onClick={() =>
                    open({
                      kind: 'lightbox',
                      title: story.title,
                      items: [{ key: story.image, alt: images[story.image].alt, caption: story.description }],
                      index: 0,
                    })
                  }
                  className="aspect-[4/3] w-full overflow-hidden text-left"
                >
                  <Picture
                    image={images[story.image]}
                    sizes="(max-width: 768px) 94vw, 420px"
                    className="block h-full w-full transition-transform duration-500 group-hover:scale-[1.03] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="eyebrow">Story {story.number}</p>
                    <h3 className="mt-1.5 font-display text-[1.4rem] font-medium text-ink">{story.title}</h3>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{story.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-line flex items-center justify-between">
                    <span className="text-[0.74rem] text-muted">{story.products.length} featured pieces</span>
                    <a
                      href={link('/lookbook')}
                      className="text-[0.74rem] font-medium uppercase tracking-[0.12em] text-forest hover:underline"
                    >
                      Open Story
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14, 15, 16. Architectural Living Triptych — Dining / Bedroom / Home Study */}
      <section data-reveal className="border-b border-line bg-surface py-14 md:py-20">
        <div className="shell space-y-14">
          {/* 14. Dining Architecture */}
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-sm border border-line">
              <Picture
                image={images.dining}
                sizes="(max-width: 768px) 94vw, 620px"
                className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="eyebrow">14 · Dining Architecture</p>
              <h2 className="font-display text-[2rem] font-medium leading-tight text-ink">
                {diningTable.name} &amp; {diningBench.name}
              </h2>
              <p className="text-[0.92rem] leading-relaxed text-muted">{diningTable.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={link(`/product/${diningTable.slug}`)}
                  className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                >
                  Inspect Table
                </a>
                <a
                  href={link('/rooms/dining-room')}
                  className="border border-line bg-ivory px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  Shop Dining Room
                </a>
              </div>
            </div>
          </div>

          {/* 15. Bedroom Serenity */}
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-4 lg:order-1">
              <p className="eyebrow">15 · Restful Suites</p>
              <h2 className="font-display text-[2rem] font-medium leading-tight text-ink">{sereneBed.name}</h2>
              <p className="text-[0.92rem] leading-relaxed text-muted">{sereneBed.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={link(`/product/${sereneBed.slug}`)}
                  className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                >
                  Inspect Bed
                </a>
                <a
                  href={link('/rooms/bedroom')}
                  className="border border-line bg-ivory px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  Shop Bedroom
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-sm border border-line lg:order-2">
              <Picture
                image={images.bedroom}
                sizes="(max-width: 768px) 94vw, 620px"
                className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
          </div>

          {/* 16. Home Office & Small Spaces */}
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-sm border border-line">
              <Picture
                image={images.office}
                sizes="(max-width: 768px) 94vw, 620px"
                className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="eyebrow">16 · Residential Workspaces</p>
              <h2 className="font-display text-[2rem] font-medium leading-tight text-ink">{officeDesk.name}</h2>
              <p className="text-[0.92rem] leading-relaxed text-muted">{officeDesk.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={link(`/product/${officeDesk.slug}`)}
                  className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                >
                  Inspect Desk
                </a>
                <a
                  href={link('/rooms/home-office')}
                  className="border border-line bg-ivory px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  Shop Home Office
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. New Arrivals Shelf */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Seasonal Additions"
            title="Recently added architectural pieces"
            ctaLabel="View All New"
            ctaTo="/shop"
          />
          <div data-stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 18. Transparent Conceptual Practice Strip */}
      <section data-reveal className="border-b border-line bg-limestone/70 py-10">
        <div className="shell grid gap-6 md:grid-cols-3">
          <div>
            <p className="eyebrow">Measured Specs</p>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
              Assembled furniture sizes and packaged shipping boxes are displayed separately on every product sheet.
            </p>
          </div>
          <div>
            <p className="eyebrow">Sample Pricing</p>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
              All BDT (৳) prices, weights, and Bangladesh delivery tiers are illustrative conceptual data.
            </p>
          </div>
          <div>
            <p className="eyebrow">Browser-Local Flows</p>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
              Compare list, wishlist, room planner state and demo checkout operate privately in your browser.
            </p>
          </div>
        </div>
      </section>

      {/* 19. Design Journal Trio */}
      <section data-reveal className="border-b border-line bg-ivory py-14 md:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Editorial Journal"
            title="Essays on scale, light &amp; domestic proportion"
            ctaLabel="Read All Essays"
            ctaTo="/journal"
          />
          <div data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((art) => (
              <a
                key={art.slug}
                href={link(`/journal/${art.slug}`)}
                className="group flex flex-col justify-between rounded-sm border border-line bg-surface p-6 transition-colors hover:border-ink"
              >
                <div>
                  <p className="eyebrow">
                    {art.category} · {art.minutes} min read
                  </p>
                  <h3 className="mt-2 font-display text-[1.45rem] font-medium leading-snug text-ink group-hover:text-forest">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{art.dek}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink">
                  <span>Read Essay</span>
                  <Icon.ArrowRight size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 20. Planning & Storefront FAQ */}
      <section data-reveal className="border-b border-line bg-surface py-14 md:py-20">
        <div className="shell max-w-4xl">
          <SectionHead
            eyebrow="Questions &amp; Planning Notes"
            title="Practical details before you arrange a space"
            centered
          />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faq.slice(0, 6).map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.22rem] font-medium text-ink">
                  <span>{item.q}</span>
                  <span className="text-[1.1rem] text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 21. Final Architectural CTA */}
      <section data-reveal className="bg-ivory py-16 md:py-24">
        <div className="shell text-center">
          <p className="eyebrow">FORME LIVING Atelier</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.06] text-ink">
            Composed interiors begin with honest proportions.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[0.96rem] leading-relaxed text-muted">
            Browse all 31 architectural furniture pieces or lay them out directly inside your room dimensions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={link('/shop')}
              className="bg-ink px-7 py-3.5 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
            >
              Browse All Pieces
            </a>
            <a
              href={link('/room-planner')}
              className="border border-ink bg-surface px-7 py-3.5 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-ink hover:bg-limestone"
            >
              Open 2D Room Planner
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
