import { Picture } from '../components/ui/Picture.tsx'
import { categoryTiles } from '../data/collections.ts'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/** Varying proportions per tile so the grid reads as an editorial spread. */
const tileLayout = [
  'col-span-2 aspect-[4/5] md:col-span-6 md:row-span-2 md:aspect-auto',
  'aspect-[3/4] md:col-span-3 md:aspect-auto',
  'aspect-[3/4] md:col-span-3 md:aspect-auto',
  'aspect-[3/4] md:col-span-2 md:aspect-auto',
  'aspect-[3/4] md:col-span-2 md:aspect-auto',
  'col-span-2 aspect-[16/10] md:col-span-2 md:aspect-auto',
]

export function CategorySection() {
  const { showCategory } = useStore()
  return (
    <section aria-labelledby="categories-title" className="section bg-ivory">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="categories-title" className="display-lg" data-reveal>
            Shop by category
          </h2>
          <p className="caps text-muted" data-reveal>
            Six ways into the collection
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 md:grid-cols-12 md:grid-rows-[repeat(2,clamp(16rem,26vw,28rem))]">
          {categoryTiles.map((tile, i) => (
            <li key={tile.id} className={`${tileLayout[i]}`} data-reveal style={cssVars({ '--reveal-delay': i % 3 })}>
              <button type="button" onClick={() => showCategory(tile.id)} className="group relative block size-full overflow-hidden text-left">
                <span className="media grade absolute inset-0">
                  <Picture image={images[tile.image]} sizes={i === 0 ? '(min-width: 768px) 48vw, 100vw' : '(min-width: 768px) 24vw, 50vw'} className="transition-transform duration-[1.6s] ease-[var(--ease-couture)] group-hover:scale-105" alt="" />
                </span>
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(25,24,22,0.65))]" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 p-4 text-paper sm:p-6">
                  <span className="font-display block text-[clamp(1.25rem,1rem+1.2vw,2.25rem)] leading-tight">{tile.title}</span>
                  <span className={`caps hidden text-paper/80 sm:block ${i >= 3 ? 'md:hidden' : ''}`}>{tile.note}</span>
                  <span className="caps link-line mt-1.5 pb-0.5">Discover</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
