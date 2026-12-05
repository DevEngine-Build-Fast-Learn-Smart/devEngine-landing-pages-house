import type { ImageKey } from './images.ts'

/** Editorial content for a fictional house. No certifications, origins or guarantees are claimed. */

export const journal: { id: string; title: string; category: string; summary: string; image: ImageKey; body: string[] }[] = [
  {
    id: 'silhouette',
    title: 'The Language of Silhouette',
    category: 'Design',
    summary: 'How a single line — a shoulder, a hem — can carry an entire garment.',
    image: 'journal1',
    body: [
      'A silhouette is the first thing we read in clothing, long before colour or fabric. At VELORA, every piece begins as a line drawn on paper: the fall of a coat, the angle of a lapel, the distance between hem and floor.',
      'We return to a small vocabulary of shapes — the column, the soft square, the long drape — and refine them season after season, so that new pieces speak the same language as the ones already in your wardrobe.',
    ],
  },
  {
    id: 'texture',
    title: 'A Study in Texture',
    category: 'Materials',
    summary: 'Wool, silk and leather, and the quiet ways they change under light.',
    image: 'journal2',
    body: [
      'Texture is how a garment speaks up close. A dense wool holds shadow; silk returns light; leather records the hand that carries it.',
      'In this edition we look at how pairing contrasting surfaces — a matte knit against a fluid shirt — adds depth to an otherwise restrained palette.',
    ],
  },
  {
    id: 'without-excess',
    title: 'Dressing Without Excess',
    category: 'Perspective',
    summary: 'On choosing fewer pieces, and wearing them with more intention.',
    image: 'journal3',
    body: [
      'Considered dressing is less about rules than attention: noticing what you reach for, what lasts and what simply feels right.',
      'Our studio favours pieces that can be worn many ways — a coat over evening wear, a knit with tailoring — so that a small wardrobe can cover a full life.',
    ],
  },
  {
    id: 'modern-wardrobe',
    title: 'The Modern Wardrobe',
    category: 'Style notes',
    summary: 'Building a wardrobe around a few constants that work in every season.',
    image: 'journal4',
    body: [
      'Every wardrobe has its constants: the coat you trust, the trousers you return to, the knit that goes with everything.',
      'Here we suggest a framework of ten pieces — outer layer, tailoring, knitwear, one dress, two accessories — and the ways they combine.',
    ],
  },
]

export const craft = [
  { title: 'Thoughtful construction', body: 'Seams placed where the body moves; linings cut to follow the outer fabric.', image: 'craftStitch' as ImageKey },
  { title: 'Material selection', body: 'Fabrics chosen for hand, drape and how they age — not for the season alone.', image: 'craftWool' as ImageKey },
  { title: 'Considered details', body: 'Clean edges, carefully placed buttons and hardware kept deliberately quiet.', image: 'craftLeather' as ImageKey },
]

export const philosophy = [
  { word: 'Form', line: 'Shape first. A clear silhouette needs little else.' },
  { word: 'Function', line: 'Pockets that are used, lengths that walk, closures that last.' },
  { word: 'Material', line: 'Fewer fabrics, better chosen, honestly finished.' },
  { word: 'Expression', line: 'Restraint that leaves room for the person wearing it.' },
]

export const clientCare = [
  {
    title: 'Product information',
    body: 'Each product page describes the material, construction and fit. For anything not covered, client care would answer personally.',
  },
  {
    title: 'Size and fit',
    body: 'Sizes are shown on every product. In a live store, a size guide and fit notes would accompany each style.',
  },
  {
    title: 'Care guidance',
    body: 'Wool, silk and leather each ask for different care. A live store would include care instructions with every piece.',
  },
  {
    title: 'Order assistance',
    body: 'This preview has no ordering system. A live store would describe its own delivery and returns terms here.',
  },
  {
    title: 'Personal shopping',
    body: 'A live VELORA store could offer appointments for styling advice and wardrobe planning.',
  },
]
