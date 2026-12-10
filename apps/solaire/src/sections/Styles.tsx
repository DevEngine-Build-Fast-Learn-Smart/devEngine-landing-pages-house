import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { countIn, styles } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

/** Six silhouettes as a strip of tall slices; the focused or hovered slice widens. Selecting one filters the collection. */
export function Styles() {
  const { shop, filter } = useShop()
  return (
    <section id="styles" className="section styles" aria-labelledby="styles-title">
      <div className="shell styles__head" data-reveal>
        <p className="eyebrow"><span className="num">01</span> Shop by style</p>
        <h2 id="styles-title" className="display-2">Six silhouettes, <em>one point of view.</em></h2>
      </div>
      <ul className="shell styles__strip" data-reveal>
        {styles.map((s, i) => (
          <li key={s.id} className="slice">
            <button
              type="button"
              className="slice__btn"
              aria-pressed={filter === s.id}
              aria-label={`${s.name}: ${s.blurb} Show ${countIn(s.id)} ${s.name.toLowerCase()} frames`}
              onClick={() => shop(s.id)}
            >
              <Picture image={images[s.image]} sizes="(min-width: 1024px) 34vw, 70vw" className="slice__img" decorative />
              <span className="slice__shade" aria-hidden="true" />
              <span className="slice__num num" aria-hidden="true">0{i + 1}</span>
              <span className="slice__text" aria-hidden="true">
                <span className="slice__name">{s.label}</span>
                <span className="slice__blurb">{s.blurb}</span>
                <span className="slice__cta">
                  {countIn(s.id)} frames <Icon name="arrow" className="size-3.5" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
