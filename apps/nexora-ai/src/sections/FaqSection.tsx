import { useId, useState } from 'react'
import { PlusIcon } from '../components/ui/Icons.tsx'
import { SectionHeader } from '../components/ui/SectionHeader.tsx'
import { faqs } from '../data/content.ts'
import { mailtoLink } from '../data/site.ts'

/** Accordion: native buttons with aria-expanded/controls; animated height via grid rows. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()

  return (
    <section id="resources" aria-labelledby="faq-title" className="section border-t border-line">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)]">
            <SectionHeader id="faq-title" index="10" label="Resources · FAQ" title="Questions, answered." />
            <p className="mt-6 text-fg-2" data-reveal>
              Something else on your mind?{' '}
              <a href={mailtoLink('NEXORA AI — question')} className="inline-block py-1.5 text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
                Ask the team
              </a>
              .
            </p>
          </div>
        </div>

        <ul className="lg:col-span-8" data-reveal>
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <li key={faq.q} className="border-b border-line first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium transition-colors hover:text-lime sm:text-xl"
                  >
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ${
                        isOpen ? 'rotate-45 border-lime bg-lime text-lime-ink' : 'border-line-strong text-fg-2 group-hover:border-lime/60'
                      }`}
                    >
                      <PlusIcon size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${i}`}
                  role="region"
                  aria-labelledby={`${id}-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-fg-2">{faq.a}</p>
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
