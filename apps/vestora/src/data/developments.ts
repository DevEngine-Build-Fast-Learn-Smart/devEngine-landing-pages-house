import type { ImageKey } from './images.ts'
import type { LocationId } from './locations.ts'

/**
 * FICTIONAL concept developments. Stage labels describe where an imagined project sits in its
 * design story — they never claim construction progress, approvals or completion dates.
 */

export const stages = ['Concept', 'Design Development', 'Planned', 'Proposed Completion'] as const
export type Stage = (typeof stages)[number]

export interface UnitConfig {
  id: string
  label: string
  beds: number
  baths: number
  /** Approximate internal area, m². */
  area: number
  /** Sample starting price, USD. */
  from: number
  /** Option id inside the development's floor plan, when an illustrative plan exists. */
  planOption?: string
}

export interface Development {
  id: string
  /** Matches the property id used in the collection (detail, map, compare). */
  propertyId: string
  name: string
  location: LocationId
  description: string
  concept: string
  stage: Stage
  startingPrice: number
  units: readonly UnitConfig[]
  gallery: readonly ImageKey[]
  disclosure: string
}

const DISCLOSURE =
  'Concept Development — an illustrative project. Stage, unit configurations, plans and starting prices are for demonstration only; no construction, approval, availability or completion is claimed.'

export const developments: readonly Development[] = [
  {
    id: 'verdan-heights',
    propertyId: 'verdan',
    name: 'Verdan Heights',
    location: 'singapore',
    description: 'A residential concept that layers gardens through every level, with shared landscaped spaces from ground to roof.',
    concept: 'A vertical landscape: planted terraces, shaded walkways and cross-ventilated residences arranged around a central garden void.',
    stage: 'Design Development',
    startingPrice: 980_000,
    units: [
      { id: '2br', label: 'Two-bedroom residence', beds: 2, baths: 2, area: 94, from: 980_000, planOption: '2br' },
      { id: '3br', label: 'Three-bedroom residence', beds: 3, baths: 2, area: 128, from: 1_320_000, planOption: '3br' },
    ],
    gallery: ['verdan2', 'verdan3', 'verdan1'],
    disclosure: DISCLOSURE,
  },
  {
    id: 'cove-residences',
    propertyId: 'cove',
    name: 'Cove Residences',
    location: 'abu-dhabi',
    description: 'Low waterfront apartments with large windows, deep terraces and shared amenities along the water’s edge.',
    concept: 'A long, horizontal building that follows the shoreline, giving every residence a broad terrace and an open view across the bay.',
    stage: 'Concept',
    startingPrice: 1_150_000,
    units: [
      { id: '2br', label: 'Two-bedroom waterfront', beds: 2, baths: 2, area: 112, from: 1_150_000, planOption: '2br' },
      { id: '3br', label: 'Three-bedroom waterfront', beds: 3, baths: 3, area: 148, from: 1_540_000, planOption: '3br' },
    ],
    gallery: ['cove1', 'cove2', 'cove3'],
    disclosure: DISCLOSURE,
  },
]

export const developmentByProperty = Object.fromEntries(developments.map((d) => [d.propertyId, d])) as Record<string, Development>
