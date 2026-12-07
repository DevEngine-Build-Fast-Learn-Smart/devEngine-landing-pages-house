export type ImageKey =
  | 'hero'
  | 'philosophy'
  | 'catSkincare'
  | 'catMakeup'
  | 'catFragrance'
  | 'catBodyHair'
  | 'catTools'
  | 'campaignSkincare'
  | 'campaignMakeup'
  | 'textureCream'
  | 'textureSerum'
  | 'textureSwatch'
  | 'botanical'
  | 'fragranceMood'
  | 'journal1'
  | 'journal2'
  | 'journal3'
  | 'journal4'
  | 'journal5'
  | 'journal6'
  | 'about'

export type ImageAsset = {
  src: string
  widths: readonly number[]
  width: number
  height: number
  alt: string
  focus?: string
}

const W_HERO = [640, 1200, 1600] as const
const W_STD = [480, 800, 1200] as const

export const images: Record<ImageKey, ImageAsset> = {
  hero: {
    src: 'images/editorial/hero',
    widths: W_HERO,
    width: 1600,
    height: 900,
    alt: 'Unbranded glass dropper, cream jar with cream smear, rosewood lipstick and perfume flacon on a warm porcelain plinth.',
    focus: '62% center',
  },
  philosophy: {
    src: 'images/editorial/journal-vanity',
    widths: W_STD,
    width: 1200,
    height: 805,
    alt: 'A sunlit travertine tray with an unbranded dropper bottle, soft brush, quartz stone and amber flacon on linen.',
    focus: 'center',
  },
  catSkincare: {
    src: 'images/products/skincare',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Unbranded frosted glass dropper, soft cream tube, weighted jar and clear bottle on travertine stone.',
    focus: 'center',
  },
  catMakeup: {
    src: 'images/products/makeup',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Unbranded glass foundation bottle, carved lipstick, cream blush compact and soft makeup brush.',
    focus: 'center',
  },
  catFragrance: {
    src: 'images/products/fragrance',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Unbranded crystal glass flacon, amber bottle and mist sprayer resting on dark marble and warm quartz blocks.',
    focus: 'center',
  },
  catBodyHair: {
    src: 'images/products/body-hair',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Unbranded amber pump oil bottle and rose-petal bath jar on travertine stone with a satin ribbon.',
    focus: 'center 35%',
  },
  catTools: {
    src: 'images/products/tools-accessories',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Rose-quartz roller, two soft-bristle brushes on a stoneware tray and a sculpted facial massage stone.',
    focus: 'center',
  },
  campaignSkincare: {
    src: 'images/editorial/cloud-veil',
    widths: W_STD,
    width: 1200,
    height: 896,
    alt: 'Open unbranded frosted glass cream jar revealing whipped ivory cream beside a ceramic spatula on travertine.',
    focus: 'center',
  },
  campaignMakeup: {
    src: 'images/products/makeup',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Cream blush compact, rosewood lipstick and sheer foundation bottle in warm studio light.',
    focus: 'center',
  },
  textureCream: {
    src: 'images/editorial/cloud-veil',
    widths: W_STD,
    width: 1200,
    height: 896,
    alt: 'Whipped cream texture inside a frosted jar with a smooth cream smear on stone.',
    focus: '55% 60%',
  },
  textureSerum: {
    src: 'images/editorial/texture-study',
    widths: W_STD,
    width: 1200,
    height: 805,
    alt: 'Macro study of a translucent serum drop, whipped cream smear, rosewood blush swatch and botanical oil drop.',
    focus: 'center',
  },
  textureSwatch: {
    src: 'images/editorial/texture-study',
    widths: W_STD,
    width: 1200,
    height: 805,
    alt: 'Rosewood cream blush smear beside whipped emulsion and golden dry oil droplet on porcelain.',
    focus: '45% 65%',
  },
  botanical: {
    src: 'images/products/body-hair',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Botanical bath salts with dried rose petals beside an amber body oil bottle.',
    focus: 'center',
  },
  fragranceMood: {
    src: 'images/products/fragrance',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Warm atmospheric fragrance bottles lit by afternoon shadows among orchids.',
    focus: 'center',
  },
  journal1: {
    src: 'images/editorial/journal-vanity',
    widths: W_STD,
    width: 1200,
    height: 805,
    alt: 'Morning skincare tools and frosted glass dropper arranged on a travertine tray.',
    focus: 'center',
  },
  journal2: {
    src: 'images/products/fragrance',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Amber and clear glass fragrance flacons arranged on stone pedestals.',
    focus: 'center 35%',
  },
  journal3: {
    src: 'images/products/makeup',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Satin lipstick, cream blush compact and foundation glass bottle in soft light.',
    focus: 'center 40%',
  },
  journal4: {
    src: 'images/products/tools-accessories',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Everyday brushes and rose-quartz stone organized on an ivory tray.',
    focus: 'center',
  },
  journal5: {
    src: 'images/editorial/texture-study',
    widths: W_STD,
    width: 1200,
    height: 805,
    alt: 'Four cosmetic textures — essence drop, cream, blush pigment and dry oil — on warm porcelain.',
    focus: 'center',
  },
  journal6: {
    src: 'images/products/body-hair',
    widths: W_STD,
    width: 1200,
    height: 1499,
    alt: 'Bath ritual objects in warm sunlit stone.',
    focus: 'center 30%',
  },
  about: {
    src: 'images/editorial/cloud-veil',
    widths: W_STD,
    width: 1200,
    height: 896,
    alt: 'Close study of frosted porcelain glass packaging and cream texture.',
    focus: 'center',
  },
}
