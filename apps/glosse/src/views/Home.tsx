import { useState, type CSSProperties, type FormEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductArt } from '../components/ProductArt.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import {
  categories,
  concealerShades,
  foundationShades,
  fromPrice,
  money,
  productBySlug,
  products,
  productsIn,
  shadeOf,
  type Depth,
} from '../data/catalog.ts'
import {
  articles,
  collections,
  editorNotes,
  faq,
  promises,
  scentProfiles,
  sets,
  textureConcepts,
} from '../data/content.ts'
import { images, type ImageKey } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

const CAT_IMAGE: Record<string, ImageKey> = {
  skincare: 'catSkincare',
  makeup: 'catMakeup',
  fragrance: 'catFragrance',
  'body-hair': 'catBodyHair',
  'tools-accessories': 'catTools',
}

const TEXTURE_TABS = [
  {
    id: 'serum',
    label: 'Serum drop',
    title: 'Fluid water-light serums',
    copy: 'Thin, concentrated layers built around humectants such as glycerin and sodium hyaluronate that settle smoothly before cream.',
    productSlug: 'quiet-current',
    image: 'textureSerum' as ImageKey,
  },
  {
    id: 'cream',
    label: 'Whipped cream',
    title: 'Cushioned emulsions',
    copy: 'Whipped oil-and-water creams blending shea butter, squalane and ceramide lipids for a soft, velvety surface.',
    productSlug: 'cloud-veil',
    image: 'textureCream' as ImageKey,
  },
  {
    id: 'botanical',
    label: 'Botanical notes',
    title: 'Calm plant-inspired touches',
    copy: 'Aloe leaf juice, oat-inspired milk accords and green tea extracts chosen for tactile character — never framed as medical claims.',
    productSlug: 'still-water',
    image: 'botanical' as ImageKey,
  },
  {
    id: 'fragrance',
    label: 'Fragrance notes',
    title: 'Top, heart & base accords',
    copy: 'Structured around transparent skin scents, powdery iris, bright bergamot and quiet evening cedar.',
    productSlug: 'no-01',
    image: 'fragranceMood' as ImageKey,
  },
  {
    id: 'swatch',
    label: 'Cosmetic swatches',
    title: 'Buildable satin & dewy colour',
    copy: 'Sheer pigments suspended in cream bases so cheek and lip colour melts like skin rather than sitting on top.',
    productSlug: 'petal-flush',
    image: 'textureSwatch' as ImageKey,
  },
] as const

