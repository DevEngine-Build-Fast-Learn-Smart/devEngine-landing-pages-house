import type { CategoryId } from './categories.ts'

/** Illustrative monthly budget limits. "Used" is always calculated from transactions. */
export interface Budget {
  category: CategoryId
  label: string
  limit: number
}

export const budgets: Budget[] = [
  { category: 'food', label: 'Dining', limit: 450 },
  { category: 'shopping', label: 'Shopping', limit: 400 },
  { category: 'transport', label: 'Transportation', limit: 150 },
  { category: 'utilities', label: 'Utilities', limit: 180 },
  { category: 'entertainment', label: 'Entertainment', limit: 150 },
  { category: 'travel', label: 'Travel', limit: 300 },
]
