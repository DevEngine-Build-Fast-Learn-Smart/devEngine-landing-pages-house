import type { AccountSpace } from './accounts.ts'

/**
 * Financial goals. The Savings Space balance ($8,950) is split across three goals and the
 * Travel Space ($3,250) holds the Travel Fund, so goal values and space balances agree.
 */
export interface Goal {
  id: string
  name: string
  space: AccountSpace['id']
  target: number
  current: number
  deadline: string
  note: string
}

export const goals: Goal[] = [
  { id: 'home', name: 'Future Home', space: 'savings', target: 25000, current: 4750, deadline: 'Dec 2028', note: 'A deposit for a first home.' },
  { id: 'travel', name: 'Travel Fund', space: 'travel', target: 8000, current: 3250, deadline: 'Aug 2027', note: 'A long trip, planned well ahead.' },
  { id: 'emergency', name: 'Emergency Reserve', space: 'savings', target: 6000, current: 3200, deadline: 'Jun 2027', note: 'A calm buffer for the unexpected.' },
  { id: 'workspace', name: 'New Workspace', space: 'savings', target: 2500, current: 1000, deadline: 'Mar 2027', note: 'A desk, a chair and better light.' },
]
