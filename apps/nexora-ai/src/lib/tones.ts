import type { Tone } from '../data/content.ts'

/** CSS colour for each agent/visual tone. */
export const toneColor: Record<Tone, string> = {
  lime: 'var(--color-lime)',
  violet: 'var(--color-violet)',
  blue: 'var(--color-blue)',
  white: 'var(--color-fg)',
}
