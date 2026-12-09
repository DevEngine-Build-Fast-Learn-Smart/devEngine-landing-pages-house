export type CollectionSlug = 'lifestyle' | 'running' | 'training' | 'court'

export type ShoeSize = 'UK 6' | 'UK 7' | 'UK 8' | 'UK 9' | 'UK 10' | 'UK 11'

export type ColorOption = {
  name: string
  hex: string
  /** Set ONLY when a distinct verified real photograph depicts this colorway. */
  imageSlug?: string
}

export type GalleryFrame = {
  slug: string
  caption: string
}

export type Sneaker = {
  id: string
  slug: string
  sku: string
  name: string
  shortDescription: string
  collection: CollectionSlug
  category: string
  price: number
  previousPrice?: number
  imageSlug: string
  gallery: GalleryFrame[]
  colors: ColorOption[]
  sizes: Record<ShoeSize, boolean>
  material: string
  features: string[]
  specs: Array<{ label: string; value: string }>
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  availability: 'Sample In Stock' | 'New Drop' | 'Limited Run Demo'
  relatedIds: string[]
}

export type BagItem = {
  productId: string
  colorName: string
  size: ShoeSize
  qty: number
}

export type OverlayState =
  | { kind: 'quick'; productId: string; initialColor?: string }
  | { kind: 'size-guide'; returnProductId?: string }
  | { kind: 'search' }
  | { kind: 'wishlist' }
  | { kind: 'bag' }
  | { kind: 'checkout' }
  | null

export type PaymentChoice = 'bKash' | 'Nagad' | 'Card' | 'Cash on Delivery'

export type DemoOrder = {
  reference: string
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  payment: PaymentChoice
  items: Array<{
    name: string
    sku: string
    colorName: string
    size: ShoeSize
    qty: number
    unitPrice: number
  }>
  subtotal: number
  discount: number
  promoCode: string
  total: number
  placedAt: string
}
