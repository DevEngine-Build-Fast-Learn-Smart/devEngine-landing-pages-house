import type { ImageAsset } from '../components/ui/Picture.tsx'

// GENERATED from scripts/build-images.sh output (.image-cache/manifest.csv). Credits: ASSET_CREDITS.md
// All photographs: Unsplash License. They illustrate a FICTIONAL studio — people shown are not PULSEFORM members or staff.
const HERO = [960, 1600, 2400] as const
const ED = [640, 1024, 1600] as const
const SMALL = [480, 800, 1200] as const

const img = (src: string, widths: readonly number[], width: number, height: number, alt: string, focus = '50% 50%'): ImageAsset => ({ src, widths, width, height, alt, focus })

export const images = {
  hero: img('images/hero/hero-desktop', HERO, 2400, 1350, 'Heavy battle ropes stretch across a gym floor toward two people training on green turf.', '50% 55%'),
  heroMobile: img('images/hero/hero-mobile', ED, 1600, 2395, 'A man drives a loaded barbell overhead in a dark gym lit by a single strip light.', '50% 40%'),
  manifesto: img('images/editorial/manifesto', ED, 1600, 2400, 'A focused woman grips a loaded barbell at the start of a deadlift in a moody gym.', '50% 55%'),
  programForm: img('images/programs/form', ED, 1600, 1066, 'A woman performs a barbell split squat inside a squat rack in a warmly lit gym.', '42% 50%'),
  programDrive: img('images/programs/drive', ED, 1600, 900, 'A woman works battle ropes in a bright industrial gym with large windows.', '62% 45%'),
  programBase: img('images/programs/base', ED, 1600, 1066, 'A person with tattooed arms holds a kettlebell with both hands in a dark concrete gym.', '45% 60%'),
  programRide: img('images/programs/ride', ED, 1600, 1066, 'A row of riders on stationary bikes during an indoor cycling class.', '55% 50%'),
  programFlow: img('images/programs/flow', ED, 1600, 900, 'Five adults on mats in a bright studio open their chests in a standing stretch.', '50% 50%'),
  programRestore: img('images/programs/restore', ED, 1600, 1066, 'A man lies on a mat rolling his upper back on a foam roller.', '50% 50%'),
  coachAlex: img('images/coaches/alex', SMALL, 1200, 718, 'A coach crouches beside a woman squatting with a sandbag on turf, guiding her form.', '28% 40%'),
  coachMaya: img('images/coaches/maya', SMALL, 1200, 1600, 'An instructor gently adjusts a student’s triangle pose in a sunlit studio.', '50% 30%'),
  coachJordan: img('images/coaches/jordan', SMALL, 1200, 675, 'A coach kneels on the gym floor watching closely as a man performs push-ups.', '86% 50%'),
  coachSam: img('images/coaches/sam', SMALL, 1200, 862, 'A man with his hair tied up rides an upright exercise bike in a dark gym.', '72% 40%'),
  studioStrength: img('images/studio/strength', HERO, 2400, 1600, 'A strength corner with a barbell on a squat stand, plates and a dumbbell rack in window light.', '50% 55%'),
  studioFunctional: img('images/studio/functional', ED, 1600, 2400, 'Colourful kettlebells, slam balls and bumper plates stored on black shelving.', '50% 62%'),
  studioCycling: img('images/studio/cycling', ED, 1600, 1062, 'Rows of black and red indoor cycling bikes in a studio with charcoal walls.', '50% 55%'),
  studioMovement: img('images/studio/movement', ED, 1600, 1066, 'A bright, minimal movement studio with mats, blocks and balls under a curved ceiling.', '50% 55%'),
  studioRecovery: img('images/studio/recovery', ED, 1600, 1066, 'Warm late sunlight across rows of mats, blocks and blankets in a wood-beamed studio.', '50% 60%'),
  personalTraining: img('images/editorial/personal-training', ED, 1600, 2400, 'A trainer stands by as a woman seated on a bench presses dumbbells overhead.', '50% 40%'),
  community1: img('images/community/group-bands', ED, 1600, 1066, 'A group class stretches resistance bands overhead together in a dim gym.', '50% 45%'),
  community2: img('images/community/seated-bands', ED, 1600, 1066, 'Older adults seated on chairs raise colourful resistance bands overhead in a bright hall.', '50% 45%'),
  recovery: img('images/editorial/recovery', ED, 1600, 1068, 'Three people sit on mats folding forward in a seated stretch in a warm, sunlit studio.', '55% 55%'),
  gallery1: img('images/gallery/chalk-hands', ED, 1600, 2133, 'Black-and-white close-up of two chalk-dusted hands with fingers interlocked.', '50% 50%'),
  gallery2: img('images/gallery/rope', ED, 1600, 1066, 'Close-up of a thick twisted training rope against a black background.', '50% 50%'),
  gallery3: img('images/gallery/dumbbells', ED, 1600, 2400, 'A long rack of black hex dumbbells receding into the distance.', '50% 50%'),
  gallery4: img('images/gallery/kettlebells', ED, 1600, 1066, 'Black-and-white close-up of kettlebells lined up on a rubber floor.', '50% 50%'),
  gallery5: img('images/gallery/balance', ED, 1600, 1066, 'Adults of different ages balance on one leg with a knee raised in a studio class.', '50% 45%'),
  gallery6: img('images/gallery/mobility', ED, 1600, 900, 'A small class holds eagle pose in front of a colourful geometric wall.', '50% 50%'),
  journalStrength: img('images/journal/strength', ED, 1600, 934, 'Black-and-white photo of three people performing barbell squats side by side.', '50% 45%'),
  journalRhythm: img('images/journal/rhythm', ED, 1600, 2400, 'A runner strides along an outdoor track at sunrise.', '50% 50%'),
  journalFunctional: img('images/journal/functional', ED, 1600, 900, 'People in a floor class hold forearm planks on mats in a bright studio.', '50% 50%'),
  finalCta: img('images/editorial/final', HERO, 2400, 1601, 'A dark strength room with spotlights, lifting platforms, racks and bumper plates.', '50% 60%'),
} satisfies Record<string, ImageAsset>
