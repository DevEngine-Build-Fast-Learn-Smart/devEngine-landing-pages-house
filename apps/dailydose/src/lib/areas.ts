export type DeliveryAreaId = 'dhanmondi' | 'mirpur' | 'uttara' | 'banani' | 'gulshan' | 'mohammadpur' | 'unsupported'

export type DeliveryArea = {
  id: DeliveryAreaId
  name: string
  city: string
  supported: boolean
  fee: number
  freeThreshold: number
  windowSummary: string
  note: string
}

export const DELIVERY_AREAS: DeliveryArea[] = [
  {
    id: 'dhanmondi',
    name: 'Dhanmondi',
    city: 'Dhaka',
    supported: true,
    fee: 60,
    freeThreshold: 1500,
    windowSummary: 'Morning, afternoon & evening sample slots',
    note: 'Sample demonstration zone: all fresh, chilled & pantry categories enabled.',
  },
  {
    id: 'banani',
    name: 'Banani',
    city: 'Dhaka',
    supported: true,
    fee: 60,
    freeThreshold: 1500,
    windowSummary: 'Morning, afternoon & late evening sample slots',
    note: 'Sample demonstration zone: chill-packed dairy & seafood slots available.',
  },
  {
    id: 'gulshan',
    name: 'Gulshan',
    city: 'Dhaka',
    supported: true,
    fee: 60,
    freeThreshold: 1500,
    windowSummary: 'Morning, afternoon & evening sample slots',
    note: 'Sample demonstration zone: 4 daily demo delivery windows shown.',
  },
  {
    id: 'mohammadpur',
    name: 'Mohammadpur',
    city: 'Dhaka',
    supported: true,
    fee: 70,
    freeThreshold: 1800,
    windowSummary: 'Afternoon & evening sample slots',
    note: 'Sample demonstration zone: standard ৳70 demo basket courier fee.',
  },
  {
    id: 'mirpur',
    name: 'Mirpur',
    city: 'Dhaka',
    supported: true,
    fee: 80,
    freeThreshold: 1800,
    windowSummary: 'Morning & evening sample slots',
    note: 'Sample demonstration zone: scheduled timed windows available.',
  },
  {
    id: 'uttara',
    name: 'Uttara',
    city: 'Dhaka',
    supported: true,
    fee: 90,
    freeThreshold: 2000,
    windowSummary: 'Afternoon & late evening sample slots',
    note: 'Sample demonstration zone: regional Dhaka zone ৳90 demo fee.',
  },
  {
    id: 'unsupported',
    name: 'Outside Dhaka (Test Unsupported)',
    city: 'Regional Check',
    supported: false,
    fee: 0,
    freeThreshold: 0,
    windowSummary: 'Outside sample coverage',
    note: 'Demonstration state: this sample area is outside simulated coverage. Switch back to a Dhaka sample zone to continue checkout.',
  },
]

export const areaById = (id: string): DeliveryArea =>
  DELIVERY_AREAS.find((a) => a.id === id) ?? DELIVERY_AREAS[0]

export type DeliverySlot = {
  id: string
  dayOffset: 0 | 1 | 2
  window: 'Morning' | 'Afternoon' | 'Evening' | 'Late Evening'
  hours: string
  available: boolean
  feeDelta?: number
}

export const DELIVERY_SLOTS: DeliverySlot[] = [
  { id: 'd0-morn', dayOffset: 0, window: 'Morning', hours: '9:00 AM–12:00 PM', available: false },
  { id: 'd0-aft', dayOffset: 0, window: 'Afternoon', hours: '12:00 PM–3:00 PM', available: true },
  { id: 'd0-eve', dayOffset: 0, window: 'Evening', hours: '3:00 PM–6:00 PM', available: true },
  { id: 'd0-late', dayOffset: 0, window: 'Late Evening', hours: '6:00 PM–9:00 PM', available: true },
  { id: 'd1-morn', dayOffset: 1, window: 'Morning', hours: '9:00 AM–12:00 PM', available: true },
  { id: 'd1-aft', dayOffset: 1, window: 'Afternoon', hours: '12:00 PM–3:00 PM', available: true },
  { id: 'd1-eve', dayOffset: 1, window: 'Evening', hours: '3:00 PM–6:00 PM', available: false },
  { id: 'd1-late', dayOffset: 1, window: 'Late Evening', hours: '6:00 PM–9:00 PM', available: true },
  { id: 'd2-morn', dayOffset: 2, window: 'Morning', hours: '9:00 AM–12:00 PM', available: true },
  { id: 'd2-aft', dayOffset: 2, window: 'Afternoon', hours: '12:00 PM–3:00 PM', available: true },
]

export function slotDateLabel(dayOffset: 0 | 1 | 2): string {
  const base = new Date()
  base.setDate(base.getDate() + dayOffset)
  const day = base.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  if (dayOffset === 0) return `Today (${day})`
  if (dayOffset === 1) return `Tomorrow (${day})`
  return day
}
