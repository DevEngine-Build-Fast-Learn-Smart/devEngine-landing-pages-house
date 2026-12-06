import { useEffect, useState, type FormEvent } from 'react'
import { accountById } from '../../data/accounts.ts'
import { recipients, transferSpeeds } from '../../data/content.ts'
import { money } from '../../lib/finance.ts'
import { useStore } from '../../state/store.tsx'
import { CheckIcon, CloseIcon, InfoIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'

const MAX_DEMO = 10000

type Step = 'details' | 'review' | 'done'

/**
 * Simulated money movement: details → review (fees itemised, explicit demo warning) →
 * "Demo Complete". Nothing is ever sent; no payment system is connected.
 */
export function TransferFlow({ idPrefix, onClose }: { idPrefix: string; onClose?: () => void }) {
  const available = accountById('everyday').balance
  const [step, setStep] = useState<Step>('details')
  const [recipient, setRecipient] = useState<string>(recipients[0].id)
  const [amount, setAmount] = useState('')
  const [speed, setSpeed] = useState<(typeof transferSpeeds)[number]['id']>('standard')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const value = Number(amount)
  const fee = transferSpeeds.find((s) => s.id === speed)!.fee
  const total = (Number.isFinite(value) ? value : 0) + fee
  const to = recipients.find((r) => r.id === recipient)!
  const speedInfo = transferSpeeds.find((s) => s.id === speed)!

  const review = (e: FormEvent) => {
    e.preventDefault()
    if (!amount || !Number.isFinite(value) || value <= 0) return setError('Enter an amount greater than $0.00.')
    if (Math.round(value * 100) / 100 !== value) return setError('Use at most two decimal places.')
    if (value > MAX_DEMO) return setError(`This demo allows up to ${money(MAX_DEMO)}.`)
    if (total > available) return setError(`That is more than the sample Everyday balance of ${money(available)}.`)
    setError('')
    setStep('review')
  }
  const restart = () => {
    setStep('details')
    setAmount('')
    setNote('')
  }

  if (step === 'done') {
    return (
      <div className="panel-in text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint text-navy">
          <CheckIcon size={26} />
        </span>
        <p className="mt-4 font-display text-[1.35rem] font-semibold tracking-tight">Demo Complete — This interaction was simulated. No funds were moved.</p>
        <p className="mt-2 text-[0.875rem] text-muted">
          You reviewed a sample transfer of {money(value)} to {to.name}. No payment was created, no balance changed and nothing left this page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-navy" onClick={restart}>
            Try another demo
          </button>
          {onClose && (
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
    )
  }

  if (step === 'review') {
    return (
      <div className="panel-in">
        <p className="label">Review sample transfer</p>
        <p className="balance mt-2 text-[2.25rem] text-navy">{money(value)}</p>
        <p className="text-[0.875rem] text-muted">to {to.name}</p>
        <dl className="mt-5 divide-y divide-line border-y border-line text-[0.9375rem]">
          {[
            ['From', `Everyday Account ${accountById('everyday').maskedRef}`],
            ['To', `${to.name} — ${to.detail}`],
            ['Speed', `${speedInfo.label} · ${speedInfo.eta}`],
            ['Amount', money(value)],
            ['Demo fee', fee ? money(fee) : 'No fee'],
            ['Recipient would receive', money(value)],
            ['Total from sample balance', money(total)],
            ...(note ? [['Note', note]] : []),
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted">{k}</dt>
              <dd className={`num text-right font-medium ${k.startsWith('Total') ? 'font-semibold' : ''}`} style={{ whiteSpace: 'normal' }}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex gap-2 rounded-[10px] bg-[#f4ecdc] p-3 text-[0.875rem] font-medium text-gold-ink" role="note">
          <InfoIcon size={18} className="mt-0.5 shrink-0" />
          Demo simulation only. No money will be transferred.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn btn-navy flex-1" onClick={() => setStep('done')}>
            Confirm demo transfer
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setStep('details')}>
            Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={review} noValidate className="panel-in grid gap-4">
      <fieldset>
        <legend className="field-label">Recipient (sample contacts)</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {recipients.map((r) => (
            <label
              key={r.id}
              className={`flex cursor-pointer items-center gap-3 rounded-[10px] border p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-navy ${recipient === r.id ? 'border-navy bg-mint-soft' : 'border-line-strong bg-white hover:border-navy'}`}
            >
              <input type="radio" name={`${idPrefix}-recipient`} value={r.id} checked={recipient === r.id} onChange={() => setRecipient(r.id)} className="sr-only" />
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[0.75rem] font-semibold text-white" aria-hidden="true">
                {r.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.9375rem] font-semibold">{r.name}</span>
                <span className="block truncate text-[0.75rem] text-muted">{r.detail}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${idPrefix}-amount`} className="field-label">
          Sample amount (USD)
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[1.1rem] text-muted">$</span>
          <input
            id={`${idPrefix}-amount`}
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value.replace(/[^0-9.]/g, ''))
              if (error) setError('')
            }}
            placeholder="0.00"
            aria-invalid={error ? true : undefined}
            aria-describedby={`${idPrefix}-amount-hint${error ? ` ${idPrefix}-amount-error` : ''}`}
            className="field num pl-8 text-[1.15rem] font-semibold"
          />
        </div>
        <p id={`${idPrefix}-amount-hint`} className="mt-1 text-[0.75rem] text-muted">
          Sample Everyday balance: <span className="num">{money(available)}</span>
        </p>
        {error && (
          <p id={`${idPrefix}-amount-error`} className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <fieldset>
        <legend className="field-label">Speed</legend>
        <div className="segment" role="group" aria-label="Transfer speed">
          {transferSpeeds.map((s) => (
            <button key={s.id} type="button" aria-pressed={speed === s.id} onClick={() => setSpeed(s.id)}>
              {s.label} · {s.fee ? `${money(s.fee)} demo fee` : 'no fee'}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${idPrefix}-note`} className="field-label">
          Note <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id={`${idPrefix}-note`} maxLength={60} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Dinner on Friday" className="field" />
      </div>
      <div className="rounded-[10px] bg-surface p-3 text-[0.875rem]">
        <div className="flex justify-between gap-3">
          <span className="text-muted">Demo fee</span>
          <span className="num">{fee ? money(fee) : 'No fee'}</span>
        </div>
        <div className="mt-1 flex justify-between gap-3 font-semibold">
          <span>Total (sample)</span>
          <span className="num">{money(total)}</span>
        </div>
      </div>
      <button type="submit" className="btn btn-navy">
        Review transfer
      </button>
      <p className="text-center text-[0.75rem] text-muted">Demo simulation only. No money will be transferred.</p>
    </form>
  )
}

/** Request and Add-money demos — short previews that end in an explicit "nothing happened" state. */
function SimpleDemo({ kind, onClose }: { kind: 'request' | 'add'; onClose: () => void }) {
  const [amount, setAmount] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const value = Number(amount)
  const id = `${kind}-amount`
  if (done) {
    return (
      <div className="panel-in text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint text-navy">
          <CheckIcon size={26} />
        </span>
        <p className="mt-4 font-display text-[1.25rem] font-semibold tracking-tight">
          Demo Complete — {kind === 'request' ? 'no request was sent.' : 'no money was added.'}
        </p>
        <p className="mt-2 text-[0.875rem] text-muted">This interaction was simulated on this page. Balances are unchanged.</p>
        <button type="button" className="btn btn-navy mt-6" onClick={onClose}>
          Close
        </button>
      </div>
    )
  }
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (!Number.isFinite(value) || value <= 0 || value > MAX_DEMO) return setError(`Enter an amount between $0.01 and ${money(MAX_DEMO)}.`)
        setDone(true)
      }}
    >
      <p className="text-[0.9375rem] text-muted">
        {kind === 'request'
          ? 'Preview how asking a sample contact for money could look.'
          : 'Preview how topping up the Everyday Account from a sample external account could look.'}
      </p>
      <div>
        <label htmlFor={id} className="field-label">
          Sample amount (USD)
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">$</span>
          <input
            id={id}
            inputMode="decimal"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value.replace(/[^0-9.]/g, ''))
              setError('')
            }}
            placeholder="0.00"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className="field num pl-8 font-semibold"
          />
        </div>
        {error && (
          <p id={`${id}-error`} className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <p className="flex gap-2 rounded-[10px] bg-[#f4ecdc] p-3 text-[0.875rem] font-medium text-gold-ink" role="note">
        <InfoIcon size={18} className="mt-0.5 shrink-0" />
        Demo simulation only. {kind === 'request' ? 'No request will be sent.' : 'No money will be moved.'}
      </p>
      <button type="submit" className="btn btn-navy">
        {kind === 'request' ? 'Preview request' : 'Preview top-up'}
      </button>
    </form>
  )
}

const TITLES = { transfer: 'Transfer · demo', request: 'Request money · demo', add: 'Add money · demo' } as const

export function QuickActionDialog() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'quick', action: null })
  const kind = state.quick
  return (
    <Modal open={kind !== null} onClose={close} labelledBy="quick-title" className="is-scroll">
      {kind && (
        <div className="dialog-center">
          <div className="dialog-card panel w-full max-w-lg p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 id="quick-title" className="font-display text-[1.25rem] font-semibold tracking-tight">
                {TITLES[kind]}
              </h2>
              <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full hover:bg-surface" aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            {kind === 'transfer' ? <TransferFlow idPrefix="qa-transfer" onClose={close} /> : <SimpleDemo kind={kind} onClose={close} />}
          </div>
        </div>
      )}
    </Modal>
  )
}

export function Toast() {
  const { state, dispatch } = useStore()
  useEffect(() => {
    if (!state.toast) return
    const timer = window.setTimeout(() => dispatch({ type: 'toast', message: null }), 4000)
    return () => window.clearTimeout(timer)
  }, [state.toast, dispatch])
  if (!state.toast) return null
  return (
    <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4" role="status" aria-live="polite">
      <div className="enter flex max-w-md items-center gap-3 rounded-full bg-navy px-5 py-3 text-[0.875rem] text-white shadow-lg">
        <CheckIcon size={16} className="shrink-0 text-mint" />
        <span>{state.toast}</span>
        <button type="button" onClick={() => dispatch({ type: 'toast', message: null })} className="ml-1 grid size-8 shrink-0 place-items-center rounded-full hover:bg-white/10" aria-label="Dismiss message">
          <CloseIcon size={14} />
        </button>
      </div>
    </div>
  )
}
