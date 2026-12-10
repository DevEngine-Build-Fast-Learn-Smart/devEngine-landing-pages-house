/** Generated from scripts/build-images.sh output. All photographs: Unsplash License (see ASSET_CREDITS.md).
 *  Alt text describes the photograph itself — photos show comparable real frames, not SOLAIRE stock. */
export type ImageAsset = { src: string; widths: number[]; width: number; height: number; alt: string; focus?: string }

const ED = [640, 1024, 1600]
const PROD = [480, 960]

export const images = {
  hero: { src: 'images/editorial/hero', widths: [960, 1600, 2400], width: 2400, height: 1500, alt: 'A woman in thin gold-framed sunglasses tilts her face up towards a pale blue sky, hair lifting in the breeze', focus: '62% 50%' },
  editorial: { src: 'images/editorial/point-of-view', widths: [960, 1600, 2400], width: 2400, height: 1500, alt: 'Studio portrait of a bearded man in hexagonal dark sunglasses looking out of frame against a charcoal backdrop', focus: '70% 40%' },
  finder: { src: 'images/editorial/finder', widths: ED, width: 1600, height: 2133, alt: 'A woman in a checked blazer wearing small black cat-eye sunglasses against a teal backdrop', focus: '50% 18%' },
  sAviator: { src: 'images/styles/aviator', widths: ED, width: 1600, height: 2133, alt: 'A man in a snow-covered fur hat wearing metal aviator sunglasses' },
  sRectangle: { src: 'images/styles/rectangle', widths: ED, width: 1600, height: 2133, alt: 'A woman in a denim jacket wearing black rectangular sunglasses with red lenses' },
  sRound: { src: 'images/styles/round', widths: ED, width: 1600, height: 2133, alt: 'Close-up of a round gold-rimmed mirrored lens reflecting a café interior' },
  sCatEye: { src: 'images/styles/cat-eye', widths: ED, width: 1600, height: 2133, alt: 'A woman lit from below wearing frosted white angular cat-eye sunglasses against a black backdrop' },
  sOversized: { src: 'images/styles/oversized', widths: ED, width: 1600, height: 2133, alt: 'Large clear-framed sunglasses with grey gradient lenses beside calamondin fruit on a white surface' },
  sMinimal: { src: 'images/styles/minimal', widths: ED, width: 1600, height: 2133, alt: 'A smiling man in a brown shirt wearing slim gold metal sunglasses in sunlight' },
  p01: { src: 'images/products/sol-01', widths: PROD, width: 960, height: 960, alt: 'Gold metal double-bridge aviator sunglasses with brown gradient lenses on a pale yellow surface' },
  p02: { src: 'images/products/sol-02', widths: PROD, width: 960, height: 960, alt: 'Glossy black acetate sunglasses reflected on a black surface' },
  p03: { src: 'images/products/sol-03', widths: PROD, width: 960, height: 960, alt: 'A young man wearing round metal sunglasses with amber lenses and ridged end pieces' },
  p04: { src: 'images/products/sol-04', widths: PROD, width: 960, height: 960, alt: 'Patterned tortoise-style cat-eye sunglasses on a glossy red surface' },
  p05: { src: 'images/products/sol-05', widths: PROD, width: 960, height: 960, alt: 'A woman in a cream jumper wearing large black sunglasses with a gold lower rim' },
  p06: { src: 'images/products/sol-06', widths: PROD, width: 960, height: 960, alt: 'Fine rose-gold metal sunglasses with gradient lenses resting on pink eucalyptus leaves' },
  p07: { src: 'images/products/sol-07', widths: PROD, width: 960, height: 960, alt: 'Close-up of silver aviator sunglasses with blue-grey lenses reflecting a sunset sky' },
  p08: { src: 'images/products/sol-08', widths: PROD, width: 960, height: 960, alt: 'Several pairs of tortoise and black rectangular sunglasses stacked on a wooden table' },
  p09: { src: 'images/products/sol-09', widths: PROD, width: 960, height: 960, alt: 'Clear-framed round sunglasses with brown lenses on a boat deck by the sea' },
  p10: { src: 'images/products/sol-10', widths: PROD, width: 960, height: 960, alt: 'A woman with red lipstick wearing narrow red cat-eye sunglasses' },
  p11: { src: 'images/products/sol-11', widths: PROD, width: 960, height: 960, alt: 'Black semi-rimless wrap sunglasses on a white background' },
  p12: { src: 'images/products/sol-12', widths: PROD, width: 960, height: 960, alt: 'Ivory oversized sunglasses with brown gradient lenses on a pale surface' },
  p13: { src: 'images/products/sol-13', widths: PROD, width: 960, height: 960, alt: 'Fine gold round sunglasses with gradient lenses in front of a white arched vase' },
  p14: { src: 'images/products/sol-14', widths: PROD, width: 960, height: 960, alt: 'Dark browline sunglasses resting on a rock against a pink and blue sky' },
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
