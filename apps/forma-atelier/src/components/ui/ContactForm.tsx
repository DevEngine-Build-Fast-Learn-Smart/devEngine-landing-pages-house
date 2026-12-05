import { useId, useRef, useState, type FormEvent } from 'react'
import { services } from '../../data/content.ts'
import { site } from '../../data/site.ts'
import { buildConsultationMailto, type ConsultationRequest } from '../../lib/mailto.ts'
import { ArrowRight } from './Icons.tsx'

export interface ContactPrefill {
  service?: string
  message?: string
  /** Changes on every prefill request so repeat selections still apply. */
  nonce: number
}

type Errors = Partial<Record<keyof ConsultationRequest, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const serviceOptions = [...services.map((s) => s.title), 'Something else']
const timelineOptions = ['Exploring ideas', 'Within 6 months', '6–12 months', 'More than a year']

const empty: ConsultationRequest = { name: '', email: '', service: '', location: '', timeline: '', message: '' }

function validate(values: ConsultationRequest): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please tell us your name.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Please enter a valid email address, like name@example.com.'
  if (!values.service) errors.service = 'Please choose the kind of project.'
  if (values.message.trim().length < 20) errors.message = 'A few sentences help us prepare — at least 20 characters.'
  return errors
}

/**
 * Consultation form with inline validation. On submit it opens the visitor's
 * email app via mailto: — it never pretends a message was sent from the page.
 * To use a form service instead, replace `handleSubmit` (see the app README).
 */
export function ContactForm({ prefill }: { prefill: ContactPrefill | null }) {
  const id = useId()
  const [values, setValues] = useState<ConsultationRequest>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'opened'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)

  // Apply a new prefill (from a service card or project dialog) without discarding what was typed.
  // Adjusting state during render is React's recommended pattern for deriving state from props.
  const [appliedNonce, setAppliedNonce] = useState<number | null>(null)
  if (prefill && prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce)
    setValues((current) => ({
      ...current,
      service: prefill.service ?? current.service,
      message: current.message.trim() ? current.message : (prefill.message ?? current.message),
    }))
  }

  const update = (field: keyof ConsultationRequest, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (submitted) setErrors(validate(next))
    setStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      summaryRef.current?.focus()
      return
    }
    window.location.href = buildConsultationMailto(site.contactEmail, values)
    setStatus('opened')
  }

  const fieldId = (name: string) => `${id}-${name}`
  const describedBy = (name: keyof ConsultationRequest, hint?: boolean) =>
    [errors[name] && `${fieldId(name)}-error`, hint && `${fieldId(name)}-hint`].filter(Boolean).join(' ') || undefined

  const errorList = Object.entries(errors) as [keyof ConsultationRequest, string][]

  return (
    <form noValidate onSubmit={handleSubmit} aria-describedby={`${id}-note`} className="grid gap-8">
      <div ref={summaryRef} tabIndex={-1} aria-live="assertive">
        {submitted && errorList.length > 0 && (
          <div className="border border-[#e3a48a]/60 p-4 text-sm">
            <p className="font-semibold">Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`}:</p>
            <ul className="mt-2 list-disc pl-5 text-[#f0b9a2]">
              {errorList.map(([name, message]) => (
                <li key={name}>
                  <a href={`#${fieldId(name)}`} className="underline underline-offset-2">
                    {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={fieldId('name')} className="field-label">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('name')}
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className="field-control"
          />
          {errors.name && <p id={`${fieldId('name')}-error`} className="field-error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor={fieldId('email')} className="field-label">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className="field-control"
          />
          {errors.email && <p id={`${fieldId('email')}-error`} className="field-error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor={fieldId('service')} className="field-label">
            Project type <span aria-hidden="true">*</span>
          </label>
          <select
            id={fieldId('service')}
            name="service"
            required
            value={values.service}
            onChange={(e) => update('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy('service')}
            className="field-control"
          >
            <option value="">Select…</option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.service && <p id={`${fieldId('service')}-error`} className="field-error">{errors.service}</p>}
        </div>

        <div className="field">
          <label htmlFor={fieldId('timeline')} className="field-label">
            Timeline
          </label>
          <select
            id={fieldId('timeline')}
            name="timeline"
            value={values.timeline}
            onChange={(e) => update('timeline', e.target.value)}
            className="field-control"
          >
            <option value="">Optional</option>
            {timelineOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="field sm:col-span-2">
          <label htmlFor={fieldId('location')} className="field-label">
            Project location
          </label>
          <input
            id={fieldId('location')}
            name="location"
            autoComplete="off"
            placeholder="Optional — city, region or country"
            value={values.location}
            onChange={(e) => update('location', e.target.value)}
            className="field-control"
          />
        </div>

        <div className="field sm:col-span-2">
          <label htmlFor={fieldId('message')} className="field-label">
            About your project <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={fieldId('message')}
            name="message"
            required
            rows={4}
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy('message')}
            className="field-control"
          />
          {errors.message && <p id={`${fieldId('message')}-error`} className="field-error">{errors.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-solid-light self-start">
          Request a consultation <ArrowRight className="btn-arrow" />
        </button>
        <p id={`${id}-note`} className="max-w-xs text-[0.8125rem] text-mist">
          Opens your email app with your message ready to review and send. Nothing is sent from this page.
        </p>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 text-sm text-ivory/90">
        {status === 'opened' && (
          <>
            Your email app should now be open with the message prepared. If nothing happened, write to{' '}
            <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-2">
              {site.contactEmail}
            </a>
            .
          </>
        )}
      </p>
    </form>
  )
}
