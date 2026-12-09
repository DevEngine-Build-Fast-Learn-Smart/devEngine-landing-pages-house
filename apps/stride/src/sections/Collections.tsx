import { COLLECTIONS, sneakers } from '../data/catalog.ts'
import { productImage } from '../data/images.ts'
import { useStore } from '../hooks/useStore.tsx'
import { Icon } from '../components/ui/Icon.tsx'
import { Picture } from '../components/ui/Picture.tsx'

export function Collections() {
  const { activeCollection, jumpToSection } = useStore()

  return (
    <section id="collections" data-reveal className="border-b border-light-gray bg-off-white py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="spec-label text-orange-ink">Four Curated Rotations</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3.2vw,2.45rem)] font-extrabold tracking-[-0.03em] text-stride-black">
              Shop by collection
            </h2>
          </div>
          <p className="max-w-md text-[0.88rem] text-warm-gray">
            Select a footwear line below to filter all models directly on this page.
          </p>
        </div>

        <div data-stagger className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => {
            const count = sneakers.filter((s) => s.collection === col.slug).length
            const selected = activeCollection === col.slug
            return (
              <button
                key={col.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => jumpToSection('featured-grid', col.slug, false)}
                className={`stride-card group flex flex-col rounded-[22px] border p-2.5 text-left ${
                  selected
                    ? 'border-stride-black bg-stride-black text-pure-white shadow-[0_24px_48px_-18px_rgba(17,17,17,0.3)]'
                    : 'border-stride-black/10 bg-pure-white text-stride-black shadow-[0_2px_12px_rgba(17,17,17,0.03)] hover:border-stride-black hover:shadow-[0_24px_48px_-18px_rgba(17,17,17,0.16)]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[15px] bg-pale-cream">
                  <Picture
                    image={productImage(col.imageSlug, col.imageAlt)}
                    sizes="(max-width: 768px) 92vw, 340px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 rounded-md px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold ${
                      selected ? 'bg-electric-orange text-stride-black' : 'bg-pure-white/95 text-stride-black'
                    }`}
                  >
                    {count} {count === 1 ? 'pair' : 'pairs'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pb-1.5 pt-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[1.15rem] font-extrabold">{col.name}</h3>
                      <Icon.ArrowRight
                        size={15}
                        className={`transition-transform group-hover:translate-x-0.5 ${
                          selected ? 'text-electric-orange' : 'text-warm-gray'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-1 text-[0.8rem] leading-snug ${
                        selected ? 'text-muted-sand' : 'text-warm-gray'
                      }`}
                    >
                      {col.tagline}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
