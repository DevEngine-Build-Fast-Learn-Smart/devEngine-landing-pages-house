import { useState, type FormEvent } from 'react'
import { site } from '../data/site.ts'
import { cssVars } from '../lib/style.ts'

const NEEDS = ['Brand identity', 'Digital experience', 'Art direction', 'Motion', 'Not sure yet']
const TIMELINES = ['Not sure yet', 'Within 3 months', '3–6 months', '6 months or more']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()
  if (!name) errors.name = 'Please tell us your name.'
  if (!email) errors.email = 'Please add an email address so we can reply.'
  else if (!EMAIL.test(email)) errors.email = 'That email address doesn’t look complete.'
  if (message.length < 20) errors.message = 'A sentence or two about the project helps — at least 20 characters.'
  return errors
}

export function Inquiry() {
  const [errors, setErrors] = useState<Errors>({})
  const [mailto, setMailto] = useState<string | null>(null)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    const first = (Object.keys(found) as Field[])[0]
    if (first) {
      setMailto(null)
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const needs = data.getAll('needs').map(String)
    const org = String(data.get('organisation') ?? '').trim()
    const name = String(data.get('name')).trim()
    const details = [
      `Name: ${name}`,
      `Email: ${String(data.get('email')).trim()}`,
      org ? `Organisation: ${org}` : null,
      needs.length > 0 ? `Interested in: ${needs.join(', ')}` : null,
      `Timeline: ${String(data.get('timeline'))}`,
    ].filter(Boolean)
    const body = `${details.join('\n')}\n\n${String(data.get('message')).trim()}`
    const subject = `Project inquiry — ${org || name}`
    const href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setMailto(href)
    window.location.href = href
  }

  const describe = (field: Field, hint?: string) => [hint, errors[field] ? `${field}-error` : null].filter(Boolean).join(' ') || undefined

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-ink text-paper">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="label text-dim" data-reveal>
            (09) Inquiry
          </p>
          <h2 id="contact-title" className="display-lg mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Have something worth making <span className="serif text-[1.08em] text-cobalt-soft">unmistakable?</span>
          </h2>
          <p className="mt-6 max-w-md text-dim" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Tell us about the idea, the ambition and the timing. We read every message and reply personally.
          </p>
          <div className="mt-10 border-t border-white/15 pt-5">
            <p className="label text-dim">Write directly</p>
            <a href={`mailto:${site.contactEmail}`} className="link mt-2 inline-block text-xl break-all md:text-2xl">
              {site.contactEmail}
            </a>
            <p className="mono mt-4 max-w-sm text-dim">
              Design preview: this is a placeholder address on the reserved .example domain. Replace it before publishing.
            </p>
          </div>
        </div>

        <form noValidate onSubmit={onSubmit} className="grid gap-8 lg:col-span-7" aria-describedby="form-note">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="f-name" className="label text-dim">
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="f-name"
                name="name"
                autoComplete="name"
                required
                className="field"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describe('name')}
              />
              {errors.name && (
                <p id="name-error" className="mono mt-2 text-[#ff9b85]">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="f-email" className="label text-dim">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                className="field"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describe('email')}
              />
              {errors.email && (
                <p id="email-error" className="mono mt-2 text-[#ff9b85]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="f-org" className="label text-dim">
                Organisation <span className="normal-case">(optional)</span>
              </label>
              <input id="f-org" name="organisation" autoComplete="organization" className="field" />
            </div>
            <div>
              <label htmlFor="f-timeline" className="label text-dim">
                Timeline
              </label>
              <select id="f-timeline" name="timeline" className="field [&>option]:text-ink" defaultValue={TIMELINES[0]}>
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="label text-dim">What do you need?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <label
                  key={n}
                  className="chip chip-dark cursor-pointer has-checked:bg-paper has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt-soft"
                >
                  <input type="checkbox" name="needs" value={n} className="sr-only" />
                  <span aria-hidden="true" className="inline-block size-2 border border-current" />
                  {n}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="f-message" className="label text-dim">
              About the project <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="f-message"
              name="message"
              rows={5}
              required
              className="field resize-y"
              placeholder="What are you making, and what should it feel like?"
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={describe('message')}
            />
            {errors.message && (
              <p id="message-error" className="mono mt-2 text-[#ff9b85]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p id="form-note" className="mono max-w-sm text-dim">
              <span aria-hidden="true">* </span>Required. Sending opens your own email app with the message drafted — nothing is sent from
              this page.
            </p>
            <button type="submit" className="btn btn-cobalt shrink-0" data-cursor="Send">
              Prepare email <span aria-hidden="true" className="arrow">→</span>
            </button>
          </div>

          <div role="status" aria-live="polite">
            {mailto && (
              <div className="border border-cobalt-soft p-5">
                <p className="font-medium">Your email app should now open with this inquiry drafted to {site.contactEmail}.</p>
                <p className="mono mt-2 text-dim">
                  Nothing has been sent yet. If no window appeared,{' '}
                  <a href={mailto} className="link text-paper">
                    open the draft again
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
