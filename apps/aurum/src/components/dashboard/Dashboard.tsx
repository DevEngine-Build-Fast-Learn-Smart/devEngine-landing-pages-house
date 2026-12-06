import { useRef, useState, type KeyboardEvent } from 'react'
import { accounts, totalBalance } from '../../data/accounts.ts'
import { site } from '../../data/site.ts'
import { transactions } from '../../data/transactions.ts'
import { useDismiss } from '../../hooks/useDismiss.ts'
import { money, moneyShort, monthIncome, monthSpending, rangeData } from '../../lib/finance.ts'
import { useStore, type DashTab } from '../../state/store.tsx'
import { Sparkline } from '../charts/Charts.tsx'
import { AuTile } from '../ui/Brand.tsx'
import {
  ActivityIcon,
  BellIcon,
  CardIcon,
  ChartIcon,
  EyeIcon,
  EyeOffIcon,
  HomeIcon,
  InfoIcon,
  ListIcon,
  PieIcon,
  PlusIcon,
  RequestIcon,
  SendIcon,
  TargetIcon,
} from '../ui/Icons.tsx'
import { Money } from '../ui/Money.tsx'
import { BudgetsPanel, CardControls, GoalsPanel, InsightsPanel } from './Panels.tsx'
import { TransactionList, TxRow } from './Transactions.tsx'

const TABS: { id: DashTab; label: string; Icon: typeof HomeIcon }[] = [
  { id: 'overview', label: 'Overview', Icon: HomeIcon },
  { id: 'cards', label: 'Cards', Icon: CardIcon },
  { id: 'activity', label: 'Activity', Icon: ActivityIcon },
  { id: 'insights', label: 'Insights', Icon: ChartIcon },
  { id: 'budgets', label: 'Budgets', Icon: PieIcon },
  { id: 'goals', label: 'Goals', Icon: TargetIcon },
]

const pending = transactions.filter((t) => t.status === 'Pending' && t.type === 'expense').reduce((s, t) => s + t.amount, 0)

