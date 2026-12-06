export type CategoryId =
  | 'housing'
  | 'food'
  | 'shopping'
  | 'transport'
  | 'utilities'
  | 'subscriptions'
  | 'travel'
  | 'health'
  | 'entertainment'
  | 'other'
  | 'income'

export interface Category {
  id: CategoryId
  label: string
  /** Chart colour (graphic use). Labels always accompany colour. */
  color: string
}

/** A restrained, ordered palette: navy-to-mint ramp plus a few muted accents. */
export const categories: Category[] = [
  { id: 'housing', label: 'Housing', color: '#17304D' },
  { id: 'food', label: 'Food & Dining', color: '#2F7D6B' },
  { id: 'shopping', label: 'Shopping', color: '#6FB59A' },
  { id: 'transport', label: 'Transport', color: '#4C6A8C' },
  { id: 'utilities', label: 'Utilities', color: '#8AA3BD' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#A7C9B8' },
  { id: 'travel', label: 'Travel', color: '#C3A36A' },
  { id: 'health', label: 'Health', color: '#D49A7A' },
  { id: 'entertainment', label: 'Entertainment', color: '#9C8AB4' },
  { id: 'other', label: 'Other', color: '#A9B0B8' },
  { id: 'income', label: 'Income', color: '#4DAD83' },
]

export const spendCategories = categories.filter((c) => c.id !== 'income')
export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id) ?? categories[categories.length - 1]
