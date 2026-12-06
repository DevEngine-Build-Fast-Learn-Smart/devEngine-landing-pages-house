import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

export type ProgramId = 'form' | 'drive' | 'base' | 'ride' | 'flow' | 'restore'
export type Level = 'beginner' | 'all' | 'intermediate'

export const levelLabel: Record<Level, string> = {
  beginner: 'Beginner',
  all: 'All levels',
  intermediate: 'Intermediate',
}
/** Number of bars lit in the level meter. */
export const levelBars: Record<Level, 1 | 2 | 3> = { beginner: 1, all: 2, intermediate: 3 }

/** Visual treatment of a program — each one is presented differently, never as identical cards. */
export type ProgramTone = 'carbon' | 'lime' | 'graphite' | 'night' | 'light' | 'warm'

export interface Program {
  id: ProgramId
  slug: string
  index: string
  name: string
  category: string
  /** One-line hook used on the overview tiles. */
  hook: string
  description: string
  focus: readonly string[]
  /** Minutes. */
  duration: number
  level: Level
  levelNote: string
  tone: ProgramTone
  image: ImageAsset
  expect: readonly string[]
  equipment: readonly string[]
  /** Training style shown in class details. */
  style: string
  /** Schedule entries that belong to this program are derived from classes.ts (programId). */
}

export const programs: readonly Program[] = [
  {
    id: 'form',
    slug: 'form',
    index: '01',
    name: 'FORM',
    category: 'Strength & Resistance',
    hook: 'Controlled strength, built on technique.',
    description:
      'A structured strength session focused on controlled movement, foundational technique and progressive training concepts. Coach-led demonstrations break each lift into clear, repeatable steps.',
    focus: ['Foundational lifts', 'Controlled tempo', 'Progressive loading'],
    duration: 55,
    level: 'all',
    levelNote: 'Every movement has a lighter and a more challenging option.',
    tone: 'carbon',
    image: images.programForm,
    expect: [
      'A guided warm-up that rehearses the day’s movement patterns',
      'Coach demonstrations before each block',
      'Barbell and dumbbell work at a pace you choose',
      'A short cool-down and notes for next time',
    ],
    equipment: ['Barbells & plates', 'Dumbbells', 'Benches', 'Racks'],
    style: 'Coach-led strength blocks',
  },
  {
    id: 'drive',
    slug: 'drive',
    index: '02',
    name: 'DRIVE',
    category: 'HIIT & Conditioning',
    hook: 'Intervals with intent. Energy you share.',
    description:
      'A high-energy interval experience combining cardiovascular conditioning and functional exercises. Work and recovery intervals are clearly timed, and every station has a lower-impact alternative.',
    focus: ['Interval conditioning', 'Work / recovery timing', 'Group energy'],
    duration: 45,
    level: 'intermediate',
    levelNote: 'Fast-paced — lower-impact options are shown at every station.',
    tone: 'lime',
    image: images.programDrive,
    expect: [
      'A dynamic warm-up to raise your heart rate gradually',
      'Timed intervals shown on the studio screens',
      'Rotating stations with partner or team formats',
      'A steady cool-down to bring the pace back down',
    ],
    equipment: ['Battle ropes', 'Rowers', 'Plyo boxes', 'Medicine balls'],
    style: 'Timed interval circuits',
  },
  {
    id: 'base',
    slug: 'base',
    index: '03',
    name: 'BASE',
    category: 'Functional Fitness',
    hook: 'Practical movement for everyday strength.',
    description:
      'A functional movement session combining strength, coordination, stability and practical movement patterns — pushing, pulling, carrying, hinging and rotating with purpose.',
    focus: ['Movement patterns', 'Stability & coordination', 'Full-body strength'],
    duration: 50,
    level: 'all',
    levelNote: 'Patterns scale easily from bodyweight to loaded variations.',
    tone: 'graphite',
    image: images.programBase,
    expect: [
      'Mobility primers for hips, shoulders and spine',
      'Kettlebell and resistance-band skill work',
      'A functional circuit with clear progressions',
      'A short core and breathing finish',
    ],
    equipment: ['Kettlebells', 'Resistance bands', 'Sliders', 'Sandbags'],
    style: 'Functional circuits',
  },
  {
    id: 'ride',
    slug: 'ride',
    index: '04',
    name: 'RIDE',
    category: 'Indoor Cycling',
    hook: 'Music, rhythm and the road ahead.',
    description:
      'An immersive instructor-led cycling class combining music, rhythm and indoor endurance training. You control the resistance on your bike, so the effort is always yours to set.',
    focus: ['Rhythm riding', 'Endurance', 'Cadence control'],
    duration: 45,
    level: 'all',
    levelNote: 'You set your own resistance throughout the ride.',
    tone: 'night',
    image: images.programRide,
    expect: [
      'Help setting up your bike before the class starts',
      'A ride built around music and cadence',
      'Climbs, sprints and steady tempo sections',
      'A slow spin and stretch to finish',
    ],
    equipment: ['Studio bikes', 'Cycling shoes or trainers', 'Towel'],
    style: 'Instructor-led rhythm ride',
  },
  {
    id: 'flow',
    slug: 'flow',
    index: '05',
    name: 'FLOW',
    category: 'Mobility & Mindful Movement',
    hook: 'Range, balance and a quieter focus.',
    description:
      'A controlled movement experience combining mobility, flexibility, balance and mindful exercise. Slow transitions and breath-led pacing give space to notice how you move.',
    focus: ['Mobility', 'Balance', 'Breath-led movement'],
    duration: 50,
    level: 'beginner',
    levelNote: 'Welcoming for first sessions — every position has supported variations.',
    tone: 'light',
    image: images.programFlow,
    expect: [
      'Grounding breathwork to begin',
      'Flowing sequences for hips, spine and shoulders',
      'Balance practice with supported options',
      'A guided rest at the end of the session',
    ],
    equipment: ['Mats', 'Blocks', 'Straps'],
    style: 'Breath-led mobility sequences',
  },
  {
    id: 'restore',
    slug: 'restore',
    index: '06',
    name: 'RESTORE',
    category: 'Recovery & Mobility',
    hook: 'Gentle movement and space to recover.',
    description:
      'A restorative session focused on gentle movement, stretching and recovery-oriented practices. It complements harder training days — it is a general fitness class, not medical rehabilitation or treatment.',
    focus: ['Guided stretching', 'Gentle mobility', 'Down-regulation'],
    duration: 40,
    level: 'beginner',
    levelNote: 'Slow-paced and suitable for every experience level.',
    tone: 'warm',
    image: images.programRestore,
    expect: [
      'Low, warm lighting and a calm room',
      'Gentle mobility and long, supported stretches',
      'Foam roller and breathing techniques',
      'Time to rest before you leave',
    ],
    equipment: ['Mats', 'Foam rollers', 'Bolsters', 'Blankets'],
    style: 'Guided recovery practice',
  },
]

export const programById = Object.fromEntries(programs.map((p) => [p.id, p])) as Record<ProgramId, Program>
