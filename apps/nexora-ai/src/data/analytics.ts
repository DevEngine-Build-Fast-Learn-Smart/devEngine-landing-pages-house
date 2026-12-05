/**
 * Deterministic sample datasets for the analytics showcase.
 * Values are generated from a seeded PRNG so the demo is stable between visits.
 * They are illustrative only — not real product performance.
 */

export type Range = '7d' | '30d' | '90d'
export type Segment = 'all' | 'marketing' | 'operations' | 'sales'

export const ranges: { id: Range; label: string; days: number }[] = [
  { id: '7d', label: '7D', days: 7 },
  { id: '30d', label: '30D', days: 30 },
  { id: '90d', label: '90D', days: 90 },
]

export const segments: { id: Segment; label: string; scale: number; seed: number }[] = [
  { id: 'all', label: 'All teams', scale: 1, seed: 11 },
  { id: 'marketing', label: 'Marketing', scale: 0.32, seed: 23 },
  { id: 'operations', label: 'Operations', scale: 0.44, seed: 37 },
  { id: 'sales', label: 'Sales', scale: 0.24, seed: 51 },
]

const workflowNames = ['Lead routing', 'Onboarding', 'Weekly reporting', 'Support triage', 'Invoice follow-up']

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Dataset {
  series: { label: string; tasks: number; previous: number }[]
  totals: { tasks: number; previous: number; hoursSaved: number; avgMinutes: number; successRate: number }
  workflows: { name: string; runs: number; success: number }[]
  insight: string
}

const DAY_MS = 86_400_000
// Fixed reference date so the demo is identical for every visitor and build.
const REFERENCE = Date.UTC(2026, 10, 30)

export function getDataset(range: Range, segment: Segment): Dataset {
  const r = ranges.find((x) => x.id === range)!
  const s = segments.find((x) => x.id === segment)!
  const rand = mulberry32(s.seed * 97 + r.days)
  const base = 120 * s.scale

  const series = Array.from({ length: r.days }, (_, i) => {
    const date = new Date(REFERENCE - (r.days - 1 - i) * DAY_MS)
    const weekday = date.getUTCDay()
    const weekend = weekday === 0 || weekday === 6 ? 0.55 : 1
    const trend = 1 + (i / r.days) * 0.22
    const tasks = Math.round(base * weekend * trend * (0.85 + rand() * 0.3))
    const previous = Math.round(base * weekend * (0.8 + rand() * 0.28))
    const label =
      r.days <= 7
        ? date.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })
        : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    return { label, tasks, previous }
  })

  const tasks = series.reduce((sum, d) => sum + d.tasks, 0)
  const previous = series.reduce((sum, d) => sum + d.previous, 0)
  const workflows = workflowNames.map((name) => ({
    name,
    runs: Math.round((tasks / workflowNames.length) * (0.6 + rand() * 0.8)),
    success: Math.round(88 + rand() * 11),
  }))
  const successRate = Math.round(workflows.reduce((sum, w) => sum + w.success, 0) / workflows.length)
  const change = Math.round(((tasks - previous) / previous) * 100)
  const top = [...workflows].sort((a, b) => b.runs - a.runs)[0]

  return {
    series,
    totals: {
      tasks,
      previous,
      // Illustrative estimate: assumes ~3.5 minutes of manual work per automated task.
      hoursSaved: Math.round((tasks * 3.5) / 60),
      avgMinutes: Math.round((1.4 + rand() * 1.2) * 10) / 10,
      successRate,
    },
    workflows,
    insight: `${s.label} completed ${tasks.toLocaleString('en-US')} automated tasks in the last ${r.days} days — ${
      change >= 0 ? `${change}% more` : `${Math.abs(change)}% fewer`
    } than the previous period. ${top.name} carried the most volume at ${top.runs.toLocaleString('en-US')} runs.`,
  }
}