export function Home() {
  const { add, addMany, notify } = useShop()

  // Section 08: Interactive makeup discovery shade preview
  const makeupProducts = productsIn('makeup')
  const [activeMakeupSlug, setActiveMakeupSlug] = useState(makeupProducts[0].slug)
  const activeMakeup = productBySlug(activeMakeupSlug) ?? makeupProducts[0]
  const [makeupShadeCode, setMakeupShadeCode] = useState(activeMakeup.shades?.[4]?.code ?? activeMakeup.shades?.[0]?.code ?? '')
  const activeMakeupShade = activeMakeup.shades ? shadeOf(activeMakeup, makeupShadeCode) ?? activeMakeup.shades[0] : undefined

  // Section 12: Ingredient & texture tabs
  const [textureTab, setTextureTab] = useState<(typeof TEXTURE_TABS)[number]['id']>('serum')
  const activeTexture = TEXTURE_TABS.find((t) => t.id === textureTab) ?? TEXTURE_TABS[0]

  // Section 14: Shade preview depth selector
  const [previewDepth, setPreviewDepth] = useState<Depth>('medium')
  const depthFoundation = foundationShades.filter((s) => s.depth === previewDepth)
  const depthConcealer = concealerShades.filter((s) => s.depth === previewDepth)

  // Section 15: Bundle slot overrides
  const [setChoice, setSetChoice] = useState<Record<string, string>>({})

  // Section 19: Newsletter state
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(true)
  const [newsletterError, setNewsletterError] = useState('')
  const [newsletterSuccess, setNewsletterSuccess] = useState('')

  const cloudVeil = productBySlug('cloud-veil')!
  const bestsellers = products.filter((p) => p.featured || p.bestseller).slice(0, 4)

  const handleNewsletter = (event: FormEvent) => {
    event.preventDefault()
    setNewsletterError('')
    setNewsletterSuccess('')
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid sample email address.')
      return
    }
    if (!consent) {
      setNewsletterError('Please confirm the demonstration preference checkbox to continue.')
      return
    }
    setNewsletterSuccess(
      `Preview confirmed for ${trimmed}. No real subscription was created and no data was sent or stored.`,
    )
    setEmail('')
    notify('Newsletter preview confirmed')
  }

  return (
    <>
      {/* 03 — Hero campaign */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <Picture image={images.hero} sizes="100vw" priority />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Design #012 · Fictional Luxury Beauty House</p>
            <h1 id="hero-title">
              Your Ritual.
              <br />
              Your <em>Radiance.</em>
            </h1>
            <p className="hero-lead">
              Thoughtful beauty essentials, expressive color, and everyday rituals designed to feel beautifully personal.
            </p>
            <div className="hero-actions">
              <a className="button button-light-solid" href={link('shop')}>
                Explore the collection
              </a>
              <a className="button button-light-outline" href={link('beauty-finder')}>
                Discover your ritual
              </a>
            </div>
          </div>
          <p className="hero-index" aria-hidden="true">
            01 — PORCELAIN, ROSEWOOD &amp; ESPRESSO EDITION
          </p>
        </div>
      </section>

      {/* 04 — Brand philosophy */}
      <section className="shell section philosophy-section" aria-labelledby="philosophy-title" data-reveal>
        <div className="philosophy-grid">
          <div className="philosophy-copy">
            <p className="eyebrow">02 · Brand Philosophy</p>
            <h2 id="philosophy-title" className="display-lg">
              Beauty, <em>considered.</em>
            </h2>
            <p className="lead-p">
              GLOSSÉ imagines a quieter beauty destination — combining the tactile poise of an editorial studio with
              practical, transparent shopping discovery across skincare, makeup, fragrance, body care, and tools.
            </p>
            <p className="muted-p">
              Every bottle, jar, shade, and scent note in this storefront is original demonstration content: built around
              clear textures, plain language, and personal expression rather than noise.
            </p>
            <div className="inline-links">
              <a className="text-link" href={link('about')}>
                Read our story <Icon name="arrow" className="icon icon-xs" />
              </a>
              <a className="text-link" href={link('ingredients')}>
                Ingredient glossary <Icon name="arrow" className="icon icon-xs" />
              </a>
            </div>
          </div>
          <figure className="philosophy-frame">
            <Picture image={images.philosophy} sizes="(max-width: 900px) 100vw, 45vw" />
            <figcaption>GLOSSÉ material study — glass, stone &amp; quiet light</figcaption>
          </figure>
        </div>
      </section>

      {/* 05 — Category discovery */}
      <section className="surface-cream section" aria-labelledby="categories-title">
        <div className="shell">
          <SectionHead
            eyebrow="03 · Five Worlds of Care"
            title="A beauty wardrobe, arranged by ritual."
            copy="Browse five distinct categories with live sample product counts from the central catalogue."
            to="shop"
            label="Shop all 29 pieces"
          />

          <div className="category-editorial-grid">
            {categories.map((category, index) => {
              const count = productsIn(category.slug).length
              return (
                <a
                  key={category.slug}
                  href={link(`category/${category.slug}`)}
                  className={`cat-tile cat-tile-${index}`}
                  data-reveal
                >
                  <Picture image={images[CAT_IMAGE[category.slug]]} sizes="(max-width: 640px) 100vw, 33vw" />
                  <div className="cat-tile-scrim" aria-hidden="true" />
                  <div className="cat-tile-content">
                    <div className="cat-tile-top">
                      <span>0{index + 1} · {category.mood}</span>
                      <span className="cat-count">{count} sample products</span>
                    </div>
                    <h3>{category.name}</h3>
                    <p>{category.short}</p>
                    <span className="cat-cta">
                      Explore {category.name} <Icon name="arrow" className="icon icon-xs" />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* 06 — Bestselling collection */}
      <section className="shell section" aria-labelledby="bestsellers-title">
        <SectionHead
          eyebrow="04 · Bestselling Collection"
          title="Loved in every ritual."
          copy="Sample favourites across skin, colour and scent. Ratings and reviews shown are fictional demonstration content."
          to="shop"
          label="View full catalogue"
        />
        <div className="product-grid">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 07 — Skincare editorial campaign */}
      <section className="skincare-campaign" aria-labelledby="skincare-campaign-title" data-reveal>
        <div className="shell skincare-campaign-grid">
          <div className="skincare-campaign-media">
            <Picture image={images.catSkincare} sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
          <div className="skincare-campaign-copy">
            <p className="eyebrow">05 · Skincare Campaign</p>
            <h2 id="skincare-campaign-title" className="display-lg">
              Care that feels
              <br />
              like a <em>ritual.</em>
            </h2>
            <p>
              Weighted frosted glass, gentle non-stripping cleansers, water-light essences, and whipped creams designed
              to layer cleanly — morning and evening.
            </p>
            <ul className="editorial-spec-list">
              <li>8 sample skincare essentials from gel cleanser to overnight balm-gel</li>
              <li>Clear texture notes &amp; fragrance-free options clearly marked</li>
              <li>Illustrative formula notes — never presented as clinical claims</li>
            </ul>
            <div className="hero-actions">
              <a className="button button-light-solid" href={link('category/skincare')}>
                Explore skincare
              </a>
              <a className="button button-light-outline" href={link('routine-builder')}>
                Build a routine
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 08 — Makeup discovery */}
      <section className="shell section" aria-labelledby="makeup-discovery-title" data-reveal>
        <SectionHead
          eyebrow="06 · Makeup Discovery"
          title="Color, with character."
          copy="Foundation, concealer, cream blush, satin lip colour, and defining mascara — select a product and preview its shades."
          to="category/makeup"
          label="Explore makeup"
        />

        <div className="makeup-studio">
          <div className="makeup-selector-list" role="tablist" aria-label="Makeup essentials">
            {makeupProducts.map((item) => {
              const active = item.slug === activeMakeup.slug
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`makeup-tab ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveMakeupSlug(item.slug)
                    setMakeupShadeCode(item.shades?.find((s) => s.available)?.code ?? '')
                  }}
                >
                  <div>
                    <span className="makeup-tab-type">{item.type}</span>
                    <strong>{item.name}</strong>
                    <small>{item.subtitle}</small>
                  </div>
                  <span className="price-num">{money(fromPrice(item))}</span>
                </button>
              )
            })}
          </div>

          <div className={`makeup-stage tone-${activeMakeup.tone}`}>
            <div className="makeup-stage-visual">
              <ProductArt product={activeMakeup} shadeHex={activeMakeupShade?.hex} size="detail" />
            </div>
            <div className="makeup-stage-info">
              <p className="eyebrow">
                {activeMakeup.type} · {activeMakeup.finish}
              </p>
              <h3>{activeMakeup.name}</h3>
              <p>{activeMakeup.description}</p>

              {activeMakeup.shades && (
                <div className="makeup-stage-swatches">
                  <p className="swatch-caption">
                    Selected {activeMakeup.variantLabel?.toLowerCase() ?? 'shade'}:{' '}
                    <strong>
                      {activeMakeupShade?.code} {activeMakeupShade?.name}
                      {activeMakeupShade?.undertone ? ` (${activeMakeupShade.undertone})` : ''}
                    </strong>
                  </p>
                  <div className="swatch-grid-mini">
                    {activeMakeup.shades.slice(0, 12).map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        disabled={!s.available}
                        aria-pressed={activeMakeupShade?.code === s.code}
                        className={`swatch-chip ${activeMakeupShade?.code === s.code ? 'is-active' : ''} ${!s.available ? 'is-unavailable' : ''}`}
                        onClick={() => s.available && setMakeupShadeCode(s.code)}
                        title={`${s.code} ${s.name}`}
                      >
                        <span className="shade-chip-dot" style={{ background: s.hex }} aria-hidden="true" />
                        <span>{s.code}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="makeup-stage-actions">
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() =>
                    add(activeMakeup, activeMakeup.sizes[0].label, activeMakeupShade?.code ?? '')
                  }
                >
                  Add {activeMakeup.name} to bag
                </button>
                <a className="button button-outline" href={link(`product/${activeMakeup.slug}`)}>
                  View product
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 — Featured product story: CLOUD VEIL */}
      <section className="featured-story surface-soft" aria-labelledby="featured-story-title" data-reveal>
        <div className="shell featured-story-grid">
          <div className="featured-story-media">
            <Picture image={images.campaignSkincare} sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
          <div className="featured-story-copy">
            <p className="eyebrow">07 · Signature Product Story</p>
            <h2 id="featured-story-title" className="display-lg">
              CLOUD VEIL
              <br />
              <em>Comfort Moisturizer</em>
            </h2>
            <p className="lead-p">{cloudVeil.description}</p>
            <p className="muted-p">{cloudVeil.long[0]}</p>

            <div className="story-cards">
              <div className="story-mini-card">
                <span className="eyebrow">Texture</span>
                <strong>{cloudVeil.texture}</strong>
                <p>Velvety finish that layers cleanly under sheer complexion makeup.</p>
              </div>
              <div className="story-mini-card">
                <span className="eyebrow">Illustrative notes</span>
                <strong>Ceramide NP · Squalane · Shea</strong>
                <p>Sample formula profile — educational notes, not a clinical claim.</p>
              </div>
            </div>

            <ul className="highlight-list">
              {cloudVeil.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" className="icon icon-xs" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="featured-story-cta">
              <strong className="price-num featured-price">{money(fromPrice(cloudVeil))} · 50 ml</strong>
              <div className="hero-actions">
                <a className="button button-dark" href={link('product/cloud-veil')}>
                  View CLOUD VEIL
                </a>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => add(cloudVeil)}
                >
                  Add to bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 — Build your beauty ritual */}
      <section className="shell section" aria-labelledby="ritual-intro-title" data-reveal>
        <div className="ritual-banner">
          <div className="ritual-banner-copy">
            <p className="eyebrow">08 · Skincare Routine Builder</p>
            <h2 id="ritual-intro-title" className="display-lg">
              A ritual that feels like <em>yours.</em>
            </h2>
            <p>
              Explore a thoughtful selection of products for a simple everyday routine — choose morning or evening, pick
              three to five steps, swap textures, and add your whole sequence to the bag.
            </p>
            <a className="button button-dark" href={link('routine-builder')}>
              Build your routine
            </a>
          </div>
          <ol className="ritual-step-preview" aria-label="Sample routine sequence">
            {[
              { step: '01', name: 'Cleanse', item: 'SOFT RESET — Gentle Cleansing Gel' },
              { step: '02', name: 'Prep', item: 'DEWDROP — Hydrating Essence' },
              { step: '03', name: 'Serum', item: 'QUIET CURRENT — Daily Serum' },
              { step: '04', name: 'Moisturise', item: 'CLOUD VEIL — Comfort Moisturizer' },
            ].map((row) => (
              <li key={row.step}>
                <span>{row.step}</span>
                <div>
                  <strong>{row.name}</strong>
                  <small>{row.item}</small>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11 — Product collections */}
      <section className="surface-cream section" aria-labelledby="collections-title">
        <div className="shell">
          <SectionHead
            eyebrow="09 · Curated Collections"
            title="Six edits for every mood."
            copy="Each collection groups complementary skincare, colour, fragrance and keeper objects from the live sample catalog."
            to="collections"
            label="View all collections"
          />

          <div className="collections-grid">
            {collections.map((col, idx) => (
              <a key={col.slug} href={link(`collections/${col.slug}`)} className="collection-card" data-reveal>
                <div className="collection-card-media">
                  <Picture image={images[col.image]} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="collection-card-body">
                  <p className="eyebrow">0{idx + 1} · {col.products.length} pieces</p>
                  <h3>{col.name}</h3>
                  <p>{col.phrase}</p>
                  <span className="text-link">
                    Explore collection <Icon name="arrow" className="icon icon-xs" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — Ingredient & texture storytelling */}
      <section className="texture-story-band" aria-labelledby="texture-story-title" data-reveal>
        <div className="shell texture-story-grid">
          <div className="texture-story-copy">
            <p className="eyebrow">10 · Texture &amp; Ingredient Storytelling</p>
            <h2 id="texture-story-title" className="display-lg">
              Every formula has a <em>point of view.</em>
            </h2>
            <p className="texture-lead">
              Explore cosmetic textures and educational ingredient notes — presented plainly, without fabricated clinical
              promises.
            </p>

            <div className="texture-tab-bar" role="tablist" aria-label="Texture and ingredient stories">
              {TEXTURE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={textureTab === tab.id}
                  className={`texture-pill ${textureTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setTextureTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="texture-active-panel" role="tabpanel">
              <h3>{activeTexture.title}</h3>
              <p>{activeTexture.copy}</p>
              <div className="hero-actions">
                <a className="button button-light-solid" href={link(`product/${activeTexture.productSlug}`)}>
                  See {productBySlug(activeTexture.productSlug)?.name}
                </a>
                <a className="button button-light-outline" href={link('ingredients')}>
                  Open Ingredient Glossary
                </a>
              </div>
            </div>
          </div>

          <div className="texture-story-media">
            <Picture image={images[activeTexture.image]} sizes="(max-width: 900px) 100vw, 45vw" />
            <div className="texture-concepts-row">
              {textureConcepts.map((c) => (
                <div key={c.name}>
                  <strong>{c.name}</strong>
                  <small>{c.text}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13 — Fragrance discovery */}
      <section className="shell section" aria-labelledby="fragrance-title" data-reveal>
        <SectionHead
          eyebrow="11 · Fragrance Wardrobe"
          title="Find a scent that stays with you."
          copy="Six fictional scent profiles across eaux de parfum and body mists."
          to="category/fragrance"
          label="Explore fragrance"
        />

        <div className="scent-grid">
          {scentProfiles.map((profile) => (
            <a
              key={profile.name}
              href={link(`product/${profile.product}`)}
              className="scent-card"
              style={{ '--scent-hue': profile.hue } as CSSProperties}
            >
              <span className="scent-orb" aria-hidden="true" />
              <div className="scent-card-copy">
                <p className="eyebrow">{productBySlug(profile.product)?.name}</p>
                <h3>{profile.name}</h3>
                <p>{profile.note}</p>
                <span className="scent-link">
                  Discover <Icon name="arrow" className="icon icon-xs" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 14 — Makeup shade preview */}
      <section className="surface-soft section" aria-labelledby="shade-preview-title" data-reveal>
        <div className="shell">
          <SectionHead
            eyebrow="12 · Makeup Shade Preview"
            title="Twenty shades of SKIN VEIL, paired with SOFT SCULPT."
            copy="Browse Fair to Deep across Cool, Neutral, and Warm undertones — every swatch carries a written name and code."
            to="shade-finder"
            label="Find your shade"
          />

          <div className="depth-tabs" role="tablist" aria-label="Filter shade preview by depth">
            {(['fair', 'light', 'medium', 'tan', 'deep'] as const).map((depth) => (
              <button
                key={depth}
                type="button"
                role="tab"
                aria-selected={previewDepth === depth}
                className={`depth-tab ${previewDepth === depth ? 'is-active' : ''}`}
                onClick={() => setPreviewDepth(depth)}
              >
                {depth[0].toUpperCase() + depth.slice(1)}
              </button>
            ))}
          </div>

          <div className="shade-preview-columns">
            <div className="shade-preview-box">
              <div className="shade-preview-head">
                <div>
                  <h3>SKIN VEIL — Sheer Foundation</h3>
                  <p>20 shades total · Natural satin finish</p>
                </div>
                <a href={link('product/skin-veil')} className="text-link">
                  Shop SKIN VEIL →
                </a>
              </div>
              <div className="shade-preview-grid">
                {depthFoundation.map((s) => (
                  <a
                    key={s.code}
                    href={link('product/skin-veil')}
                    className={`shade-tile ${!s.available ? 'is-unavailable' : ''}`}
                  >
                    <span className="shade-tile-swatch" style={{ background: s.hex }} aria-hidden="true" />
                    <div>
                      <strong>{s.code} · {s.name}</strong>
                      <small>
                        {s.family} · {s.undertone}
                        {!s.available && ' · sample unavailable'}
                      </small>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="shade-preview-box">
              <div className="shade-preview-head">
                <div>
                  <h3>SOFT SCULPT — Cream Concealer</h3>
                  <p>12 shades total · Soft-focus medium coverage</p>
                </div>
                <a href={link('product/soft-sculpt')} className="text-link">
                  Shop SOFT SCULPT →
                </a>
              </div>
              <div className="shade-preview-grid">
                {depthConcealer.map((s) => (
                  <a key={s.code} href={link('product/soft-sculpt')} className="shade-tile">
                    <span className="shade-tile-swatch" style={{ background: s.hex }} aria-hidden="true" />
                    <div>
                      <strong>{s.code} · {s.name}</strong>
                      <small>
                        {s.family} · {s.undertone}
                      </small>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15 — Beauty essentials & bundles */}
      <section className="shell section" aria-labelledby="bundles-title" data-reveal>
        <SectionHead
          eyebrow="13 · Beauty Essentials &amp; Sets"
          title="Curated sets, assembled from the catalogue."
          copy="Swap optional pieces where offered. Set totals are always calculated directly from the selected products’ sample prices."
          to="rituals"
          label="Open Bundle Builder"
        />

        <div className="set-grid">
          {sets.map((set) => {
            const items = set.slots
              .map((slot) => productBySlug(setChoice[`${set.slug}-${slot.label}`] || slot.options[0])!)
              .filter(Boolean)
            const total = items.reduce((sum, item) => sum + fromPrice(item), 0)

            return (
              <article key={set.slug} className="set-card">
                <p className="eyebrow">{set.phrase}</p>
                <h3>{set.name}</h3>
                <p className="set-lead">{set.lead}</p>

                <div className="set-slots">
                  {set.slots.map((slot) => {
                    const selectedSlug = setChoice[`${set.slug}-${slot.label}`] || slot.options[0]
                    const selectedProduct = productBySlug(selectedSlug)
                    return (
                      <div key={slot.label} className="set-slot-row">
                        <span className="set-slot-label">{slot.label}</span>
                        {slot.options.length > 1 ? (
                          <select
                            aria-label={`${set.name} — ${slot.label}`}
                            value={selectedSlug}
                            onChange={(e) =>
                              setSetChoice((prev) => ({ ...prev, [`${set.slug}-${slot.label}`]: e.target.value }))
                            }
                          >
                            {slot.options.map((opt) => {
                              const p = productBySlug(opt)
                              return (
                                <option key={opt} value={opt}>
                                  {p?.name} ({money(fromPrice(p!))})
                                </option>
                              )
                            })}
                          </select>
                        ) : (
                          <span className="set-slot-fixed">
                            {selectedProduct?.name} · {money(fromPrice(selectedProduct!))}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>

                <footer className="set-card-foot">
                  <div>
                    <small>Derived sample total</small>
                    <strong className="price-num">{money(total)}</strong>
                  </div>
                  <button
                    type="button"
                    className="button button-dark"
                    onClick={() => addMany(items.map((product) => ({ product })))}
                  >
                    Add set to bag
                  </button>
                </footer>
              </article>
            )
          })}
        </div>
      </section>

      {/* 16 — Editorial beauty journal */}
      <section className="surface-cream section" aria-labelledby="journal-home-title" data-reveal>
        <div className="shell">
          <SectionHead
            eyebrow="14 · The GLOSSÉ Journal"
            title="Notes on ritual, scent &amp; texture."
            copy="Six demonstration beauty essays with linked sample products."
            to="journal"
            label="Read all articles"
          />

          <div className="journal-home-grid">
            {articles.map((article, index) => (
              <a
                key={article.slug}
                href={link(`journal/${article.slug}`)}
                className={`journal-home-card ${index === 0 ? 'is-lead' : ''}`}
              >
                <div className="journal-home-media">
                  <Picture image={images[article.image]} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="journal-home-copy">
                  <p className="eyebrow">
                    {article.category} · {article.minutes} min read
                  </p>
                  <h3>{article.title}</h3>
                  <p>{article.dek}</p>
                  <span className="text-link">
                    Read article <Icon name="arrow" className="icon icon-xs" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 17 — Brand experience */}
      <section className="shell section" aria-labelledby="experience-title" data-reveal>
        <SectionHead
          eyebrow="15 · The GLOSSÉ Experience"
          title="Designed to feel calm, expressive, and clear."
          to="about"
          label="About GLOSSÉ"
        />

        <div className="promises-grid">
          {promises.map((item, idx) => (
            <article key={item.title} className="promise-card">
              <span>0{idx + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 18 — Studio editorial notes (clearly labelled fictional demo feedback) */}
      <section className="notes-band" aria-labelledby="notes-title" data-reveal>
        <div className="shell">
          <div className="notes-head">
            <p className="eyebrow" id="notes-title">
              16 · Editorial Studio Notes (Fictional Demonstration Content)
            </p>
            <p className="muted-p">
              Written studio observations about the sample textures and scents — not real customer reviews or
              testimonials.
            </p>
          </div>
          <div className="note-grid">
            {editorNotes.map((note) => {
              const target = productBySlug(note.product)
              return (
                <blockquote key={note.product} className="note-card">
                  <p>“{note.quote}”</p>
                  <footer>
                    <cite>— {note.by}</cite>
                    {target && (
                      <a href={link(`product/${target.slug}`)} className="text-link">
                        {target.name} →
                      </a>
                    )}
                  </footer>
                </blockquote>
              )
            })}
          </div>
        </div>
      </section>

      {/* 19 — Newsletter */}
      <section id="newsletter" className="shell section newsletter-section" aria-labelledby="newsletter-title" data-reveal>
        <div className="newsletter-copy">
          <p className="eyebrow">17 · Keep in Touch</p>
          <h2 id="newsletter-title" className="display-md">
            Notes from GLOSSÉ.
          </h2>
          <p className="muted-p">
            Discover new collections, beauty stories, and little inspirations for everyday rituals.
          </p>
        </div>

        <form className="newsletter-form" onSubmit={handleNewsletter} noValidate>
          <div className="newsletter-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(newsletterError)}
            />
            <button type="submit" className="button button-dark">
              Join the preview
            </button>
          </div>

          <label className="consent-check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>I understand this is a fictional demo form and no real email subscription will be created.</span>
          </label>

          {newsletterError && (
            <p className="form-msg is-error" role="alert">
              {newsletterError}
            </p>
          )}
          {newsletterSuccess && (
            <output className="form-msg is-success">{newsletterSuccess}</output>
          )}
        </form>
      </section>

      {/* 20 — FAQ */}
      <section id="faq" className="surface-cream section" aria-labelledby="faq-title" data-reveal>
        <div className="shell faq-layout">
          <div className="faq-intro">
            <p className="eyebrow">18 · Questions, Answered</p>
            <h2 id="faq-title" className="display-md">
              About this <em>demonstration</em> storefront.
            </h2>
            <p className="muted-p">
              Clear answers on how shades, routines, ingredients, and simulated checkout behave inside this preview.
            </p>
          </div>
          <div className="faq-list">
            {faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
