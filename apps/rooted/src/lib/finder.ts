import { defaultConfig, priceOf, products, type Config, type Difficulty, type Light, type Product, type Space } from '../data/catalog.ts'

export type SizePref = 'Mini or small' | 'Medium' | 'Large' | 'No preference'
export type Budget = 'Up to ৳1,000' | 'Up to ৳2,000' | 'Up to ৳4,000' | 'Any budget'
export type Answers = { room?: Space; light?: Light; size?: SizePref; care?: Difficulty; budget?: Budget }
export type Match = { product: Product; config: Config; price: number; score: number; reasons: string[]; cautions: string[] }

export const ROOMS: Space[] = ['Living Room', 'Bedroom', 'Desk', 'Balcony', 'Workspace']
export const LIGHTS: Light[] = ['Low indirect light', 'Medium indirect light', 'Bright indirect light', 'Direct sunlight']
export const SIZES: SizePref[] = ['Mini or small', 'Medium', 'Large', 'No preference']
export const CARE: Difficulty[] = ['Beginner Friendly', 'Easy Care', 'Moderate Care', 'Advanced Care']
export const BUDGETS: Budget[] = ['Up to ৳1,000', 'Up to ৳2,000', 'Up to ৳4,000', 'Any budget']
const LIMIT: Record<Budget, number> = { 'Up to ৳1,000': 1000, 'Up to ৳2,000': 2000, 'Up to ৳4,000': 4000, 'Any budget': Infinity }
const SIZE_LABELS: Record<SizePref, string[]> = { 'Mini or small': ['Mini', 'Small'], Medium: ['Medium'], Large: ['Large'], 'No preference': [] }

const plants = products.filter((p) => p.care)

/** Plants whose light data is not verified are never recommended — they are listed separately instead. */
export const unverifiedLight = plants.filter((p) => !p.care?.light)

/**
 * Deterministic, transparent matching — no AI. Hard rules: verified light must include the chosen light,
 * a care rating (if confirmed) must not exceed the shopper's comfort, and some size must fit the budget.
 * Soft score: preferred size available (+2), confirmed care rating within comfort (+2), suggested room (+1).
 */
export function match(a: Required<Answers>): Match[] {
  const out: Match[] = []
  for (const p of plants) {
    const care = p.care!
    if (!care.light?.includes(a.light)) continue
    const comfort = CARE.indexOf(a.care)
    const level = care.difficulty ? CARE.indexOf(care.difficulty) : -1
    if (level > comfort) continue

    const wanted = SIZE_LABELS[a.size]
    const options = p.sizes
      .map((s, i) => ({ s, config: defaultConfig(p, i) }))
      .map((o) => ({ ...o, price: priceOf(p, o.config) }))
      .filter((o) => o.price <= LIMIT[a.budget])
    if (!options.length) continue
    const preferred = options.find((o) => wanted.includes(o.s.label))
    const pick = preferred ?? options[0]

    const reasons = [`Sourced light data includes ${a.light.toLowerCase()}.`]
    const cautions: string[] = []
    let score = 0
    if (preferred) {
      score += 2
      reasons.push(`Available in ${pick.s.label.toLowerCase()} (${pick.s.plantHeight}).`)
    } else if (a.size !== 'No preference') cautions.push(`Not offered in your preferred size — showing ${pick.s.label.toLowerCase()}.`)
    if (level >= 0) {
      score += 2
      reasons.push(`Rated ${care.difficulty?.toLowerCase()} from our cited sources.`)
    } else cautions.push('Care level not yet rated from our sources.')
    if (p.spaces.includes(a.room)) {
      score += 1
      reasons.push(`Suits a ${a.room.toLowerCase()} in our placement notes.`)
    }
    if (a.room === 'Balcony') cautions.push('Our sources describe sheltered positions — check heat, wind and rain on your balcony.')
    reasons.push(`Fits your budget at ${pick.price.toLocaleString('en-US')} BDT with a nursery pot.`)
    out.push({ product: p, config: pick.config, price: pick.price, score, reasons, cautions })
  }
  return out.sort((x, y) => y.score - x.score || x.price - y.price).slice(0, 3)
}
