import { useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { brewMethods, formatBDT, fromPrice, productById } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

export function Brew() {
  const { shop, open } = useShop()
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const method = brewMethods[active]

  const onKey = (event: KeyboardEvent) => {
    const last = brewMethods.length - 1
    const next =
      event.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : event.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="brewing" className="section section--dark" aria-labelledby="brew-title">
      <div className="shell">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">Brew your way</p>
            <h2 id="brew-title" className="display-2">
              Your brew. Your moment.
            </h2>
          </div>
          <p className="section-lede">
            Four ways to make the same coffee taste completely different. Choose a method to see the roast, grind and
            coffee we would reach for.
          </p>
        </div>

        <div role="tablist" aria-label="Brewing methods" className="brew-tabs" onKeyDown={onKey}>
          {brewMethods.map((m, i) => (
            <button
              key={m.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${m.id}`}
              tabIndex={i === active ? 0 : -1}
              className="brew-tab"
              onClick={() => setActive(i)}
            >
              <span className="mono">0{i + 1}</span>
              {m.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${method.id}`} aria-labelledby={`tab-${method.id}`} className="brew-panel" key={method.id}>
          <div className="brew-panel__media">
            <Picture image={images[method.image]} sizes="(min-width: 1024px) 40vw, 92vw" />
          </div>
          <div className="brew-panel__body">
            <h3 className="display-3">{method.name}</h3>
            <p className="brew-panel__line">{method.line}</p>
            <p className="brew-panel__text">{method.description}</p>
            <dl className="brew-guide">
              <div>
                <dt>Roast</dt>
                <dd>{method.roast}</dd>
              </div>
              <div>
                <dt>Grind</dt>
                <dd>{method.grind}</dd>
              </div>
              <div>
                <dt>Ratio</dt>
                <dd>{method.ratio}</dd>
              </div>
            </dl>
            <h4 className="brew-panel__sub">Suggested for {method.name.toLowerCase()}</h4>
            <ul className="brew-picks">
              {method.products.map((id) => {
                const product = productById(id)
                if (!product) return null
                return (
                  <li key={id}>
                    <button type="button" className="brew-pick" onClick={() => open({ type: 'quick', id })}>
                      <Picture image={images[product.images[0]]} sizes="56px" className="brew-pick__img" decorative />
                      <span className="brew-pick__name">{product.name}</span>
                      <span className="brew-pick__meta">
                        {product.roast ?? product.format} · from {formatBDT(fromPrice(product))}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <button type="button" className="btn btn--gold mt-8" onClick={() => shop('all', method.id)}>
              Explore {method.name.toLowerCase()} picks
              <Icon name="arrow" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
