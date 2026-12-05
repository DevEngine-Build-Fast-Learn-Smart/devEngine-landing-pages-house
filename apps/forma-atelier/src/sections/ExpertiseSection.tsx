import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { ServiceCard } from '../components/ui/ServiceCard.tsx'
import { services } from '../data/content.ts'
import { scrollToSection } from '../lib/scroll.ts'
import type { EnquiryPrefill } from './SelectedProjects.tsx'

export function ExpertiseSection({ onEnquire }: { onEnquire: (prefill: EnquiryPrefill) => void }) {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section bg-cream">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="05">Expertise</SectionLabel>
            <h2 id="expertise-title" className="display-lg mt-8 text-balance" data-reveal>
              One studio, <em>four scales</em> of attention.
            </h2>
          </div>
          <p className="text-olive lg:col-span-4 lg:col-start-9" data-reveal>
            From the masterplan to the door handle, each discipline is led by the same idea — so the landscape, the
            house and its interiors are never designed in isolation.
          </p>
        </div>

        <div className="mt-16 grid gap-px border hairline bg-ink/12 sm:mt-24 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              index={index}
              title={service.title}
              body={service.body}
              scope={service.scope}
              cta={service.cta}
              icon={service.icon}
              onEnquire={() => {
                onEnquire({ service: service.title })
                scrollToSection('contact')
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
