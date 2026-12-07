export type ImageKey = 'heroLiving' | 'dining' | 'bedroom' | 'lighting' | 'materials' | 'office'

export type ImageAsset = {
  src: string
  width: number
  height: number
  widths: number[]
  alt: string
  focus: string
}

export const images: Record<ImageKey, ImageAsset> = {
  heroLiving: {
    src: 'images/interiors/hero-living',
    width: 1600,
    height: 893,
    widths: [640, 1200, 1600],
    alt: 'Sunlit contemporary living room with cream bouclé modular sofa, oiled oak coffee table, sheer linen drapery and limestone flooring.',
    focus: '50% 54%',
  },
  dining: {
    src: 'images/interiors/dining',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Minimal architectural dining space featuring a solid white oak slab table, curved bench, woven-cord chairs and plaster dome pendant.',
    focus: '50% 50%',
  },
  bedroom: {
    src: 'images/interiors/bedroom',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Serene low-profile linen platform bed in oat and sand textiles flanked by a turned oak bedside table and ceramic lamp.',
    focus: '50% 52%',
  },
  lighting: {
    src: 'images/interiors/lighting',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Moody limewash plaster interior illuminated by a brushed bronze arched floor lamp and warm alabaster table lamp above a walnut sideboard.',
    focus: '48% 52%',
  },
  materials: {
    src: 'images/interiors/materials-study',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Curated architectural material library flat-lay of white oak, walnut veneer, cream bouclé, terracotta linen, honed travertine and brushed bronze.',
    focus: '50% 50%',
  },
  office: {
    src: 'images/interiors/office',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Quiet sunlit home study with solid oak architectural writing desk, sculptural chair, open shelves and bouclé reading lounge chair.',
    focus: '50% 50%',
  },
}
