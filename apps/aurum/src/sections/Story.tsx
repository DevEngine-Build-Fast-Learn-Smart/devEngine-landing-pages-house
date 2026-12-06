import { PayCard } from '../components/ui/Brand.tsx'
import { CardIcon, CategoryIcon, ChartIcon, ListIcon, PieIcon, TargetIcon, HomeIcon } from '../components/ui/Icons.tsx'
import { Money } from '../components/ui/Money.tsx'
import { BalanceBlock } from '../components/dashboard/Dashboard.tsx'
import { CategoryBadge } from '../components/dashboard/Transactions.tsx'
import { accounts, totalBalance } from '../data/accounts.ts'
import { goals } from '../data/goals.ts'
import { site } from '../data/site.ts'
import { transactions } from '../data/transactions.ts'
import { budgets } from '../data/budgets.ts'
import { breakdown, money, monthByCategory, monthIncome, monthSpending, percent, shortDate, signedMoney, spentIn } from '../lib/finance.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

/** Subtle ledger-grid background, drawn in CSS. */
function LedgerGrid({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: 'linear-gradient(to right, rgba(16,27,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,27,42,0.05) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)',
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* 03 Hero                                                             */
/* ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-[calc(var(--announce-h,0px)+var(--header-h))]">
      <LedgerGrid />
      <div aria-hidden="true" className="pointer-events-none absolute top-24 -right-40 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(181,242,210,0.55),transparent_65%)]" />
      <div className="wrap relative grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:pb-24">
        <div>
          <p className="enter eyebrow inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-navy" style={cssVars({ '--i': 0 })}>
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Digital banking concept · {site.tagline}
          </p>
          <h1 id="hero-title" className="display d-hero enter mt-6 text-navy" style={cssVars({ '--i': 1 })}>
            Your money, in a <span className="relative whitespace-nowrap">better place.<span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-[0.12em] rounded-full bg-mint" /></span>
          </h1>
          <p className="lede enter mt-6 max-w-xl text-muted" style={cssVars({ '--i': 2 })}>
            One thoughtful financial experience to understand your spending, organize your priorities, and move forward with clarity.
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={cssVars({ '--i': 3 })}>
            <a href="#overview" onClick={go('overview')} className="btn btn-navy">
              Explore AURUM <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href="#banking" onClick={go('banking')} className="btn btn-outline">
              Discover the features
            </a>
          </div>
          <p className="enter mt-6 max-w-md text-[0.75rem] text-muted" style={cssVars({ '--i': 4 })}>
            A fictional product designed by DevEngine. Balances, cards and activity shown are illustrative sample data.
          </p>
        </div>

        {/* Product composition */}
        <div className="relative mx-auto w-full max-w-[36rem] [perspective:1600px]">
          <div className="enter on-dark panel-navy relative p-5 shadow-[0_40px_80px_-40px_rgba(16,27,42,0.7)] sm:p-7" style={cssVars({ '--i': 2 })}>
            <BalanceBlock dark />
            <div className="mt-5 grid grid-cols-2 gap-2 text-[0.8125rem] sm:gap-3">
              <div className="min-w-0 rounded-[12px] bg-white/[0.06] p-2.5 sm:p-3">
                <p className="text-mist">Incoming · Nov</p>
                <p className="balance mt-1 text-[clamp(0.9rem,0.6rem+1.4vw,1.1rem)] text-pos-soft">
                  <Money value={monthIncome} type="income" />
                </p>
              </div>
              <div className="min-w-0 rounded-[12px] bg-white/[0.06] p-2.5 sm:p-3">
                <p className="text-mist">Outgoing · Nov</p>
                <p className="balance mt-1 text-[clamp(0.9rem,0.6rem+1.4vw,1.1rem)] text-white">
                  <Money value={monthSpending} type="expense" />
                </p>
              </div>
            </div>
            <svg viewBox="0 0 400 90" className="mt-5 h-20 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#b5f2d2" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#b5f2d2" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 70 C40 62 70 66 100 52 S160 40 190 44 250 26 290 30 350 14 400 18 L400 90 L0 90Z" fill="url(#hero-area)" />
              <path className="draw" style={cssVars({ '--len': 460 })} d="M0 70 C40 62 70 66 100 52 S160 40 190 44 250 26 290 30 350 14 400 18" fill="none" stroke="#b5f2d2" strokeWidth="2" />
            </svg>
            <p className="text-[0.75rem] text-mist">Sample balance trend · November</p>
          </div>

          <div className="enter relative z-10 -mt-2 ml-auto w-[78%] max-w-[19rem] [transform:rotateX(8deg)_rotateY(-14deg)_rotate(-3deg)] sm:-mt-14 sm:w-[68%]" style={cssVars({ '--i': 4 })}>
            <PayCard id="signature" />
          </div>

          <div className="enter panel elevate relative z-20 mt-4 w-full p-3.5 sm:-mt-28 sm:w-[62%] sm:max-w-[17rem]" style={cssVars({ '--i': 5 })}>
            <div className="flex items-center justify-between">
              <p className="text-[0.8125rem] font-semibold">Latest activity</p>
              <span className="demo-badge">Sample</span>
            </div>
            <ul className="mt-2 grid gap-2">
              {recent.map((t) => (
                <li key={t.id} className="flex items-center gap-2.5 text-[0.8125rem]">
                  <CategoryBadge category={t.category} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{t.merchant}</span>
                    <span className="num block text-[0.6875rem] text-muted">{shortDate(t.date)}</span>
                  </span>
                  <Money value={t.amount} type={t.type} className="font-semibold" />
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 04 Philosophy                                                       */
/* ------------------------------------------------------------------ */
export function Philosophy() {
  const statements = [
    ['See it clearly', 'Balances, activity and spaces arranged so the important number is always the first thing you read.'],
    ['Understand it honestly', 'Every amount carries a sign, a label and a date — nothing relies on colour alone.'],
    ['Organize it calmly', 'Budgets and goals you set yourself, with progress you can follow at a glance.'],
  ]
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section border-t border-line bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow text-gold-ink" data-reveal>
            The AURUM philosophy
          </p>
          <h2 id="philosophy-title" className="display d-xl mt-4 text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Clarity changes how you manage money.
          </h2>
          <p className="lede mt-6 max-w-2xl text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Money management should feel less complicated. AURUM brings everyday financial information into a clear, thoughtful experience, helping people understand
            their activity and organize the things that matter.
          </p>
          <ol className="mt-10 border-t border-line">
            {statements.map(([title, body], i) => (
              <li key={title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6" data-reveal style={cssVars({ '--reveal-delay': i })}>
                <span className="num text-[0.8125rem] font-semibold text-gold-ink">0{i + 1}</span>
                <h3 className="font-display text-[1.15rem] font-semibold text-navy">{title}</h3>
                <p className="text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          <div className="panel elevate p-5 sm:p-6">
            <p className="label">Where the sample balance sits</p>
            <p className="balance mt-2 text-[2rem] text-navy">
              <Money value={totalBalance} />
            </p>
            <div className="mt-5 flex h-3 overflow-hidden rounded-full" role="img" aria-label={accounts.map((a) => `${a.name} ${percent(a.balance / totalBalance)}`).join(', ')}>
              {accounts.map((a, i) => (
                <span key={a.id} style={{ width: `${(a.balance / totalBalance) * 100}%`, background: ['#101b2a', '#2f7d6b', '#c3a36a'][i] }} />
              ))}
            </div>
            <ul className="mt-5 grid gap-3">
              {accounts.map((a, i) => (
                <li key={a.id} className="flex items-center justify-between gap-3 text-[0.9375rem]">
                  <span className="flex items-center gap-2.5">
                    <span className="size-2.5 rounded-sm" style={{ background: ['#101b2a', '#2f7d6b', '#c3a36a'][i] }} aria-hidden="true" />
                    {a.name}
                  </span>
                  <span className="text-right">
                    <Money value={a.balance} className="font-semibold" /> <span className="num text-[0.8125rem] text-muted">{percent(a.balance / totalBalance)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-[0.75rem] text-muted">Interface detail · illustrative demonstration data</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 12 Financial organization features (#banking)                       */
/* ------------------------------------------------------------------ */
export function Features() {
  const top = breakdown(monthByCategory).slice(0, 3)
  const home = goals[0]
  const dining = budgets.find((b) => b.category === 'food')!
  const diningUsed = spentIn('food')
  const items = [
    {
      Icon: HomeIcon,
      title: 'Everyday Account Overview',
      body: 'Your total balance, what is available, what is pending and how each space contributes — in one calm view.',
      snippet: (
        <div className="flex items-baseline justify-between gap-3">
          <span className="label">Everyday Account</span>
          <Money value={accounts[0].balance} className="font-semibold" />
        </div>
      ),
    },
    {
      Icon: CardIcon,
      title: 'Digital Cards',
      body: 'A physical and a virtual card concept, each with its own controls — freeze, details and spending at a glance.',
      snippet: (
        <div className="max-w-[12rem]">
          <PayCard id="virtual" />
        </div>
      ),
    },
    {
      Icon: ChartIcon,
      title: 'Spending Insights',
      body: 'Week, month and year views that show where money goes, with the numbers written out beside every chart.',
      snippet: (
        <ul className="grid gap-2 text-[0.8125rem]">
          {top.map((c) => (
            <li key={c.id}>
              <span className="flex justify-between gap-2">
                <span className="truncate">{c.label}</span>
                <span className="num">{money(c.amount)}</span>
              </span>
              <span className="track mt-1 block !h-1.5">
                <span style={{ width: `${(c.amount / top[0].amount) * 100}%`, background: c.color }} />
              </span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      Icon: PieIcon,
      title: 'Budget Organization',
      body: 'Monthly limits you choose, with remaining amounts and a clear over-budget state — never automated advice.',
      snippet: (
        <div className="text-[0.8125rem]">
          <div className="flex justify-between">
            <span>Dining</span>
            <span className="num">
              {money(diningUsed)} / {money(dining.limit)}
            </span>
          </div>
          <span className="track mt-1.5 block">
            <span style={{ width: `${Math.min(100, (diningUsed / dining.limit) * 100)}%`, background: '#c3a36a' }} />
          </span>
        </div>
      ),
    },
    {
      Icon: TargetIcon,
      title: 'Savings Goals',
      body: 'Name what matters, set a target and follow progress. Spaces keep goal money visibly separate.',
      snippet: (
        <div className="text-[0.8125rem]">
          <div className="flex justify-between">
            <span>{home.name}</span>
            <span className="num">{percent(home.current / home.target)}</span>
          </div>
          <span className="track mt-1.5 block">
            <span style={{ width: `${(home.current / home.target) * 100}%`, background: '#101b2a' }} />
          </span>
        </div>
      ),
    },
    {
      Icon: ListIcon,
      title: 'Transaction Visibility',
      body: 'Who, what, when, status and a signed amount on every row — searchable, filterable and explained in detail.',
      snippet: (
        <div className="flex items-center gap-2.5 text-[0.8125rem]">
          <span className="grid size-8 place-items-center rounded-full bg-mint-soft text-navy">
            <CategoryIcon category="food" size={15} />
          </span>
          <span className="flex-1">Atelier Coffee</span>
          <span className="num font-semibold">{signedMoney(18.4, 'expense')}</span>
        </div>
      ),
    },
  ]
  return (
    <section id="banking" aria-labelledby="banking-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-gold-ink" data-reveal>
              Banking, organized
            </p>
            <h2 id="banking-title" className="display d-xl mt-4 text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Built around the way you manage money.
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Six parts of one product concept. Each is shown working somewhere on this page with the same sample data.
          </p>
        </div>
        <ol className="mt-12 grid border-t border-line md:grid-cols-2">
          {items.map(({ Icon, title, body, snippet }, i) => (
            <li
              key={title}
              className={`grid gap-5 border-b border-line py-8 md:px-8 ${i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0'} sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] sm:items-center`}
              data-reveal
              style={cssVars({ '--reveal-delay': i % 2 })}
            >
              <div>
                <p className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-navy text-white">
                    <Icon size={18} />
                  </span>
                  <span className="num text-[0.8125rem] font-semibold text-gold-ink">0{i + 1}</span>
                </p>
                <h3 className="mt-4 font-display text-[1.25rem] font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-muted">{body}</p>
              </div>
              <div className="rounded-[12px] border border-line bg-white p-4" aria-hidden="true">
                {snippet}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 15 How AURUM works                                                  */
/* ------------------------------------------------------------------ */
export function HowItWorks() {
  const steps = [
    ['See Everything', 'View your illustrative account activity in one organized interface.', 'overview'],
    ['Understand Your Patterns', 'Explore spending categories and financial activity.', 'insights'],
    ['Organize Your Priorities', 'Use budgets and financial goals to structure your own planning.', 'budgets'],
  ] as const
  return (
    <section id="how" aria-labelledby="how-title" className="section border-y border-line bg-white">
      <div className="wrap">
        <p className="eyebrow text-gold-ink" data-reveal>
          How AURUM works
        </p>
        <h2 id="how-title" className="display d-xl mt-4 max-w-3xl text-navy" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          Simple by design. Clear by nature.
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius)] bg-line md:grid-cols-3">
          {steps.map(([title, body, target], i) => (
            <li key={title} className="flex flex-col bg-white p-6 sm:p-8" data-reveal style={cssVars({ '--reveal-delay': i })}>
              <span aria-hidden="true" className="self-start bg-[linear-gradient(transparent_58%,#b5f2d2_58%)] px-1 font-display text-[3rem] leading-none font-semibold text-navy">0{i + 1}</span>
              <h3 className="mt-6 font-display text-[1.35rem] font-semibold text-navy">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 flex-1 text-muted">{body}</p>
              <a href={`#${target}`} onClick={go(target)} className="mt-5 inline-flex min-h-11 items-center self-start text-[0.875rem] font-semibold text-navy">
                <span className="link">See it in the demo →</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 17 Final CTA                                                        */
/* ------------------------------------------------------------------ */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-navy py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(181,242,210,0.16),transparent_65%)]" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="on-dark">
          <p className="eyebrow text-gold" data-reveal>
            {site.tagline}
          </p>
          <h2 id="final-title" className="display d-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Take control of your financial clarity.
          </h2>
          <p className="lede mt-6 max-w-xl text-mist" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            A more thoughtful way to view your money, understand your activity, and organize what comes next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            <a href="#overview" onClick={go('overview')} className="btn btn-mint">
              Explore the AURUM demo <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href="#insights" onClick={go('insights')} className="btn btn-ghost-light">
              Discover the experience
            </a>
          </div>
        </div>
        <div className="panel relative p-5 text-ink sm:p-6" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          <BalanceBlock />
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[0.75rem]">
            {[
              ['Incoming', money(monthIncome)],
              ['Outgoing', money(monthSpending)],
              ['Goals', `${goals.length} active`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[10px] bg-surface p-2.5">
                <p className="text-muted">{k}</p>
                <p className="num mt-0.5 text-[0.8125rem] font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.75rem] text-muted">Dashboard preview · sample data</p>
        </div>
      </div>
    </section>
  )
}
