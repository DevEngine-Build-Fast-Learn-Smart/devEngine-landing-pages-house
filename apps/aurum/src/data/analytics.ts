import { spendCategories, type CategoryId } from './categories.ts'

/**
 * Illustrative year series (Jan–Oct 2026). November is NOT stored here — it is calculated from
 * the transaction list, so the month view and the year view always agree.
 * Each month carries a full category split whose parts sum exactly to its total.
 */
export interface MonthSummary {
  key: string
  label: string
  income: number
  spending: number
  byCategory: Partial<Record<CategoryId, number>>
}

const SHARES: Partial<Record<CategoryId, number>> = {
  housing: 0.39,
  food: 0.16,
  shopping: 0.1,
  transport: 0.04,
  utilities: 0.05,
  subscriptions: 0.012,
  travel: 0.08,
  health: 0.02,
  entertainment: 0.04,
  other: 0.098,
}

const SERIES: [string, number, number][] = [
  ['Jan', 5850, 3105.4],
  ['Feb', 5850, 2984.15],
  ['Mar', 6120, 3312.9],
  ['Apr', 5850, 3051.6],
  ['May', 5850, 3198.25],
  ['Jun', 6400, 3655.3],
  ['Jul', 5850, 3402.75],
  ['Aug', 5850, 3289.1],
  ['Sep', 5850, 3010.45],
  ['Oct', 6050, 3122.6],
]

function split(total: number, monthIndex: number): Partial<Record<CategoryId, number>> {
  const ids = spendCategories.map((c) => c.id)
  // Small deterministic variation per month so the year view is not a flat copy.
  const raw = ids.map((id, i) => (SHARES[id] ?? 0) * (1 + 0.12 * Math.sin(monthIndex * 1.7 + i * 2.3)))
  const sum = raw.reduce((a, b) => a + b, 0)
  const cents = raw.map((r) => Math.round((r / sum) * total * 100))
  const diff = Math.round(total * 100) - cents.reduce((a, b) => a + b, 0)
  cents[0] += diff // put rounding cents on housing so parts sum exactly to the total
  return Object.fromEntries(ids.map((id, i) => [id, cents[i] / 100]))
}

export const yearSeries: MonthSummary[] = SERIES.map(([label, income, spending], i) => ({
  key: `2026-${String(i + 1).padStart(2, '0')}`,
  label,
  income,
  spending,
  byCategory: split(spending, i),
}))
