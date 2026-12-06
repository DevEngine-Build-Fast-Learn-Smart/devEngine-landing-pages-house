import { yearSeries } from '../data/analytics.ts'
import { spendCategories, type CategoryId } from '../data/categories.ts'
import { transactions, type Transaction, type TxType } from '../data/transactions.ts'

/* ------------------------------------------------------------------ */
/* Formatting                                                          */
/* ------------------------------------------------------------------ */
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const money = (n: number) => usd.format(n)
export const moneyShort = (n: number) => usd0.format(n)
/** "+$5,850.00" / "−$18.40" — the sign is text, never colour alone. */
export const signedMoney = (amount: number, type: TxType) => `${type === 'income' ? '+' : '−'}${usd.format(amount)}`
export const percent = (n: number, digits = 0) => `${(n * 100).toFixed(digits)}%`
const round2 = (n: number) => Math.round(n * 100) / 100

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
const longDateFmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const toDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const shortDate = (iso: string) => dateFmt.format(toDate(iso))
export const longDate = (iso: string) => longDateFmt.format(toDate(iso))

/* ------------------------------------------------------------------ */
/* Totals — all derived from the one transaction list                  */
/* ------------------------------------------------------------------ */
export const sum = (list: Transaction[], type: TxType) => round2(list.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0))

export const monthIncome = sum(transactions, 'income')
export const monthSpending = sum(transactions, 'expense')

export function categoryTotals(list: Transaction[]): Record<string, number> {
  const out: Record<string, number> = {}
  for (const t of list) if (t.type === 'expense') out[t.category] = round2((out[t.category] ?? 0) + t.amount)
  return out
}

export const monthByCategory = categoryTotals(transactions)

/* ------------------------------------------------------------------ */
/* Time ranges for Insights                                            */
/* ------------------------------------------------------------------ */
export type Range = 'week' | 'month' | 'year'

export interface Bar {
  key: string
  label: string
  spending: number
  income: number
}

export interface RangeData {
  range: Range
  title: string
  periodLabel: string
  bars: Bar[]
  income: number
  spending: number
  byCategory: Record<string, number>
  /** Change vs the previous comparable period, or null when there is no fair comparison. */
  previousSpending: number | null
  activity: Transaction[]
}

const dayOf = (t: Transaction) => Number(t.date.slice(8, 10))
const inDays = (from: number, to: number) => transactions.filter((t) => dayOf(t) >= from && dayOf(t) <= to)

function weekData(): RangeData {
  const list = inDays(22, 28)
  const bars: Bar[] = Array.from({ length: 7 }, (_, i) => {
    const day = 22 + i
    const dayList = inDays(day, day)
    const label = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(new Date(2026, 10, day))
    return { key: `d${day}`, label, spending: sum(dayList, 'expense'), income: sum(dayList, 'income') }
  })
  return {
    range: 'week',
    title: 'This week',
    periodLabel: 'Nov 22 – 28, 2026 (sample week)',
    bars,
    income: sum(list, 'income'),
    spending: sum(list, 'expense'),
    byCategory: categoryTotals(list),
    previousSpending: sum(inDays(15, 21), 'expense'),
    activity: [...list].reverse(),
  }
}

const WEEKS: [string, number, number][] = [
  ['Nov 1–7', 1, 7],
  ['Nov 8–14', 8, 14],
  ['Nov 15–21', 15, 21],
  ['Nov 22–30', 22, 30],
]

function monthData(): RangeData {
  return {
    range: 'month',
    title: 'This month',
    periodLabel: 'November 2026 (sample month)',
    bars: WEEKS.map(([label, from, to]) => {
      const list = inDays(from, to)
      return { key: label, label, spending: sum(list, 'expense'), income: sum(list, 'income') }
    }),
    income: monthIncome,
    spending: monthSpending,
    byCategory: monthByCategory,
    previousSpending: yearSeries[yearSeries.length - 1].spending,
    activity: [...transactions].reverse(),
  }
}

function yearData(): RangeData {
  const months: Bar[] = [
    ...yearSeries.map((m) => ({ key: m.key, label: m.label, spending: m.spending, income: m.income })),
    { key: '2026-11', label: 'Nov', spending: monthSpending, income: monthIncome },
  ]
  const byCategory: Record<string, number> = {}
  for (const m of yearSeries) for (const [k, v] of Object.entries(m.byCategory)) byCategory[k] = round2((byCategory[k] ?? 0) + (v ?? 0))
  for (const [k, v] of Object.entries(monthByCategory)) byCategory[k] = round2((byCategory[k] ?? 0) + v)
  return {
    range: 'year',
    title: 'This year',
    periodLabel: 'Jan – Nov 2026 (sample year)',
    bars: months,
    income: round2(months.reduce((s, m) => s + m.income, 0)),
    spending: round2(months.reduce((s, m) => s + m.spending, 0)),
    byCategory,
    previousSpending: null,
    activity: [...transactions].reverse(),
  }
}

export const rangeData: Record<Range, RangeData> = { week: weekData(), month: monthData(), year: yearData() }

/** Categories sorted by spend for a range, with shares; zero-spend categories are omitted. */
export function breakdown(byCategory: Record<string, number>) {
  const total = Object.values(byCategory).reduce((a, b) => a + b, 0)
  return spendCategories
    .map((c) => ({ ...c, amount: byCategory[c.id] ?? 0, share: total ? (byCategory[c.id] ?? 0) / total : 0 }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount)
}

export const spentIn = (category: CategoryId) => monthByCategory[category] ?? 0
