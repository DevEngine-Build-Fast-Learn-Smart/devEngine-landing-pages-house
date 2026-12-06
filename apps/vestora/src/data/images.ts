// GENERATED from .image-cache/manifest.csv by the VESTORA image pipeline (scripts/build-images.sh).
// All photographs: Unsplash License (free photos only, no Unsplash+) — credits in ASSET_CREDITS.md.
// They illustrate FICTIONAL properties; no photo depicts an actual listing.
import type { ImageAsset } from '../components/ui/Picture.tsx'

const HERO = [960, 1600, 2400] as const
const ED = [640, 1024, 1600] as const

const img = (src: string, widths: readonly number[], width: number, height: number, alt: string, focus?: string): ImageAsset => ({ src, widths, width, height, alt, focus })

export const images = {
  hero: img('images/hero/hero-desktop', HERO, 2400, 1601, 'A two-storey white flat-roofed villa with glass balconies, a stone-clad wall and a covered lounge, behind a turquoise pool and lawn under a pale sky.', '50% 45%'),
  heroMobile: img('images/hero/hero-mobile', ED, 1600, 2264, 'Stacked white rectangular volumes of a modern building with gridded windows against a pale blue sky.'),
  solis1: img('images/properties/solis-1', ED, 1600, 1200, 'A contemporary two-storey house of white render and warm stone cladding with wide glazing, above a long pool set in a lawn.'),
  solis2: img('images/properties/solis-2', ED, 1600, 2264, 'A living room with a board-marked concrete ceiling, a marble ledge, a cream sectional sofa and floor-to-ceiling glass corners opening onto a garden and trees.', '50% 60%'),
  solis3: img('images/properties/solis-3', ED, 1600, 1066, 'A pale kitchen with flat-front cabinets, an island with a leather stool and a wide window framing palms and garden trees.'),
  meridian1: img('images/properties/meridian-1', ED, 1600, 1066, 'A dim lounge with a dark daybed, brass wall lights and a floor-to-ceiling window overlooking a hazy high-rise skyline.', '60% 50%'),
  meridian2: img('images/properties/meridian-2', ED, 1600, 1066, 'A rooftop terrace with wicker sofas, a dining table and a glass balustrade looking over city towers at sunset.'),
  meridian3: img('images/properties/meridian-3', ED, 1600, 1066, 'A kitchen with an angular veined-marble island, black bar stools, a marble feature wall and pale wood floors, opening onto a sitting area.'),
  alder1: img('images/properties/alder-1', ED, 1600, 1068, 'A steep gabled house clad in dark vertical timber, with a triangular window and roof lights, against a teal sky.'),
  alder2: img('images/properties/alder-2', ED, 1600, 1066, 'A bright living room with white and grey sofas, a round coffee table and a black wood-burning stove between tall windows facing trees.'),
  alder3: img('images/properties/alder-3', ED, 1600, 1997, 'A wooden trestle desk with a bentwood chair and a slim desk lamp against a white wall, with sunlight falling across a light oak floor.', '40% 55%'),
  verda1: img('images/properties/verda-1', ED, 1600, 862, 'A low, curved white villa on a grassy slope with stepping-stone paths, tall cacti and palms under a deep blue sky, with mountains behind.', '45% 45%'),
  verda2: img('images/properties/verda-2', ED, 1600, 2413, 'A balustraded stone terrace with lounge chairs, cypress trees and pink bougainvillea, looking over a wooded hillside of houses down to the sea.', '50% 40%'),
  verda3: img('images/properties/verda-3', ED, 1600, 1066, 'Two wooden lounge chairs on a stone patio framed by palm fronds and shrubs, with a round blue pool and pine trees behind.'),
  rowan1: img('images/properties/rowan-1', ED, 1600, 1060, 'A high-ceilinged room with cornicing, track lights and a dark sofa, lit by large white-framed windows overlooking a street of older facades.', '50% 45%'),
  rowan2: img('images/properties/rowan-2', ED, 1600, 2400, 'An open white panelled door leading into a room with ornate ceiling plasterwork, a gallery wall, plants and a glossy wooden plank floor.'),
  rowan3: img('images/properties/rowan-3', ED, 1600, 2400, 'A white room with a herringbone parquet floor, a mid-century wooden sideboard topped with small plants, and a grey armchair by a tall window.'),
  verdan1: img('images/properties/verdan-1', ED, 1600, 1066, 'The edge of a white residential tower with stacked balconies, beside a view over dense green tree cover and distant high-rises in hazy light.'),
  verdan2: img('images/properties/verdan-2', ED, 1600, 2128, 'A white high-rise with curved glass balconies, seen from below between leafy trees against a clear blue sky.', '40% 40%'),
  verdan3: img('images/properties/verdan-3', ED, 1600, 1200, 'A long shared pool edged with pale stone and white loungers, surrounded by palms and low white apartment buildings under a cloudy blue sky.'),
  kora1: img('images/properties/kora-1', ED, 1600, 900, 'A small courtyard with a red brick wall, a slender tree and leafy ground planting beside a white-walled room lined with a timber grid shelf.', '40% 50%'),
  kora2: img('images/properties/kora-2', ED, 1600, 900, 'A white living space with a white sofa and two timber grid screens, with a view through to a small planted light well and a wooden door.'),
  kora3: img('images/properties/kora-3', ED, 1600, 1066, 'A dense tropical garden with palms and broad-leaved plants seen through a yellow brick opening, backed by a red patterned breeze-block screen.'),
  cove1: img('images/properties/cove-1', ED, 1600, 900, 'A tall white residential tower with many balconies rising behind palms and a marina where a white motor yacht is moored, under a deep blue sky.', '55% 50%'),
  cove2: img('images/properties/cove-2', ED, 1600, 1066, 'An apartment living room with a taupe sofa, an armchair and a dining area, lit by floor-to-ceiling windows and glass doors to a balcony.'),
  cove3: img('images/properties/cove-3', ED, 1600, 3388, 'Looking down past tall white-and-blue apartment towers to a shared pool deck lined with palms.', '50% 30%'),
  atelier1: img('images/properties/atelier-1', ED, 1600, 1066, 'A bright open-plan apartment with a compact grey kitchen, a table with clear chairs, a red armchair and a sofa by a large window.'),
  atelier2: img('images/properties/atelier-2', ED, 1600, 2400, 'A white room with tall French windows, a low bed, a small wooden table and a shiny wooden plank floor catching the daylight.'),
  norre1: img('images/properties/norre-1', ED, 1600, 2000, 'A narrow gabled house with a dark slate-clad side, a glazed front with timber shutters, and a planted bed by a paved drive.', '45% 50%'),
  norre2: img('images/properties/norre-2', ED, 1600, 1066, 'A calm room with a low bed, a leather lounge chair, a cream sofa and an oval coffee table, facing a large window onto bare trees and a lawn.'),
  tanjong1: img('images/properties/tanjong-1', ED, 1600, 1066, 'A sunlit living room with a cream sofa, a yellow armchair, linen curtains and potted plants by a balcony window looking out to apartment towers.'),
  tanjong2: img('images/properties/tanjong-2', ED, 1600, 1066, 'A rumpled white bed beneath a wide window looking over a green park, an elevated road and a city skyline with a mountain at dusk.'),
  locLisbon: img('images/locations/lisbon', ED, 1600, 1066, 'A building faced with blue and white patterned tiles beside pastel pink and yellow facades under a blue sky in Lisbon.'),
  locDubai: img('images/locations/dubai', ED, 1600, 1066, 'Glass residential towers reflected in still water in warm late-afternoon light in Dubai.'),
  locCopenhagen: img('images/locations/copenhagen', ED, 1600, 1128, 'Two contemporary brick apartment buildings with pitched roofs on a harbour front in Copenhagen.'),
  locBarcelona: img('images/locations/barcelona', ED, 1600, 1600, 'A wrought-iron balcony with potted plants and green louvred shutters on a pale stone facade in Barcelona.', '50% 45%'),
  locLondon: img('images/locations/london', ED, 1600, 1066, 'A cobbled mews lined with white-painted houses and potted plants in Kensington, London.'),
  locSingapore: img('images/locations/singapore', ED, 1600, 1133, 'A row of pastel shophouses with tiled roofs under a large rain tree, with high-rise towers behind, in Singapore.'),
  locDhaka: img('images/locations/dhaka', ED, 1600, 1066, 'A dense cluster of concrete and brick apartment towers under a hazy sky in Dhaka.'),
  locAbuDhabi: img('images/locations/abudhabi', ED, 1600, 1060, 'A lake lined with palm trees, with modern towers on the skyline beyond, in Abu Dhabi.'),
  archLight: img('images/architecture/light', ED, 1600, 1072, 'Soft window light and shadows falling across a mottled cream stone floor.'),
  archMaterials: img('images/architecture/materials', ED, 1600, 1200, 'A close view of a row of travertine columns with strong vertical light and shadow.'),
  archProportion: img('images/architecture/proportion', ED, 1600, 1071, 'A narrow white stone stair with a slim handrail rising along a plain white wall.', '62% 50%'),
  archLandscape: img('images/architecture/landscape', ED, 1600, 900, 'A two-storey modern house with full-height glazing and timber details opening onto a green lawn.'),
  journalModernLiving: img('images/journal/modern-living', ED, 1600, 1066, 'A white living room with tan leather lounge chairs, a low wooden table and a wood stove.'),
  journalSpacePlanning: img('images/journal/space-planning', ED, 1600, 1076, 'A printed floor plan on a desk with drafting pencils, a metal ruler and a drawing tube.'),
  journalResidentialDesign: img('images/journal/residential-design', ED, 1600, 686, 'A two-storey modern house with an upper floor clad in timber screens over a stone-faced ground floor, set behind a lawn with stepping stones.'),
  journalLight: img('images/journal/light', ED, 1600, 2400, 'Daylight falling through a tall window with a sheer curtain beside an armchair in a plaster-walled room.', '50% 40%'),
  journalLandscape: img('images/journal/landscape', ED, 1600, 1066, 'An aerial view of a residential neighbourhood of houses among dense trees, with hills on the horizon.'),
  journalWayWeLive: img('images/journal/way-we-live', ED, 1600, 1066, 'A sunlit dining area with a round table, black spindle chairs and open wooden shelving.'),
  finalCta: img('images/editorial/final-cta', HERO, 2400, 1600, 'A modern house with large lit windows behind ornamental grasses under a pink and blue dusk sky.', '50% 55%'),
  seller: img('images/editorial/seller', ED, 1600, 960, 'A bright living room with an off-white sofa, a weathered wood coffee table and sideboard, two grey armchairs and potted plants beside French doors.'),
  approach: img('images/editorial/approach', ED, 1600, 1067, 'A cardboard architectural model of low buildings with miniature trees on a table.'),
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
