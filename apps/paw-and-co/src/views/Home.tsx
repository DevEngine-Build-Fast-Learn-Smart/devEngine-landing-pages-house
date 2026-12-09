import { useState } from 'react'
import {
  categories,
  productById,
  products,
  productsForPet,
  productsIn,
  type PetSize,
} from '../data/catalog.ts'
import { collections, communityGallery, faq, journalPosts } from '../data/content.ts'
import { editorialImage, productPhoto } from '../data/images.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'

const SIZE_SPECS: Record<PetSize, { neck: string; chest: string; bed: string; weightNote: string }> = {
  Small: { neck: '24 – 32 cm', chest: '36 – 48 cm', bed: '55 cm bed', weightNote: 'Small breeds & adult cats' },
  Medium: { neck: '32 – 42 cm', chest: '48 – 64 cm', bed: '75 cm bolster', weightNote: 'Medium active companions' },
  Large: { neck: '42 – 54 cm', chest: '64 – 86 cm', bed: '95 cm bolster', weightNote: 'Large dogs & wide frames' },
  'One Size': { neck: 'Universal', chest: 'Universal', bed: '45 – 95 cm fit', weightNote: 'Bowls, wands & flexible items' },
}

export function Home() {
  const { activePet, open, notify } = useShop()
  const [aisleFilter, setAisleFilter] = useState<'all' | 'Dog' | 'Cat'>('all')
  const [spotlightTab, setSpotlightTab] = useState<'all' | 'Dog' | 'Cat'>('all')
  const [sizeTab, setSizeTab] = useState<PetSize>('Medium')
  const [editTab, setEditTab] = useState<'playful' | 'cozy' | 'walk' | 'new'>('playful')
  const [finderPet, setFinderPet] = useState<'Dog' | 'Cat'>('Dog')
  const [newsEmail, setNewsEmail] = useState('')
  const [newsDone, setNewsDone] = useState(false)
  const [halo, setHalo] = useState({ x: 60, y: 35 })

  const playgroundFrames = [
    { kind: 'ed', slug: 'ed-dogs-banner', label: 'Running Free in the Park', tag: 'Dogs · Active', to: '/dogs', tone: 'bg-soft-peach' },
    { kind: 'prod', slug: 'little-hunter-mouse', label: 'Kitten Feather Pounce', tag: 'Cats · Play', to: '/cats', tone: 'bg-lavender' },
    { kind: 'prod', slug: 'fetch-club-ball', label: 'Splash Fetch Retrieve', tag: 'Water Play', to: '/product/fetch-club-ball', tone: 'bg-butter/60' },
    { kind: 'prod', slug: 'cat-chase-wand', label: 'Indoor Wand Chase', tag: 'Cats · Toys', to: '/product/cat-chase-wand', tone: 'bg-lavender' },
    { kind: 'prod', slug: 'play-loop-dog', label: 'Mid-Stride Shepherd Dash', tag: 'Park Fetch', to: '/product/play-loop-dog', tone: 'bg-soft-peach' },
    { kind: 'ed', slug: 'ed-playtime', label: 'Golden Ball Sprint', tag: 'Everyday Play', to: '/collections/playful-days', tone: 'bg-sage-surface' },
    { kind: 'ed', slug: 'ed-pet-travel', label: 'Breeze Through the Window', tag: 'Road Trips', to: '/category/travel', tone: 'bg-butter/60' },
    { kind: 'prod', slug: 'soft-den-covered', label: 'Sunbeam Corner Curiosity', tag: 'Cats · Den', to: '/product/soft-den-covered', tone: 'bg-lavender' },
  ] as const

  const dogCount = productsForPet('Dog').length
  const catCount = productsForPet('Cat').length

  const filteredAisles =
    aisleFilter === 'all'
      ? categories
      : categories.filter((c) => c.petScope === aisleFilter || c.petScope === 'Dog and Cat')

  const spotlightProducts =
    spotlightTab === 'Dog'
      ? [
          productById('good-day-dog-food')!,
          productById('city-walk-leash')!,
          productById('fetch-club-ball')!,
          productById('cloud-nest-bed')!,
        ]
      : spotlightTab === 'Cat'
        ? [
            productById('purr-daily-cat-food')!,
            productById('cat-chase-wand')!,
            productById('little-lounge-cat-bed')!,
            productById('cat-corner-tree')!,
          ]
        : [
            productById('good-day-dog-food')!,
            productById('purr-daily-cat-food')!,
            productById('cloud-nest-bed')!,
            productById('fetch-club-ball')!,
          ]

  const spotlightMeta =
    spotlightTab === 'Dog'
      ? {
          bg: 'bg-soft-peach',
          eyebrow: 'Canine Spotlight',
          title: 'Morning Park & Pantry Staples',
          desc: 'Measured chest harnesses, slow bowls, and buoyant park fetch toys tailored around daily walks.',
          photo: 'ed-walking',
          alt: 'Owner walking calmly with their dog in green daylight',
          ctaLabel: 'Browse All Dog Gear',
          ctaTo: '/dogs',
        }
      : spotlightTab === 'Cat'
        ? {
            bg: 'bg-lavender',
            eyebrow: 'Feline Spotlight',
            title: 'Window Perches & Indoor Play',
            desc: 'Woven cat baskets, birch climbing towers, feather wands, and tidy pine litter routines.',
            photo: 'ed-cat-corner',
            alt: 'Cat relaxing beside an indoor sunlit window climbing perch',
            ctaLabel: 'Browse All Cat Gear',
            ctaTo: '/cats',
          }
        : {
            bg: 'bg-butter',
            eyebrow: 'Signature Highlights',
            title: 'Daily Favorites Across Dog & Cat Homes',
            desc: 'Balanced everyday kibbles, washable linen cushions, and outdoor walk essentials kept simple.',
            photo: 'ed-moments',
            alt: 'Person sharing a sunlit peaceful afternoon beside their relaxed dog',
            ctaLabel: 'Shop All 54 Picks',
            ctaTo: '/shop',
          }

  const sizeMatches = products
    .filter(
      (p) =>
        p.sizes.includes(sizeTab) &&
        (p.category === 'accessories' || p.category === 'beds-home' || p.category === 'travel' || p.category === 'toys'),
    )
    .slice(0, 4)

  const editRowProducts =
    editTab === 'cozy'
      ? [
          productById('cloud-nest-bed')!,
          productById('little-lounge-cat-bed')!,
          productById('cat-corner-tree')!,
          productById('cozy-place-blanket')!,
        ]
      : editTab === 'walk'
        ? [
            productById('city-walk-leash')!,
            productById('trail-buddy-harness')!,
            productById('soft-step-collar')!,
            productById('water-break-bottle')!,
          ]
        : editTab === 'new'
          ? products.filter((p) => p.isNew).slice(0, 4)
          : [
              productById('fetch-club-ball')!,
              productById('cat-chase-wand')!,
              productById('tug-time-rope')!,
              productById('paw-puzzle-toy')!,
            ]

  const finderTeaserMatches = productsForPet(finderPet).slice(0, 3)

  return (
    <main id="main-content" className="overflow-x-clip">
      {/* BAND 01: Editorial Split Headline + 3-Tile Lookbook Bento Hero w/ Ambient Sunbeams */}
      <section
        className="bento-hero-bg relative overflow-hidden border-b border-deep-ink/12 py-8 md:py-12"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setHalo({
            x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
            y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
          })
        }}
      >
        {/* Interactive Sunlight Halo & Morphing Ambient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(620px circle at ${halo.x}% ${halo.y}%, rgba(248, 201, 72, 0.16), transparent 60%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="aura-orb-1 pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-coral/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="aura-orb-2 pointer-events-none absolute -bottom-28 -left-24 h-[460px] w-[460px] rounded-full bg-lilac/16 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="aura-orb-3 pointer-events-none absolute left-1/3 top-1/2 h-[320px] w-[320px] rounded-full bg-butter/22 blur-3xl"
        />

        <div className="shell relative z-10">
          {/* Headline + Instant Utility Row */}
          <div className="grid items-end gap-6 pb-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-deep-ink/15 bg-soft-ivory px-3.5 py-1 text-[0.74rem] font-bold text-deep-ink">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" aria-hidden="true" />
                <span>
                  {activePet
                    ? `Matched for ${activePet.name} (${activePet.type} · ${activePet.size})`
                    : 'Contemporary Pet Lifestyle Storefront'}
                </span>
              </div>
              <h1 className="hero-stagger-2 mt-3 font-display text-[clamp(2.5rem,5.6vw,4.7rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-deep-ink">
                {site.tagline.replace('Happiest Days.', '')}
                <span className="underline decoration-coral decoration-4 underline-offset-8">Happiest Days.</span>
              </h1>
            </div>

            <div className="hero-stagger-3 space-y-4">
              <p className="text-[0.98rem] leading-relaxed text-muted">
                Playful accessories, honest food tins, washable bolster beds and daily walk kits crafted for modern dog
                and cat homes.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={link('/shop')}
                  className="btn-spring group inline-flex items-center gap-2 rounded-full bg-coral-ink px-6 py-3 text-[0.84rem] font-bold text-soft-ivory hover:bg-deep-ink"
                >
                  <span>Shop All {products.length} Items</span>
                  <Icon.ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={link('/pet-finder')}
                  className="btn-spring inline-flex items-center gap-2 rounded-full bg-butter px-6 py-3 text-[0.84rem] font-extrabold text-deep-ink hover:bg-soft-ivory"
                >
                  <span>Guided Pet Finder</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3-Tile Asymmetric Bento Collage */}
          <div className="hero-frame-settle grid gap-4 lg:grid-cols-[1.5fr_0.95fr]">
            {/* Large Primary Photograph Frame */}
            <a
              href={link('/collections/essentials-edit')}
              className="group relative overflow-hidden rounded-[32px] border border-deep-ink/15 bg-light-surface shadow-sm"
            >
              <Picture
                image={editorialImage('ed-hero-pets', 'Golden dog resting beside owner inside bright living space')}
                priority
                sizes="(max-width: 768px) 96vw, 760px"
                className="hero-photo-breath block aspect-[16/10] w-full overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
              <div className="float-gentle pointer-events-none absolute left-4 top-4 rounded-full bg-butter px-4 py-1.5 text-[0.72rem] font-extrabold text-deep-ink shadow-md">
                9 Curated Aisles · 100% Real Photos
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-deep-ink/10 bg-soft-ivory/95 px-6 py-4">
                <div>
                  <p className="eyebrow">Signature Lookbook</p>
                  <p className="font-display text-[1.15rem] font-extrabold text-deep-ink">
                    The Everyday Essentials Edit
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-deep-ink px-4 py-2 text-[0.76rem] font-bold text-soft-ivory group-hover:bg-coral-ink">
                  Explore Edit <Icon.ArrowRight size={14} />
                </span>
              </div>
            </a>

            {/* Right Dual Portal Column (Dog Store + Cat Store) */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={link('/dogs')}
                className="card-elevated group grid grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-[28px] border border-deep-ink/15 bg-soft-peach p-3"
              >
                <div className="flex flex-col justify-between p-3">
                  <div>
                    <span className="rounded-full bg-soft-ivory px-2.5 py-0.5 text-[0.68rem] font-extrabold text-coral-ink">
                      {dogCount} Dog Picks
                    </span>
                    <h2 className="mt-2.5 font-display text-[1.55rem] font-extrabold leading-none text-deep-ink">
                      Dog Store
                    </h2>
                    <p className="mt-1.5 text-[0.79rem] text-deep-ink/80">
                      Kibble, walk gear, fetch balls &amp; cushions.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[0.78rem] font-extrabold text-coral-ink">
                    Shop Dogs <Icon.ArrowRight size={14} />
                  </span>
                </div>
                <div className="overflow-hidden rounded-[20px]">
                  <Picture
                    image={editorialImage('ed-dogs-banner', 'Happy dog outdoors in green grass')}
                    sizes="240px"
                    className="block h-full min-h-[140px] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
              </a>

              <a
                href={link('/cats')}
                className="card-elevated group grid grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-[28px] border border-deep-ink/15 bg-lavender p-3"
              >
                <div className="flex flex-col justify-between p-3">
                  <div>
                    <span className="rounded-full bg-soft-ivory px-2.5 py-0.5 text-[0.68rem] font-extrabold text-lilac-ink">
                      {catCount} Cat Picks
                    </span>
                    <h2 className="mt-2.5 font-display text-[1.55rem] font-extrabold leading-none text-deep-ink">
                      Cat Store
                    </h2>
                    <p className="mt-1.5 text-[0.79rem] text-deep-ink/80">
                      Window nests, wands, meals &amp; clean litter.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[0.78rem] font-extrabold text-lilac-ink">
                    Shop Cats <Icon.ArrowRight size={14} />
                  </span>
                </div>
                <div className="overflow-hidden rounded-[20px]">
                  <Picture
                    image={editorialImage('ed-cats-banner', 'House cat resting in sunny interior window')}
                    sizes="240px"
                    className="block h-full min-h-[140px] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
              </a>
            </div>
          </div>

          {/* Flowing Specialty Marquee Strip */}
          <div className="pill-marquee-wrap mt-8 overflow-hidden border-t border-deep-ink/10 pt-3.5">
            <div className="marquee-scroll flex w-max gap-8 whitespace-nowrap text-[0.74rem] font-bold uppercase tracking-[0.08em] text-muted">
              {[
                'Dog & Cat Essentials',
                'Measured Collar & Harness Ranges',
                'Washable Beds & Cat Trees',
                'Local Browser Pet Profiles',
                'Rule-Based Pet Finder',
                'Codes PAW10 & HAPPY5',
                'Dog & Cat Essentials',
                'Measured Collar & Harness Ranges',
                'Washable Beds & Cat Trees',
                'Local Browser Pet Profiles',
                'Rule-Based Pet Finder',
                'Codes PAW10 & HAPPY5',
              ].map((t, idx) => (
                <span key={`${t}-${idx}`} className="inline-flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
                  <span>{t}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 01.5: Giant Living Pet Playground Stage (Real Action Photography in Fluid Motion) */}
      <section className="playground-stage relative overflow-hidden border-b border-deep-ink/12 bg-warm-milk py-12 md:py-16">
        {/* Giant Background Kinetic Typography Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap"
        >
          <div className="marquee-reverse kinetic-outline-text flex w-max gap-12 font-display text-[clamp(4.5rem,11vw,9.5rem)] font-extrabold uppercase leading-none tracking-[-0.04em]">
            <span>RUN · CHASE · POUNCE · NAP · PLAY EVERY DAY</span>
            <span>RUN · CHASE · POUNCE · NAP · PLAY EVERY DAY</span>
          </div>
        </div>

        <div className="shell relative z-10 mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Life in Full Stride</p>
            <h2 className="mt-1 font-display text-[clamp(1.65rem,3vw,2.45rem)] font-extrabold tracking-[-0.02em] text-deep-ink">
              Cats pouncing, dogs sprinting &amp; happy sunlit corners
            </h2>
          </div>
          <span className="rounded-full border border-deep-ink/15 bg-soft-ivory px-3.5 py-1 text-[0.74rem] font-bold text-muted">
            Hover any frame to pause · Click to open aisle
          </span>
        </div>

        {/* Continuous Bounding Track of Large Real Action Photographs */}
        <div className="relative z-10 overflow-hidden py-4">
          <div className="playground-track flex w-max items-center gap-6 px-4">
            {[...playgroundFrames, ...playgroundFrames].map((frame, i) => {
              const img =
                frame.kind === 'ed'
                  ? editorialImage(frame.slug, frame.label)
                  : productPhoto(frame.slug, frame.label)
              return (
                <a
                  key={`${frame.slug}-${i}`}
                  href={link(frame.to)}
                  className={`group block w-[290px] shrink-0 overflow-hidden rounded-[30px] border border-deep-ink/15 p-3 shadow-lg transition-transform duration-300 hover:scale-[1.04] hover:border-deep-ink sm:w-[370px] ${frame.tone} ${
                    i % 2 === 0 ? 'bound-even' : 'bound-odd'
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[22px] bg-soft-ivory">
                    <Picture
                      image={img}
                      priority
                      sizes="370px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[1.08rem] font-extrabold text-deep-ink group-hover:text-coral-ink">
                        {frame.label}
                      </p>
                      <p className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-muted">{frame.tag}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-ink text-soft-ivory transition-transform group-hover:translate-x-0.5 group-hover:bg-coral-ink">
                      <Icon.ArrowRight size={15} />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* BAND 02: Arch-Framed Real-Photo Aisle Rail */}
      <section data-reveal className="border-b border-deep-ink/12 bg-soft-ivory py-12 md:py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Nine Curated Departments</p>
              <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold tracking-[-0.02em] text-deep-ink">
                Browse by aisle
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-full bg-light-surface p-1 text-[0.76rem] font-bold">
                {(
                  [
                    ['all', 'All (9)'],
                    ['Dog', 'Dogs'],
                    ['Cat', 'Cats'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAisleFilter(val)}
                    className={`rounded-full px-3.5 py-1.5 transition-colors ${
                      aisleFilter === val ? 'bg-deep-ink text-soft-ivory shadow-xs' : 'text-deep-ink hover:text-coral-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <a
                href={link('/shop')}
                className="hidden items-center gap-1 rounded-full border border-deep-ink/15 px-4 py-2 text-[0.78rem] font-bold text-deep-ink hover:border-coral-ink sm:inline-flex"
              >
                Full Catalog <Icon.ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div data-stagger className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
            {filteredAisles.map((cat, idx) => {
              const items = productsIn(cat.slug)
              const count = items.length
              const photo = productPhoto(items[0]?.slug ?? 'good-day-dog-food', cat.name)
              const archAccent =
                idx % 4 === 0
                  ? 'bg-soft-peach/65 hover:border-coral-ink'
                  : idx % 4 === 1
                    ? 'bg-butter/40 hover:border-deep-ink'
                    : idx % 4 === 2
                      ? 'bg-lavender/65 hover:border-lilac-ink'
                      : 'bg-sage-surface/75 hover:border-meadow-ink'
              return (
                <a
                  key={cat.slug}
                  href={link(`/category/${cat.slug}`)}
                  className={`card-elevated group flex flex-col items-center rounded-t-[999px] rounded-b-2xl border border-deep-ink/10 px-2 pb-3 pt-2.5 text-center ${archAccent}`}
                >
                  <div className="aspect-square w-full overflow-hidden rounded-full border-2 border-soft-ivory bg-soft-ivory shadow-xs">
                    <Picture
                      image={photo}
                      sizes="130px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                    />
                  </div>
                  <p className="mt-2.5 font-display text-[0.82rem] font-extrabold leading-tight text-deep-ink">
                    {cat.shortName}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] font-semibold text-muted">{count} items</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* BAND 03: Asymmetric Spotlight Panel + 2x2 Product Gallery */}
      <section data-reveal className="border-b border-deep-ink/12 bg-warm-milk py-14 md:py-18">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Signature Curation</p>
              <h2 className="mt-1.5 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold tracking-[-0.025em] text-deep-ink">
                Customer favorites by species
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-deep-ink/12 bg-soft-ivory p-1 text-[0.8rem] font-bold">
              {(
                [
                  ['all', 'All Pets'],
                  ['Dog', 'For Dogs'],
                  ['Cat', 'For Cats'],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSpotlightTab(tab)}
                  className={`rounded-full px-4 py-1.5 transition-colors ${
                    spotlightTab === tab ? 'bg-coral-ink text-soft-ivory shadow-xs' : 'text-deep-ink hover:text-coral-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.45fr]">
            {/* Tall Editorial Feature Card */}
            <article className={`flex flex-col justify-between overflow-hidden rounded-[30px] border border-deep-ink/12 p-6 ${spotlightMeta.bg}`}>
              <div>
                <p className="eyebrow">{spotlightMeta.eyebrow}</p>
                <h3 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-extrabold leading-[1.08] text-deep-ink">
                  {spotlightMeta.title}
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-deep-ink/85">{spotlightMeta.desc}</p>
                <a
                  href={link(spotlightMeta.ctaTo)}
                  className="btn-spring mt-5 inline-flex items-center gap-2 rounded-full bg-deep-ink px-5 py-2.5 text-[0.8rem] font-bold text-soft-ivory hover:bg-coral-ink"
                >
                  <span>{spotlightMeta.ctaLabel}</span>
                  <Icon.ArrowRight size={14} />
                </a>
              </div>

              <div className="scroll-photo-drift mt-6 overflow-hidden rounded-[22px] border border-deep-ink/10 bg-soft-ivory">
                <Picture
                  image={editorialImage(spotlightMeta.photo, spotlightMeta.alt)}
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
            </article>

            {/* 2x2 Gallery Grid */}
            <div data-stagger className="grid gap-4 sm:grid-cols-2">
              {spotlightProducts.map((p) => (
                <ProductCard key={`${spotlightTab}-${p.id}`} product={p} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 04: Deep Forest-Espresso Contrast Studio — Size Range & Local Profile */}
      <section data-reveal className="studio-dark-band relative overflow-hidden py-16 text-soft-ivory md:py-20">
        {/* Ambient Rotating Orbital Rings */}
        <div
          aria-hidden="true"
          className="orbit-ring-slow pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border border-dashed border-butter/15"
        />
        <div
          aria-hidden="true"
          className="orbit-ring-rev pointer-events-none absolute -bottom-44 -left-36 h-[500px] w-[500px] rounded-full border border-coral/15"
        />
        <div className="shell relative z-10">
          <SectionHead
            eyebrow="Fit & Scale Studio"
            title="Gear matched to their true measurements"
            note="Toggle your pet’s frame size below to preview neck, chest and bed footprints alongside full dimension specs."
            ctaLabel="Full Measurement Guide"
            ctaTo="/size-guide"
            inverted
          />

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-white/15 py-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter accessories by size">
              {(['Small', 'Medium', 'Large', 'One Size'] as PetSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  role="tab"
                  aria-selected={sizeTab === sz}
                  onClick={() => setSizeTab(sz)}
                  className={`btn-spring rounded-full px-5 py-2 text-[0.82rem] font-extrabold ${
                    sizeTab === sz
                      ? 'bg-butter text-deep-ink'
                      : 'border border-white/25 bg-white/5 text-soft-ivory hover:border-butter hover:text-butter'
                  }`}
                >
                  {sz} Frame
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[0.78rem] text-warm-sand">
              <span>
                Neck: <strong className="text-soft-ivory">{SIZE_SPECS[sizeTab].neck}</strong>
              </span>
              <span>
                Chest: <strong className="text-soft-ivory">{SIZE_SPECS[sizeTab].chest}</strong>
              </span>
              <span>
                Bed: <strong className="text-soft-ivory">{SIZE_SPECS[sizeTab].bed}</strong>
              </span>
              <a
                href={link('/pet-profile')}
                className="rounded-full bg-coral px-3.5 py-1.5 font-extrabold text-deep-ink hover:bg-butter"
              >
                {activePet ? `Editing ${activePet.name}` : 'Create Pet Profile →'}
              </a>
            </div>
          </div>

          <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sizeMatches.map((p) => (
              <ProductCard key={`${sizeTab}-${p.id}`} product={p} compact />
            ))}
          </div>
        </div>
      </section>

      {/* BAND 05: Staggered Lookbook Collections + Live Edit Shelf */}
      <section data-reveal className="border-b border-deep-ink/12 bg-warm-milk py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Curated Capsule Edits"
            title="Organized around how they play, rest & stroll"
            ctaLabel="View All Edits"
            ctaTo="/collections/essentials-edit"
          />

          {/* Staggered Poster Trio + Fourth Anchor */}
          <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {collections.slice(2, 6).map((col, idx) => (
              <a
                key={col.slug}
                href={link(`/collections/${col.slug}`)}
                className={`card-elevated group flex flex-col overflow-hidden rounded-[26px] border border-deep-ink/12 bg-soft-ivory ${
                  idx % 2 === 1 ? 'lg:translate-y-4' : ''
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-light-surface">
                  <Picture
                    image={editorialImage(col.heroPhoto, col.name)}
                    sizes="(max-width: 768px) 92vw, 310px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
                <div className={`flex flex-1 flex-col p-4 ${col.accentBg}`}>
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-muted">{col.petScope}</p>
                  <h3 className="mt-1 font-display text-[1.12rem] font-extrabold text-deep-ink">{col.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[0.78rem] text-muted">{col.tagline}</p>
                  <span className="collection-cta mt-auto pt-3">
                    Explore collection <span aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Interactive Tabbed Product Strip */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-deep-ink/12 pt-8">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['playful', 'Playful Days'],
                  ['cozy', 'Cozy Beds & Home'],
                  ['walk', 'Daily Walk Kits'],
                  ['new', 'Fresh New Arrivals'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEditTab(key)}
                  className={`rounded-full px-4 py-2 text-[0.8rem] font-extrabold transition-colors ${
                    editTab === key
                      ? 'bg-deep-ink text-soft-ivory shadow-xs'
                      : 'border border-deep-ink/12 bg-soft-ivory text-deep-ink hover:border-coral-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <a href={link('/shop')} className="text-[0.82rem] font-bold text-coral-ink hover:underline">
              Explore all {products.length} products →
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {editRowProducts.map((p) => (
              <ProductCard key={`${editTab}-${p.id}`} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* BAND 06: Tangerine-Warm Interactive Pet Finder Studio */}
      <section data-reveal className="border-b border-deep-ink/12 bg-soft-peach py-14 md:py-18">
        <div className="shell">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">Five-Step Rule Matcher</p>
              <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold leading-[1.06] text-deep-ink">
                Not sure what picks fit their age, coat or corner?
              </h2>
              <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-deep-ink/85">
                Pick a species to preview our transparent catalog rule-matcher right here, or launch the full guided
                questionnaire—zero veterinary diagnoses, just practical sizes, bowls, toys &amp; daily essentials.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-full bg-soft-ivory p-1">
                  {(['Dog', 'Cat'] as const).map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => setFinderPet(pt)}
                      className={`rounded-full px-4 py-1.5 text-[0.8rem] font-extrabold transition-colors ${
                        finderPet === pt ? 'bg-deep-ink text-soft-ivory' : 'text-deep-ink'
                      }`}
                    >
                      {pt === 'Dog' ? 'Quick Preview: Dogs' : 'Quick Preview: Cats'}
                    </button>
                  ))}
                </div>
                <a
                  href={link('/pet-finder')}
                  className="btn-spring inline-flex items-center gap-2 rounded-full bg-coral-ink px-6 py-2.5 text-[0.82rem] font-extrabold text-soft-ivory hover:bg-deep-ink"
                >
                  Open Full Pet Finder <Icon.ArrowRight size={14} />
                </a>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {finderTeaserMatches.map((item) => (
                  <a
                    key={item.id}
                    href={link(`/product/${item.slug}`)}
                    className="group overflow-hidden rounded-2xl border border-deep-ink/12 bg-soft-ivory p-2.5 transition-transform hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-light-surface">
                      <Picture
                        image={productPhoto(item.slug, item.name)}
                        sizes="200px"
                        className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform group-hover:[&_img]:scale-105"
                      />
                    </div>
                    <p className="mt-2 font-display text-[0.9rem] font-extrabold text-deep-ink">{item.name}</p>
                    <p className="text-[0.73rem] text-muted">{item.subcategory}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="overflow-hidden rounded-[28px] border border-deep-ink/15 bg-soft-ivory p-2 shadow-sm">
                <Picture
                  image={editorialImage('ed-grooming-moment', 'Owner grooming dog coat gently on bright studio table')}
                  sizes="(max-width: 1024px) 92vw, 480px"
                  className="block aspect-[16/10] w-full overflow-hidden rounded-[20px] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3">
                  <div>
                    <p className="font-display text-[1rem] font-extrabold text-deep-ink">Dhaka Sample Zone Check</p>
                    <p className="text-[0.76rem] text-muted">
                      Preview courier fees for Dhanmondi, Banani, Gulshan, Mirpur &amp; Uttara.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => open({ kind: 'area' })}
                    className="rounded-full bg-butter px-4 py-1.5 text-[0.75rem] font-extrabold text-deep-ink"
                  >
                    Set Zone
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 07: Magazine Journal + 4 Home Moments Gallery + Split FAQ */}
      <section data-reveal className="border-b border-deep-ink/12 bg-soft-ivory py-14 md:py-18">
        <div className="shell">
          <SectionHead
            eyebrow="Living Well Together"
            title="The Pet Lifestyle Journal"
            ctaLabel="All 6 Guides"
            ctaTo="/journal"
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Hero Journal Lead Spread */}
            {journalPosts[0] && (
              <a
                href={link(`/journal/${journalPosts[0].slug}`)}
                className="card-elevated group grid overflow-hidden rounded-[28px] border border-deep-ink/12 bg-warm-milk sm:grid-cols-[1fr_0.95fr]"
              >
                <div className="overflow-hidden bg-light-surface">
                  <Picture
                    image={editorialImage(journalPosts[0].photo, journalPosts[0].alt)}
                    sizes="(max-width: 768px) 92vw, 380px"
                    className="block h-full min-h-[220px] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-6">
                  <div>
                    <span className="rounded-full bg-butter px-3 py-0.5 text-[0.68rem] font-extrabold text-deep-ink">
                      {journalPosts[0].category} · {journalPosts[0].readTime}
                    </span>
                    <h3 className="mt-3 font-display text-[1.45rem] font-extrabold leading-tight text-deep-ink group-hover:text-coral-ink">
                      {journalPosts[0].title}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{journalPosts[0].intro}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-extrabold text-coral-ink">
                    Read Feature <Icon.ArrowRight size={14} />
                  </span>
                </div>
              </a>
            )}

            {/* Right Clean Story List */}
            <div className="grid gap-3">
              {journalPosts.slice(1, 4).map((post) => (
                <a
                  key={post.slug}
                  href={link(`/journal/${post.slug}`)}
                  className="group flex items-center gap-4 rounded-2xl border border-deep-ink/10 bg-warm-milk p-3 transition-colors hover:border-coral-ink"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-light-surface">
                    <Picture
                      image={editorialImage(post.photo, post.alt)}
                      sizes="110px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform group-hover:[&_img]:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.07em] text-coral-ink">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-0.5 truncate font-display text-[1rem] font-extrabold text-deep-ink group-hover:text-coral-ink">
                      {post.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[0.78rem] text-muted">{post.intro}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Community Polaroid Moments */}
          <div className="mt-14 border-t border-deep-ink/10 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">Everyday Moments (Fictional Showcase)</p>
                <h2 className="mt-1 font-display text-[1.6rem] font-extrabold text-deep-ink">
                  Around sunny living rooms &amp; sidewalks
                </h2>
              </div>
              <p className="text-[0.76rem] text-muted">Illustrative sample pet stories — no endorsements claimed</p>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {communityGallery.map((item) => (
                <figure
                  key={item.id}
                  className="overflow-hidden rounded-[24px] border border-deep-ink/10 bg-warm-milk p-2.5"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-[18px] bg-light-surface">
                    <Picture
                      image={editorialImage(item.photo, `${item.petName} — ${item.caption}`)}
                      sizes="(max-width: 768px) 92vw, 290px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </div>
                  <figcaption className="p-2.5">
                    <p className="font-display text-[0.94rem] font-extrabold text-deep-ink">{item.petName}</p>
                    <p className="mt-0.5 text-[0.76rem] text-muted">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 08: Split FAQ + Inline Newsletter Banner */}
      <section id="faq-section" className="bg-light-surface py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <div>
              <p className="eyebrow">Storefront Transparency</p>
              <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-tight text-deep-ink">
                Helpful answers before you browse
              </h2>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                Every pet profile, size chart and simulated checkout step operates cleanly inside local browser state.
              </p>
            </div>

            <div className="rounded-[26px] border border-deep-ink/12 bg-butter/45 p-6">
              <p className="font-display text-[1.2rem] font-extrabold text-deep-ink">Weekend Demo Dispatch</p>
              <p className="mt-1 text-[0.82rem] text-deep-ink/80">
                Try recording a preview newsletter address locally (`PAW10` / `HAPPY5` work anytime at checkout).
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!newsEmail.includes('@')) return
                  setNewsDone(true)
                  setNewsEmail('')
                  notify('Demo newsletter address saved in local confirmation state.')
                }}
                className="mt-4 flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="home-news-input" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-news-input"
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-deep-ink/15 bg-soft-ivory px-4 py-2.5 text-[0.84rem]"
                />
                <button
                  type="submit"
                  className="btn-spring rounded-full bg-deep-ink px-5 py-2.5 text-[0.8rem] font-extrabold text-soft-ivory hover:bg-coral-ink"
                >
                  {newsDone ? 'Recorded!' : 'Sign Up'}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-2.5">
            {faq.map((row) => (
              <details
                key={row.q}
                className="group rounded-2xl border border-deep-ink/10 bg-soft-ivory px-5 py-3.5 transition-colors open:border-coral-ink/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[0.98rem] font-extrabold text-deep-ink">
                  <span>{row.q}</span>
                  <Icon.ChevronDown
                    size={16}
                    className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted">{row.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
