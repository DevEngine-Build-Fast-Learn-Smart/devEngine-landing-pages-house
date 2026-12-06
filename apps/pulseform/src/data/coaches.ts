import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'
import type { ProgramId } from './programs.ts'

export type CoachId = 'alex' | 'maya' | 'jordan' | 'sam'

/**
 * FICTIONAL demonstration profiles. Portraits are licensed stock photography used for illustration;
 * names, biographies and approaches are invented. No certifications, achievements or credentials
 * are claimed — do not add any.
 */
export interface Coach {
  id: CoachId
  index: string
  name: string
  focus: string
  intro: string
  approach: string
  /** A short line in the coach's voice — clearly an illustrative quote, not a testimonial. */
  cue: string
  programs: readonly ProgramId[]
  image: ImageAsset
  conceptual: true
}

export const coaches: readonly Coach[] = [
  {
    id: 'alex',
    index: '01',
    name: 'Alex Morgan',
    focus: 'Strength & resistance training',
    intro: 'Alex leads FORM sessions with a calm, step-by-step style that makes the strength floor feel approachable.',
    approach: 'Technique first, then load. Every session starts by rehearsing the pattern before adding weight.',
    cue: 'Own the movement before you add to it.',
    programs: ['form'],
    image: images.coachAlex,
    conceptual: true,
  },
  {
    id: 'maya',
    index: '02',
    name: 'Maya Reed',
    focus: 'Mobility & movement',
    intro: 'Maya guides FLOW and RESTORE, bringing a slower rhythm and plenty of options for every body.',
    approach: 'Range before speed. Sessions are breath-led, with supported variations offered for each position.',
    cue: 'Find the range that feels honest today.',
    programs: ['flow', 'restore'],
    image: images.coachMaya,
    conceptual: true,
  },
  {
    id: 'jordan',
    index: '03',
    name: 'Jordan Lee',
    focus: 'Functional fitness & conditioning',
    intro: 'Jordan builds BASE circuits and DRIVE intervals around practical movement and shared energy.',
    approach: 'Clear progressions, honest pacing and a room that cheers for everyone finishing their own way.',
    cue: 'Your pace is the right pace.',
    programs: ['base', 'drive'],
    image: images.coachJordan,
    conceptual: true,
  },
  {
    id: 'sam',
    index: '04',
    name: 'Sam Taylor',
    focus: 'Indoor cycling & group sessions',
    intro: 'Sam hosts RIDE and weekend group conditioning, pairing music with a ride that everyone can tune.',
    approach: 'Rhythm over pressure. You set the resistance; Sam sets the soundtrack and the cues.',
    cue: 'Ride the beat, not the person next to you.',
    programs: ['ride', 'drive'],
    image: images.coachSam,
    conceptual: true,
  },
]

export const coachById = Object.fromEntries(coaches.map((c) => [c.id, c])) as Record<CoachId, Coach>
