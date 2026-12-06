import { useState } from 'react'
import { developments } from '../data/developments.ts'
import { formatPrice, properties, propertyById } from '../data/properties.ts'
import { CloseIcon } from '../components/ui/Icons.tsx'
import { InquiryForm, type FieldDef, type Values } from '../components/ui/InquiryForm.tsx'
import { isoDate } from '../lib/format.ts'
import { Modal } from '../components/ui/Modal.tsx'
import { useStore, type Inquiry, type InquiryKind } from '../state/store.tsx'

const contact: FieldDef[] = [
  { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@example.com' },
]

const residences = properties.filter((p) => p.listingType !== 'development').map((p) => ({ value: p.id, label: `${p.name} — ${formatPrice(p)}` }))

function viewingFields(): FieldDef[] {
  const today = new Date()
  const max = new Date()
  max.setFullYear(max.getFullYear() + 1)
  return [
    { name: 'property', label: 'Residence', type: 'select', required: true, options: residences, full: true },
    { name: 'date', label: 'Preferred date', type: 'date', required: true, min: isoDate(today), max: isoDate(max), hint: 'Any day within the next 12 months.' },
    {
      name: 'time',
      label: 'Time window',
      type: 'select',
      required: true,
      options: [
        { value: 'morning', label: 'Morning (9:00–12:00)' },
        { value: 'midday', label: 'Midday (12:00–14:00)' },
        { value: 'afternoon', label: 'Afternoon (14:00–17:00)' },
        { value: 'evening', label: 'Early evening (17:00–19:00)' },
      ],
    },
    ...contact,
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Anything we should know before the viewing?' },
  ]
}

const propertyFields: FieldDef[] = [
  { name: 'property', label: 'Residence', type: 'select', options: [{ value: 'general', label: 'No specific residence — general inquiry' }, ...properties.map((p) => ({ value: p.id, label: p.name }))], required: true, full: true },
  {
    name: 'topic',
    label: 'Topic',
    type: 'select',
    required: true,
    full: true,
    options: [
      { value: 'details', label: 'Residence details' },
      { value: 'plans', label: 'Floor plans and layout' },
      { value: 'neighbourhood', label: 'Neighbourhood and setting' },
      { value: 'preferences', label: 'Discussing my preferences privately' },
      { value: 'other', label: 'Something else' },
    ],
  },
  ...contact,
  { name: 'message', label: 'Message', type: 'textarea', required: true, minLength: 10, placeholder: 'How can we help?' },
]

const units = developments.flatMap((d) => d.units.map((u) => ({ ...u, id: `${d.id}:${u.id}`, label: `${d.name} — ${u.label}` })))

function developmentFields(): FieldDef[] {
  return [
    { name: 'development', label: 'Development', type: 'select', required: true, options: developments.map((d) => ({ value: d.propertyId, label: d.name })), full: true },
    { name: 'unit', label: 'Unit preference', type: 'select', required: true, options: [...units.map((u) => ({ value: u.id, label: `${u.label} · ≈ ${u.area} m²` })), { value: 'undecided', label: 'Not sure yet' }] },
    {
      name: 'interest',
      label: 'Interest',
      type: 'select',
      required: true,
      options: [
        { value: 'home', label: 'A home for myself' },
        { value: 'second', label: 'A second residence' },
        { value: 'learn', label: 'Learning about the concept' },
      ],
    },
    ...contact,
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Questions about the concept, layouts or shared spaces?' },
  ]
}

const TITLES: Record<InquiryKind, { title: string; intro: string; submit: string }> = {
  viewing: { title: 'Request a private viewing', intro: 'Choose a residence, a preferred date and a time window.', submit: 'Preview viewing request' },
  property: { title: 'Private inquiry', intro: 'Ask about a residence, or tell us what you are looking for.', submit: 'Preview inquiry' },
  development: { title: 'Development inquiry', intro: 'Tell us which development and configuration interest you.', submit: 'Preview development inquiry' },
}

function Body({ inquiry, formKey }: { inquiry: Inquiry; formKey: number }) {
  const { dispatch } = useStore()
  const close = () => dispatch({ type: 'inquiry', inquiry: null })
  const t = TITLES[inquiry.kind]
  const p = inquiry.propertyId ? propertyById[inquiry.propertyId] : null
  const fields = inquiry.kind === 'viewing' ? viewingFields() : inquiry.kind === 'development' ? developmentFields() : propertyFields
  const initial: Values =
    inquiry.kind === 'development'
      ? { development: inquiry.propertyId ?? '' }
      : inquiry.kind === 'property'
        ? { property: inquiry.propertyId ?? 'general' }
        : { property: inquiry.propertyId ?? '' }
  return (
    <div className="dialog-card w-full max-w-2xl border border-line bg-ivory">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <div className="min-w-0">
          <p className="demo-note">Demonstration · nothing is sent</p>
          <h2 id="inquiry-title" className="display d-md mt-2">
            {t.title}
          </h2>
          <p className="muted mt-1 text-[0.9375rem]">{p ? `${p.name} · ${p.ref}` : t.intro}</p>
        </div>
        <button type="button" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ink/5" aria-label="Close inquiry">
          <CloseIcon size={20} />
        </button>
      </div>
      <div className="px-5 py-6 sm:px-7">
        <InquiryForm key={formKey} id={`inq-${inquiry.kind}`} fields={fields} initial={initial} submitLabel={t.submit} onDone={close} />
      </div>
    </div>
  )
}

export function InquiryDialog() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState(state.inquiry)
  if (state.inquiry && state.inquiry !== last) setLast(state.inquiry)
  const inquiry = state.inquiry ?? last
  return (
    <Modal open={state.inquiry !== null} onClose={() => dispatch({ type: 'inquiry', inquiry: null })} labelledBy="inquiry-title" className="is-scroll">
      <div className="dialog-center">{inquiry && <Body inquiry={inquiry} formKey={state.inquiryKey} />}</div>
    </Modal>
  )
}
