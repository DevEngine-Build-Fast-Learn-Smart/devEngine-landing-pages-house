import { productById, type RoomSlug } from '../data/catalog.ts'

export type FitInput = {
  roomWidth: number
  roomDepth: number
  clearance: number
  rotated: boolean
  itemWidth: number
  itemDepth: number
}

export type FitResult = {
  footprintW: number
  footprintD: number
  remainingW: number
  remainingD: number
  fitsRaw: boolean
  fitsWithClearance: boolean
  status: 'fits-clearance' | 'tight-fit' | 'too-large'
  suggestRotate: boolean
}

/**
 * Pure bounding-box room fit calculator in centimetres.
 * Never fabricates doorway, stair or elevator clearance checks.
 */
export function checkRoomFit(input: FitInput): FitResult {
  const footprintW = input.rotated ? input.itemDepth : input.itemWidth
  const footprintD = input.rotated ? input.itemWidth : input.itemDepth
  const remainingW = input.roomWidth - footprintW
  const remainingD = input.roomDepth - footprintD
  const fitsRaw = remainingW >= 0 && remainingD >= 0
  const fitsWithClearance = remainingW >= input.clearance && remainingD >= input.clearance

  const altW = input.rotated ? input.itemWidth : input.itemDepth
  const altD = input.rotated ? input.itemDepth : input.itemWidth
  const altFitsWithClearance = input.roomWidth - altW >= input.clearance && input.roomDepth - altD >= input.clearance

  let status: FitResult['status'] = 'too-large'
  if (fitsWithClearance) status = 'fits-clearance'
  else if (fitsRaw) status = 'tight-fit'

  return {
    footprintW,
    footprintD,
    remainingW,
    remainingD,
    fitsRaw,
    fitsWithClearance,
    status,
    suggestRotate: !fitsWithClearance && altFitsWithClearance,
  }
}

export type PlacedItem = {
  uid: string
  productId: string
  x: number
  y: number
  rotated: boolean
}

export type PlannerState = {
  roomType: Exclude<RoomSlug, 'reading-corner'>
  roomWidth: number
  roomDepth: number
  floorTone: 'oak' | 'limestone' | 'sand'
  items: PlacedItem[]
}

export type PlacementBox = {
  uid: string
  name: string
  x: number
  y: number
  w: number
  d: number
  outOfBounds: boolean
  overlapping: boolean
}

export function evaluatePlannerLayout(
  roomWidth: number,
  roomDepth: number,
  items: PlacedItem[],
): PlacementBox[] {
  const boxes = items
    .map((item) => {
      const p = productById(item.productId)
      if (!p) return null
      const w = item.rotated ? p.dimensions.depth : p.dimensions.width
      const d = item.rotated ? p.dimensions.width : p.dimensions.depth
      const outOfBounds = item.x < 0 || item.y < 0 || item.x + w > roomWidth || item.y + d > roomDepth
      return {
        uid: item.uid,
        name: p.name,
        isRug: p.shape === 'rug',
        x: item.x,
        y: item.y,
        w,
        d,
        outOfBounds,
        overlapping: false,
      }
    })
    .filter((b): b is NonNullable<typeof b> => Boolean(b))

  // Rugs sit underneath furniture so they do not trigger furniture-to-furniture collision warnings
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].isRug) continue
    for (let j = i + 1; j < boxes.length; j++) {
      if (boxes[j].isRug) continue
      const a = boxes[i]
      const b = boxes[j]
      const overlapX = a.x < b.x + b.w && a.x + a.w > b.x
      const overlapY = a.y < b.y + b.d && a.y + a.d > b.y
      if (overlapX && overlapY) {
        a.overlapping = true
        b.overlapping = true
      }
    }
  }

  return boxes
}
