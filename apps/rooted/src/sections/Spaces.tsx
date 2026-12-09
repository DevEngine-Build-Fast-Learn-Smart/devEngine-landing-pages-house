import type { CSSProperties } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { productById, type Light } from '../data/catalog.ts'
import { images, type ImageKey } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

/** Each idea is tied to a light level, and only lists plants whose SOURCED light data includes it. */
const ideas: Array<{ id: string; title: string; image: ImageKey; light: Light; body: string; picks: string[] }> = [
  {
    id: 'living',
    title: 'Living Spaces',
    image: 'spaceLiving',
    light: 'Bright indirect light',
    body: 'Near a bright window but out of the harshest sun: room for an upright snake plant beside the sofa and pothos trailing from a shelf.',
    picks: ['snake-plant', 'golden-pothos', 'stoneform'],
  },
  {
    id: 'work',
    title: 'Workspaces',
    image: 'spaceWork',
    light: 'Medium indirect light',
    body: 'A desk a few steps from the window. Compact foliage keeps the surface clear, and a slim can makes watering rounds easy.',
    picks: ['spider-plant', 'golden-pothos', 'pour'],
  },
  {
    id: 'quiet',
    title: 'Quiet Corners',
    image: 'spaceQuiet',
    light: 'Low indirect light',
    body: 'Softer light, a chair and a lamp. Choose the plants our sources list for lower light, and let the planter do the styling.',
    picks: ['snake-plant', 'spider-plant', 'terra'],
  },
]

export function Spaces() {
  const { open } = useShop()
  return (
    <section id="spaces" className="section section--forest" aria-labelledby="spaces-title">
      <div className="shell">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light"><span className="num">03</span> Plants in beautiful spaces</p>
            <h2 id="spaces-title" className="display-2">Let nature <em>find its place.</em></h2>
          </div>
          <p className="section-lede">
            From quiet corners to bright living spaces, discover a greener way to make your surroundings feel like home.
          </p>
        </div>
        <ul className="spaces">
          {ideas.map((idea, i) => (
            <li key={idea.id} className="space" data-reveal style={{ '--i': i } as CSSProperties}>
              <figure className="space__media reveal-grow">
                <Picture image={images[idea.image]} sizes="(min-width: 1024px) 30vw, (min-width: 700px) 46vw, 92vw" />
                <figcaption className="space__light"><Icon name="sun" className="size-4" /> {idea.light}</figcaption>
              </figure>
              <h3 className="space__title">{idea.title}</h3>
              <p className="space__body">{idea.body}</p>
              <ul className="space__picks" aria-label={`Products for ${idea.title}`}>
                {idea.picks.map((id) => {
                  const p = productById(id)
                  if (!p) return null
                  return (
                    <li key={id}>
                      <button type="button" className="pick" onClick={() => open({ type: 'quick', id })}>
                        <Picture image={images[p.images[0]]} sizes="56px" className="pick__img" decorative />
                        <span>
                          <span className="pick__name">{p.name}</span>
                          <span className="pick__meta">{p.botanical ?? p.type}</span>
                        </span>
                        <Icon name="arrow" className="size-4 pick__arrow" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>
        <p className="spaces__note" data-reveal>
          Placement ideas are matched to sourced light data. Every home differs — check the light where the plant will actually live.
        </p>
      </div>
    </section>
  )
}
