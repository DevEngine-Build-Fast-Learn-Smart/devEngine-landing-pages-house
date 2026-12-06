/**
 * Demonstration cards. Only a masked sample of the last four digits is ever shown.
 * No valid card numbers, CVVs, PINs or payment credentials exist anywhere in this project.
 */
export interface DemoCard {
  id: 'signature' | 'virtual'
  name: string
  kind: string
  last4: string
  holder: string
  expiry: string
  accountId: 'everyday'
  tone: 'navy' | 'mint'
}

export const cards: DemoCard[] = [
  { id: 'signature', name: 'AURUM Signature', kind: 'Physical card concept', last4: '4821', holder: 'A. MORGAN · SAMPLE', expiry: '09/29', accountId: 'everyday', tone: 'navy' },
  { id: 'virtual', name: 'AURUM Virtual', kind: 'Virtual card concept', last4: '7350', holder: 'A. MORGAN · SAMPLE', expiry: '03/28', accountId: 'everyday', tone: 'mint' },
]

export const cardById = (id: DemoCard['id']) => cards.find((c) => c.id === id)!