/** The headline balance with its visibility control and an honest available / pending split. */
export function BalanceBlock({ dark = false }: { dark?: boolean }) {
  const { state, dispatch } = useStore()
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className={`text-[0.875rem] ${dark ? 'text-mist' : 'text-muted'}`}>Total balance · all spaces</p>
        <button
          type="button"
          onClick={() => dispatch({ type: 'toggle-balance' })}
          aria-pressed={state.balanceHidden}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-[0.8125rem] font-semibold transition-colors ${dark ? 'text-mint hover:bg-white/10' : 'text-navy hover:bg-surface'}`}
        >
          {state.balanceHidden ? <EyeIcon size={17} /> : <EyeOffIcon size={17} />}
          {state.balanceHidden ? 'Show balance' : 'Hide balance'}
        </button>
      </div>
      <p className={`balance mt-1 text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] ${dark ? 'text-white' : 'text-navy'}`}>
        <Money value={totalBalance} />
      </p>
      <p className={`mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] ${dark ? 'text-mist' : 'text-muted'}`}>
        <span>
          Available <Money value={totalBalance - pending} className={dark ? 'text-white' : 'text-ink'} />
        </span>
        <span>
          Pending <Money value={pending} className={dark ? 'text-white' : 'text-ink'} />
        </span>
        <span className="demo-badge">Demo data</span>
      </p>
    </div>
  )
}

function QuickActions() {
  const { dispatch } = useStore()
  const actions = [
    { label: 'Transfer', Icon: SendIcon, run: () => dispatch({ type: 'quick', action: 'transfer' }) },
    { label: 'Request', Icon: RequestIcon, run: () => dispatch({ type: 'quick', action: 'request' }) },
    { label: 'Add money', Icon: PlusIcon, run: () => dispatch({ type: 'quick', action: 'add' }) },
    { label: 'View activity', Icon: ListIcon, run: () => dispatch({ type: 'tab', tab: 'activity' }) },
  ]
  return (
    <ul className="grid grid-cols-4 gap-2" aria-label="Quick actions (demo)">
      {actions.map(({ label, Icon, run }) => (
        <li key={label}>
          <button type="button" onClick={run} className="group flex w-full flex-col items-center gap-2 rounded-[12px] p-2 text-[0.75rem] font-semibold text-ink hover:bg-surface sm:text-[0.8125rem]">
            <span className="grid size-11 place-items-center rounded-full bg-navy text-white transition-transform group-hover:-translate-y-0.5">
              <Icon size={18} />
            </span>
            <span className="text-center leading-tight">{label}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function OverviewPanel() {
  const month = rangeData.month
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-4">
        <div className="rounded-[14px] border border-line p-4 sm:p-5">
          <BalanceBlock />
          <div className="mt-5 grid gap-2 xs:grid-cols-2 sm:gap-3">
            <div className="min-w-0 rounded-[12px] bg-mint-soft p-3 sm:p-3.5">
              <p className="text-[0.8125rem] text-[#2c4a3d]">Incoming · Nov</p>
              <p className="balance mt-1 text-[clamp(1rem,0.55rem+2vw,1.25rem)] text-pos-ink">
                <Money value={monthIncome} type="income" />
              </p>
            </div>
            <div className="min-w-0 rounded-[12px] bg-surface p-3 sm:p-3.5">
              <p className="text-[0.8125rem] text-muted">Outgoing · Nov</p>
              <p className="balance mt-1 text-[clamp(1rem,0.55rem+2vw,1.25rem)] text-navy">
                <Money value={monthSpending} type="expense" />
              </p>
            </div>
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <QuickActions />
          </div>
        </div>
        <div className="rounded-[14px] border border-line p-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-semibold">Spending overview</p>
            <p className="text-[0.8125rem] text-muted">Weekly · November</p>
          </div>
          <ul className="mt-4 grid grid-cols-4 items-end gap-1.5 sm:gap-3" aria-label="Spending per week">
            {month.bars.map((b) => {
              const max = Math.max(...month.bars.map((x) => x.spending))
              return (
                <li key={b.key} className="text-center">
                  <div className="mx-auto flex h-24 w-full max-w-12 items-end">
                    <span className="bar-grow block w-full rounded-t-md bg-[#8aa3bd]" style={{ height: `${(b.spending / max) * 100}%` }} />
                  </div>
                  <p className="num mt-2 text-[0.6875rem] text-muted">{b.label.replace('Nov ', '')}</p>
                  <p className="num text-[0.6875rem] font-semibold sm:text-[0.75rem]" title={money(b.spending)}>
                    {moneyShort(b.spending)}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="grid content-start gap-4">
        <div className="rounded-[14px] border border-line p-5">
          <p className="font-semibold">Spaces</p>
          <ul className="mt-3 divide-y divide-line" aria-label="Account spaces">
            {accounts.map((a, i) => (
              <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{a.name}</p>
                  <p className="num text-[0.75rem] text-muted">{a.maskedRef} · sample</p>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkline values={[3, 4, 3.6, 5, 4.6, 5.4, 6 + i]} className="hidden h-6 w-14 sm:block" stroke="#2f7d6b" />
                  <Money value={a.balance} className="font-semibold" />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[14px] border border-line p-5">
          <p className="font-semibold">Recent activity</p>
          <ul className="mt-2 divide-y divide-line" aria-label="Recent transactions">
            {[...transactions]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 5)
              .map((t) => (
                <TxRow key={t.id} tx={t} compact />
              ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Notifications() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, open, () => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="dash-notes"
        className="relative grid size-10 place-items-center rounded-full border border-line bg-white hover:border-line-strong"
        aria-label="Notifications (2 sample)"
      >
        <BellIcon size={18} />
        <span className="absolute top-2 right-2 size-2 rounded-full bg-neg" aria-hidden="true" />
      </button>
      {open && (
        <div id="dash-notes" className="panel-in panel elevate absolute right-0 z-20 mt-2 w-72 p-2 text-[0.8125rem]">
          <p className="px-2 py-1.5 font-semibold">Notifications · sample</p>
          <ul>
            <li className="rounded-[8px] px-2 py-2 hover:bg-surface">Harbour Hall payment of $80.00 is pending.</li>
            <li className="rounded-[8px] px-2 py-2 hover:bg-surface">Travel budget is $40.00 over its sample limit.</li>
          </ul>
        </div>
      )}
    </div>
  )
}

/** The interactive AURUM dashboard. Tabs follow the WAI-ARIA tabs pattern (arrow keys, Home/End). */
export function Dashboard() {
  const { state, dispatch } = useStore()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = TABS.length - 1
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? i === last
          ? 0
          : i + 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? i === 0
            ? last
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null
    if (next === null) return
    e.preventDefault()
    dispatch({ type: 'tab', tab: TABS[next].id })
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="panel elevate overflow-hidden lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* One tablist: a pill strip on phones and tablets, a navy sidebar from 1024px. */}
      <aside className="border-b border-line bg-surface px-3 py-2.5 lg:flex lg:flex-col lg:border-0 lg:bg-navy lg:p-5 lg:text-white" aria-label="Dashboard navigation">
        <div className="hidden items-center gap-2.5 px-1 lg:flex">
          <AuTile className="size-8" tone="light" />
          <span className="font-display text-[0.95rem] font-semibold tracking-[0.18em]">AURUM</span>
        </div>
        <div role="tablist" aria-label="Dashboard sections" className="no-scrollbar flex gap-1 overflow-x-auto lg:mt-8 lg:grid lg:overflow-visible">
          {TABS.map(({ id, label, Icon }, i) => {
            const selected = state.tab === id
            return (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`dash-tab-${id}`}
                aria-selected={selected}
                aria-controls="dash-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => dispatch({ type: 'tab', tab: id })}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition-colors lg:gap-3 lg:rounded-[10px] lg:px-3 lg:py-2.5 lg:text-[0.9375rem] lg:font-medium lg:ring-0 lg:focus-visible:outline-mint ${
                  selected
                    ? 'bg-navy text-white lg:bg-white/10'
                    : 'bg-white text-ink ring-1 ring-line hover:ring-line-strong lg:bg-transparent lg:text-mist lg:hover:bg-white/5 lg:hover:text-white'
                }`}
              >
                <Icon size={17} />
                {label}
                {selected && <span className="ml-auto hidden size-1.5 rounded-full bg-mint lg:block" aria-hidden="true" />}
              </button>
            )
          })}
        </div>
        <div className="mt-auto hidden rounded-[12px] bg-white/5 p-3 text-[0.75rem] text-mist lg:block">
          <p className="flex items-center gap-1.5 font-semibold text-white">
            <InfoIcon size={14} /> Demo environment
          </p>
          <p className="mt-1">Sample data only. Nothing here is a real account.</p>
        </div>
      </aside>

      <div className="min-w-0 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <AuTile className="size-8 shrink-0 lg:hidden" />
            <div className="min-w-0">
              <p className="truncate text-[0.9375rem] font-semibold">Good evening, Alex</p>
              <p className="truncate text-[0.75rem] text-muted">Sample profile · November 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Notifications />
            <span className="grid size-10 place-items-center rounded-full bg-mint text-[0.8125rem] font-semibold text-navy" aria-label="Sample profile: Alex Morgan" role="img">
              AM
            </span>
          </div>
        </div>

        <div id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${state.tab}`} tabIndex={0} className="p-4 sm:p-6">
          <div key={state.tab} className="panel-in">
            {state.tab === 'overview' && <OverviewPanel />}
            {state.tab === 'cards' && <CardControls layout="split" />}
            {state.tab === 'activity' && <TransactionList idPrefix="dash-tx" maxHeight="34rem" />}
            {state.tab === 'insights' && <InsightsPanel compact />}
            {state.tab === 'budgets' && <BudgetsPanel />}
            {state.tab === 'goals' && <GoalsPanel />}
          </div>
        </div>
        <p className="border-t border-line bg-surface px-4 py-3 text-[0.75rem] text-muted sm:px-6">{site.disclaimer}</p>
      </div>
    </div>
  )
}
