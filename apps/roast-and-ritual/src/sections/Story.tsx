import type { CSSProperties } from 'react'
import { Picture } from '../components/Picture.tsx'
import { principles } from '../data/content.ts'
import { images } from '../data/images.ts'

export function Story() {
  return (
    <section id="story" className="section section--oat" aria-labelledby="story-title">
      <div className="shell story">
        <div className="story__media" data-reveal>
          <Picture image={images.story} sizes="(min-width: 1024px) 34vw, 70vw" className="story__img story__img--main" />
          <Picture image={images.storyLatte} sizes="(min-width: 1024px) 18vw, 40vw" className="story__img story__img--inset" decorative />
        </div>
        <div className="story__body">
          <div data-reveal>
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="display-2">
              Good coffee is a feeling.
            </h2>
            <p className="section-lede mt-6">
              It is the warmth of the cup before the first sip, the quiet minute while the kettle comes up to heat, the
              smell that fills the kitchen. ROAST &amp; RITUAL exists to make that minute a little better, every day,
              without fuss.
            </p>
          </div>
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={{ '--i': i } as CSSProperties}>
                <span className="principles__num mono" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="principles__title">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
