/**
 * Illustrative floor plans — original schematic layouts drawn as SVG from this data.
 * Geometry is in approximate metres on a loose grid; it is NOT to scale and NOT a construction
 * drawing. Each room carries an approximate area label, and the internal rooms of a level
 * (outdoor spaces excluded) sum to that level's stated area.
 */

export type RoomKind = 'living' | 'sleep' | 'wet' | 'service' | 'outdoor' | 'void'

export interface Room {
  label: string
  x: number
  y: number
  w: number
  h: number
  /** Approximate area in m². */
  area: number
  kind: RoomKind
}

export interface PlanOption {
  id: string
  label: string
  rooms: readonly Room[]
}

export interface FloorPlan {
  /** 'levels' = floors of one residence · 'units' = unit configurations of a development. */
  mode: 'levels' | 'units'
  options: readonly PlanOption[]
}

const r = (label: string, x: number, y: number, w: number, h: number, area: number, kind: RoomKind = 'living'): Room => ({ label, x, y, w, h, area, kind })

export const internalArea = (o: PlanOption) => o.rooms.filter((x) => x.kind !== 'outdoor' && x.kind !== 'void').reduce((s, x) => s + x.area, 0)
export const outdoorArea = (o: PlanOption) => o.rooms.filter((x) => x.kind === 'outdoor').reduce((s, x) => s + x.area, 0)

