/** Conceptual account "spaces" — illustrative demonstration data, not real accounts. */
export interface AccountSpace {
  id: 'everyday' | 'savings' | 'travel'
  name: string
  description: string
  balance: number
  maskedRef: string
}

export const accounts: AccountSpace[] = [
  { id: 'everyday', name: 'Everyday Account', description: 'Day-to-day spending and incoming payments', balance: 12480.5, maskedRef: '•••• 2041' },
  { id: 'savings', name: 'Savings Space', description: 'Set aside for longer-term goals', balance: 8950, maskedRef: '•••• 7716' },
  { id: 'travel', name: 'Travel Space', description: 'Kept separate for the next journey', balance: 3250, maskedRef: '•••• 5530' },
]

export const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0)
export const accountById = (id: AccountSpace['id']) => accounts.find((a) => a.id === id)!
