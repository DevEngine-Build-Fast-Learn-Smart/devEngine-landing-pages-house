import { Picture } from '../components/ui/Picture.tsx'
import { WishlistButton } from '../components/commerce/WishlistButton.tsx'
import { images } from '../data/images.ts'
import { productById, type Product } from '../data/products.ts'
import { formatPrice } from '../lib/money.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const lead = productById('structured-tote') as Product
const edit = ['cashmere-crew', 'silk-shirt', 'ankle-boots', 'leather-belt'].map((id) => productById(id) as Product)

/**
 * Section 12 — "The VELORA Edit": a curated selection (not a sales ranking).
 * Different composition from New Arrivals: one lead piece + an indexed list.
 */
export function EditSection() {
  const { dispatch } = useStore()
  const view = (id: string) => dispatch({ type: 'quickView', id })

  return (
    <section aria-labelledby="edit-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="caps text-oxblood" data-reveal>
            Curated by the studio
          </p>
          <h2 id="edit-title" className="display-xl mt-5" data-reveal>
            The VELORA <em>Edit.</em>
          </h2>
          <p className="mt-6 max-w-sm text-muted" data-reveal>
            A curated selection of pieces we return to — chosen by the studio, not ranked by sales.
          </p>

          <figure className="group relative mt-10" data-reveal>
            <button type="button" onClick={() => view(lead.id)} className="media grade block aspect-[4/5] w-full" aria-label={`Quick view: ${lead.name}`}>
              <Picture image={images[lead.images[1] ?? lead.images[0]]} sizes="(min-width: 1024px) 38vw, 100vw" className="transition-transform duration-[1.6s] group-hover:scale-105" alt="" />
            </button>
            <WishlistButton product={lead} className="absolute top-2 right-2 bg-paper/80" />
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span>
                <span className="caps block text-muted">The lead piece</span>
                <span className="font-display mt-1 block text-2xl">{lead.name}</span>
              </span>
              <span className="price">{formatPrice(lead.price)}</span>
            </figcaption>
          </figure>
        </div>

        <ol className="border-t border-ink lg:col-span-6 lg:col-start-7 lg:self-end">
          {edit.map((p, i) => (
            <li
              key={p.id}
              className="group grid grid-cols-[auto_5rem_1fr_auto] items-center gap-3 border-b border-stone py-5 sm:grid-cols-[auto_7rem_1fr_auto] sm:gap-6"
              data-reveal
              style={cssVars({ '--reveal-delay': i })}
            >
              <span className="font-display text-xl text-muted italic">{String(i + 1).padStart(2, '0')}</span>
              <button type="button" onClick={() => view(p.id)} className="media grade aspect-[3/4] w-full" tabIndex={-1} aria-hidden="true">
                <Picture image={images[p.images[0]]} sizes="112px" alt="" className="transition-transform duration-1000 group-hover:scale-105" />
              </button>
              <div className="min-w-0">
                <h3>
                  <button type="button" onClick={() => view(p.id)} className="link-line text-left text-[1.0625rem] leading-snug">
                    {p.name}
                  </button>
                </h3>
                <p className="mt-1 text-[0.8125rem] text-muted">{p.material}</p>
                <p className="price mt-2 text-sm">{formatPrice(p.price)}</p>
              </div>
              <WishlistButton product={p} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
