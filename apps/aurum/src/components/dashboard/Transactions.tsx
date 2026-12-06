import { useMemo } from 'react'
import { categoryById, spendCategories, type CategoryId } from '../../data/categories.ts'
import { transactionById, transactions, type Transaction } from '../../data/transactions.ts'
import { longDate, shortDate } from '../../lib/finance.ts'
import { defaultTxFilters, useStore, type TxFilters } from '../../state/store.tsx'
import { CategoryIcon, CloseIcon, SearchIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Money } from '../ui/Money.tsx'

export function StatusPill({ status }: { status: Transaction['status'] }) {
  return <span className={`status ${status === 'Pending' ? 'status-pending' : 'status-done'}`}>{status}</span>
}

export function CategoryBadge({ category, size = 'md' }: { category: CategoryId; size?: 'sm' | 'md' }) {
  const c = categoryById(category)
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full ${size === 'sm' ? 'size-8' : 'size-10'}`}
      style={{ background: `${c.color}1f`, color: c.id === 'income' ? '#237250' : '#17304D' }}
      aria-hidden="true"
    >
      <CategoryIcon category={category} size={size === 'sm' ? 15 : 18} />
    </span>
  )
}

/** One self-explaining row: who, what, when, state and a signed amount — readable without a tap. */
export function TxRow({ tx, compact = false }: { tx: Transaction; compact?: boolean }) {
  const { dispatch } = useStore()
  const cat = categoryById(tx.category)
  return (
    <li>
      <button
        type="button"
        onClick={() => dispatch({ type: 'open-tx', id: tx.id })}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[10px] px-2 py-2.5 text-left transition-colors hover:bg-surface"
      >
        <CategoryBadge category={tx.category} size={compact ? 'sm' : 'md'} />
        <span className="min-w-0">
          <span className="block truncate font-medium text-ink">{tx.merchant}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-muted">
            <span className="num">{shortDate(tx.date)}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{cat.label}</span>
            {!compact && tx.status === 'Pending' && <StatusPill status={tx.status} />}
          </span>
        </span>
        <span className="text-right">
          <Money value={tx.amount} type={tx.type} className={`font-semibold ${tx.type === 'income' ? 'text-pos-ink' : 'text-ink'}`} />
          {compact && tx.status === 'Pending' && <span className="mt-0.5 block text-[0.75rem] text-gold-ink">Pending</span>}
        </span>
        <span className="sr-only">
          {tx.status === 'Completed' ? ', completed' : ''}, {tx.type === 'income' ? 'incoming' : 'outgoing'}. Open details.
        </span>
      </button>
    </li>
  )
}

function applyTxFilters(f: TxFilters): Transaction[] {
  const q = f.query.trim().toLowerCase()
  const list = transactions.filter(
    (t) =>
      (!q || [t.merchant, t.description, categoryById(t.category).label, t.reference].some((s) => s.toLowerCase().includes(q))) &&
      (f.category === 'all' || t.category === f.category) &&
      (f.type === 'all' || t.type === f.type),
  )
  const sorted = [...list]
  switch (f.sort) {
    case 'oldest':
      return sorted.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
    case 'amount-desc':
      return sorted.sort((a, b) => b.amount - a.amount)
    case 'amount-asc':
      return sorted.sort((a, b) => a.amount - b.amount)
    default:
      return sorted.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  }
}

/** Full activity list with search, category, type and sort controls. */
export function TransactionList({ idPrefix, maxHeight }: { idPrefix: string; maxHeight?: string }) {
  const { state, dispatch } = useStore()
  const f = state.tx
  const results = useMemo(() => applyTxFilters(f), [f])
  const set = (patch: Partial<TxFilters>) => dispatch({ type: 'tx', patch })
  const filtered = JSON.stringify(f) !== JSON.stringify(defaultTxFilters)

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <label htmlFor={`${idPrefix}-q`} className="field-label">
            Search activity
          </label>
          <div className="relative">
            <SearchIcon size={17} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id={`${idPrefix}-q`}
              type="search"
              value={f.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder="Merchant, category or reference"
              className="field pl-9"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-cat`} className="field-label">
            Category
          </label>
          <select id={`${idPrefix}-cat`} className="field" value={f.category} onChange={(e) => set({ category: e.target.value as TxFilters['category'] })}>
            <option value="all">All categories</option>
            {spendCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-sort`} className="field-label">
            Sort
          </label>
          <select id={`${idPrefix}-sort`} className="field" value={f.sort} onChange={(e) => set({ sort: e.target.value as TxFilters['sort'] })}>
            <option value="newest">Date: newest first</option>
            <option value="oldest">Date: oldest first</option>
            <option value="amount-desc">Amount: high to low</option>
            <option value="amount-asc">Amount: low to high</option>
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="segment" role="group" aria-label="Transaction type">
          {(['all', 'income', 'expense'] as const).map((t) => (
            <button key={t} type="button" aria-pressed={f.type === t} onClick={() => set({ type: t })}>
              {t === 'all' ? 'All' : t === 'income' ? 'Incoming' : 'Outgoing'}
            </button>
          ))}
        </div>
        <p className="text-[0.8125rem] text-muted" aria-live="polite">
          <span className="num">{results.length}</span> of <span className="num">{transactions.length}</span> transactions
          {filtered && (
            <button type="button" onClick={() => dispatch({ type: 'reset-tx' })} className="link ml-3 font-semibold text-navy">
              Reset filters
            </button>
          )}
        </p>
      </div>
      {results.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-dashed border-line-strong p-8 text-center">
          <p className="font-semibold">No transactions match these filters.</p>
          <p className="mt-1 text-[0.875rem] text-muted">Try another search or category.</p>
          <button type="button" className="btn btn-outline btn-sm mt-4" onClick={() => dispatch({ type: 'reset-tx' })}>
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-line overflow-y-auto pr-1" style={{ maxHeight }} aria-label="Transactions">
          {results.map((t) => (
            <TxRow key={t.id} tx={t} />
          ))}
        </ul>
      )}
    </div>
  )
}

/** Transaction details dialog — every field labelled as demonstration data. */
export function TxDialog() {
  const { state, dispatch } = useStore()
  const tx = state.openTx ? transactionById(state.openTx) : undefined
  const close = () => dispatch({ type: 'open-tx', id: null })
  return (
    <Modal open={!!tx} onClose={close} labelledBy="tx-title" className="is-scroll">
      {tx && (
        <div className="dialog-center">
          <div className="dialog-card panel w-full max-w-md p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CategoryBadge category={tx.category} />
                <div>
                  <h2 id="tx-title" className="font-display text-[1.25rem] font-semibold tracking-tight">
                    {tx.merchant}
                  </h2>
                  <p className="text-[0.8125rem] text-muted">{tx.description}</p>
                </div>
              </div>
              <button type="button" onClick={close} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-surface" aria-label="Close transaction details">
                <CloseIcon />
              </button>
            </div>
            <p className={`balance mt-6 text-[2.25rem] ${tx.type === 'income' ? 'text-pos-ink' : 'text-navy'}`}>
              <Money value={tx.amount} type={tx.type} alwaysVisible />
            </p>
            <p className="mt-1 text-[0.8125rem] text-muted">{tx.type === 'income' ? 'Incoming' : 'Outgoing'} · illustrative amount</p>
            <dl className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
              {[
                ['Status', <StatusPill key="s" status={tx.status} />],
                ['Date', <span key="d" className="num">{longDate(tx.date)}</span>],
                ['Category', categoryById(tx.category).label],
                ['Paid with', tx.card ? (tx.card === 'signature' ? 'AURUM Signature •••• 4821' : 'AURUM Virtual •••• 7350') : 'Everyday Account'],
                ['Reference', <span key="r" className="num">{tx.reference}</span>],
              ].map(([k, v]) => (
                <div key={k as string} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {tx.status === 'Pending' && (
              <p className="mt-4 rounded-[10px] bg-[#f4ecdc] p-3 text-[0.8125rem] text-gold-ink">
                Pending items are included in the sample totals and would normally settle within a few days.
              </p>
            )}
            <p className="mt-4 text-[0.75rem] text-muted">Demonstration data — this transaction is fictional and not connected to any account.</p>
          </div>
        </div>
      )}
    </Modal>
  )
}
