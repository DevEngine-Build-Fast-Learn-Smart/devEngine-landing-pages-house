import type { CoachId } from './coaches.ts'
import { programById, type Level, type ProgramId } from './programs.ts'

export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export const days: readonly { id: Day; short: string; label: string; /** JS getDay() index */ js: number }[] = [
  { id: 'mon', short: 'Mon', label: 'Monday', js: 1 },
  { id: 'tue', short: 'Tue', label: 'Tuesday', js: 2 },
  { id: 'wed', short: 'Wed', label: 'Wednesday', js: 3 },
  { id: 'thu', short: 'Thu', label: 'Thursday', js: 4 },
  { id: 'fri', short: 'Fri', label: 'Friday', js: 5 },
  { id: 'sat', short: 'Sat', label: 'Saturday', js: 6 },
  { id: 'sun', short: 'Sun', label: 'Sunday', js: 0 },
]
export const dayById = Object.fromEntries(days.map((d) => [d.id, d])) as Record<Day, (typeof days)[number]>

/**
 * A FICTIONAL sample timetable entry. There is no live availability, capacity or booking system:
 * `demo` is always true and the UI labels the whole timetable as a demonstration schedule.
 */
export interface ClassEntry {
  id: string
  programId: ProgramId
  name: string
  day: Day
  /** 24h "HH:MM". */
  start: string
  /** Minutes (defaults to the program duration). */
  duration: number
  coachId: CoachId
  focus: string
  level: Level
  description: string
  equipment: readonly string[]
  demo: true
}

type Row = [day: Day, start: string, program: ProgramId, name: string, coach: CoachId, level: Level, focus: string, description: string]

// The sample week from the brief. Descriptions are illustrative and consistent with each program.
const ROWS: Row[] = [
  ['mon', '07:00', 'form', 'Foundation Strength', 'alex', 'beginner', 'Foundational lifts', 'Learn the core strength patterns — squat, hinge, press and row — with light loads and plenty of coaching.'],
  ['mon', '08:30', 'flow', 'Morning Mobility', 'maya', 'all', 'Morning mobility', 'An unhurried start to the week: spine, hips and shoulders, paced by the breath.'],
  ['mon', '17:30', 'drive', 'Interval Training', 'jordan', 'intermediate', 'Interval conditioning', 'Timed work and recovery intervals across rowers, ropes and bodyweight stations.'],
  ['mon', '19:00', 'base', 'Functional Circuit', 'jordan', 'all', 'Full-body circuit', 'A kettlebell and band circuit built around pushing, pulling, carrying and rotating.'],

  ['tue', '07:30', 'drive', 'Conditioning', 'jordan', 'all', 'Steady conditioning', 'A conditioning session with longer intervals and a steady, sustainable pace.'],
  ['tue', '09:00', 'form', 'Strength Foundations', 'alex', 'beginner', 'Technique practice', 'Slow-tempo strength work that builds confidence on the barbell and dumbbells.'],
  ['tue', '18:00', 'ride', 'Rhythm Session', 'sam', 'all', 'Rhythm riding', 'A music-led ride: cadence drills and climbs matched to the beat.'],
  ['tue', '19:15', 'restore', 'Recovery Flow', 'maya', 'beginner', 'Gentle mobility', 'Gentle mobility and long, supported stretches to close a busy day.'],

  ['wed', '07:00', 'base', 'Full Body', 'jordan', 'all', 'Full-body strength', 'Full-body functional training with simple, scalable progressions.'],
  ['wed', '08:30', 'flow', 'Mobility', 'maya', 'beginner', 'Mobility', 'Breath-led mobility sequences with supported variations for every position.'],
  ['wed', '17:30', 'form', 'Strength', 'alex', 'intermediate', 'Progressive loading', 'Structured strength blocks for people already comfortable with the core lifts.'],
  ['wed', '19:00', 'drive', 'Performance Conditioning', 'jordan', 'intermediate', 'Performance intervals', 'Higher-intensity intervals with clear timing and lower-impact alternatives.'],

  ['thu', '07:30', 'ride', 'Rhythm Session', 'sam', 'all', 'Rhythm riding', 'An early ride with steady tempo blocks and music to wake up to.'],
  ['thu', '09:00', 'restore', 'Guided Recovery', 'maya', 'beginner', 'Guided stretching', 'A guided recovery practice: foam rolling, stretching and calm breathing.'],
  ['thu', '18:00', 'drive', 'HIIT', 'jordan', 'intermediate', 'High-intensity intervals', 'Short, sharp intervals in team formats — every station has a lower-impact option.'],
  ['thu', '19:15', 'base', 'Functional Circuit', 'jordan', 'all', 'Full-body circuit', 'Kettlebells, sliders and sandbags in a circuit that scales to your level.'],

  ['fri', '07:00', 'form', 'Strength', 'alex', 'all', 'Controlled tempo', 'Coach-led strength blocks with a focus on controlled tempo and good positions.'],
  ['fri', '08:30', 'flow', 'Mobility', 'maya', 'beginner', 'Mobility', 'Mobility and balance to carry you into the weekend.'],
  ['fri', '17:30', 'base', 'Functional Fitness', 'jordan', 'all', 'Movement patterns', 'Practical movement patterns, coordination drills and a short finisher.'],
  ['fri', '19:00', 'ride', 'Evening Ride', 'sam', 'all', 'Endurance', 'A longer endurance ride with a lights-down finish.'],

  ['sat', '08:00', 'drive', 'Group Conditioning', 'sam', 'all', 'Team conditioning', 'A social, partner-based conditioning session to open the weekend.'],
  ['sat', '09:30', 'form', 'Weekend Strength', 'alex', 'all', 'Full-body strength', 'An unhurried full-body strength session with extra coaching time.'],
  ['sat', '11:00', 'flow', 'Mobility', 'maya', 'beginner', 'Balance', 'Mobility and balance work in the bright movement studio.'],
  ['sat', '16:00', 'restore', 'Recovery', 'maya', 'beginner', 'Down-regulation', 'An afternoon recovery session to balance a week of training.'],

  ['sun', '09:00', 'flow', 'Weekend Mobility', 'maya', 'beginner', 'Mobility', 'A slow Sunday flow for hips, spine and shoulders.'],
  ['sun', '10:30', 'base', 'Functional Movement', 'jordan', 'beginner', 'Movement basics', 'An introduction to functional movement — ideal for a first visit.'],
  ['sun', '12:00', 'restore', 'Recovery Session', 'maya', 'beginner', 'Guided stretching', 'Gentle movement and stretching to reset for the week ahead.'],
]

