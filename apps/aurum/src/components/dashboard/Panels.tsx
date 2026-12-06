import { useId } from 'react'
import { budgets } from '../../data/budgets.ts'
import { cardById, cards } from '../../data/cards.ts'
import { goals } from '../../data/goals.ts'
import { transactions } from '../../data/transactions.ts'
import { breakdown, money, percent, rangeData, spentIn, type Range } from '../../lib/finance.ts'
import { LIMIT_RANGE, useStore } from '../../state/store.tsx'
import { BarChart, Donut } from '../charts/Charts.tsx'
import { PayCard } from '../ui/Brand.tsx'
import { MinusIcon, PlusIcon, SnowIcon, TrendDown, TrendUp } from '../ui/Icons.tsx'
import { Money } from '../ui/Money.tsx'
import { CategoryBadge, TxRow } from './Transactions.tsx'

/* ------------------------------------------------------------------ */
/* Insights                                                            */
/* ------------------------------------------------------------------ */
export function RangeSelector({ className = '' }: { className?: string }) {
  const { state, dispatch } = useStore()
  const opts: [Range, string][] = [
    ['week', 'This Week'],
    ['month', 'This Month'],
    ['year', 'This Year'],
  ]
  return (
    <div className={`segment ${className}`} role="group" aria-label="Time range">
      {opts.map(([r, label]) => (
        <button key={r} type="button" aria-pressed={state.range === r} onClick={() => dispatch({ type: 'range', range: r })}>
          {label}
        </button>
      ))}
    </div>
  )
}

