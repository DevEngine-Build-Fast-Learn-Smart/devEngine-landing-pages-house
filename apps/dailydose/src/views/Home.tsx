import { useState } from 'react'
import { categories, defaultVariant, money, productById, products, productsIn } from '../data/catalog.ts'
import { collections, faq, mealIdeas, recipes, stories, weeklyBaskets } from '../data/content.ts'
import { images, productPhoto } from '../data/images.ts'
import { site } from '../data/site.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { areaById } from '../lib/areas.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

const CATEGORY_PHOTOS = {
  fruits: images.fruitHarvest,
  vegetables: images.greensMarket,
  'dairy-eggs': productPhoto('farm-eggs', 'Farm Eggs'),
  bakery: images.bakeryBreakfast,
  'meat-seafood': productPhoto('beef-cuts', 'Beef Cuts'),
  'pantry-grains': images.pantryBottles,
  'snacks-beverages': productPhoto('ground-coffee', 'Ground Coffee'),
  household: productPhoto('laundry-fresh', 'Fresh Cotton Linen'),
} as const

export function Home() {
  const { addMany, areaId, recentlyAdded, open, notify } = useShop()
  const area = areaById(areaId)

  const freshPicks = [
    productById('fresh-bananas')!,
    productById('fresh-tomatoes')!,
    productById('fresh-oranges')!,
    productById('leafy-spinach')!,
  ]
  const essentials = [
    productById('aromatic-rice')!,
    productById('pasteurized-milk')!,
    productById('farm-eggs')!,
    productById('cooking-oil')!,
  ]
  const householdRow = [
    productById('dish-care')!,
    productById('laundry-fresh')!,
    productById('soft-tissue')!,
    productById('clean-surfaces')!,
  ]
  const repeatItems = recentlyAdded
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4)

  // Interactive Homepage "Your basket, your way" builder
  const [builderId, setBuilderId] = useState(weeklyBaskets[1].id)
  const activeStarter = weeklyBaskets.find((b) => b.id === builderId) ?? weeklyBaskets[0]
  const [excludedIds, setExcludedIds] = useState<string[]>([])

  const toggleBuilderItem = (productId: string) => {
    setExcludedIds((prev) => (prev.includes(productId) ? prev.filter((x) => x !== productId) : [...prev, productId]))
  }

  const builderSelectedItems = activeStarter.items
    .filter((it) => !excludedIds.includes(it.productId))
    .map((it) => {
      const p = productById(it.productId)
      return p ? { p, qty: it.qty, price: defaultVariant(p).price * it.qty } : null
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  const builderTotal = builderSelectedItems.reduce((s, r) => s + r.price, 0)

  const [newsEmail, setNewsEmail] = useState('')
  const [newsDone, setNewsDone] = useState(false)

  const featuredWeekly = weeklyBaskets[0]
  const featuredWeeklySum = featuredWeekly.items.reduce((s, it) => {
    const p = productById(it.productId)
    return s + (p ? defaultVariant(p).price * it.qty : 0)
  }, 0)

  return (
    <main id="main-content" className="home-experience overflow-x-clip">
      {/* 04 Hero Campaign */}
      <section className="hero-radial-backdrop border-b border-line">
        <div className="shell py-10 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <div className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-botanical/20 bg-pure-white/85 px-3.5 py-1.5 text-[0.76rem] font-semibold text-botanical shadow-xs backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                <Icon.Pin size={13} />
                <span>
                  {area.supported ? `Shopping for: ${area.name}, Dhaka (Demo Zone)` : 'Area Outside Demo Coverage'}
                </span>
              </div>

              <h1 className="hero-stagger-2 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.01] tracking-[-0.025em] text-ink">
                {site.tagline.includes(', ') ? (
                  <>
                    {site.tagline.split(', ')[0]},{' '}
                    <span className="hero-accent">{site.tagline.split(', ').slice(1).join(', ')}</span>
                  </>
                ) : (
                  site.tagline
                )}
              </h1>

              <p className="hero-stagger-3 max-w-lg text-[1.02rem] leading-relaxed text-muted">
                Fresh picks, everyday groceries, clear unit pricing and everything your kitchen needs—made easier to shop across 51 household items.
              </p>

              <div className="hero-stagger-3 flex flex-wrap gap-3 pt-1">
                <a
                  href={link('/shop')}
                  className="btn-spring group inline-flex items-center gap-2 rounded-xl bg-botanical px-6 py-3.5 text-[0.86rem] font-semibold text-pure-white hover:bg-forest-deep"
                >
                  <span>Start shopping</span>
                  <Icon.ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={link('/collections/fresh-picks')}
                  className="btn-spring inline-flex items-center gap-2 rounded-xl border border-line bg-pure-white px-6 py-3.5 text-[0.86rem] font-semibold text-ink hover:border-botanical"
                >
                  <span>Explore fresh picks</span>
                </a>
              </div>

              <dl className="hero-stagger-3 hero-proof">
                <div>
                  <dt>Essentials</dt>
                  <dd>51</dd>
                </div>
                <div>
                  <dt>Shoppable recipes</dt>
                  <dd>8</dd>
                </div>
                <div>
                  <dt>Delivery slots</dt>
                  <dd>3</dd>
                </div>
              </dl>
            </div>

            <div className="hero-frame-settle hero-product-stage relative">
              <div className="hero-frame overflow-hidden rounded-3xl border border-line bg-pure-white shadow-[0_24px_56px_rgba(16,60,45,0.12)]">
                <Picture
                  image={images.heroMarket}
                  priority
                  sizes="(max-width: 768px) 96vw, 720px"
                  className="block aspect-[16/10] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
                <div className="border-t border-line bg-pure-white/95 px-5 py-4 backdrop-blur-md sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.09em] text-botanical">
                      Featured Weekly Starter
                    </p>
                    <p className="text-[0.9rem] font-semibold text-ink">
                      {featuredWeekly.name} · {featuredWeekly.items.length} staples
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addMany(
                        featuredWeekly.items
                          .map((i) => {
                            const p = productById(i.productId)
                            return p ? { product: p, qty: i.qty } : null
                          })
                          .filter((x): x is NonNullable<typeof x> => Boolean(x)),
                      )
                    }
                    className="btn-spring mt-2 rounded-xl bg-bright-lime px-4 py-2 text-[0.78rem] font-bold text-ink hover:bg-citrus sm:mt-0"
                  >
                    Add {money(featuredWeeklySum)}
                  </button>
                </div>
              </div>
              <div className="float-gentle pointer-events-none absolute -right-2 -top-3 hidden rounded-2xl border border-botanical/15 bg-pure-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:flex sm:items-center sm:gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-soft-mint text-botanical">
                  <Icon.Leaf size={13} />
                </span>
                <span className="text-[0.73rem] font-bold text-ink">51 Market Essentials</span>
              </div>
              <div className="hero-fresh-note pointer-events-none absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-2xl border border-pure-white/70 bg-forest-deep px-3.5 py-2.5 text-pure-white shadow-xl backdrop-blur-md md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-bright-lime text-ink">
                  <Icon.Leaf size={14} />
                </span>
                <span>
                  <span className="block text-[0.63rem] font-bold uppercase tracking-[0.1em] text-bright-lime">Picked today</span>
                  <span className="block text-[0.76rem] font-semibold">From market to table</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Quick Shopping Shortcuts + Crisp Marquee Ticker */}
      <section className="border-b border-line bg-pure-white py-5">
        <div className="shell space-y-3.5">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:justify-between lg:gap-1.5 lg:overflow-visible lg:pb-0">
            {[
              { label: 'Fruits & Veg', to: '/category/fruits', badge: 'Fresh' },
              { label: 'Breakfast', to: '/collections/breakfast-essentials', badge: 'Morning' },
              { label: 'Dairy & Eggs', to: '/category/dairy-eggs', badge: 'Chilled' },
              { label: 'Pantry Staples', to: '/category/pantry-grains', badge: 'Bulk packs' },
              { label: 'Meat & Seafood', to: '/category/meat-seafood', badge: 'Portioned' },
              { label: 'Snacks & Brews', to: '/category/snacks-beverages', badge: 'Daily' },
              { label: 'Household Care', to: '/category/household', badge: 'Refills' },
            ].map((item) => (
              <a
                key={item.label}
                href={link(item.to)}
                className="btn-spring inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-soft-surface px-3 py-1.5 text-[0.74rem] font-semibold text-ink hover:border-botanical hover:bg-soft-mint/65 xl:px-3.5"
              >
                <span>{item.label}</span>
                <span className="rounded-full bg-pure-white px-2 py-0.5 text-[0.63rem] font-bold text-botanical">
                  {item.badge}
                </span>
              </a>
            ))}
          </div>

          <div className="pill-marquee-wrap overflow-hidden border-t border-line/60 pt-2.5">
            <div className="marquee-scroll flex w-max gap-8 whitespace-nowrap text-[0.72rem] font-semibold tracking-[0.06em] text-muted uppercase">
              {[
                'Clear Pack Weights & Normalized Unit Rates',
                'Dhaka Demo Neighbourhood Zones',
                'Morning · Afternoon · Evening Slots',
                '8 Shoppable Recipes With Serving Scaler',
                'Customizable Weekly Starter Baskets',
                'Per-Item Substitution Controls',
                'Clear Pack Weights & Normalized Unit Rates',
                'Dhaka Demo Neighbourhood Zones',
                'Morning · Afternoon · Evening Slots',
                '8 Shoppable Recipes With Serving Scaler',
                'Customizable Weekly Starter Baskets',
                'Per-Item Substitution Controls',
              ].map((phrase, idx) => (
                <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
                  <span>{phrase}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 Shop by Category (8 Photographic Aisles) */}
      <section data-reveal className="border-b border-line bg-pure-white py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Eight Everyday Aisles"
            title="Shop by category"
            ctaLabel="All 51 Groceries"
            ctaTo="/shop"
          />
          <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => {
              const items = productsIn(cat.slug)
              const photo = CATEGORY_PHOTOS[cat.slug]
              return (
                <a
                  key={cat.slug}
                  href={link(`/category/${cat.slug}`)}
                  className="category-tile card-elevated group relative flex min-h-60 items-end overflow-hidden rounded-3xl p-5"
                >
                  <div className="category-tile-media absolute inset-0 overflow-hidden">
                    <Picture
                      image={photo}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.08]"
                    />
                  </div>
                  <div className="category-tile-copy relative z-10 min-w-0">
                    <span className="category-count">{items.length} items</span>
                    <h3 className="mt-2.5 font-display text-[1.5rem] font-bold leading-tight text-pure-white">{cat.name}</h3>
                    <p className="mt-1 line-clamp-1 text-[0.8rem] text-pure-white/85">{cat.tone}</p>
                  </div>
                  <span className="category-arrow" aria-hidden="true">
                    <Icon.ArrowRight size={16} />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* 07 Today's Fresh Picks */}
      <section data-reveal className="border-b border-line bg-cream/65 py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Market Table"
            title="Fresh picks for today."
            note="Clear weight selectors and per-kilogram unit rates right on every card."
            ctaLabel="Shop Fresh Picks"
            ctaTo="/collections/fresh-picks"
          />
          <div data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {freshPicks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 08 Everyday Essentials */}
      <section data-reveal className="border-b border-line bg-pure-white py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Kitchen Core"
            title="The things you reach for."
            note="Daily grains, dairy cartons, egg trays and neutral cooking oil ready in multiple pack weights."
            ctaLabel="Shop Pantry & Dairy"
            ctaTo="/shop"
          />
          <div data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {essentials.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 09 Weekly Grocery Campaign */}
      <section data-reveal className="weekly-stage border-b border-line bg-botanical py-14 text-pure-white md:py-18">
        <div className="shell grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-bright-lime px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-ink">
              Weekly Basket Demo
            </span>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.05]">
              Get your week sorted.
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-pure-white/85">
              Start from six curated household baskets built directly from live catalog prices—edit quantities, drop items you already have at home, or add all at once.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={link('/weekly-shop')}
                className="btn-spring rounded-xl bg-bright-lime px-6 py-3 text-[0.84rem] font-bold text-ink hover:bg-citrus"
              >
                Explore All 6 Weekly Baskets
              </a>
              <button
                type="button"
                onClick={() =>
                  addMany(
                    featuredWeekly.items
                      .map((i) => {
                        const p = productById(i.productId)
                        return p ? { product: p, qty: i.qty } : null
                      })
                      .filter((x): x is NonNullable<typeof x> => Boolean(x)),
                  )
                }
                className="rounded-xl border border-pure-white/40 px-5 py-3 text-[0.84rem] font-semibold text-pure-white hover:border-pure-white"
              >
                Add Family Basket ({money(featuredWeeklySum)})
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {weeklyBaskets.slice(0, 4).map((b) => {
              const sum = b.items.reduce((s, it) => {
                const p = productById(it.productId)
                return s + (p ? defaultVariant(p).price * it.qty : 0)
              }, 0)
              return (
                <a
                  key={b.id}
                  href={link('/weekly-shop')}
                  className="weekly-option rounded-2xl border border-pure-white/15 bg-forest-deep/85 p-4 transition-colors hover:border-bright-lime"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-pure-white">{b.name}</h3>
                    <span className="text-[0.82rem] font-bold tabular-nums text-bright-lime">{money(sum)}</span>
                  </div>
                  <p className="mt-1 text-[0.76rem] text-pure-white/75">{b.items.length} products · {b.subtitle}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* 10 Seasonal Concept & 11 Shop by Meal */}
      <section data-reveal className="border-b border-line bg-cream py-14 md:py-18">
        <div className="shell space-y-14">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <button
              type="button"
              onClick={() =>
                open({
                  kind: 'lightbox',
                  title: 'Little Seasonal Joys',
                  image: { key: 'fruitHarvest', alt: images.fruitHarvest.alt },
                })
              }
              className="arch-parallax overflow-hidden rounded-2xl border border-line text-left"
            >
              <Picture
                image={images.fruitHarvest}
                sizes="(max-width: 768px) 94vw, 520px"
                className="block aspect-[5/4] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </button>
            <div className="space-y-4">
              <p className="eyebrow">Conceptual Seasonal Edit</p>
              <h2 className="font-display text-[2.2rem] font-bold leading-tight text-ink">Little seasonal joys.</h2>
              <p className="text-[0.95rem] leading-relaxed text-muted">
                Golden seasonal mangoes paired cleanly with crisp apples, oranges, leafy greens and tangy kitchen lemons (illustrative sample showcase).
              </p>
              <a
                href={link('/collections/seasonal-produce')}
                className="btn-spring inline-flex items-center gap-2 rounded-xl bg-botanical px-5 py-3 text-[0.82rem] font-semibold text-pure-white hover:bg-forest-deep"
              >
                <span>Shop Seasonal Spotlight</span>
                <Icon.ArrowRight size={14} />
              </a>
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Meal Inspiration" title="Shop by the meal you are cooking" />
            <div data-stagger className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mealIdeas.map((m) => (
                <a
                  key={m.title}
                  href={link(m.target)}
                  className="card-elevated rounded-2xl border border-line bg-pure-white p-5 hover:border-botanical"
                >
                  <h3 className="font-display text-[1.22rem] font-bold text-ink">{m.title}</h3>
                  <p className="mt-1.5 text-[0.84rem] text-muted">{m.copy}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12 Fresh Produce, 13 Bakery & Breakfast, 14 Pantry Restock */}
      <section data-reveal className="border-b border-line bg-pure-white py-14 md:py-18">
        <div className="shell grid gap-6 lg:grid-cols-3">
          {[
            {
              eyebrow: 'Produce Table',
              title: 'Bring a little freshness home.',
              copy: 'Shop apples, bananas, vine tomatoes, crisp cucumbers and tied leafy bunches.',
              img: images.produceSpread,
              cta: 'Browse Produce',
              to: '/category/vegetables',
            },
            {
              eyebrow: 'Morning Table',
              title: 'Bakery & bright breakfasts.',
              copy: 'Soft sliced loaves, buttery croissants, farm eggs, milk cartons and filter coffee.',
              img: images.bakeryBreakfast,
              cta: 'Shop Breakfast',
              to: '/collections/breakfast-essentials',
            },
            {
              eyebrow: 'Cupboard Staples',
              title: 'Never run out of the basics.',
              copy: 'Compare 1 kg, 2 kg and 5 kg unit rates on rice, lentils, flour and cooking oils.',
              img: images.pantryBottles,
              cta: 'Shop Pantry',
              to: '/category/pantry-grains',
            },
          ].map((card) => (
            <article key={card.title} className="card-elevated flex flex-col rounded-2xl border border-line bg-soft-surface hover:border-botanical/45">
              <div className="aspect-[4/3] overflow-hidden">
                <Picture
                  image={card.img}
                  sizes="(max-width: 768px) 92vw, 400px"
                  className="block h-full w-full transition-transform duration-500 hover:scale-[1.05] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="eyebrow">{card.eyebrow}</p>
                  <h3 className="mt-1 font-display text-[1.45rem] font-bold leading-snug text-ink">{card.title}</h3>
                  <p className="mt-2 text-[0.84rem] text-muted">{card.copy}</p>
                </div>
                <a
                  href={link(card.to)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-botanical hover:underline"
                >
                  <span>{card.cta}</span>
                  <Icon.ArrowRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 15 Recipes You Can Shop */}
      <section data-reveal className="border-b border-line bg-soft-surface py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Kitchen to Basket"
            title="Recipes you can shop"
            note="Scale servings, inspect ingredient quantities vs. standard pack sizes, and add matched groceries."
            ctaLabel="All 8 Recipes"
            ctaTo="/recipes"
          />
          <div data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recipes.slice(0, 4).map((rec) => (
              <a
                key={rec.slug}
                href={link(`/recipes/${rec.slug}`)}
                className="card-elevated group flex flex-col rounded-2xl border border-line bg-pure-white hover:border-botanical"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Picture
                    image={images[rec.image]}
                    sizes="(max-width: 768px) 92vw, 320px"
                    className="block h-full w-full transition-transform duration-500 group-hover:scale-[1.04] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.06em] text-botanical">
                      {rec.prepMinutes + rec.cookMinutes} min · Serves {rec.servings}
                    </p>
                    <h3 className="mt-1 font-display text-[1.18rem] font-bold text-ink">{rec.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[0.8rem] text-muted">{rec.subtitle}</p>
                  </div>
                  <p className="mt-3 text-[0.75rem] font-semibold text-ink">
                    {rec.ingredients.filter((i) => i.productId).length} matched catalog items →
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 16 Interactive "Your basket, your way" Builder */}
      <section data-reveal className="border-b border-line bg-pure-white py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Interactive Starter"
            title="Your basket, your way."
            note="Pick a starter template, uncheck anything already sitting in your kitchen, and send the rest to your basket."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {weeklyBaskets.slice(0, 5).map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={b.id === builderId}
                onClick={() => {
                  setBuilderId(b.id)
                  setExcludedIds([])
                }}
                className={`rounded-full border px-4 py-2 text-[0.8rem] font-semibold transition-colors ${
                  b.id === builderId
                    ? 'border-botanical bg-botanical text-pure-white'
                    : 'border-line bg-soft-surface text-ink hover:border-botanical'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 rounded-2xl border border-line bg-soft-surface p-5 md:p-6 lg:grid-cols-[1.25fr_0.75fr]">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {activeStarter.items.map((item) => {
                const p = productById(item.productId)
                if (!p) return null
                const checked = !excludedIds.includes(p.id)
                const dv = defaultVariant(p)
                return (
                  <li key={p.id}>
                    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-pure-white p-3">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBuilderItem(p.id)}
                          className="h-4 w-4 accent-botanical"
                        />
                        <span>
                          <span className="block text-[0.84rem] font-semibold text-ink">{p.name}</span>
                          <span className="block text-[0.72rem] text-muted">
                            {dv.label} × {item.qty}
                          </span>
                        </span>
                      </span>
                      <span className="text-[0.82rem] font-bold tabular-nums text-ink">{money(dv.price * item.qty)}</span>
                    </label>
                  </li>
                )
              })}
            </ul>

            <div className="flex flex-col justify-between rounded-xl border border-line bg-pure-white p-5">
              <div>
                <p className="eyebrow">Live Sample Total</p>
                <p className="mt-1 font-display text-[2.1rem] font-bold tabular-nums text-ink">{money(builderTotal)}</p>
                <p className="mt-1 text-[0.82rem] text-muted">
                  {builderSelectedItems.length} of {activeStarter.items.length} items selected from{' '}
                  <strong>{activeStarter.name}</strong>.
                </p>
              </div>
              <button
                type="button"
                disabled={builderSelectedItems.length === 0}
                onClick={() =>
                  addMany(builderSelectedItems.map((r) => ({ product: r.p, qty: r.qty })))
                }
                className="btn-spring mt-5 w-full rounded-xl bg-botanical py-3 text-[0.84rem] font-bold text-pure-white hover:bg-forest-deep disabled:opacity-45"
              >
                Add Selected ({builderSelectedItems.length}) to Basket
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 17 Repeat Your Favorites + 18 Household Essentials */}
      <section data-reveal className="border-b border-line bg-cream/65 py-14 md:py-18">
        <div className="shell space-y-14">
          <div>
            <SectionHead
              eyebrow="Quick Replenishment (Browser Demo)"
              title="Your everyday favorites, one click away."
              note="Quickly re-add items interacted with in this session or stored locally—no real account backend needed."
            />
            <div data-stagger className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {repeatItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>

          <div>
            <SectionHead
              eyebrow="Home & Care Aisle"
              title="Household essentials in the same drop."
              ctaLabel="Shop Household"
              ctaTo="/category/household"
            />
            <div data-stagger className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {householdRow.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 19 How DAILYDOSE Works & 20 Brand Principles */}
      <section data-reveal className="border-b border-line bg-pure-white py-14 md:py-18">
        <div className="shell">
          <SectionHead eyebrow="Conceptual Flow" title="How DAILYDOSE works" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['01', 'Choose Area', 'Pick a Dhaka demo neighborhood in the header bar.'],
              ['02', 'Find Groceries', 'Browse 8 structured aisles or live search suggestions.'],
              ['03', 'Build Basket', 'Switch weights and use + / − steppers on cards.'],
              ['04', 'Pick Time Slot', 'Select sample window and global/item substitution rules.'],
              ['05', 'Demo Checkout', 'Preview local order summary without real charges.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="journey-step rounded-2xl border border-line bg-soft-surface p-5">
                <span className="font-display text-[1.45rem] font-bold text-botanical">{num}</span>
                <h3 className="mt-2 font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>

          {/* 21 Editorial Food Stories */}
          <div className="mt-14 border-t border-line pt-12">
            <p className="eyebrow">Editorial Food Stories</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stories.map((st) => (
                <article key={st.title} className="story-card rounded-2xl border border-line bg-soft-surface p-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.08em] text-botanical">{st.category}</p>
                  <h3 className="mt-1.5 font-display text-[1.15rem] font-bold text-ink">{st.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{st.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 22 Inline Newsletter + 23 FAQ */}
      <section data-reveal id="faq-section" className="border-b border-line bg-cream py-14 md:py-18">
        <div className="shell max-w-4xl space-y-12">
          <div className="rounded-2xl border border-botanical/20 bg-soft-mint/70 p-6 md:p-8">
            <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow">Demo Dispatch</p>
                <h2 className="mt-1 font-display text-[1.75rem] font-bold text-ink">A little goodness in your inbox.</h2>
                <p className="mt-1.5 text-[0.86rem] text-muted">Weekly basket prompts and seasonal recipe notes (demonstration form only).</p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!newsEmail.includes('@')) return
                  setNewsDone(true)
                  setNewsEmail('')
                  notify('Subscribed in local preview.')
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="min-w-0 flex-1 rounded-xl border border-line bg-pure-white px-4 py-2.5 text-[0.86rem]"
                />
                <button
                  type="submit"
                  className="btn-spring shrink-0 rounded-xl bg-botanical px-5 py-2.5 text-[0.82rem] font-bold text-pure-white"
                >
                  {newsDone ? 'Joined' : 'Join'}
                </button>
              </form>
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Questions" title="Frequently asked details" centered />
            <div className="mt-7 divide-y divide-line rounded-2xl border border-line bg-pure-white px-6">
              {faq.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                    <span>{f.q}</span>
                    <span className="text-[1.15rem] text-botanical transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="text-center text-[0.78rem] text-muted">
            Curated across {collections.length} grocery edits and {products.length} illustrative household products.
          </div>
        </div>
      </section>
    </main>
  )
}
