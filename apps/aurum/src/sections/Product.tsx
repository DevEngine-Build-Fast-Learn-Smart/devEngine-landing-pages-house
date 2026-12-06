import { useId, useState, type ReactNode } from 'react'
import { Dashboard } from '../components/dashboard/Dashboard.tsx'
import { TransferFlow } from '../components/dashboard/Flows.tsx'
import { BudgetsPanel, CardControls, GoalsPanel, InsightsPanel } from '../components/dashboard/Panels.tsx'
import { CategoryBadge, TransactionList } from '../components/dashboard/Transactions.tsx'
import { AuTile, PayCard } from '../components/ui/Brand.tsx'
import { BellIcon, CardIcon, ChevronDown, DeviceIcon, EyeIcon, HomeIcon, InfoIcon, LaptopIcon, ListIcon, LockIcon, ShieldIcon, TargetIcon } from '../components/ui/Icons.tsx'
import { Money } from '../components/ui/Money.tsx'
import { totalBalance } from '../data/accounts.ts'
import { faqs } from '../data/content.ts'
import { goals } from '../data/goals.ts'
import { transactions } from '../data/transactions.ts'
import { monthIncome, monthSpending, percent, shortDate } from '../lib/finance.ts'
import { useStore } from '../state/store.tsx'
import { cssVars } from '../lib/style.ts'