export const classes: readonly ClassEntry[] = ROWS.map(([day, start, programId, name, coachId, level, focus, description]) => ({
  id: `${day}-${start.replace(':', '')}-${programId}`,
  programId,
  name,
  day,
  start,
  duration: programById[programId].duration,
  coachId,
  focus,
  level,
  description,
  equipment: programById[programId].equipment,
  demo: true,
}))

export const classById = Object.fromEntries(classes.map((c) => [c.id, c])) as Record<string, ClassEntry>

export function endTime(start: string, minutes: number): string {
  const [h, m] = start.split(':').map(Number)
  const total = h * 60 + m + minutes
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/** Next `count` calendar dates (from tomorrow) that fall on `day`, as ISO yyyy-mm-dd in local time. */
export function upcomingDates(day: Day, count = 4, from = new Date()): string[] {
  const target = dayById[day].js
  const out: string[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1)
  while (out.length < count) {
    if (d.getDay() === target) {
      out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
    }
    d.setDate(d.getDate() + 1)
  }
  return out
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

/**
 * Featured session formats (Section 06). Each one points at the sample timetable entries
 * where that format runs, so "View Session" shows times that really exist in the schedule.
 */
export interface FeaturedSession {
  id: string
  programId: ProgramId
  name: string
  description: string
  coachId: CoachId
  level: Level
  focus: string
  classIds: readonly string[]
}

export const featured: readonly FeaturedSession[] = [
  {
    id: 'foundation-strength',
    programId: 'form',
    name: 'Foundation Strength',
    description: 'The core strength patterns, coached step by step with light loads and a lot of attention to position.',
    coachId: 'alex',
    level: 'beginner',
    focus: 'Foundational lifts',
    classIds: ['mon-0700-form', 'tue-0900-form'],
  },
  {
    id: 'interval-conditioning',
    programId: 'drive',
    name: 'Interval Conditioning',
    description: 'Clearly timed intervals across ropes, rowers and bodyweight stations — with a lower-impact option at every one.',
    coachId: 'jordan',
    level: 'intermediate',
    focus: 'Interval conditioning',
    classIds: ['mon-1730-drive', 'wed-1900-drive', 'thu-1800-drive'],
  },
  {
    id: 'functional-circuit',
    programId: 'base',
    name: 'Functional Circuit',
    description: 'Push, pull, carry, hinge and rotate: a kettlebell and band circuit that scales from first session to seasoned.',
    coachId: 'jordan',
    level: 'all',
    focus: 'Full-body circuit',
    classIds: ['mon-1900-base', 'thu-1915-base'],
  },
  {
    id: 'rhythm-session',
    programId: 'ride',
    name: 'Rhythm Session',
    description: 'Cadence, climbs and sprints set to the music. You hold the resistance dial, so the effort is always yours.',
    coachId: 'sam',
    level: 'all',
    focus: 'Rhythm riding',
    classIds: ['tue-1800-ride', 'thu-0730-ride'],
  },
  {
    id: 'mobility-flow',
    programId: 'flow',
    name: 'Mobility Flow',
    description: 'Slow, breath-led sequences for hips, spine and shoulders, with supported variations for every position.',
    coachId: 'maya',
    level: 'beginner',
    focus: 'Mobility',
    classIds: ['mon-0830-flow', 'wed-0830-flow', 'fri-0830-flow', 'sat-1100-flow', 'sun-0900-flow'],
  },
  {
    id: 'guided-recovery',
    programId: 'restore',
    name: 'Guided Recovery',
    description: 'Foam rolling, long stretches and calm breathing in a warm, quiet room — a counterweight to harder days.',
    coachId: 'maya',
    level: 'beginner',
    focus: 'Guided stretching',
    classIds: ['thu-0900-restore', 'tue-1915-restore', 'sat-1600-restore', 'sun-1200-restore'],
  },
]
