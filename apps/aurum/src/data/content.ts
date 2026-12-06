export const recipients = [
  { id: 'maya', name: 'Maya Chen', detail: 'Sample contact · •••• 3381' },
  { id: 'jonah', name: 'Jonah Reyes', detail: 'Sample contact · •••• 9054' },
  { id: 'studio', name: 'Studio Supply', detail: 'Sample business · •••• 1207' },
  { id: 'savings', name: 'Savings Space', detail: 'Your own space · internal' },
] as const

export const transferSpeeds = [
  { id: 'standard', label: 'Standard', eta: 'Shown as 1–2 business days', fee: 0 },
  { id: 'instant', label: 'Instant', eta: 'Shown as within minutes', fee: 1.5 },
] as const

export const faqs = [
  {
    q: 'What is AURUM?',
    a: 'AURUM is a fictional digital banking and personal finance product concept, designed by DevEngine to demonstrate how a modern financial interface could look and behave.',
  },
  {
    q: 'Is AURUM a real bank?',
    a: 'No. AURUM is not a bank, does not hold any banking licence, is not regulated by any authority and does not provide financial services of any kind.',
  },
  {
    q: 'Can I open an account?',
    a: 'No. There is no sign-up, no identity verification and no account to open. The “Sign in” button simply explains that authentication is not part of this demonstration.',
  },
  {
    q: 'Are the account balances real?',
    a: 'No. Every balance, transaction, budget and goal is illustrative sample data written for this design. Nothing is connected to a real account.',
  },
  {
    q: 'Can I transfer money?',
    a: 'No. The transfer flow is a simulation. It ends with a clear “Demo complete — no funds were moved” state, and no payment system or bank API is connected.',
  },
  {
    q: 'Are the payment cards real?',
    a: 'No. The AURUM Signature and AURUM Virtual cards are design concepts. They only show a masked sample of four digits — no valid card numbers, CVVs or PINs exist.',
  },
  {
    q: 'Does AURUM provide financial advice?',
    a: 'No. Budgets, goals and insights are interface examples. Nothing on this page is financial advice or a recommendation.',
  },
  {
    q: 'How does the demonstration work?',
    a: 'Everything runs in your browser using a small sample dataset. Interactions — hiding balances, freezing a card, editing budgets or adjusting goals — change local page state only and reset when you reload.',
  },
  {
    q: 'Can the interface be customized?',
    a: 'Yes. AURUM is a website design available from DevEngine. Colours, typography, copy, data and sections can be adapted for a real product by its own licensed team.',
  },
] as const
