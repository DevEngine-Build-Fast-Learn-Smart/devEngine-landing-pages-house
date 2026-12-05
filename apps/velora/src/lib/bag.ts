import { productById, type Product } from '../data/products.ts'

export interface BagItem {
  productId: string
  colorId: string
  size: string
  quantity: number
}

export const MAX_QTY = 9

export const lineKey = (item: Pick<BagItem, 'productId' | 'colorId' | 'size'>) => `${item.productId}|${item.colorId}|${item.size}`

export interface BagLine extends BagItem {
  key: string
  product: Product
  colorName: string
  lineTotal: number
}

/** Resolve bag items against the catalogue; prices always come from the catalogue, never from storage. */
export function resolveBag(items: BagItem[]): BagLine[] {
  return items.flatMap((item) => {
    const product = productById(item.productId)
    const color = product?.colors.find((c) => c.id === item.colorId)
    if (!product || !color || !product.sizes.includes(item.size)) return []
    return [{ ...item, key: lineKey(item), product, colorName: color.name, lineTotal: product.price * item.quantity }]
  })
}

export const bagCount = (items: BagItem[]) => items.reduce((sum, i) => sum + i.quantity, 0)
export const bagSubtotal = (lines: BagLine[]) => lines.reduce((sum, l) => sum + l.lineTotal, 0)

/** Merge an addition into the bag (same product/colour/size increments quantity, capped). */
export function addToBag(items: BagItem[], add: BagItem): BagItem[] {
  const key = lineKey(add)
  const existing = items.find((i) => lineKey(i) === key)
  if (existing) {
    return items.map((i) => (lineKey(i) === key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + add.quantity) } : i))
  }
  return [...items, { ...add, quantity: Math.min(MAX_QTY, add.quantity) }]
}

/** Validate untrusted data read back from localStorage. */
export function sanitizeBag(raw: unknown): BagItem[] {
  if (!Array.isArray(raw)) return []
  return raw.flatMap((r) => {
    if (!r || typeof r !== 'object') return []
    const { productId, colorId, size, quantity } = r as Record<string, unknown>
    if (typeof productId !== 'string' || typeof colorId !== 'string' || typeof size !== 'string') return []
    const q = Number(quantity)
    if (!Number.isInteger(q) || q < 1) return []
    return [{ productId, colorId, size, quantity: Math.min(MAX_QTY, q) }]
  })
}
