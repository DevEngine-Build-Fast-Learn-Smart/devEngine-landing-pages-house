import { productById } from '../data/catalog.ts'
import { collectionBySlug, collections, journalBySlug, journalPosts } from '../data/content.ts'
import { editorialImage } from '../data/images.ts'
import { site } from '../data/site.ts'
import { link, useRoute } from '../lib/router.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'

/* ---------------------------------------------------------------- Collections */

export function CollectionsView() {
  const route = useRoute()
  const active = collectionBySlug(route.value) ?? collections[0]
  const items = active.productIds
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        {/* Selector Strip */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {collections.map((c) => {
            const on = c.slug === active.slug
            return (
              <a
                key={c.slug}
                href={link(`/collections/${c.slug}`)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-[0.76rem] font-semibold transition-colors ${
                  on
                    ? 'border-deep-ink bg-deep-ink text-soft-ivory'
                    : 'border-line bg-soft-ivory text-deep-ink hover:border-coral-ink'
                }`}
              >
                {c.name}
              </a>
            )
          })}
        </div>

        {/* Dynamic Campaign Hero */}
        <div
          className={`mt-6 grid items-center gap-8 overflow-hidden rounded-3xl border border-line p-6 md:grid-cols-[1.05fr_0.95fr] md:p-8 ${active.accentBg}`}
        >
          <div className="space-y-4">
            <p className="eyebrow">Curated Edit · {active.petScope}</p>
            <h1 className="font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold leading-tight text-deep-ink">
              {active.name}
            </h1>
            <p className="text-[1rem] font-medium text-deep-ink/85">{active.tagline}</p>
            <p className="text-[0.9rem] leading-relaxed text-muted">{active.description}</p>
            <p className="text-[0.76rem] font-bold text-deep-ink">
              {items.length} curated sample products in this edit
            </p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-soft-ivory">
            <Picture
              image={editorialImage(active.heroPhoto, `${active.name} lifestyle scene`)}
              priority
              sizes="(max-width: 768px) 92vw, 520px"
              className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
            />
          </div>
        </div>

        {/* Collection Product Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Pet Lifestyle Journal */

export function JournalView() {
  const route = useRoute()
  const activePost = route.value ? journalBySlug(route.value) : undefined

  if (activePost) {
    const related = activePost.relatedProductIds
      .map((id) => productById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))

    return (
      <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
        <div className="shell max-w-4xl">
          <a href={link('/journal')} className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-coral-ink hover:underline">
            <span>← Back to Journal</span>
          </a>

          <header className="mt-5">
            <p className="eyebrow">
              {activePost.category} · {activePost.readTime} · {activePost.published}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-[1.08] text-deep-ink">
              {activePost.title}
            </h1>
            <p className="mt-3 text-[1.04rem] leading-relaxed text-muted">{activePost.intro}</p>
          </header>

          <div className="mt-7 overflow-hidden rounded-3xl border border-line bg-soft-ivory">
            <Picture
              image={editorialImage(activePost.photo, activePost.alt)}
              priority
              sizes="(max-width: 768px) 94vw, 860px"
              className="block aspect-[16/9] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-deep-ink/90">
            {activePost.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <p className="mt-6 rounded-2xl border border-line bg-soft-ivory px-4 py-3 text-[0.76rem] text-muted">
            Editorial note: All PAW &amp; CO. journal entries share general home &amp; lifestyle observations only and do not offer veterinary, training-certification or nutritional advice.
          </p>

          {related.length > 0 && (
            <section className="mt-12 border-t border-line pt-10">
              <p className="eyebrow">Featured in this story</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        <div className="border-b border-line pb-6">
          <p className="eyebrow">Editorial Living Guides</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">
            Pet Lifestyle Journal ({journalPosts.length})
          </h1>
          <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
            Everyday inspiration around sunny window nooks, mindful walking gear fit, entryway organization and gentle play routines.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {journalPosts.map((post) => (
            <article
              key={post.slug}
              className="card-elevated group flex flex-col rounded-3xl border border-line bg-soft-ivory hover:border-coral-ink/55"
            >
              <a href={link(`/journal/${post.slug}`)} className="block aspect-[4/3] overflow-hidden">
                <Picture
                  image={editorialImage(post.photo, post.alt)}
                  sizes="(max-width: 768px) 92vw, 390px"
                  className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                />
              </a>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="eyebrow">
                    {post.category} · {post.readTime}
                  </p>
                  <h2 className="mt-1.5 font-display text-[1.28rem] font-bold leading-snug text-deep-ink">
                    <a href={link(`/journal/${post.slug}`)} className="hover:text-coral-ink">
                      {post.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{post.intro}</p>
                </div>
                <a
                  href={link(`/journal/${post.slug}`)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-coral-ink hover:underline"
                >
                  <span>Read Story</span>
                  <Icon.ArrowRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- About */

export function AboutView() {
  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-12 md:py-16">
      <div className="shell max-w-4xl space-y-8">
        <div>
          <p className="eyebrow">Concept Overview</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">About PAW &amp; CO.</h1>
          <p className="mt-3 text-[1rem] leading-relaxed text-muted">{site.disclosure}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-line bg-soft-ivory">
          <Picture
            image={editorialImage('ed-moments', 'Owner sharing an affectionate sunny moment outdoors with their dog')}
            sizes="(max-width: 768px) 92vw, 860px"
            className="block aspect-[16/9] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['Real Photography Only', 'Every pet lifestyle campaign, 9 category aisles and all 54 sample products show verified real photographs.'],
            ['Measured Physical Fit', 'Collars, harnesses, beds and carriers highlight practical centimeter ranges and link directly to our Size Guide.'],
            ['Non-Transactional Demo', 'Local Pet Profiles, Pet Finder rules, BDT baskets and Dhaka checkout operate safely inside your browser only.'],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-line bg-soft-ivory p-5">
              <h2 className="font-display text-[1.12rem] font-bold text-deep-ink">{title}</h2>
              <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
