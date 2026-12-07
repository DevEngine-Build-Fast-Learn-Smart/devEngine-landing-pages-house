import { useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { fromPrice, money, productById, productBySlug, type Product } from '../data/catalog.ts'
import {
  articleBySlug,
  articles,
  collectionBySlug,
  collections,
  fragranceConcepts,
  ingredientGroups,
  ingredients,
  sets,
  textureConcepts,
} from '../data/content.ts'
import { images } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

/* ================================================================ COLLECTIONS */

export function CollectionsView({ slug }: { slug?: string }) {
  const active = slug ? collectionBySlug(slug) : undefined

  if (active) {
    const items = active.products.map((id) => productById(id)).filter(Boolean) as Product[]
    return (
      <section className="shell page">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href={link('')}>Home</a>
          <span aria-hidden="true">/</span>
          <a href={link('collections')}>Collections</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{active.name}</span>
        </nav>

        <header className="shop-hero has-media">
          <div>
            <p className="eyebrow">Curated Collection · {active.phrase}</p>
            <h1>{active.name}</h1>
            <p className="page-lead">{active.lead}</p>
          </div>
          <div className="shop-hero-media">
            <Picture image={images[active.image]} sizes="(max-width: 800px) 100vw, 380px" priority />
          </div>
        </header>

        <p className="result-count">{items.length} sample products in this edit</p>
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <section className="recently-viewed">
          <SectionHead eyebrow="More edits" title="Explore other collections." to="collections" label="All collections" />
          <div className="collections-mini-row">
            {collections
              .filter((c) => c.slug !== active.slug)
              .slice(0, 3)
              .map((col) => (
                <a key={col.slug} href={link(`collections/${col.slug}`)} className="collection-mini-pill">
                  <strong>{col.name}</strong>
                  <span>{col.phrase} →</span>
                </a>
              ))}
          </div>
        </section>
      </section>
    )
  }

  return (
    <section className="shell page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Collections</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Curated Beauty Edits</p>
        <h1>Collections for every <em>hour.</em></h1>
        <p className="page-lead">
          Six curated groupings across skin, colour, scent and keepers — every card links directly to real items in
          the sample catalogue.
        </p>
      </header>

      <div className="collections-grid">
        {collections.map((col, idx) => (
          <a key={col.slug} href={link(`collections/${col.slug}`)} className="collection-card">
            <div className="collection-card-media">
              <Picture image={images[col.image]} sizes="(max-width: 700px) 100vw, 33vw" />
            </div>
            <div className="collection-card-body">
              <p className="eyebrow">
                0{idx + 1} · {col.products.length} pieces
              </p>
              <h2>{col.name}</h2>
              <p>{col.lead}</p>
              <span className="text-link">
                Explore {col.name} <Icon name="arrow" className="icon icon-xs" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ================================================================ RITUALS / BUNDLE BUILDER */

export function RitualsView() {
  const { addMany } = useShop()
  const [choice, setChoice] = useState<Record<string, string>>({})

  return (
    <section className="shell page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Bundle Builder</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Curated Beauty Sets</p>
        <h1>A small edit, made <em>personal.</em></h1>
        <p className="page-lead">
          Explore and assemble four curated sets from the sample GLOSSÉ catalogue. Bundle totals are derived live from
          the selected products’ sample prices — no fictional discounts are claimed as live offers.
        </p>
      </header>

      <div className="set-grid">
        {sets.map((set) => {
          const items = set.slots
            .map((slot) => productBySlug(choice[`${set.slug}-${slot.label}`] || slot.options[0])!)
            .filter(Boolean)
          const total = items.reduce((sum, item) => sum + fromPrice(item), 0)

          return (
            <article key={set.slug} className="set-card">
              <p className="eyebrow">{set.phrase}</p>
              <h2>{set.name}</h2>
              <p className="set-lead">{set.lead}</p>

              <div className="set-slots">
                {set.slots.map((slot) => {
                  const selectedSlug = choice[`${set.slug}-${slot.label}`] || slot.options[0]
                  const selectedProduct = productBySlug(selectedSlug)
                  return (
                    <div key={slot.label} className="set-slot-row">
                      <span className="set-slot-label">{slot.label}</span>
                      {slot.options.length > 1 ? (
                        <select
                          aria-label={`${set.name} — ${slot.label}`}
                          value={selectedSlug}
                          onChange={(e) =>
                            setChoice((prev) => ({ ...prev, [`${set.slug}-${slot.label}`]: e.target.value }))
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
                  <small>Derived sample total ({items.length} products)</small>
                  <strong className="price-num">{money(total)}</strong>
                </div>
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() => addMany(items.map((product) => ({ product })))}
                >
                  Add ritual to bag
                </button>
              </footer>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* ================================================================ INGREDIENTS */

export function IngredientsView() {
  const [group, setGroup] = useState<string>('')

  const visible = group ? ingredients.filter((i) => i.group === group) : ingredients

  return (
    <section className="shell page ingredients-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Ingredient Glossary</span>
      </nav>

      <header className="shop-hero has-media">
        <div>
          <p className="eyebrow">Educational Reference · Non-Medical</p>
          <h1>Textures &amp; ingredient <em>notes.</em></h1>
          <p className="page-lead">
            Neutral, general cosmetic explanations of common ingredient classes, textures and fragrance concepts. These
            notes explain general cosmetic terminology and are not efficacy claims for any fictional GLOSSÉ product.
          </p>
        </div>
        <div className="shop-hero-media">
          <Picture image={images.textureSerum} sizes="(max-width: 800px) 100vw, 420px" priority />
        </div>
      </header>

      <div className="filter-rail" role="tablist" aria-label="Filter glossary by ingredient group">
        <button
          type="button"
          role="tab"
          aria-selected={group === ''}
          className={group === '' ? 'is-active' : ''}
          onClick={() => setGroup('')}
        >
          All ({ingredients.length})
        </button>
        {ingredientGroups.map((g) => (
          <button
            key={g.name}
            type="button"
            role="tab"
            aria-selected={group === g.name}
            className={group === g.name ? 'is-active' : ''}
            onClick={() => setGroup(g.name)}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="ingredient-glossary-grid">
        {visible.map((ing) => (
          <article key={ing.name} className="ingredient-card">
            <p className="eyebrow">{ing.group}</p>
            <h2>{ing.name}</h2>
            <p>{ing.what}</p>
            <p className="ingredient-feel">
              <strong>Texture role:</strong> {ing.feel}
            </p>
            <div className="ingredient-links">
              <span>Appears in sample notes for:</span>
              <div>
                {ing.inProducts.map((slug) => {
                  const p = productBySlug(slug)
                  return (
                    p && (
                      <a key={slug} href={link(`product/${p.slug}`)} className="chip-btn">
                        {p.name}
                      </a>
                    )
                  )
                })}
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="section-split-info">
        <div className="info-card">
          <p className="eyebrow">Texture Architecture</p>
          <h2>How cosmetics feel</h2>
          <dl className="info-dl">
            {textureConcepts.map((t) => (
              <div key={t.name}>
                <dt>{t.name}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="info-card">
          <p className="eyebrow">Fragrance Vocabulary</p>
          <h2>Understanding scent notes</h2>
          <dl className="info-dl">
            {fragranceConcepts.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </section>
  )
}

/* ================================================================ JOURNAL */

export function JournalView({ slug }: { slug?: string }) {
  const [cat, setCat] = useState('')
  const story = slug ? articleBySlug(slug) : undefined

  if (story) {
    const related = story.related.map((s) => productBySlug(s)).filter(Boolean) as Product[]
    return (
      <article className="shell page article-page">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href={link('')}>Home</a>
          <span aria-hidden="true">/</span>
          <a href={link('journal')}>Journal</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{story.title}</span>
        </nav>

        <header className="article-header">
          <p className="eyebrow">
            {story.category} · {story.minutes} min read · Sample date {story.date}
          </p>
          <h1>{story.title}</h1>
          <p className="article-dek">{story.dek}</p>
        </header>

        <div className="article-hero-media">
          <Picture image={images[story.image]} sizes="(max-width: 900px) 100vw, 860px" priority />
        </div>

        <div className="article-prose">
          {story.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>
          ))}
        </div>

        <section className="article-related">
          <SectionHead eyebrow="Continue the edit" title="Related sample pieces" to="shop" label="Shop all" />
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </article>
    )
  }

  const journalCats = [...new Set(articles.map((a) => a.category))]
  const filtered = cat ? articles.filter((a) => a.category === cat) : articles

  return (
    <section className="shell page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Journal</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">The GLOSSÉ Publication</p>
        <h1>Small notes on <em>everyday beauty.</em></h1>
        <p className="page-lead">
          Six original editorial articles exploring routines, fragrance families, makeup finishes and textures — written
          for discovery, without fabricated medical claims.
        </p>
      </header>

      <div className="filter-rail">
        <button type="button" className={cat === '' ? 'is-active' : ''} onClick={() => setCat('')}>
          All ({articles.length})
        </button>
        {journalCats.map((c) => (
          <button key={c} type="button" className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="journal-home-grid">
        {filtered.map((article) => (
          <a key={article.slug} href={link(`journal/${article.slug}`)} className="journal-home-card">
            <div className="journal-home-media">
              <Picture image={images[article.image]} sizes="(max-width: 700px) 100vw, 33vw" />
            </div>
            <div className="journal-home-copy">
              <p className="eyebrow">
                {article.category} · {article.minutes} min read · {article.date}
              </p>
              <h2>{article.title}</h2>
              <p>{article.dek}</p>
              <span className="text-link">
                Read article <Icon name="arrow" className="icon icon-xs" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ================================================================ ABOUT */

export function AboutView() {
  return (
    <section className="shell page about-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About GLOSSÉ</span>
      </nav>

      <header className="shop-hero has-media">
        <div>
          <p className="eyebrow">Design #012 · Brand Story</p>
          <h1>“Your Ritual. Your <em>Radiance.</em>”</h1>
          <p className="page-lead">
            GLOSSÉ is a fictional luxury beauty, skincare, makeup, and fragrance house created for the DevEngine Landing
            Page Collection — balancing warm editorial calm with practical product discovery.
          </p>
        </div>
        <div className="shop-hero-media">
          <Picture image={images.about} sizes="(max-width: 800px) 100vw, 460px" priority />
        </div>
      </header>

      <div className="about-columns">
        <article className="info-card">
          <p className="eyebrow">Visual Language</p>
          <h2>Porcelain, Espresso &amp; Rosewood</h2>
          <p>
            Rather than relying on walls of bright pink, GLOSSÉ rests on warm porcelain, ivory cream, and deep
            espresso grounds, reserving rosewood and dusty rose as deliberate accents for colour stories and tactile
            details.
          </p>
        </article>

        <article className="info-card">
          <p className="eyebrow">Honest Demonstration</p>
          <h2>No invented claims</h2>
          <p>
            Every formula, price (formatted in BDT ৳), availability marker, rating, and checkout confirmation in GLOSSÉ
            is demonstration content. No medical claims, clinical approvals, or real orders are created.
          </p>
        </article>

        <article className="info-card">
          <p className="eyebrow">Explore the Tools</p>
          <h2>Connected Discovery</h2>
          <p>
            Try the manual Shade Finder for complexion pairing, the 6-step Beauty Finder for catalog recommendations, or
            the Routine Builder to assemble a morning or evening sequence.
          </p>
          <div className="about-links">
            <a href={link('beauty-finder')} className="text-link">
              Beauty Finder →
            </a>
            <a href={link('shade-finder')} className="text-link">
              Shade Finder →
            </a>
            <a href={link('routine-builder')} className="text-link">
              Routine Builder →
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