export function InsightsPanel({ compact = false }: { compact?: boolean }) {
  const { state, dispatch } = useStore()
  const d = rangeData[state.range]
  const slices = breakdown(d.byCategory)
  const change = d.previousSpending ? (d.spending - d.previousSpending) / d.previousSpending : null
  const summary = `${d.title}, ${d.periodLabel}: spent ${money(d.spending)} and received ${money(d.income)}. Largest category: ${slices[0]?.label ?? 'none'} at ${money(slices[0]?.amount ?? 0)}.`

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RangeSelector />
        <p className="text-[0.8125rem] text-muted">{d.periodLabel}</p>
      </div>
      <p className="sr-only" aria-live="polite">
        {summary}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-[12px] border border-line p-4">
          <p className="label">Total spending</p>
          <p className="balance mt-2 text-[1.6rem] text-navy">
            <Money value={d.spending} alwaysVisible />
          </p>
          {change !== null && (
            <p className={`mt-1 inline-flex items-center gap-1 text-[0.8125rem] ${change > 0 ? 'text-neg-ink' : 'text-pos-ink'}`}>
              {change > 0 ? <TrendUp size={15} /> : <TrendDown size={15} />}
              <span className="num">
                {change > 0 ? '+' : '−'}
                {percent(Math.abs(change), 1)}
              </span>
              <span className="text-muted">vs previous period</span>
            </p>
          )}
        </div>
        <div className="rounded-[12px] border border-line p-4">
          <p className="label">Incoming</p>
          <p className="balance mt-2 text-[1.6rem] text-pos-ink">
            <Money value={d.income} type="income" alwaysVisible />
          </p>
          <p className="mt-1 text-[0.8125rem] text-muted">Salary and payments received</p>
        </div>
        <div className="rounded-[12px] border border-line p-4">
          <p className="label">Difference</p>
          <p className="balance mt-2 text-[1.6rem] text-navy">
            <Money value={Math.abs(d.income - d.spending)} type={d.income >= d.spending ? 'income' : 'expense'} alwaysVisible />
          </p>
          <p className="mt-1 text-[0.8125rem] text-muted">Incoming minus spending</p>
        </div>
      </div>

      <div className={`grid gap-5 ${compact ? '' : 'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]'}`}>
        <div className="rounded-[12px] border border-line p-4 sm:p-5">
          <p className="font-semibold">{state.range === 'week' ? 'Daily spending' : state.range === 'month' ? 'Weekly spending' : 'Monthly spending'}</p>
          <div key={state.range} className="panel-in mt-3">
            <BarChart bars={d.bars} showIncome={state.range !== 'week'} caption={`Bar chart of spending ${d.title.toLowerCase()}. ${summary}`} height={compact ? 170 : 210} />
          </div>
          {state.range !== 'week' && (
            <p className="mt-3 flex items-center gap-4 text-[0.75rem] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-[#8aa3bd]" aria-hidden="true" /> Spending
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-pos" aria-hidden="true" /> Incoming
              </span>
            </p>
          )}
        </div>
        <div className="rounded-[12px] border border-line p-4 sm:p-5">
          <p className="font-semibold">By category</p>
          <div className="mt-4 grid items-center gap-5 sm:grid-cols-[minmax(0,180px)_1fr] lg:grid-cols-1 xl:grid-cols-[minmax(0,170px)_1fr]">
            <Donut slices={slices} total={d.spending} selected={state.focusCategory} caption={`Donut chart of spending by category. ${summary}`} size={180} />
            <ul className="grid gap-1" aria-label="Spending by category">
              {slices.slice(0, compact ? 5 : 8).map((s) => {
                const on = state.focusCategory === s.id
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => dispatch({ type: 'focus-category', category: on ? null : s.id })}
                      className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-[8px] px-2 py-1.5 text-left text-[0.8125rem] transition-colors ${on ? 'bg-mint-soft' : 'hover:bg-surface'}`}
                    >
                      <span className="size-2.5 rounded-sm" style={{ background: s.color }} aria-hidden="true" />
                      <span className="truncate">{s.label}</span>
                      <span className="num text-right">
                        {money(s.amount)} <span className="text-muted">· {percent(s.share)}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-[12px] border border-line p-4 sm:p-5">
          <p className="font-semibold">Recent spending activity</p>
          <ul className="mt-2 grid gap-x-6 sm:grid-cols-2" aria-label="Recent spending">
            {d.activity
              .filter((t) => t.type === 'expense')
              .slice(0, 4)
              .map((t) => (
                <TxRow key={t.id} tx={t} compact />
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Budgets                                                             */
/* ------------------------------------------------------------------ */
export function BudgetsPanel({ editable = true }: { editable?: boolean }) {
  const { state, dispatch } = useStore()
  const uid = useId()
  const rows = budgets.map((b) => {
    const limit = state.limits[b.category]
    const used = spentIn(b.category)
    return { ...b, limit, used, remaining: limit - used, ratio: used / limit }
  })
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0)
  const totalUsed = rows.reduce((s, r) => s + r.used, 0)
  const sel = rows.find((r) => r.category === state.budget) ?? rows[0]
  const changed = budgets.some((b) => state.limits[b.category] !== b.limit)

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="rounded-[12px] border border-line p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="label">Monthly overview · November 2026 sample</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-[0.9375rem]">
              <span className="balance text-[1.5rem] text-navy">{money(totalUsed)}</span>
              <span className="num text-muted">of {money(totalLimit)} budgeted</span>
            </p>
          </div>
          <p className="num text-[0.8125rem] text-muted">{percent(totalUsed / totalLimit)} used</p>
        </div>
        <div className="track mt-3" role="img" aria-label={`${percent(totalUsed / totalLimit)} of the total budget used`}>
          <span style={{ width: `${Math.min(100, (totalUsed / totalLimit) * 100)}%`, background: '#101b2a' }} />
        </div>
        <ul className="mt-5 grid gap-1" aria-label="Budget categories">
          {rows.map((r) => {
            const over = r.remaining < 0
            const on = sel.category === r.category
            return (
              <li key={r.category}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => dispatch({ type: 'budget', category: r.category })}
                  className={`w-full rounded-[10px] p-3 text-left transition-colors ${on ? 'bg-mint-soft' : 'hover:bg-surface'}`}
                >
                  <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="flex items-center gap-2.5 font-medium">
                      <CategoryBadge category={r.category} size="sm" />
                      {r.label}
                    </span>
                    <span className="num ml-auto text-right text-[0.875rem]">
                      {money(r.used)} <span className="text-muted">/ {money(r.limit)}</span>
                    </span>
                  </span>
                  <span className="track mt-2 block" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, r.ratio * 100)}%`, background: over ? '#d66d6d' : r.ratio > 0.85 ? '#c3a36a' : '#2f7d6b' }} />
                  </span>
                  <span className={`mt-1.5 block text-[0.75rem] ${over ? 'font-semibold text-neg-ink' : 'text-muted'}`}>
                    {over ? `Over by ${money(-r.remaining)}` : `${money(r.remaining)} left`} · <span className="num">{percent(r.ratio)}</span> used
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div key={sel.category} className="panel-in rounded-[12px] border border-line p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <CategoryBadge category={sel.category} />
          <div>
            <p className="font-display text-[1.25rem] font-semibold tracking-tight">{sel.label}</p>
            <p className="text-[0.8125rem] text-muted">Category detail · illustrative</p>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            ['Limit', money(sel.limit)],
            ['Used', money(sel.used)],
            [sel.remaining < 0 ? 'Over' : 'Remaining', money(Math.abs(sel.remaining))],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[10px] bg-surface p-3">
              <dt className="text-[0.75rem] text-muted">{k}</dt>
              <dd className="num mt-1 text-[0.9375rem] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {editable && (
          <div className="mt-5">
            <label htmlFor={`${uid}-limit-${sel.category}`} className="field-label">
              Demo budget limit
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong hover:border-navy"
                onClick={() => dispatch({ type: 'limit', category: sel.category, limit: sel.limit - 25 })}
                aria-label={`Decrease ${sel.label} limit by $25`}
                disabled={sel.limit <= LIMIT_RANGE.min}
              >
                <MinusIcon size={16} />
              </button>
              <div className="relative flex-1">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted">$</span>
                <input
                  id={`${uid}-limit-${sel.category}`}
                  type="number"
                  inputMode="numeric"
                  min={LIMIT_RANGE.min}
                  max={LIMIT_RANGE.max}
                  step={25}
                  value={sel.limit}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    if (Number.isFinite(v) && v > 0) dispatch({ type: 'limit', category: sel.category, limit: v })
                  }}
                  className="field num pl-7"
                />
              </div>
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong hover:border-navy"
                onClick={() => dispatch({ type: 'limit', category: sel.category, limit: sel.limit + 25 })}
                aria-label={`Increase ${sel.label} limit by $25`}
                disabled={sel.limit >= LIMIT_RANGE.max}
              >
                <PlusIcon size={16} />
              </button>
            </div>
            <p className="mt-2 text-[0.75rem] text-muted">
              Between {money(LIMIT_RANGE.min)} and {money(LIMIT_RANGE.max)}. Changes stay on this page only.
            </p>
            {changed && (
              <button type="button" onClick={() => dispatch({ type: 'reset-limits' })} className="link mt-3 text-[0.8125rem] font-semibold text-navy">
                Restore sample limits
              </button>
            )}
          </div>
        )}
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[0.8125rem] font-semibold">This month in {sel.label.toLowerCase()}</p>
          <ul className="mt-1 divide-y divide-line">
            {transactions
              .filter((t) => t.category === sel.category)
              .map((t) => (
                <TxRow key={t.id} tx={t} compact />
              ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Goals                                                               */
/* ------------------------------------------------------------------ */
function Ring({ ratio, size = 64, preview = 0 }: { ratio: number; size?: number; preview?: number }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 64 64" style={{ width: size, height: size }} className="-rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="#e3e7e5" strokeWidth="6" />
      {preview > 0 && (
        <circle cx="32" cy="32" r={r} fill="none" stroke="#b5f2d2" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${Math.min(1, ratio + preview) * c} ${c}`} style={{ transition: 'stroke-dasharray .6s' }} />
      )}
      <circle cx="32" cy="32" r={r} fill="none" stroke="#101b2a" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${Math.min(1, ratio) * c} ${c}`} style={{ transition: 'stroke-dasharray .9s' }} />
    </svg>
  )
}

export function GoalsPanel() {
  const { state, dispatch } = useStore()
  const uid = useId()
  const sel = goals.find((g) => g.id === state.goal) ?? goals[0]
  const extra = state.contributions[sel.id] ?? 0
  const projected = Math.min(sel.target, sel.current + extra)

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <ul className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="Financial goals">
        {goals.map((g) => {
          const on = sel.id === g.id
          const add = state.contributions[g.id] ?? 0
          return (
            <li key={g.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => dispatch({ type: 'goal', id: g.id })}
                className={`flex w-full items-center gap-4 rounded-[12px] border p-4 text-left transition-colors ${on ? 'border-navy bg-white shadow-[0_0_0_1px_#101b2a]' : 'border-line bg-white hover:border-line-strong'}`}
              >
                <span className="relative grid shrink-0 place-items-center">
                  <Ring ratio={g.current / g.target} preview={add / g.target} size={56} />
                  <span className="num absolute text-[0.75rem] font-semibold">{percent(Math.min(1, (g.current + add) / g.target))}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{g.name}</span>
                  <span className="num block text-[0.8125rem] text-muted">
                    {money(g.current)} of {money(g.target)}
                  </span>
                  <span className="block text-[0.75rem] text-muted">Target {g.deadline}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div key={sel.id} className="panel-in rounded-[12px] border border-line bg-white p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-[1.35rem] font-semibold tracking-tight">{sel.name}</p>
            <p className="text-[0.875rem] text-muted">{sel.note}</p>
          </div>
          <span className="demo-badge shrink-0">Sample goal</span>
        </div>
        <div className="mt-5 flex flex-col items-start gap-5 xs:flex-row xs:items-center">
          <span className="relative grid shrink-0 place-items-center">
            <Ring ratio={sel.current / sel.target} preview={extra / sel.target} size={104} />
            <span className="num absolute font-display text-[1.25rem] font-semibold">{percent(projected / sel.target)}</span>
          </span>
          <dl className="grid w-full flex-1 gap-2 text-[0.875rem]">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Saved (sample)</dt>
              <dd className="num font-semibold">{money(sel.current)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Target</dt>
              <dd className="num font-semibold">{money(sel.target)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Still to go</dt>
              <dd className="num font-semibold">{money(sel.target - projected)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Target date</dt>
              <dd className="font-semibold">{sel.deadline}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${uid}-contrib-${sel.id}`} className="field-label">
              Demo contribution preview
            </label>
            <output htmlFor={`${uid}-contrib-${sel.id}`} className="num text-[0.9375rem] font-semibold">
              +{money(extra)}
            </output>
          </div>
          <input
            id={`${uid}-contrib-${sel.id}`}
            type="range"
            min={0}
            max={Math.min(2000, sel.target - sel.current)}
            step={50}
            value={extra}
            onChange={(e) => dispatch({ type: 'contribute', id: sel.id, amount: Number(e.target.value) })}
            className="h-6 w-full cursor-pointer accent-[#101b2a]"
          />
          <p className="mt-2 text-[0.75rem] text-muted">
            Previews how progress would look. Nothing is deposited and space balances do not change.
          </p>
          {extra > 0 && (
            <button type="button" className="link mt-2 text-[0.8125rem] font-semibold text-navy" onClick={() => dispatch({ type: 'contribute', id: sel.id, amount: 0 })}>
              Clear preview
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */
export function CardControls({ layout = 'stack' }: { layout?: 'stack' | 'split' }) {
  const { state, dispatch } = useStore()
  const uid = useId()
  const card = cardById(state.card)
  const frozen = state.frozen[card.id]
  const spent = transactions.filter((t) => t.card === card.id && t.type === 'expense').reduce((s, t) => s + t.amount, 0)

  return (
    <div className={`grid gap-5 ${layout === 'split' ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start' : ''}`}>
      <div>
        <div role="radiogroup" aria-label="Choose a demo card" className="segment mb-4">
          {cards.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={state.card === c.id}
              onClick={() => dispatch({ type: 'card', card: c.id })}
            >
              {c.name.replace('AURUM ', '')}
            </button>
          ))}
        </div>
        <div key={card.id} className="panel-in mx-auto max-w-[26rem]">
          <PayCard id={card.id} frozen={frozen} showDetails={state.cardDetails} hover />
        </div>
      </div>
      <div className="grid gap-3">
        <div className="flex items-center justify-between gap-4 rounded-[12px] border border-line bg-white p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-surface text-navy">
              <SnowIcon size={18} />
            </span>
            <div>
              <p id={`${uid}-freeze-${card.id}`} className="font-semibold">
                Freeze card (demo)
              </p>
              <p className="text-[0.8125rem] text-muted">{frozen ? 'Frozen in this demo — tap again to unfreeze.' : 'Pauses the sample card on this page only.'}</p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={frozen}
            aria-labelledby={`${uid}-freeze-${card.id}`}
            className="switch"
            onClick={() => {
              dispatch({ type: 'freeze', card: card.id })
              dispatch({ type: 'toast', message: `${card.name} ${frozen ? 'unfrozen' : 'frozen'} — demo only, no real card exists.` })
            }}
          />
        </div>
        <div className="flex items-center justify-between gap-4 rounded-[12px] border border-line bg-white p-4">
          <div>
            <p id={`${uid}-details`} className="font-semibold">
              Show sample details
            </p>
            <p className="text-[0.8125rem] text-muted">Reveals the masked sample layout. No real number, CVV or PIN exists.</p>
          </div>
          <button type="button" role="switch" aria-checked={state.cardDetails} aria-labelledby={`${uid}-details`} className="switch" onClick={() => dispatch({ type: 'card-details' })} />
        </div>
        <dl className="divide-y divide-line rounded-[12px] border border-line bg-white px-4 text-[0.875rem]">
          {[
            ['Card', card.name],
            ['Type', card.kind],
            ['Status', <span key="st" className={`status ${frozen ? 'status-frozen' : 'status-done'}`}>{frozen ? 'Frozen (demo)' : 'Active (demo)'}</span>],
            ['Linked to', 'Everyday Account'],
            ['Spent this month', <Money key="sp" value={spent} />],
          ].map(([k, v]) => (
            <div key={k as string} className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

