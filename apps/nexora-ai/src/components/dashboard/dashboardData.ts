/** Sample data for the in-page dashboard mockup. Illustrative demo values only. */

export type DashView = 'overview' | 'agents' | 'workflows' | 'reports'
export type Period = 'today' | 'week'

export const dashViews: { id: DashView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'agents', label: 'Agents' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'reports', label: 'Reports' },
]

export const metrics: Record<Period, { label: string; value: string; delta: string; spark: number[] }[]> = {
  today: [
    { label: 'Active AI agents', value: '12', delta: '+2', spark: [6, 7, 7, 8, 9, 10, 12] },
    { label: 'Automated workflows', value: '48', delta: '+5', spark: [30, 33, 35, 38, 41, 45, 48] },
    { label: 'Tasks processed', value: '2,840', delta: '+14%', spark: [12, 18, 15, 22, 26, 24, 31] },
    { label: 'Efficiency indicator', value: '94%', delta: '+3 pts', spark: [86, 88, 87, 90, 91, 93, 94] },
  ],
  week: [
    { label: 'Active AI agents', value: '12', delta: '+4', spark: [5, 6, 8, 8, 9, 11, 12] },
    { label: 'Automated workflows', value: '48', delta: '+11', spark: [22, 26, 31, 35, 39, 44, 48] },
    { label: 'Tasks processed', value: '17,420', delta: '+9%', spark: [14, 17, 16, 20, 21, 23, 25] },
    { label: 'Efficiency indicator', value: '92%', delta: '+2 pts', spark: [85, 86, 88, 88, 90, 91, 92] },
  ],
}

/** Hourly (today) or daily (week) usage for the bar chart. */
export const usage: Record<Period, { label: string; value: number }[]> = {
  today: ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17'].map((label, i) => ({
    label,
    value: [180, 260, 340, 310, 220, 290, 380, 360, 300, 200][i],
  })),
  week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({
    label,
    value: [2650, 2980, 3110, 2870, 3240, 1380, 1190][i],
  })),
}

export const operations = [
  { id: 1, title: 'Onboarding batch processed', agent: 'Orbit', time: '2m ago', status: 'done' },
  { id: 2, title: 'Competitor brief — logistics', agent: 'Atlas', time: '6m ago', status: 'review' },
  { id: 3, title: 'Weekly pipeline report', agent: 'Pulse', time: '14m ago', status: 'done' },
  { id: 4, title: 'Spring campaign concepts', agent: 'Nova', time: '21m ago', status: 'running' },
  { id: 5, title: 'Invoice follow-ups queued', agent: 'Orbit', time: '38m ago', status: 'done' },
  { id: 6, title: 'Support themes clustered', agent: 'Pulse', time: '1h ago', status: 'done' },
] as const

export type OperationStatus = (typeof operations)[number]['status']

export const notifications = [
  { id: 'n1', title: 'Atlas needs approval', body: 'Competitor brief is ready for review.', time: '6m' },
  { id: 'n2', title: 'Workflow completed', body: 'Lead routing ran 42 times without errors.', time: '18m' },
  { id: 'n3', title: 'New insight from Pulse', body: 'Support volume fell 12% week over week.', time: '1h' },
]

export const dashAgents = [
  { name: 'Atlas', role: 'Research', load: 72, state: 'Researching', tone: 'blue' },
  { name: 'Nova', role: 'Creative', load: 48, state: 'Drafting', tone: 'violet' },
  { name: 'Orbit', role: 'Operations', load: 86, state: 'Coordinating', tone: 'lime' },
  { name: 'Pulse', role: 'Analytics', load: 34, state: 'Monitoring', tone: 'white' },
] as const

export const dashWorkflows = [
  { name: 'Lead routing', runs: 412, success: 99, steps: 6, active: true },
  { name: 'Customer onboarding', runs: 128, success: 97, steps: 8, active: true },
  { name: 'Weekly reporting', runs: 4, success: 100, steps: 4, active: true },
  { name: 'Support triage', runs: 655, success: 95, steps: 5, active: true },
  { name: 'Invoice follow-up', runs: 87, success: 98, steps: 3, active: false },
]

export const reports = [
  { name: 'Weekly operations summary', owner: 'Pulse', updated: 'Mon 09:00', format: 'Dashboard' },
  { name: 'Pipeline health', owner: 'Pulse', updated: 'Daily 07:30', format: 'Email digest' },
  { name: 'Research briefs index', owner: 'Atlas', updated: 'On change', format: 'Knowledge base' },
  { name: 'Campaign performance', owner: 'Nova', updated: 'Fri 16:00', format: 'Slides outline' },
]
