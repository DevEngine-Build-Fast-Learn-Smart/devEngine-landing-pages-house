import { useState } from 'react'
import { DeviceArt } from '../components/DeviceArt.tsx'
import { Icon, type IconName } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { categories, categorySlug, money, productById, products, type Category, type Product } from '../data/catalog.ts'
import { budgets, faq, lifestyles, promises, type BudgetId } from '../data/content.ts'
import { images } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

const byCategory = (name: Category) => products.filter((p) => p.category === name)
const SEE_ALL = (
  <a className="text-link" href={link('shop')}>
    See all products <Icon name="arrow" className="icon icon-sm" />
  </a>
)

export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductRow id="trending" kicker="Discover now" title="Trending technology" intro="A considered starting point for the VOLTÉ collection." list={products.filter((p) => p.featured).slice(0, 4)} />
      <Campaign />
      <Lifestyle />
      <Finder />
      <ComparePromo />
      <ProductRow id="new" kicker="New in the catalogue" title="New arrivals" intro="The latest additions to the VOLTÉ concept range." list={products.filter((p) => p.newest).slice(0, 4)} />
      <Promises />
      <Newsletter />
      <Faq />
    </>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Picture image={images.devices} className="hero-media" priority sizes="100vw" />
      <div className="hero-copy shell">
        <p className="kicker kicker-lime">VOLTÉ — Consumer technology</p>
        <h1 id="hero-title" className="display-xl">
          <span className="hero-line">Technology,</span>
          <span className="hero-line">
            <em>beautifully</em>
          </span>
          <span className="hero-line">connected.</span>
        </h1>
        <p className="hero-lead">Thoughtfully selected devices, everyday essentials and the next generation of technology, all in one place.</p>
        <div className="button-row">
          <a className="btn btn-blue" href={link('shop')}>
            Explore the collection <Icon name="arrow" className="icon icon-sm" />
          </a>
          <a className="btn btn-light" href="#new">
            Discover what’s new
          </a>
        </div>
        <dl className="hero-facts">
          <div>
            <dt>Products</dt>
            <dd>{products.length}</dd>
          </div>
          <div>
            <dt>Categories</dt>
            <dd>{categories.length}</dd>
          </div>
          <div>
            <dt>Compare</dt>
            <dd>Up to 3</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="section shell" aria-labelledby="categories-title" data-reveal>
      <SectionHead id="categories-title" kicker="Shop by category" title="A better way into technology." intro="Six focused collections, each small enough to understand at a glance." />
      <div className="category-grid">
        {categories.map((c) => {
          const items = byCategory(c.name)
          const from = Math.min(...items.map((p) => p.price))
          return (
            <a key={c.slug} className={`category-card tone-${c.slug}`} href={link(`category/${c.slug}`)}>
              <span className="category-icon">
                <Icon name={c.slug as IconName} />
              </span>
              <span className="category-art" aria-hidden="true">
                <DeviceArt product={items[0]} />
              </span>
              <span className="category-text">
                <span className="category-name">{c.name}</span>
                <span className="category-lead">{c.lead}</span>
                <span className="category-meta">
                  {items.length} products · from {money(from)}
                </span>
              </span>
              <span className="category-go" aria-hidden="true">
                <Icon name="arrow" className="icon icon-sm" />
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}

function ProductRow({ id, kicker, title, intro, list }: { id: string; kicker: string; title: string; intro: string; list: Product[] }) {
  return (
    <section id={id} className="section shell" aria-labelledby={`${id}-title`} data-reveal>
      <SectionHead id={`${id}-title`} kicker={kicker} title={title} intro={intro} action={SEE_ALL} />
      <div className="product-grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

function Campaign() {
  const product = productById('sonic-max')
  if (!product) return null
  return (
    <section className="campaign" aria-labelledby="campaign-title" data-reveal>
      <div className="campaign-inner shell">
        <div className="campaign-copy">
          <p className="kicker kicker-lime">SONIC MAX · Audio</p>
          <h2 id="campaign-title" className="display-lg">
            Less noise.
            <br />
            More innovation.
          </h2>
          <p>A more personal relationship with sound, designed as one composed object: adaptive noise control, spatial audio and up to 40 hours of illustrative battery life.</p>
          <div className="button-row">
            <a className="btn btn-light" href={link(`product/${product.slug}`)}>
              Meet SONIC MAX
            </a>
            <span className="campaign-price">
              From {money(product.price)}
              {product.previousPrice && <del>{money(product.previousPrice)}</del>}
            </span>
          </div>
        </div>
        <div className="campaign-stage">
          <div className="campaign-orbit" aria-hidden="true" />
          <DeviceArt product={product} color="Midnight" className="campaign-device" />
          <ul className="campaign-specs" aria-label="SONIC MAX highlights">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Lifestyle() {
  return (
    <section className="section shell" aria-labelledby="lifestyle-title" data-reveal>
      <SectionHead id="lifestyle-title" kicker="Shop by lifestyle" title="Technology shaped around what you do." />
      <div className="lifestyle-grid">
        {lifestyles.map((item, index) => (
          <a key={item.title} className={`lifestyle-card ${index === 0 ? 'is-wide' : ''}`} href={link(`category/${categorySlug(item.category)}`)}>
            <Picture image={images[item.image]} className="lifestyle-media" sizes={index === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 100vw'} decorative />
            <span className="lifestyle-text">
              <span className="lifestyle-cat">{item.category}</span>
              <span className="lifestyle-title">{item.title}</span>
              <span className="lifestyle-body">{item.text}</span>
            </span>
            <span className="lifestyle-go" aria-hidden="true">
              <Icon name="arrow" className="icon icon-sm" />
            </span>
          </a>
        ))}
      </div>
      <p className="photo-note">Editorial photography shows generic technology scenes, not VOLTÉ products.</p>
    </section>
  )
}

function Finder() {
  const [category, setCategory] = useState<Category | null>(null)
  const [budget, setBudget] = useState<BudgetId>('any')
  const range = budgets.find((b) => b.id === budget) ?? budgets[0]
  const pool = category ? byCategory(category) : []
  const inRange = pool.filter((p) => p.price >= range.min && p.price < range.max)
  const results = (inRange.length ? inRange : pool).slice().sort((a, b) => b.rating - a.rating).slice(0, 3)

  return (
    <section className="finder shell" aria-labelledby="finder-title" data-reveal>
      <div className="finder-intro">
        <p className="kicker">Guided discovery</p>
        <h2 id="finder-title" className="display-md">
          Find the right technology for you.
        </h2>
        <p>Two quick choices. Suggestions come straight from this sample catalogue, ranked by demo rating.</p>
      </div>
      <div className="finder-panel">
        <fieldset className="finder-step">
          <legend>
            <span className="step-num">1</span> What are you shopping for?
          </legend>
          <div className="finder-options">
            {categories.map((c) => (
              <button key={c.slug} type="button" className="finder-option" aria-pressed={category === c.name} onClick={() => setCategory(c.name)}>
                <Icon name={c.slug as IconName} />
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="finder-step" disabled={!category}>
          <legend>
            <span className="step-num">2</span> Your budget
          </legend>
          <div className="finder-options finder-budgets">
            {budgets.map((b) => (
              <button key={b.id} type="button" className="finder-option" aria-pressed={budget === b.id} onClick={() => setBudget(b.id)}>
                {b.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="finder-results" aria-live="polite">
          {category ? (
            <>
              <p className="finder-results-title">
                {inRange.length ? `Suggested ${category.toLowerCase()}` : `Nothing in that range. Closest ${category.toLowerCase()} picks`}
              </p>
              <ul>
                {results.map((p) => (
                  <li key={p.id}>
                    <a href={link(`product/${p.slug}`)}>
                      <DeviceArt product={p} className="finder-art" />
                      <span>
                        <span className="finder-name">{p.name}</span>
                        <span className="finder-price">{money(p.price)}</span>
                      </span>
                      <Icon name="arrow" className="icon icon-sm" />
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" className="text-link" onClick={() => { setCategory(null); setBudget('any') }}>
                Start again
              </button>
            </>
          ) : (
            <p className="finder-hint">Choose a category to see suggestions.</p>
          )}
        </div>
      </div>
    </section>
  )
}

function ComparePromo() {
  const { replaceCompare } = useShop()
  const a = productById('arc-one')
  const b = productById('arc-mini')
  if (!a || !b) return null
  const rows = ['Display', 'Storage', 'Battery', 'Weight']
  return (
    <section className="compare-promo shell" aria-labelledby="compare-promo-title" data-reveal>
      <div className="compare-promo-copy">
        <p className="kicker kicker-lime">Comparison</p>
        <h2 id="compare-promo-title" className="display-md">
          Every detail.
          <br />
          Side by side.
        </h2>
        <p>Place up to three devices together, then show only the details that differ.</p>
        <a className="btn btn-lime" href={link('compare')} onClick={() => replaceCompare([a.id, b.id])}>
          Compare ARC ONE and ARC MINI
        </a>
      </div>
      <div className="compare-preview" aria-hidden="true">
        {[a, b].map((p) => (
          <div key={p.id} className="compare-preview-col">
            <DeviceArt product={p} color={p.colors[0]} className="compare-preview-art" />
            <p className="compare-preview-name">{p.name.replace('VOLTÉ ', '')}</p>
            <p className="compare-preview-price">{money(p.price)}</p>
            <dl>
              {rows.map((key) => (
                <div key={key} className={a.specs[key] !== b.specs[key] ? 'is-diff' : ''}>
                  <dt>{key}</dt>
                  <dd>{p.specs[key]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promises() {
  return (
    <section className="promises shell" aria-label="How this demo works" data-reveal>
      {promises.map((p) => (
        <div key={p.title} className="promise">
          <Icon name={p.icon} />
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const valid = /^\S+@\S+\.\S+$/.test(email)
  return (
    <section className="newsletter" aria-labelledby="newsletter-title" data-reveal>
      <div className="newsletter-inner shell">
        <div>
          <p className="kicker">A quieter inbox</p>
          <h2 id="newsletter-title" className="display-md">
            Stay close to what’s next.
          </h2>
        </div>
        <form
          className="newsletter-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            setState(valid ? 'done' : 'error')
          }}
        >
          <label htmlFor="newsletter-email">Email address</label>
          <div className="newsletter-row">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              placeholder="you@example.com"
              aria-invalid={state === 'error'}
              aria-describedby="newsletter-message"
              onChange={(e) => {
                setEmail(e.target.value)
                if (state !== 'idle') setState('idle')
              }}
            />
            <button className="btn btn-blue" type="submit">
              Join the preview
            </button>
          </div>
          <p id="newsletter-message" className={`form-note ${state === 'error' ? 'is-error' : ''}`} role="status">
            {state === 'error' && 'Enter a valid email address, like name@example.com.'}
            {state === 'done' && 'Preview only: no subscription was created and nothing was sent.'}
            {state === 'idle' && 'Demo form. Your address is never stored or sent.'}
          </p>
        </form>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section shell faq" aria-labelledby="faq-title" data-reveal>
      <SectionHead id="faq-title" kicker="Questions, answered" title="Shop with clarity." intro="Straight answers about how this concept store works." />
      <div className="faq-list">
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Icon name="plus" className="icon icon-sm faq-icon" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
