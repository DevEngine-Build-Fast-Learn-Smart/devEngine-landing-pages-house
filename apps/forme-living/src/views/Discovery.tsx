import { defaultFinish, productById, products, productsInRoom } from '../data/catalog.ts'
import {
  articleBySlug,
  articles,
  collectionBySlug,
  collections,
  faq,
  lookbookStories,
  materialsList,
  roomBySlug,
  rooms,
  roomSets,
  styleBySlug,
  stylesList,
} from '../data/content.ts'
import { images } from '../data/images.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

export function Discovery() {
  const route = useRoute()
  const { addMany, open } = useShop()

  if (route.page === 'rooms') {
    const room = roomBySlug(route.value)
    if (room) {
      const items = productsInRoom(room.slug)
      const roomSet = roomSets.find((s) => s.room === room.slug)
      return (
        <main id="main-content" className="border-b border-line bg-ivory py-10 md:py-16">
          <div className="shell">
            <p className="eyebrow">Room Environment</p>
            <div className="mt-2 grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h1 className="font-display text-[clamp(2.2rem,4vw,3.3rem)] font-medium leading-[1.04] text-ink">
                  {room.name}
                </h1>
                <p className="mt-2 font-display text-[1.25rem] text-muted">{room.phrase}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{room.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={link('/room-planner')}
                    className="bg-ink px-5 py-3 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                  >
                    Arrange in 2D Room Planner
                  </a>
                  {roomSet && (
                    <button
                      type="button"
                      onClick={() =>
                        addMany(
                          roomSet.products
                            .map((id) => productById(id))
                            .filter((p): p is NonNullable<typeof p> => Boolean(p))
                            .map((p) => ({ product: p, config: p.configs[0].label, finish: defaultFinish(p) })),
                        )
                      }
                      className="border border-ink px-5 py-3 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:bg-surface"
                    >
                      Add {roomSet.name}
                    </button>
                  )}
                </div>
              </div>
              <div className="overflow-hidden rounded-sm border border-line">
                <Picture
                  image={images[room.image]}
                  sizes="(max-width: 768px) 94vw, 640px"
                  className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
            </div>

            <div className="mt-14 border-t border-line pt-10">
              <h2 className="font-display text-[1.8rem] font-medium text-ink">
                Pieces proportioned for {room.name} ({items.length})
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </main>
      )
    }

    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Architecture by Space</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium text-ink">Shop by Room</h1>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {rooms.map((r) => (
              <a
                key={r.slug}
                href={link(`/rooms/${r.slug}`)}
                className="group overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-ink"
              >
                <Picture
                  image={images[r.image]}
                  sizes="(max-width: 768px) 94vw, 600px"
                  className="block aspect-[16/10] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
                <div className="p-6">
                  <p className="eyebrow">{r.phrase}</p>
                  <h2 className="mt-1 font-display text-[1.6rem] font-medium text-ink group-hover:text-forest">
                    {r.name}
                  </h2>
                  <p className="mt-2 text-[0.88rem] text-muted">{r.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (route.page === 'collections') {
    const col = collectionBySlug(route.value)
    if (col) {
      const items = col.products.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))
      return (
        <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
          <div className="shell">
            <p className="eyebrow">Curated Collection</p>
            <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.1rem)] font-medium text-ink">{col.name}</h1>
            <p className="mt-2 max-w-2xl text-[0.98rem] text-muted">{col.description}</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </main>
      )
    }

    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Curated Editions</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium text-ink">Collections</h1>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {collections.map((c) => (
              <a
                key={c.slug}
                href={link(`/collections/${c.slug}`)}
                className="group rounded-sm border border-line bg-surface p-5 transition-colors hover:border-ink"
              >
                <Picture
                  image={images[c.image]}
                  sizes="(max-width: 768px) 92vw, 400px"
                  className="block aspect-[4/3] w-full overflow-hidden rounded-sm [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
                <p className="eyebrow mt-4">{c.phrase}</p>
                <h2 className="mt-1 font-display text-[1.45rem] font-medium text-ink group-hover:text-forest">
                  {c.name}
                </h2>
                <p className="mt-2 text-[0.84rem] text-muted">{c.description}</p>
              </a>
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (route.page === 'styles') {
    const st = styleBySlug(route.value) ?? stylesList[0]
    const items = products.filter((p) => p.styles.includes(st.slug))
    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Interior Aesthetic</p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] font-medium text-ink">{st.name}</h1>
          <p className="mt-2 max-w-2xl text-[0.95rem] text-muted">{st.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {stylesList.map((s) => (
              <a
                key={s.slug}
                href={link(`/styles/${s.slug}`)}
                className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-medium ${
                  s.slug === st.slug ? 'border-ink bg-ink text-ivory' : 'border-line bg-surface text-ink'
                }`}
              >
                {s.name}
              </a>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (route.page === 'materials') {
    const selectedMat = materialsList.find((m) => m.slug === route.value)
    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <div className="grid items-center gap-8 border-b border-line pb-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Architectural Material Study</p>
              <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.1rem)] font-medium text-ink">
                Materials, Timber &amp; Weaves
              </h1>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                Natural white oak, smoked walnut, looped bouclé, breathable linen, travertine-inspired stone and brushed bronze finishes evaluated for everyday warmth.
              </p>
            </div>
            <div className="overflow-hidden rounded-sm border border-line">
              <Picture
                image={images.materials}
                sizes="(max-width: 768px) 94vw, 600px"
                className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {materialsList.map((mat) => {
              const count = products.filter((p) => p.materials.includes(mat.slug)).length
              return (
                <a
                  key={mat.slug}
                  href={link(`/materials/${mat.slug}`)}
                  className={`rounded-sm border p-5 transition-colors ${
                    selectedMat?.slug === mat.slug
                      ? 'border-forest bg-surface'
                      : 'border-line bg-surface hover:border-ink'
                  }`}
                >
                  <p className="eyebrow">{count} catalog pieces</p>
                  <h2 className="mt-1.5 font-display text-[1.45rem] font-medium text-ink">{mat.name}</h2>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{mat.character}</p>
                  <p className="mt-3 text-[0.76rem] font-medium text-forest">{mat.finishes.join(' · ')}</p>
                </a>
              )
            })}
          </div>

          {selectedMat && (
            <div className="mt-12 border-t border-line pt-10">
              <h2 className="font-display text-[1.8rem] font-medium text-ink">Pieces crafted with {selectedMat.name}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products
                  .filter((p) => p.materials.includes(selectedMat.slug))
                  .map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
              </div>
            </div>
          )}
        </div>
      </main>
    )
  }

  if (route.page === 'lookbook') {
    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Architectural Lookbook</p>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.1rem)] font-medium text-ink">
            Six Spatial Case Studies
          </h1>
          <div className="mt-10 space-y-12">
            {lookbookStories.map((story) => {
              const storyItems = story.products
                .map((id) => productById(id))
                .filter((p): p is NonNullable<typeof p> => Boolean(p))
              return (
                <article
                  key={story.slug}
                  className="grid gap-8 rounded-sm border border-line bg-surface p-6 lg:grid-cols-[1.05fr_0.95fr]"
                >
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
                    className="overflow-hidden rounded-sm border border-line text-left"
                  >
                    <Picture
                      image={images[story.image]}
                      sizes="(max-width: 768px) 94vw, 620px"
                      className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </button>
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="eyebrow">Story {story.number} · {story.room.replace('-', ' ')}</p>
                      <h2 className="mt-1.5 font-display text-[1.9rem] font-medium text-ink">{story.title}</h2>
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{story.description}</p>
                      <p className="eyebrow mt-6">Pieces in Scene</p>
                      <ul className="mt-2 divide-y divide-line">
                        {storyItems.map((it) => (
                          <li key={it.id} className="flex items-center justify-between py-2 text-[0.86rem]">
                            <a href={link(`/product/${it.slug}`)} className="font-medium text-ink hover:text-forest">
                              {it.name}
                            </a>
                            <span className="font-mono text-[0.78rem] text-muted">
                              {it.dimensions.width}×{it.dimensions.depth} cm
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          addMany(
                            storyItems.map((p) => ({
                              product: p,
                              config: p.configs[0].label,
                              finish: defaultFinish(p),
                            })),
                          )
                        }
                        className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
                      >
                        Add Story Pieces
                      </button>
                      <a
                        href={link(`/rooms/${story.room}`)}
                        className="border border-line bg-ivory px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink"
                      >
                        View Room
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </main>
    )
  }

  if (route.page === 'journal') {
    const article = articleBySlug(route.value)
    if (article) {
      const related = article.related.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))
      return (
        <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
          <div className="shell max-w-3xl">
            <a
              href={link('/journal')}
              className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium uppercase tracking-[0.12em] text-forest"
            >
              <Icon.ArrowLeft size={13} />
              <span>All Journal Essays</span>
            </a>
            <p className="eyebrow mt-6">
              {article.category} · {article.minutes} min read
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.06] text-ink">
              {article.title}
            </h1>
            <p className="mt-3 text-[1.05rem] text-muted">{article.dek}</p>
            <div className="mt-6 overflow-hidden rounded-sm border border-line">
              <Picture
                image={images[article.image]}
                sizes="(max-width: 768px) 94vw, 760px"
                className="block aspect-[16/10] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>

            <div className="mt-8 space-y-8">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="font-display text-[1.6rem] font-medium text-ink">{sec.heading}</h2>
                  <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                    {sec.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {related.length > 0 && (
              <section className="mt-14 border-t border-line pt-10">
                <h2 className="font-display text-[1.6rem] font-medium text-ink">Mentioned Pieces</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {related.map((p) => (
                    <ProductCard key={p.id} product={p} compact />
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      )
    }

    return (
      <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Design Journal</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium text-ink">
            Architecture, Proportions &amp; Light
          </h1>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((art) => (
              <a
                key={art.slug}
                href={link(`/journal/${art.slug}`)}
                className="group flex flex-col justify-between rounded-sm border border-line bg-surface p-5 transition-colors hover:border-ink"
              >
                <div>
                  <Picture
                    image={images[art.image]}
                    sizes="(max-width: 768px) 92vw, 400px"
                    className="block aspect-[16/10] w-full overflow-hidden rounded-sm [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                  <p className="eyebrow mt-4">
                    {art.category} · {art.minutes} min read
                  </p>
                  <h2 className="mt-1.5 font-display text-[1.45rem] font-medium text-ink group-hover:text-forest">
                    {art.title}
                  </h2>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{art.dek}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink">
                  <span>Read Article</span>
                  <Icon.ArrowRight size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
    )
  }

  // /about
  return (
    <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
      <div className="shell max-w-4xl space-y-12">
        <div>
          <p className="eyebrow">Conceptual Architectural Brand</p>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-medium text-ink">
            About FORME LIVING
          </h1>
          <p className="mt-4 text-[1rem] leading-relaxed text-muted">
            FORME LIVING is a contemporary furniture and home-lifestyle e-commerce design created by DevEngine. The storefront prioritizes proportion clarity, honest spatial tooling, separated assembled vs. packaged carton specs, and editorial calm over synthetic countdown banners.
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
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
    </main>
  )
}
