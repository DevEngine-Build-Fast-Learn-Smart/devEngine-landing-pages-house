import { useId, useState } from 'react'
import { PlusIcon } from '../components/ui/Icons.tsx'
import { clientCare } from '../data/content.ts'
import { site } from '../data/site.ts'

/** Section 16 — illustrative service concepts (no real delivery, returns or warranty terms). */
export function ClientCareSection() {
  const [open, setOpen] = useState<number | null>(null)
  const id = useId()

  return (
    <section id="client-care" aria-labelledby="care-title" className="section border-t border-stone">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="caps text-muted" data-reveal>
            Client care
          </p>
          <h2 id="care-title" className="display-lg mt-5" data-reveal>
            At your service.
          </h2>
          <p className="mt-5 text-sm text-muted" data-reveal>
            Illustrative service concepts for a fictional house. This preview makes no delivery, returns or warranty
            commitments.
          </p>
          <a href={`mailto:${site.contactEmail}?subject=${encodeURIComponent('VELORA client care')}`} className="caps link-line mt-8 inline-block py-2" data-reveal>
            Contact client care
          </a>
        </div>

        <ul className="border-t border-ink md:col-span-7 md:col-start-6" data-reveal>
          {clientCare.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.title} className="border-b border-stone">
                <h3>
                  <button
                    type="button"
                    id={`${id}-h-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-p-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left"
                  >
                    <span className="font-display text-[1.35rem] leading-tight">{item.title}</span>
                    <PlusIcon size={18} className={`shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div
                  id={`${id}-p-${i}`}
                  role="region"
                  aria-labelledby={`${id}-h-${i}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-couture)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-muted">{item.body}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