/** Shared section intro: eyebrow, headline, supporting copy. */
function Intro({ id, eyebrow, title, children, dark = false, center = false }: { id: string; eyebrow: string; title: string; children?: ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <div className={`grid gap-6 ${center ? 'mx-auto max-w-3xl text-center' : 'md:grid-cols-12 md:items-end'}`}>
      <div className={center ? '' : 'md:col-span-7'}>
        <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-ink'}`} data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} className={`display d-xl mt-4 ${dark ? 'text-white' : 'text-navy'}`} data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          {title}
        </h2>
      </div>
      {children && (
        <div className={`${center ? 'mx-auto max-w-xl' : 'max-w-md md:col-span-5 md:justify-self-end'} ${dark ? 'text-mist' : 'text-muted'}`} data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          {children}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 05 Interactive dashboard (#overview)                                */
/* ------------------------------------------------------------------ */
export function OverviewSection() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="section relative">
      <div className="wrap">
        <Intro id="overview-title" eyebrow="Interactive dashboard · demo" title="Your financial world. One clear view.">
          <p>Balances, cards, activity, insights, budgets and goals — all in one place. Every control works, and every number is sample data.</p>
        </Intro>
        <div className="mt-12" data-reveal>
          <Dashboard />
        </div>
        <p className="mt-4 flex max-w-4xl items-start gap-2 text-[0.8125rem] text-muted">
          <InfoIcon size={16} className="mt-0.5 shrink-0" />
          <span>Every control above is a working demo. Nothing connects to a bank, card network or payment system.</span>
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 06 Cards                                                            */
/* ------------------------------------------------------------------ */
export function CardsSection() {
  return (
    <section id="cards" aria-labelledby="cards-title" className="section border-y border-line bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-gold-ink" data-reveal>
            Cards
          </p>
          <h2 id="cards-title" className="display d-xl mt-4 text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Your money, thoughtfully in hand.
          </h2>
          <p className="lede mt-6 text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Two card concepts — a physical Signature card and a Virtual card for online use — each with its own controls in one quiet place.
          </p>
          <ul className="mt-8 grid gap-3 text-[0.9375rem]" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            {['Switch between both sample cards', 'Freeze and unfreeze (on this page only)', 'Reveal the masked layout — four digits, never more'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-[12px] border border-line bg-surface p-4 text-[0.8125rem] text-muted" data-reveal>
            Card designs are concepts. No valid card numbers, CVVs, PINs or payment-network logos are shown or stored.
          </p>
        </div>
        <div className="lg:col-span-7" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          <div className="panel elevate p-4 sm:p-6">
            <CardControls />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 07 Spending insights                                                */
/* ------------------------------------------------------------------ */
export function InsightsSection() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="section">
      <div className="wrap">
        <Intro id="insights-title" eyebrow="Spending insights" title="Understand where your money goes.">
          <p>Switch between this week, this month and this year. Select a category to see its share — every chart has its numbers written out beside it.</p>
        </Intro>
        <div className="panel elevate mt-12 p-4 sm:p-6 lg:p-8" data-reveal>
          <InsightsPanel />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 08 Budgets                                                          */
/* ------------------------------------------------------------------ */
export function BudgetsSection() {
  return (
    <section id="budgets" aria-labelledby="budgets-title" className="section border-y border-line bg-white">
      <div className="wrap">
        <Intro id="budgets-title" eyebrow="Budgets" title="Give every expense a little more intention.">
          <p>Choose a category, adjust its monthly limit and watch what remains update. Limits are yours to set — AURUM never suggests what you should spend.</p>
        </Intro>
        <div className="mt-12" data-reveal>
          <BudgetsPanel />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 09 Goals                                                            */
/* ------------------------------------------------------------------ */
export function GoalsSection() {
  return (
    <section id="goals" aria-labelledby="goals-title" className="section">
      <div className="wrap">
        <Intro id="goals-title" eyebrow="Financial goals" title="Make room for what matters.">
          <p>Name a goal, follow its progress and preview how a contribution would change it. Previews never move sample money between spaces.</p>
        </Intro>
        <div className="panel elevate mt-12 p-4 sm:p-6 lg:p-8" data-reveal>
          <GoalsPanel />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 10 Money movement                                                   */
/* ------------------------------------------------------------------ */
export function MovementSection() {
  const [round, setRound] = useState(0)
  const steps = [
    ['Choose', 'Pick a sample recipient and enter an amount. Clear validation explains anything that needs fixing.'],
    ['Review', 'See the recipient, speed, fee and total before anything happens — with an explicit demo notice.'],
    ['Confirm', 'The flow ends in a “Demo Complete” state. No payment system is connected; nothing is sent.'],
  ]
  return (
    <section id="movement" aria-labelledby="movement-title" className="relative overflow-hidden bg-navy py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(181,242,210,0.1),transparent_65%)]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="on-dark lg:col-span-5">
          <p className="eyebrow text-gold" data-reveal>
            Money movement · simulation
          </p>
          <h2 id="movement-title" className="display d-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Every movement, clearly understood.
          </h2>
          <p className="lede mt-6 text-mist" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            A transfer experience designed so you always know who, how much, how fast and what it costs — before you confirm.
          </p>
          <ol className="mt-10 grid gap-5">
            {steps.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-4" data-reveal style={cssVars({ '--reveal-delay': i })}>
                <span className="num grid size-10 place-items-center rounded-full border border-white/20 text-[0.8125rem] font-semibold text-mint">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.1rem] font-semibold">{title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-mist">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          <div className="panel p-5 text-ink sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-[1.2rem] font-semibold text-navy">Transfer · demo</h3>
              <span className="demo-badge">Simulation</span>
            </div>
            <TransferFlow key={round} idPrefix="movement" onClose={() => setRound((r) => r + 1)} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 11 Transaction history                                              */
/* ------------------------------------------------------------------ */
export function HistorySection() {
  return (
    <section id="history" aria-labelledby="history-title" className="section">
      <div className="wrap">
        <Intro id="history-title" eyebrow="Transaction history" title="Your financial activity, without the guesswork.">
          <p>Search by merchant, filter by category or direction, sort by date or amount, and open any row for its full sample details.</p>
        </Intro>
        <div className="panel elevate mt-12 p-4 sm:p-6" data-reveal>
          <TransactionList idPrefix="history" maxHeight="36rem" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 13 Security & privacy experience (#security)                        */
/* ------------------------------------------------------------------ */
function SwitchRow({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: () => void }) {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p id={id} className="font-semibold">
          {label}
        </p>
        <p className="text-[0.8125rem] text-muted">{hint}</p>
      </div>
      <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} className="switch" onClick={onChange} />
    </div>
  )
}

const DEVICES = [
  { id: 'phone', name: 'Sample phone', where: 'This session · demo', Icon: DeviceIcon, current: true },
  { id: 'laptop', name: 'Sample laptop', where: 'Last seen Nov 27 · demo', Icon: LaptopIcon, current: false },
  { id: 'tablet', name: 'Sample tablet', where: 'Last seen Nov 12 · demo', Icon: DeviceIcon, current: false },
]

const LOG = [
  ['Balance visibility changed', 'Today · sample entry'],
  ['Card freeze toggled', 'Nov 26 · sample entry'],
  ['Notification settings updated', 'Nov 21 · sample entry'],
  ['New device listed', 'Nov 12 · sample entry'],
]

export function SecuritySection() {
  const { state, dispatch } = useStore()
  const [notify, setNotify] = useState({ purchases: true, incoming: true, budgets: false })
  const [devices, setDevices] = useState(DEVICES)
  const toggle = (k: keyof typeof notify) => setNotify((n) => ({ ...n, [k]: !n[k] }))
  const signOut = (id: string, name: string) => {
    setDevices((d) => d.filter((x) => x.id !== id))
    dispatch({ type: 'toast', message: `${name} removed from this demo list — no real session existed.` })
  }

  return (
    <section id="security" aria-labelledby="security-title" className="section border-y border-line bg-white">
      <div className="wrap">
        <Intro id="security-title" eyebrow="Privacy & control · interface concept" title="Your financial experience deserves thoughtful protection.">
          <p>
            How privacy and account controls could feel in a calm interface: easy to find, clearly labelled, reversible. These are design examples only — they do not describe real
            security measures.
          </p>
        </Intro>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="panel flex flex-col p-5" data-reveal>
            <p className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold text-navy">
              <EyeIcon size={18} /> Privacy
            </p>
            <div className="mt-2 divide-y divide-line">
              <SwitchRow
                label="Hide balances"
                hint="Masks every amount on this page."
                checked={state.balanceHidden}
                onChange={() => dispatch({ type: 'toggle-balance' })}
              />
            </div>
            <p className="mt-auto pt-4 text-[0.75rem] text-muted">Linked to the dashboard — try it and scroll up.</p>
          </div>

          <div className="panel flex flex-col p-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <p className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold text-navy">
              <BellIcon size={18} /> Notifications
            </p>
            <div className="mt-2 divide-y divide-line">
              <SwitchRow label="Card purchases" hint="Sample alert preference" checked={notify.purchases} onChange={() => toggle('purchases')} />
              <SwitchRow label="Incoming money" hint="Sample alert preference" checked={notify.incoming} onChange={() => toggle('incoming')} />
              <SwitchRow label="Budget reminders" hint="Sample alert preference" checked={notify.budgets} onChange={() => toggle('budgets')} />
            </div>
          </div>

          <div className="panel flex flex-col p-5" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            <p className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold text-navy">
              <LockIcon size={18} /> Devices
            </p>
            <ul className="mt-2 divide-y divide-line">
              {devices.map(({ id, name, where, Icon, current }) => (
                <li key={id} className="flex items-center gap-3 py-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-navy">
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{name}</span>
                    <span className="block truncate text-[0.75rem] text-muted">{where}</span>
                  </span>
                  {current ? (
                    <span className="status status-done">Current</span>
                  ) : (
                    <button type="button" onClick={() => signOut(id, name)} className="btn btn-outline btn-sm !min-h-9 !px-3 text-[0.75rem]" aria-label={`Remove ${name} (demo)`}>
                      Remove
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {devices.length < DEVICES.length && (
              <button type="button" onClick={() => setDevices(DEVICES)} className="link mt-auto self-start pt-3 text-[0.8125rem] font-semibold text-navy">
                Restore sample devices
              </button>
            )}
          </div>

          <div className="panel flex flex-col p-5" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            <p className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold text-navy">
              <ShieldIcon size={18} /> Account activity
            </p>
            <ol className="mt-3 grid gap-3">
              {LOG.map(([what, when]) => (
                <li key={what} className="grid grid-cols-[0.75rem_1fr] gap-3">
                  <span className="mt-2 size-2 rounded-full bg-mint ring-4 ring-mint-soft" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.9375rem] font-medium">{what}</span>
                    <span className="block text-[0.75rem] text-muted">{when}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="mt-6 text-[0.8125rem] text-muted">Interface concept. AURUM does not process, store or protect real financial data, and makes no security or compliance claims.</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 14 Mobile showcase                                                  */
/* ------------------------------------------------------------------ */
type Screen = 'home' | 'activity' | 'card' | 'goals'
const SCREENS: { id: Screen; label: string; Icon: typeof HomeIcon }[] = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'activity', label: 'Activity', Icon: ListIcon },
  { id: 'card', label: 'Card', Icon: CardIcon },
  { id: 'goals', label: 'Goals', Icon: TargetIcon },
]

function PhoneScreen({ screen }: { screen: Screen }) {
  const { state } = useStore()
  const latest = [...transactions].sort((a, b) => b.date.localeCompare(a.date))
  if (screen === 'home')
    return (
      <div className="grid gap-3">
        <div className="on-dark rounded-[16px] bg-navy p-4 text-white">
          <p className="text-[0.6875rem] text-mist">Total balance</p>
          <p className="balance mt-1 text-[1.6rem]">
            <Money value={totalBalance} />
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[0.6875rem]">
            <span className="rounded-[10px] bg-white/[0.07] p-2">
              <span className="block text-mist">In</span>
              <Money value={monthIncome} type="income" className="font-semibold text-pos-soft" />
            </span>
            <span className="rounded-[10px] bg-white/[0.07] p-2">
              <span className="block text-mist">Out</span>
              <Money value={monthSpending} type="expense" className="font-semibold" />
            </span>
          </div>
        </div>
        <p className="text-[0.75rem] font-semibold">Recent</p>
        <ul className="grid gap-2.5">
          {latest.slice(0, 4).map((t) => (
            <li key={t.id} className="flex items-center gap-2 text-[0.75rem]">
              <CategoryBadge category={t.category} size="sm" />
              <span className="min-w-0 flex-1 truncate">{t.merchant}</span>
              <Money value={t.amount} type={t.type} className="font-semibold" />
            </li>
          ))}
        </ul>
      </div>
    )
  if (screen === 'activity')
    return (
      <ul className="grid gap-2.5">
        {latest.slice(0, 8).map((t) => (
          <li key={t.id} className="flex items-center gap-2 border-b border-line pb-2.5 text-[0.75rem] last:border-0">
            <CategoryBadge category={t.category} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{t.merchant}</span>
              <span className="num block text-[0.625rem] text-muted">
                {shortDate(t.date)} · {t.status}
              </span>
            </span>
            <Money value={t.amount} type={t.type} className="font-semibold" />
          </li>
        ))}
      </ul>
    )
  if (screen === 'card')
    return (
      <div className="grid gap-3">
        <PayCard id={state.card} frozen={state.frozen[state.card]} />
        <div className="grid grid-cols-2 gap-2 text-center text-[0.6875rem]">
          <span className="rounded-[10px] bg-surface p-2.5">
            <span className="block text-muted">Status</span>
            <span className="font-semibold">{state.frozen[state.card] ? 'Frozen (demo)' : 'Active (demo)'}</span>
          </span>
          <span className="rounded-[10px] bg-surface p-2.5">
            <span className="block text-muted">Linked</span>
            <span className="font-semibold">Everyday</span>
          </span>
        </div>
        <p className="text-[0.6875rem] text-muted">Card state mirrors the Cards section above.</p>
      </div>
    )
  return (
    <ul className="grid gap-3">
      {goals.map((g) => (
        <li key={g.id} className="rounded-[12px] border border-line p-3 text-[0.75rem]">
          <div className="flex justify-between gap-2">
            <span className="font-semibold">{g.name}</span>
            <span className="num">{percent(g.current / g.target)}</span>
          </div>
          <span className="track mt-2 block">
            <span style={{ width: `${(g.current / g.target) * 100}%`, background: '#101b2a' }} />
          </span>
          <p className="num mt-1.5 text-[0.625rem] text-muted">
            <Money value={g.current} /> of <Money value={g.target} alwaysVisible />
          </p>
        </li>
      ))}
    </ul>
  )
}

export function MobileSection() {
  const [screen, setScreen] = useState<Screen>('home')
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="section relative overflow-hidden">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold-ink" data-reveal>
            Mobile experience
          </p>
          <h2 id="mobile-title" className="display d-xl mt-4 text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Financial clarity, wherever life takes you.
          </h2>
          <p className="lede mt-6 max-w-xl text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            The same calm hierarchy, sized for one hand: the balance first, recent activity next, and controls within reach of a thumb.
          </p>
          <div className="mt-8" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            <p id="screen-label" className="field-label">
              Preview a screen
            </p>
            <div role="group" aria-labelledby="screen-label" className="segment flex-wrap">
              {SCREENS.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={screen === id} onClick={() => setScreen(id)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center lg:col-span-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          <div className="relative w-full max-w-[19rem]">
            <div aria-hidden="true" className="absolute inset-x-6 -bottom-6 h-12 rounded-full bg-navy/25 blur-2xl" />
            {/* Original device frame drawn in CSS — not a specific manufacturer's phone. */}
            <div className="relative rounded-[2.6rem] bg-navy p-2.5 shadow-[0_50px_80px_-40px_rgba(16,27,42,0.7)]">
              <div className="flex h-[36rem] flex-col overflow-hidden rounded-[2.1rem] bg-white">
                <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[0.625rem] font-semibold text-navy" aria-hidden="true">
                  <span className="num">9:41</span>
                  <span className="h-5 w-20 rounded-full bg-navy" />
                  <span>Demo</span>
                </div>
                <div className="flex items-center gap-2 px-4 pb-3">
                  <AuTile className="size-7" />
                  <p className="text-[0.8125rem] font-semibold">{SCREENS.find((s) => s.id === screen)!.label}</p>
                </div>
                <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pb-3" aria-live="polite">
                  <div key={screen} className="panel-in">
                    <PhoneScreen screen={screen} />
                  </div>
                </div>
                <nav aria-label="Phone preview tabs" className="grid grid-cols-4 border-t border-line px-2 py-2">
                  {SCREENS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={screen === id}
                      onClick={() => setScreen(id)}
                      className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-[10px] text-[0.625rem] font-semibold ${screen === id ? 'text-navy' : 'text-muted'}`}
                    >
                      <Icon size={17} />
                      {label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 16 FAQ                                                              */
/* ------------------------------------------------------------------ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-gold-ink" data-reveal>
            Questions
          </p>
          <h2 id="faq-title" className="display d-lg mt-4 text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Straight answers about this concept.
          </h2>
          <p className="mt-5 text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            AURUM is a design demonstration. If anything on this page looks like a real financial service, these answers explain why it is not.
          </p>
        </div>
        <ul className="border-t border-line lg:col-span-8">
          {faqs.map((f, i) => {
            const expanded = open === i
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.05rem] font-semibold text-navy sm:text-[1.15rem]"
                  >
                    {f.q}
                    <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!expanded} className="max-w-2xl pb-6 text-muted">
                  {f.a}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
