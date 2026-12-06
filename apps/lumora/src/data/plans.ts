/**
 * Illustrative membership concepts. Nothing can be purchased — plan CTAs open an honest
 * "this is a concept" information dialog. Prices are sample figures only.
 */
export type PlanId = 'starter' | 'plus' | 'pro'

export interface Plan {
  id: PlanId
  name: string
  price: number
  cadence: string
  summary: string
  features: readonly string[]
  featured?: boolean
  cta: string
}

export const plans: readonly Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    cadence: 'Free',
    summary: 'For exploring what LUMORA could feel like.',
    features: ['Selected free course previews', 'Limited sample lessons', 'Learning path discovery', 'Basic dashboard demonstration'],
    cta: 'Start exploring',
  },
  {
    id: 'plus',
    name: 'Plus',
    price: 12,
    cadence: 'per month',
    summary: 'For steady, structured learning.',
    features: ['Full demonstration catalog concept', 'Structured learning paths', 'Practice and assessment demos', 'Progress tracking concept', 'Project-based learning'],
    featured: true,
    cta: 'Explore Plus',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 24,
    cadence: 'per month',
    summary: 'For a deeper, extended journey.',
    features: ['Extended learning journey concept', 'Additional project collections', 'Advanced learning pathways', 'Detailed progress views', 'Expanded dashboard experience'],
    cta: 'Explore Pro',
  },
]

/** Comparison rows: value per plan — true / false / short text. */
export const comparison: readonly { feature: string; values: Record<PlanId, boolean | string> }[] = [
  { feature: 'Course previews', values: { starter: 'Selected', plus: 'Full catalog', pro: 'Full catalog' } },
  { feature: 'Sample lessons', values: { starter: 'Limited', plus: true, pro: true } },
  { feature: 'Learning paths', values: { starter: 'Discover', plus: true, pro: 'Advanced paths' } },
  { feature: 'Knowledge checks', values: { starter: false, plus: true, pro: true } },
  { feature: 'Practice projects', values: { starter: false, plus: true, pro: 'Extra collections' } },
  { feature: 'Progress views', values: { starter: 'Basic', plus: true, pro: 'Detailed' } },
  { feature: 'Learning dashboard', values: { starter: 'Basic', plus: true, pro: 'Expanded' } },
]
