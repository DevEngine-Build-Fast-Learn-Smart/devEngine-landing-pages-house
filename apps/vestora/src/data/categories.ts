/** Property categories (the type chips), amenities, views, styles and presentation statuses. */

export type CategoryId = 'villa' | 'apartment' | 'penthouse' | 'townhouse' | 'residence' | 'development'

export const categories: readonly { id: CategoryId; label: string; singular: string }[] = [
  { id: 'villa', label: 'Villas', singular: 'Villa' },
  { id: 'apartment', label: 'Apartments', singular: 'Apartment' },
  { id: 'penthouse', label: 'Penthouses', singular: 'Penthouse' },
  { id: 'townhouse', label: 'Townhouses', singular: 'Townhouse' },
  { id: 'residence', label: 'Residences', singular: 'Residence' },
  { id: 'development', label: 'New Developments', singular: 'New Development' },
]

export type AmenityId = 'pool' | 'terrace' | 'garden' | 'parking' | 'smart' | 'waterfront' | 'city-view'

export const amenities: readonly { id: AmenityId; label: string }[] = [
  { id: 'pool', label: 'Pool' },
  { id: 'terrace', label: 'Private Terrace' },
  { id: 'garden', label: 'Garden' },
  { id: 'parking', label: 'Parking' },
  { id: 'smart', label: 'Smart Home Concept' },
  { id: 'waterfront', label: 'Waterfront' },
  { id: 'city-view', label: 'City View' },
]

export type ViewId = 'city' | 'water' | 'garden' | 'skyline' | 'courtyard'

export const views: readonly { id: ViewId; label: string }[] = [
  { id: 'city', label: 'City' },
  { id: 'skyline', label: 'Skyline' },
  { id: 'water', label: 'Water' },
  { id: 'garden', label: 'Garden' },
  { id: 'courtyard', label: 'Courtyard' },
]

export type StyleId = 'contemporary' | 'minimal' | 'mediterranean' | 'heritage' | 'tropical'

export const styles: readonly { id: StyleId; label: string }[] = [
  { id: 'contemporary', label: 'Contemporary' },
  { id: 'minimal', label: 'Nordic minimal' },
  { id: 'mediterranean', label: 'Mediterranean' },
  { id: 'heritage', label: 'Period conversion' },
  { id: 'tropical', label: 'Tropical modern' },
]

export type StatusId = 'new' | 'open' | 'private' | 'concept'

/** Presentation status — how a (fictional) listing is shown. Never an availability or legal status. */
export const statuses: readonly { id: StatusId; label: string }[] = [
  { id: 'new', label: 'New to the collection' },
  { id: 'open', label: 'Open presentation' },
  { id: 'private', label: 'Private presentation' },
  { id: 'concept', label: 'Concept development' },
]

export const label = <T extends string>(list: readonly { id: T; label: string }[], id: T) => list.find((x) => x.id === id)?.label ?? id
