import { locationById } from '../data/locations.ts'
import type { Property } from '../data/properties.ts'

/** "City, Country" for a property. */
export const placeOf = (p: Pick<Property, 'location'>) => {
  const l = locationById[p.location]
  return `${l.name}, ${l.country}`
}

/** Local calendar date as YYYY-MM-DD (for <input type="date"> bounds). */
export const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