export const floorPlans = {
  solis: {
    mode: 'levels',
    options: [
      {
        id: 'ground',
        label: 'Ground level',
        rooms: [
          r('Living & dining', 0, 0, 7, 8, 56),
          r('Kitchen', 7, 0, 4, 4.5, 20, 'service'),
          r('Entry & stair', 7, 4.5, 4, 3.5, 14, 'service'),
          r('Guest suite', 11, 0, 4, 5, 20, 'sleep'),
          r('Bath', 11, 5, 4, 3, 12, 'wet'),
          r('Courtyard', 0, 8, 9, 5, 45, 'outdoor'),
          r('Pool terrace', 9, 8, 6, 5, 30, 'outdoor'),
        ],
      },
      {
        id: 'upper',
        label: 'Upper level',
        rooms: [
          r('Main bedroom', 0, 0, 6, 5, 28, 'sleep'),
          r('Ensuite', 0, 5, 3.5, 3, 10, 'wet'),
          r('Dressing', 3.5, 5, 2.5, 3, 7, 'service'),
          r('Landing', 6, 0, 2.5, 8, 12, 'service'),
          r('Bedroom', 8.5, 0, 6.5, 4.5, 20, 'sleep'),
          r('Bath', 8.5, 4.5, 3, 3.5, 7, 'wet'),
          r('Study', 11.5, 4.5, 3.5, 3.5, 8),
        ],
      },
    ],
  },
  meridian: {
    mode: 'levels',
    options: [
      {
        id: 'main',
        label: 'Main level',
        rooms: [
          r('Living', 0, 0, 9, 7, 70),
          r('Dining', 9, 0, 5, 7, 32),
          r('Kitchen', 14, 0, 6, 4, 26, 'service'),
          r('Entry', 14, 4, 4, 3, 12, 'service'),
          r('Powder', 18, 4, 2, 3, 4, 'wet'),
          r('Main suite', 0, 7, 6, 5, 34, 'sleep'),
          r('Ensuite', 6, 7, 3, 5, 14, 'wet'),
          r('Bedroom', 9, 7, 4.5, 5, 22, 'sleep'),
          r('Bath', 13.5, 7, 2, 5, 8, 'wet'),
          r('Bedroom', 15.5, 7, 4.5, 5, 22, 'sleep'),
        ],
      },
      {
        id: 'roof',
        label: 'Roof terrace',
        rooms: [
          r('Pavilion lounge', 0, 0, 6, 5, 31),
          r('Studio bedroom', 6, 0, 5, 5, 28, 'sleep'),
          r('Bath', 11, 0, 2.5, 5, 9, 'wet'),
          r('Plunge pool', 13.5, 0, 6.5, 5, 24, 'outdoor'),
          r('Private terrace', 0, 5, 20, 7, 120, 'outdoor'),
        ],
      },
    ],
  },
  alder: {
    mode: 'levels',
    options: [
      {
        id: 'ground',
        label: 'Ground level',
        rooms: [
          r('Living', 0, 0, 7, 5, 32),
          r('Kitchen & dining', 7, 0, 5, 5, 26, 'service'),
          r('Entry', 0, 5, 3, 4, 10, 'service'),
          r('Bath', 3, 5, 2.5, 4, 8, 'wet'),
          r('Stair', 5.5, 5, 2, 4, 6, 'service'),
          r('Study', 7.5, 5, 4.5, 4, 14),
        ],
      },
      {
        id: 'upper',
        label: 'Upper level',
        rooms: [
          r('Main bedroom', 0, 0, 5.5, 5, 26, 'sleep'),
          r('Bedroom', 5.5, 0, 3.5, 5, 16, 'sleep'),
          r('Bedroom', 9, 0, 3, 5, 14, 'sleep'),
          r('Bath', 0, 5, 3.5, 4, 12, 'wet'),
          r('Landing', 3.5, 5, 3, 4, 8, 'service'),
          r('Reading loft', 6.5, 5, 5.5, 4, 14),
        ],
      },
    ],
  },
  verda: {
    mode: 'levels',
    options: [
      {
        id: 'ground',
        label: 'Ground level',
        rooms: [
          r('Living', 0, 0, 8, 9, 62),
          r('Kitchen', 8, 0, 5, 5, 26, 'service'),
          r('Dining', 13, 0, 5, 5, 24),
          r('Entry', 8, 5, 3, 4, 10, 'service'),
          r('Guest bedroom', 11, 5, 4.5, 4, 18, 'sleep'),
          r('Bath', 15.5, 5, 2.5, 4, 8, 'wet'),
          r('Terrace', 0, 9, 12, 4, 48, 'outdoor'),
          r('Garden', 12, 9, 6, 4, 24, 'outdoor'),
        ],
      },
      {
        id: 'upper',
        label: 'Upper level',
        rooms: [
          r('Main suite', 0, 0, 7, 5.5, 34, 'sleep'),
          r('Ensuite', 0, 5.5, 4, 3.5, 12, 'wet'),
          r('Dressing', 4, 5.5, 3, 3.5, 8, 'service'),
          r('Landing', 7, 0, 3, 9, 14, 'service'),
          r('Bedroom', 10, 0, 4, 5, 18, 'sleep'),
          r('Bedroom', 14, 0, 4, 5, 18, 'sleep'),
          r('Bath', 10, 5, 4, 4, 10, 'wet'),
          r('Shower room', 14, 5, 4, 4, 6, 'wet'),
        ],
      },
    ],
  },
  rowan: {
    mode: 'levels',
    options: [
      {
        id: 'main',
        label: 'Apartment',
        rooms: [
          r('Living & dining', 0, 0, 7.5, 5.5, 42),
          r('Kitchen', 0, 5.5, 4, 4.5, 15, 'service'),
          r('Hall', 4, 5.5, 3.5, 4.5, 10, 'service'),
          r('Main bedroom', 7.5, 0, 5.5, 4, 18, 'sleep'),
          r('Bath', 7.5, 4, 3, 2.5, 6, 'wet'),
          r('Ensuite', 10.5, 4, 2.5, 2.5, 5, 'wet'),
          r('Bedroom', 7.5, 6.5, 5.5, 3.5, 16, 'sleep'),
        ],
      },
    ],
  },
  kora: {
    mode: 'levels',
    options: [
      {
        id: 'ground',
        label: 'Ground level',
        rooms: [
          r('Living', 0, 0, 6, 7, 36),
          r('Courtyard', 6, 0, 4, 7, 28, 'outdoor'),
          r('Kitchen & dining', 10, 0, 4, 7, 26, 'service'),
          r('Entry', 0, 7, 4, 4, 12, 'service'),
          r('Guest bedroom', 4, 7, 6, 4, 18, 'sleep'),
          r('Bath', 10, 7, 4, 4, 8, 'wet'),
        ],
      },
      {
        id: 'upper',
        label: 'Upper level',
        rooms: [
          r('Main bedroom', 0, 0, 6, 6, 28, 'sleep'),
          r('Open to courtyard', 6, 0, 4, 6, 0, 'void'),
          r('Bedroom', 10, 0, 4, 6, 20, 'sleep'),
          r('Ensuite', 0, 6, 3, 4, 8, 'wet'),
          r('Family lounge', 3, 6, 7, 4, 16),
          r('Bath', 10, 6, 4, 4, 6, 'wet'),
        ],
      },
    ],
  },
  atelier: {
    mode: 'levels',
    options: [
      {
        id: 'main',
        label: 'Apartment',
        rooms: [
          r('Living & kitchen', 0, 0, 7, 5, 36),
          r('Bedroom', 7, 0, 5, 4.5, 18, 'sleep'),
          r('Bedroom', 7, 4.5, 5, 3.5, 14, 'sleep'),
          r('Entry', 0, 5, 4, 3, 9, 'service'),
          r('Bath', 4, 5, 3, 3, 7, 'wet'),
          r('Balcony', 0, 8, 7, 1.5, 8, 'outdoor'),
        ],
      },
    ],
  },
  norre: {
    mode: 'levels',
    options: [
      {
        id: 'ground',
        label: 'Ground level',
        rooms: [
          r('Kitchen & dining', 0, 0, 7, 5, 34, 'service'),
          r('Living', 0, 5, 7, 5, 30),
          r('Hall & stair', 0, 10, 4, 2, 8, 'service'),
          r('Shower room', 4, 10, 3, 2, 6, 'wet'),
          r('Garden', 0, 12, 7, 4, 28, 'outdoor'),
        ],
      },
      {
        id: 'upper',
        label: 'Upper level',
        rooms: [
          r('Main bedroom', 0, 0, 7, 4.5, 30, 'sleep'),
          r('Bedroom', 0, 4.5, 4, 4, 16, 'sleep'),
          r('Bedroom', 4, 4.5, 3, 4, 12, 'sleep'),
          r('Bath', 0, 8.5, 4, 3.5, 12, 'wet'),
          r('Landing', 4, 8.5, 3, 3.5, 8, 'service'),
        ],
      },
    ],
  },
  tanjong: {
    mode: 'levels',
    options: [
      {
        id: 'main',
        label: 'Apartment',
        rooms: [
          r('Living & dining', 0, 0, 7, 5, 36),
          r('Kitchen', 7, 0, 2.5, 5, 10, 'service'),
          r('Main bedroom', 9.5, 0, 3.5, 5, 18, 'sleep'),
          r('Entry', 0, 5, 3.5, 3, 9, 'service'),
          r('Bedroom', 3.5, 5, 4, 3, 14, 'sleep'),
          r('Bath', 7.5, 5, 2, 3, 5, 'wet'),
          r('Ensuite', 9.5, 5, 3.5, 3, 6, 'wet'),
          r('Balcony', 0, 8, 9.5, 2, 12, 'outdoor'),
        ],
      },
    ],
  },
  verdan: {
    mode: 'units',
    options: [
      {
        id: '2br',
        label: 'Two-bedroom',
        rooms: [
          r('Living & dining', 0, 0, 6.5, 5, 34),
          r('Kitchen', 6.5, 0, 2.5, 5, 11, 'service'),
          r('Main bedroom', 9, 0, 4, 4.5, 17, 'sleep'),
          r('Entry', 0, 5, 4, 3, 9, 'service'),
          r('Bedroom', 4, 5, 5, 3, 13, 'sleep'),
          r('Ensuite', 9, 4.5, 2, 3.5, 5, 'wet'),
          r('Bath', 11, 4.5, 2, 3.5, 5, 'wet'),
          r('Planted balcony', 0, 8, 6.5, 2, 12, 'outdoor'),
        ],
      },
      {
        id: '3br',
        label: 'Three-bedroom',
        rooms: [
          r('Living & dining', 0, 0, 7, 5.5, 46),
          r('Kitchen', 7, 0, 3.5, 5.5, 18, 'service'),
          r('Main bedroom', 10.5, 0, 4.5, 5, 22, 'sleep'),
          r('Ensuite', 10.5, 5, 2.5, 4, 7, 'wet'),
          r('Bedroom', 0, 5.5, 4, 3.5, 15, 'sleep'),
          r('Bedroom', 4, 5.5, 3.5, 3.5, 13, 'sleep'),
          r('Bath', 7.5, 5.5, 3, 3.5, 7, 'wet'),
          r('Planted terrace', 0, 9, 10.5, 2.5, 20, 'outdoor'),
        ],
      },
    ],
  },
  cove: {
    mode: 'units',
    options: [
      {
        id: '2br',
        label: 'Two-bedroom',
        rooms: [
          r('Living & dining', 0, 0, 7, 5, 38),
          r('Kitchen', 7, 0, 3, 5, 14, 'service'),
          r('Main bedroom', 10, 0, 4, 5, 20, 'sleep'),
          r('Entry', 0, 5, 3.5, 3, 12, 'service'),
          r('Bedroom', 3.5, 5, 4, 3, 14, 'sleep'),
          r('Bath', 7.5, 5, 2.5, 3, 6, 'wet'),
          r('Ensuite', 10, 5, 4, 3, 8, 'wet'),
          r('Waterfront terrace', 0, 8, 10, 2.5, 24, 'outdoor'),
        ],
      },
      {
        id: '3br',
        label: 'Three-bedroom',
        rooms: [
          r('Living & dining', 0, 0, 8, 5.5, 48),
          r('Kitchen', 8, 0, 4, 5.5, 20, 'service'),
          r('Main bedroom', 12, 0, 4, 5.5, 24, 'sleep'),
          r('Bedroom', 0, 5.5, 4, 3.5, 15, 'sleep'),
          r('Bedroom', 4, 5.5, 4, 3.5, 14, 'sleep'),
          r('Bath', 8, 5.5, 2, 3.5, 6, 'wet'),
          r('Entry', 10, 5.5, 2, 3.5, 12, 'service'),
          r('Ensuite', 12, 5.5, 4, 3.5, 9, 'wet'),
          r('Waterfront terrace', 0, 9, 12, 2.5, 30, 'outdoor'),
        ],
      },
    ],
  },
} satisfies Record<string, FloorPlan>

export type PlanId = keyof typeof floorPlans
