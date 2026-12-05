import { ContactForm, type ContactPrefill } from '../components/ui/ContactForm.tsx'
import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { site } from '../data/site.ts'

export function ContactSection({ prefill }: { prefill: ContactPrefill | null }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-night text-ivory">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Picture image={images.contact} sizes="100vw" alt="" className="photo-grade parallax h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,24,21,0.96)_0%,rgba(23,24,21,0.82)_55%,rgba(23,24,21,0.55)_100%)]" />
      </div>

      <div className="container-wide section grid gap-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <SectionLabel index="09" tone="light">
            Private consultation
          </SectionLabel>
          <h2 id="contact-title" className="display-lg mt-8 text-balance" data-reveal>
            Let’s create something <em>that lasts.</em>
          </h2>
          <p className="lede mt-8 max-w-md text-ivory/80" data-reveal>
            Tell us about the site, the life you imagine there and the questions you have. Every enquiry is read by an
            architect.
          </p>

          <dl className="mt-12 grid gap-8 border-t border-ivory/15 pt-8 text-sm xs:grid-cols-2 lg:grid-cols-1" data-reveal>
            <div>
              <dt className="label text-bronze">Write to us</dt>
              <dd className="mt-2">
                <a href={`mailto:${site.contactEmail}`} className="link-draw inline-block py-1 break-all text-ivory">
                  {site.contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-bronze">Studio</dt>
              <dd className="mt-2 text-ivory/85">{site.location}</dd>
            </div>
            <div>
              <dt className="label text-bronze">Response</dt>
              <dd className="mt-2 text-ivory/85">{site.responseNote}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4" data-reveal>
          <ContactForm prefill={prefill} />
        </div>
      </div>
    </section>
  )
}
