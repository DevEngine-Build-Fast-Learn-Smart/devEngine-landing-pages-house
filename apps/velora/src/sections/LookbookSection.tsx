import { useState, type KeyboardEvent } from 'react'
import { Picture } from '../components/ui/Picture.tsx'
import { ArrowLeft, ArrowRight } from '../components/ui/Icons.tsx'
import { images, type ImageKey } from '../data/images.ts'
import { productById } from '../data/products.ts'
import { useStore } from '../state/store.tsx'

const looks: { number: string; title: string; caption: string; main: ImageKey; second: ImageKey; detail: ImageKey; product: string }[] = [
  { number: '01', title: 'Sculpted volumes', caption: 'Long wool, a softened shoulder, nothing extra.', main: 'look1a', second: 'look1b', detail: 'craftWool', product: 'sculpted-coat' },
  { number: '02', title: 'Fluid tailoring', caption: 'Precise lines that move — tailoring without stiffness.', main: 'look2b', second: 'tileRtw', detail: 'craftStitch', product: 'tailored-blazer' },
  { number: '03', title: 'Quiet evening', caption: 'A single colour, a long line, and the city after dark.', main: 'look3b', second: 'look3a', detail: 'craftLeather', product: 'draped-gown' },
]

/**
 * Section 11 — lookbook as a sequence of editorial spreads (dominant image, vertical
 * second image, material detail, statement). Arrow buttons, keyboard arrows and
 * look tabs change the spread; the incoming spread fades in.
 */
export function LookbookSection() {
  const [index, setIndex] = useState(0)
  const { dispatch } = useStore()
  const look = looks[index]
  const product = productById(look.product)
  const go = (delta: number) => setIndex((i) => (i + delta + looks.length) % looks.length)

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  return (
    <section id="lookbook" aria-labelledby="lookbook-title" aria-roledescription="carousel" className="section bg-ivory">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="caps text-muted">Lookbook · Collection 01</p>
            <h2 id="lookbook-title" className="display-xl mt-4">
              The looks
            </h2>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Lookbook navigation" onKeyDown={onKey}>
            <button type="button" className="icon-btn size-12 border border-ink/20 hover:border-ink" onClick={() => go(-1)} aria-label="Previous look">
              <ArrowLeft />
            </button>
            <div role="tablist" aria-label="Looks" className="flex">
              {looks.map((l, i) => (
                <button
                  key={l.number}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-controls="look-panel"
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`price min-h-12 min-w-11 px-2 text-sm transition-colors ${i === index ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  <span className={i === index ? 'border-b border-ink pb-1' : ''}>{l.number}</span>
                  <span className="sr-only">: {l.title}</span>
                </button>
              ))}
            </div>
            <button type="button" className="icon-btn size-12 border border-ink/20 hover:border-ink" onClick={() => go(1)} aria-label="Next look">
              <ArrowRight />
            </button>
          </div>
        </div>

        <div
          id="look-panel"
          role="tabpanel"
          aria-label={`Look ${look.number} of 03: ${look.title}`}
          key={look.number}
          className="look-swap mt-10 grid gap-3 sm:grid-cols-12 sm:gap-4 md:mt-14"
        >
          <figure className="media grade relative aspect-[4/5] sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:min-h-[36rem] lg:min-h-[44rem]">
            <Picture image={images[look.main]} sizes="(min-width: 640px) 56vw, 100vw" className="sm:absolute sm:inset-0" />
            <figcaption className="absolute top-4 left-4 bg-paper/90 px-3 py-1.5">
              <span className="caps">Look {look.number}</span>
            </figcaption>
          </figure>
          <figure className="media grade hidden aspect-[3/4] sm:col-span-3 sm:block">
            <Picture image={images[look.second]} sizes="25vw" />
          </figure>
          <figure className="media grade hidden aspect-[3/4] sm:col-span-2 sm:block">
            <Picture image={images[look.detail]} sizes="16vw" />
          </figure>
          <div className="flex flex-col justify-end gap-5 py-4 sm:col-span-5 sm:py-0 sm:pl-6">
            <p className="font-display text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none italic">{look.title}</p>
            <p className="max-w-sm text-muted">{look.caption}</p>
            {product && (
              <button type="button" className="caps link-line self-start py-2" onClick={() => dispatch({ type: 'quickView', id: product.id })}>
                Shop the look — {product.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
