// GENERATED from .image-cache/manifest.csv by the LUMORA image pipeline (scripts/build-images.sh).
// All photographs: Unsplash License (free photos only, no Unsplash+) — credits in ASSET_CREDITS.md.
// They illustrate a FICTIONAL learning platform. Instructor portraits stand in for fictional
// characters; the people photographed are not LUMORA instructors.
import type { ImageAsset } from '../components/ui/Picture.tsx'

const WIDE = [960, 1600, 2400] as const
const ED = [640, 1024, 1600] as const
const SMALL = [480, 800, 1200] as const

const img = (src: string, widths: readonly number[], width: number, height: number, alt: string, focus?: string): ImageAsset => ({ src, widths, width, height, alt, focus })

export const images = {
  philosophy: img('images/editorial/philosophy', ED, 1600, 1066, 'A young woman in glasses writes in an open notebook at a wooden table beside large sunlit windows.'),
  philosophyDetail: img('images/editorial/philosophy-detail', SMALL, 1200, 1500, 'A hand writes on a lined notepad on a white desk, beside a lilac marker, a pencil and a wooden sharpener.'),
  instructorAlex: img('images/instructors/alex', SMALL, 1200, 1500, 'Portrait of a young man in glasses and a dark shirt standing by a bright window in an open-plan office.', '50% 30%'),
  instructorMaya: img('images/instructors/maya', SMALL, 1200, 1500, 'Portrait of a woman in red glasses and a striped shirt resting her chin on her hand at a desk with interface sketches.', '50% 30%'),
  instructorJordan: img('images/instructors/jordan', SMALL, 1200, 1500, 'Portrait of a smiling woman with curly hair and glasses, in a blue dress, in front of a frosted-glass office wall.', '50% 30%'),
  instructorSam: img('images/instructors/sam', SMALL, 1200, 1500, 'Portrait of an older man with glasses in a magenta collarless shirt, smiling in a bright room with plants.', '45% 40%'),
  lessonPoster: img('images/lesson/poster', ED, 1600, 900, 'Hands sketch mobile screen wireframes on paper, surrounded by sticky notes and markers.'),
  community1: img('images/community/class', ED, 1600, 1066, 'A younger woman and an older woman laugh together at a table full of art supplies during a group class.', '35% 50%'),
  community2: img('images/community/wall', SMALL, 1200, 1200, 'Two people pin rows of hand-drawn app wireframes along a long white wall.'),
  journalNeverStop: img('images/journal/never-stop', ED, 1600, 900, 'An older woman in a pink cardigan smiles as she reads a book on a sofa in a colourful room.'),
  journalProjects: img('images/journal/projects', ED, 1600, 1064, 'Hands use a red glue gun to assemble a small orange printed frame on a worn wooden workbench.'),
  journalMindset: img('images/journal/creative-mindset', ED, 1600, 1066, 'A hand draws with a red pencil in a spiral sketchbook beside a row of coloured pencils in warm light.'),
  journalNewSkill: img('images/journal/new-skill', ED, 1600, 2133, 'A young woman sits cross-legged on a bed, looking down at her hands as she practises an acoustic guitar.', '50% 45%'),
  journalTechnology: img('images/journal/technology', ED, 1600, 1200, 'Close-up of colourful JavaScript code on a dark screen.'),
  journalPractice: img('images/journal/practice', ED, 1600, 1066, 'Hands work on Arabic calligraphy in red ink with a reed pen, beside an open ink pot in bright sunlight.'),
  finalCta: img('images/editorial/final-cta', WIDE, 2400, 1600, 'A smiling young woman in glasses, pencil between her teeth, at a bright white desk with a laptop and a cup of coloured pencils.', '30% 40%'),
  stories: img('images/editorial/stories', ED, 1600, 1066, 'A hand holds a red pen over an open notebook with a red ribbon bookmark, in soft daylight.'),
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
