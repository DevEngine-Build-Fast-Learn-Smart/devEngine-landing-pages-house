/**
 * ILLUSTRATIVE membership plans. Every price and feature is a demonstration value, not a real
 * offer. There is no payment, account, subscription, renewal or class-access system behind them.
 */
export type PlanId = 'starter' | 'core' | 'unlimited'

export interface Plan {
  id: PlanId
  name: string
  price: number
  /** Billing cadence label — Starter is a one-off introductory package. */
  cadence: string
  audience: string
  features: readonly string[]
  featured?: boolean
}

export const plans: readonly Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    cadence: 'one-off intro',
    audience: 'For people discovering PULSEFORM.',
    features: ['Introductory studio experience', 'Limited session package', 'Access to selected classes'],
  },
  {
    id: 'core',
    name: 'Core',
    price: 89,
    cadence: 'per month',
    audience: 'For members building a regular training routine.',
    features: ['Monthly class package', 'Access to selected training formats', 'Regular booking access', 'Member experience benefits'],
    featured: true,
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 139,
    cadence: 'per month',
    audience: 'For people seeking flexible training access.',
    features: ['Unlimited sample class access', 'Access to the full program collection', 'Priority booking concept', 'Additional demo member benefits'],
  },
]

export const planById = Object.fromEntries(plans.map((p) => [p.id, p])) as Record<PlanId, Plan>

/** Comparison rows: what each plan includes in the illustration (true / false / short text). */
export const comparison: readonly { label: string; values: Record<PlanId, boolean | string> }[] = [
  { label: 'Sample sessions', values: { starter: '3 intro sessions', core: 'Monthly package', unlimited: 'Unlimited' } },
  { label: 'Training programs', values: { starter: 'FORM · FLOW · RESTORE', core: 'Selected formats', unlimited: 'All six programs' } },
  { label: 'Guided first visit', values: { starter: true, core: true, unlimited: true } },
  { label: 'Regular booking access', values: { starter: false, core: true, unlimited: true } },
  { label: 'Priority booking concept', values: { starter: false, core: false, unlimited: true } },
  { label: 'Member experience benefits', values: { starter: false, core: true, unlimited: true } },
]

/** Introductory packages a visitor can pair with any plan (no price — illustrative add-ons). */
export const introPackages = [
  { id: 'none', label: 'No intro package', note: 'Start directly with the plan.' },
  { id: 'walkthrough', label: 'Studio walkthrough', note: 'A guided tour of each training area before your first class.' },
  { id: 'coach-intro', label: 'Coach introduction', note: 'A short conversation with a coach about the programs that interest you.' },
  { id: 'taster-week', label: 'Program taster week', note: 'A suggested week sampling strength, conditioning and mobility.' },
] as const

export type IntroPackageId = (typeof introPackages)[number]['id']
