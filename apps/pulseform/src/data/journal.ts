import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

/**
 * Editorial journal entries — general informational content, not personalised medical or
 * exercise advice. Entries are deliberately undated (no fabricated publication history).
 */
export interface Article {
  id: string
  category: string
  title: string
  description: string
  readMinutes: number
  image: ImageAsset
  body: readonly string[]
}

export const articles: readonly Article[] = [
  {
    id: 'foundations-of-strength',
    category: 'Strength',
    title: 'The Foundations of Strength Training',
    description: 'Why learning a handful of movement patterns well matters more than any single workout.',
    readMinutes: 4,
    image: images.journalStrength,
    body: [
      'Most strength programs are built from a small set of patterns: squatting, hinging, pushing, pulling and carrying. Learning those patterns with care gives every later session something solid to stand on.',
      'Technique comes first. A lighter load moved with control teaches your body more than a heavy load moved in a hurry, and it leaves room to progress gradually over weeks and months.',
      'Progress in strength is rarely linear. Some weeks feel easy, others do not. Consistency over time — rather than any one heroic session — is what tends to make the difference.',
      'If you are new to lifting, a coach-led session such as FORM Foundation Strength is a comfortable place to start: the patterns are demonstrated, the loads are light, and questions are welcome.',
    ],
  },
  {
    id: 'finding-a-training-rhythm',
    category: 'Routine',
    title: 'Finding a Training Rhythm',
    description: 'A sustainable week of training is less about intensity and more about a rhythm you can keep.',
    readMinutes: 3,
    image: images.journalRhythm,
    body: [
      'A training rhythm is simply a pattern of sessions that fits your life. For some people that is two classes a week; for others it is five. Neither is better — the useful one is the one you can return to.',
      'Many people find it helpful to mix intensities across the week: a harder session, a steadier one and a slower mobility or recovery class.',
      'Treat the schedule as a menu rather than a test. Choosing a time you can reliably make often matters more than choosing the “perfect” format.',
    ],
  },
  {
    id: 'understanding-functional-movement',
    category: 'Functional',
    title: 'Understanding Functional Movement',
    description: 'What “functional” really means, and how it connects training to the way you move every day.',
    readMinutes: 4,
    image: images.journalFunctional,
    body: [
      '“Functional” training refers to exercises that resemble the ways we move outside the gym — lifting a bag from the floor, carrying shopping, reaching overhead or turning to look behind us.',
      'Sessions such as BASE combine strength with coordination and stability, often using kettlebells, bands and bodyweight rather than fixed machines.',
      'Because the movements are familiar, they are easy to scale. The same pattern can be practised with no equipment at all or with a heavier kettlebell as confidence grows.',
    ],
  },
  {
    id: 'why-recovery-belongs',
    category: 'Recovery',
    title: 'Why Recovery Belongs in Your Routine',
    description: 'Rest days and gentle movement are part of training, not a break from it.',
    readMinutes: 3,
    image: images.programRestore,
    body: [
      'Training asks something of the body; recovery is the time in which it adapts. Sleep, nutrition, rest days and gentle movement all play a part.',
      'Slower sessions — mobility, stretching, breathing — can be a welcome counterweight to harder days and a calm way to stay consistent when energy is low.',
      'Recovery classes are general fitness sessions. They are not medical treatment, and anyone managing an injury or health condition should take guidance from a qualified professional.',
    ],
  },
  {
    id: 'making-space-for-consistency',
    category: 'Mindset',
    title: 'Making Space for Consistency',
    description: 'Small, repeatable decisions tend to outlast big resolutions. Here is how to make room for them.',
    readMinutes: 3,
    image: images.programFlow,
    body: [
      'Consistency often starts with removing friction: packing a bag the night before, choosing a regular class time, or arranging to train with a friend.',
      'It also means being kind to yourself on days that do not go to plan. A shorter or gentler session still counts as showing up.',
      'Over weeks, those small decisions add up to a routine — and a routine is where most progress quietly happens.',
    ],
  },
]

export const articleById = Object.fromEntries(articles.map((a) => [a.id, a])) as Record<string, Article>
