import type { CategoryId } from './categories.ts'

/**
 * Sample activity for the fictional demonstration month (November 2026).
 * Every chart, budget and total on the page is calculated from this list.
 */
export type TxType = 'income' | 'expense'
export type TxStatus = 'Completed' | 'Pending'

export interface Transaction {
  id: string
  merchant: string
  description: string
  category: CategoryId
  /** Positive number; direction comes from `type`. */
  amount: number
  /** ISO date within the sample month. */
  date: string
  type: TxType
  status: TxStatus
  /** Clearly fictional reference. */
  reference: string
  card?: 'signature' | 'virtual'
}

const t = (
  n: number,
  merchant: string,
  description: string,
  category: CategoryId,
  amount: number,
  day: number,
  type: TxType = 'expense',
  status: TxStatus = 'Completed',
  card?: Transaction['card'],
): Transaction => ({
  id: `tx-${String(n).padStart(2, '0')}`,
  merchant,
  description,
  category,
  amount,
  date: `2026-11-${String(day).padStart(2, '0')}`,
  type,
  status,
  reference: `DEMO-${String(2600 + n * 37).padStart(6, '0')}`,
  card,
})

export const transactions: Transaction[] = [
  t(1, 'Salary Deposit', 'Monthly salary — sample employer', 'income', 5200, 1, 'income'),
  t(2, 'Home Rent', 'Monthly rent contribution', 'housing', 1250, 1),
  t(3, 'Northline Market', 'Weekly groceries', 'food', 186.4, 3, 'expense', 'Completed', 'signature'),
  t(4, 'Urban Transit', 'Monthly transit pass', 'transport', 64, 3, 'expense', 'Completed', 'signature'),
  t(5, 'Cloud Services', 'Storage plan', 'subscriptions', 19.99, 5, 'expense', 'Completed', 'virtual'),
  t(6, 'Atelier Coffee', 'Coffee & pastry', 'food', 18.4, 6, 'expense', 'Completed', 'signature'),
  t(7, 'Home Utilities', 'Electricity & water', 'utilities', 142.6, 8),
  t(8, 'Studio Supply', 'Sketchbooks and pens', 'shopping', 126.3, 9, 'expense', 'Completed', 'signature'),
  t(9, 'Internal Demo Transfer', 'Moved to Savings Space', 'other', 400, 10),
  t(10, 'Monthly Subscription', 'Streaming plan', 'subscriptions', 15.99, 12, 'expense', 'Completed', 'virtual'),
  t(11, 'Green Basket', 'Fresh produce', 'food', 94.25, 13, 'expense', 'Completed', 'signature'),
  t(12, 'Freelance Payment', 'Design project — sample client', 'income', 650, 14, 'income'),
  t(13, 'Skyline Rail', 'Weekend rail tickets', 'travel', 340, 15, 'expense', 'Completed', 'signature'),
  t(14, 'Everyday Dining', 'Dinner with friends', 'food', 72.8, 17, 'expense', 'Completed', 'signature'),
  t(15, 'Linen & Co', 'Bedding', 'shopping', 210, 18, 'expense', 'Completed', 'virtual'),
  t(16, 'Wellspring Pharmacy', 'Pharmacy essentials', 'health', 46.2, 20, 'expense', 'Completed', 'signature'),
  t(17, 'Metro Ride', 'Late ride home', 'transport', 28.5, 22, 'expense', 'Completed', 'signature'),
  t(18, 'Paper & Thread', 'Birthday gift', 'other', 64.77, 23, 'expense', 'Completed', 'signature'),
  t(19, 'Everyday Dining', 'Lunch', 'food', 48.6, 25, 'expense', 'Completed', 'signature'),
  t(20, 'Harbour Hall', 'Concert tickets', 'entertainment', 80, 26, 'expense', 'Pending', 'virtual'),
  t(21, 'Cinema Lumen', 'Evening screening', 'entertainment', 32, 28, 'expense', 'Pending', 'signature'),
]

export const transactionById = (id: string) => transactions.find((tx) => tx.id === id)
