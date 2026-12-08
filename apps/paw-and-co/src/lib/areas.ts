export type DeliveryAreaId =
  | 'dhanmondi'
  | 'banani'
  | 'gulshan'
  | 'mohammadpur'
  | 'mirpur'
  | 'uttara'
  | 'unsupported'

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
    fee: 80,
    freeThreshold: 2200,
    windowSummary: 'Morning, afternoon & evening sample slots',
    note: 'Sample demonstration zone: all dog & cat products available for simulated dispatch.',
  },
  {
    id: 'banani',
    name: 'Banani',
    city: 'Dhaka',
    supported: true,
    fee: 80,
    freeThreshold: 2200,
    windowSummary: 'Morning, afternoon & evening sample slots',
    note: 'Sample demonstration zone: dry food, beds, crates & everyday supplies enabled.',
  },
  {
    id: 'gulshan',
    name: 'Gulshan',
    city: 'Dhaka',
    supported: true,
    fee: 80,
    freeThreshold: 2200,
    windowSummary: 'Same-day sample afternoon & evening windows',
    note: 'Sample demonstration zone: full pet catalog preview active.',
  },
  {
    id: 'mohammadpur',
    name: 'Mohammadpur',
    city: 'Dhaka',
    supported: true,
    fee: 90,
    freeThreshold: 2500,
    windowSummary: 'Afternoon & evening sample slots',
    note: 'Sample demonstration zone: ৳90 sample courier rate below threshold.',
  },
  {
    id: 'mirpur',
    name: 'Mirpur',
    city: 'Dhaka',
    supported: true,
    fee: 100,
    freeThreshold: 2500,
    windowSummary: 'Morning & evening sample slots',
    note: 'Sample demonstration zone: timed courier simulation.',
  },
  {
    id: 'uttara',
    name: 'Uttara',
    city: 'Dhaka',
    supported: true,
    fee: 120,
    freeThreshold: 2800,
    windowSummary: 'Scheduled next-day sample windows',
    note: 'Sample demonstration zone: outer Dhaka demonstration tier.',
  },
  {
    id: 'unsupported',
    name: 'Outside Dhaka (Test Unsupported)',
    city: 'Regional Check',
    supported: false,
    fee: 0,
    freeThreshold: 0,
    windowSummary: 'Outside sample coverage',
    note: 'Demonstration state: this zone illustrates an unsupported area warning. Switch back to a Dhaka sample zone to submit demo checkout.',
  },
]

export const areaById = (id: string): DeliveryArea =>
  DELIVERY_AREAS.find((a) => a.id === id) ?? DELIVERY_AREAS[0]

export type DeliverySlot = {
  id: string
  dayOffset: number
  label: string
  hours: string
}

export const DELIVERY_SLOTS: DeliverySlot[] = [
  { id: 'slot-morning', dayOffset: 1, label: 'Morning Drop', hours: '9:00 AM – 12:00 PM' },
  { id: 'slot-afternoon', dayOffset: 1, label: 'Afternoon Drop', hours: '2:00 PM – 5:00 PM' },
  { id: 'slot-evening', dayOffset: 1, label: 'Evening Drop', hours: '6:00 PM – 9:00 PM' },
  { id: 'slot-weekend', dayOffset: 2, label: 'Next-Day Standard', hours: '11:00 AM – 4:00 PM' },
]

export function slotDateLabel(dayOffset: number): string {
  const dt = new Date()
  dt.setDate(dt.getDate() + dayOffset)
  return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
