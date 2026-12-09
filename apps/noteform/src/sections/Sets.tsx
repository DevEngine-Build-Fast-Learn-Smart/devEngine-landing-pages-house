import type { CSSProperties } from 'react'
import { Picture } from '../components/Picture.tsx'
import { formatBDT, productById, setPrice, sets } from '../data/catalog.ts'
import { principles } from '../data/content.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'
import { useAddSet } from '../lib/useAddSet.ts'

export function Sets() {
  const { open } = useShop()
  const addSet = useAddSet()
  return (
    <section id="sets" className="section" aria-labelledby="sets-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow"><span className="mono">04</span> Curated sets</p>
          <h2 id="sets-title" className="display-2">Three ways <em>to begin.</em></h2>
        </div>
        <ul className="sets">
          {sets.map((set, i) => (
            <li key={set.id} className="set" data-reveal style={{ '--i': i } as CSSProperties}>
              <div className="set__media">
                <Picture image={images[set.image]} sizes="(min-width: 1024px) 30vw, 92vw" decorative />
              </div>
              <div className="set__body">
                <h3 className="set__name">{set.name}</h3>
                <p className="set__line">{set.line}</p>
                <ul className="set__items" aria-label={`Included in ${set.name}`}>
                  {set.items.map((id) => {
                    const p = productById(id)
                    return p ? <li key={id}>{p.name}</li> : null
                  })}
                </ul>
                <p className="set__price">
                  <span className="mono">{formatBDT(setPrice(set))}</span>
                  <span className="set__note">Combined sample price of {set.items.length} items</span>
                </p>
                <div className="set__actions">
                  <button type="button" className="btn btn--line btn--sm" onClick={() => open({ type: 'set', id: set.id })}>
                    View set
                  </button>
                  <button type="button" className="btn btn--ink btn--sm" onClick={() => addSet(set.id)}>
                    Add set to bag
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div id="about" className="principles" aria-labelledby="principles-title">
          <h3 id="principles-title" className="sr-only">Our principles</h3>
          {principles.map((p, i) => (
            <div key={p.title} className="principle" data-reveal style={{ '--i': i } as CSSProperties}>
              <span className="mono">0{i + 1}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
