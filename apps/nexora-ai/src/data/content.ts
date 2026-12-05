/**
 * Product content. NEXORA AI is a fictional product concept: every agent, metric,
 * workflow, dataset and price here is illustrative demo content, not a real claim.
 */

export type AgentId = 'atlas' | 'nova' | 'orbit' | 'pulse'
export type Tone = 'lime' | 'violet' | 'blue' | 'white'

export interface Agent {
  id: AgentId
  number: string
  name: string
  role: string
  summary: string
  tone: Tone
  status: string
  capabilities: string[]
  sampleTask: string
  log: string[]
}

export const agents: Agent[] = [
  {
    id: 'atlas',
    number: '01',
    name: 'Atlas',
    role: 'Research Intelligence',
    summary: 'Gathers sources, extracts what matters and organises findings into briefs your team can act on.',
    tone: 'blue',
    status: 'Researching',
    capabilities: ['Source discovery', 'Summaries & briefs', 'Competitive scans', 'Citation tracking'],
    sampleTask: 'Compile a brief on mid-market logistics software',
    log: [
      'Scoping question and success criteria',
      'Collecting 24 sources from the knowledge base',
      'Extracting key claims and figures',
      'Clustering findings into 4 themes',
      'Brief ready for review',
    ],
  },
  {
    id: 'nova',
    number: '02',
    name: 'Nova',
    role: 'Creative Intelligence',
    summary: 'Turns briefs into concepts, outlines and first drafts — and keeps every creative task on schedule.',
    tone: 'violet',
    status: 'Drafting',
    capabilities: ['Concept generation', 'Campaign outlines', 'Copy variations', 'Asset checklists'],
    sampleTask: 'Draft three launch concepts for the spring campaign',
    log: [
      'Reading campaign brief and brand notes',
      'Generating 12 directions',
      'Scoring directions against the brief',
      'Shortlisting 3 concepts with headlines',
      'Concepts shared with the creative channel',
    ],
  },
  {
    id: 'orbit',
    number: '03',
    name: 'Orbit',
    role: 'Operations Intelligence',
    summary: 'Coordinates the routine work between tools — routing requests, updating records and closing loops.',
    tone: 'lime',
    status: 'Coordinating',
    capabilities: ['Request routing', 'Record updates', 'Approvals & handoffs', 'SLA reminders'],
    sampleTask: 'Process this week’s onboarding requests',
    log: [
      'Found 9 new onboarding requests',
      'Validating required fields',
      'Creating accounts in 3 connected tools',
      'Assigning owners and due dates',
      'All requests routed — 0 blocked',
    ],
  },
  {
    id: 'pulse',
    number: '04',
    name: 'Pulse',
    role: 'Analytics Intelligence',
    summary: 'Reads your operational data, spots changes worth attention and explains them in plain language.',
    tone: 'white',
    status: 'Monitoring',
    capabilities: ['Trend detection', 'Plain-language insights', 'Scheduled reports', 'Anomaly alerts'],
    sampleTask: 'Explain last week’s change in support volume',
    log: [
      'Loading support and product events',
      'Comparing with the previous 4 weeks',
      'Isolating the largest contributing segment',
      'Writing a three-sentence explanation',
      'Insight posted to the weekly report',
    ],
  },
]

export interface WorkflowNode {
  id: string
  title: string
  kind: string
  agent?: AgentId
  detail: string
  input: string
  output: string
  durationMs: number
}

export const workflow: WorkflowNode[] = [
  {
    id: 'inquiry',
    title: 'New customer inquiry',
    kind: 'Trigger',
    detail: 'A message arrives through the website form or shared inbox and starts the workflow.',
    input: 'Form submission or email',
    output: 'Structured inquiry record',
    durationMs: 700,
  },
  {
    id: 'research',
    title: 'Research agent',
    kind: 'Agent · Atlas',
    agent: 'atlas',
    detail: 'Atlas looks up the company, its size and recent public news to add useful context.',
    input: 'Company name, domain',
    output: 'Context summary',
    durationMs: 1100,
  },
  {
    id: 'qualify',
    title: 'Qualification',
    kind: 'Decision',
    detail: 'Rules and the research summary decide whether the inquiry goes to sales, support or partnerships.',
    input: 'Inquiry + context',
    output: 'Route and priority',
    durationMs: 800,
  },
  {
    id: 'crm',
    title: 'CRM update',
    kind: 'Action · Orbit',
    agent: 'orbit',
    detail: 'Orbit creates or updates the contact and company records and assigns an owner.',
    input: 'Route, priority, contact',
    output: 'Updated CRM record',
    durationMs: 900,
  },
  {
    id: 'follow-up',
    title: 'Follow-up message',
    kind: 'Action · Nova',
    agent: 'nova',
    detail: 'Nova drafts a personalised reply for the owner to review and send.',
    input: 'Record + context',
    output: 'Draft reply (awaiting approval)',
    durationMs: 1000,
  },
  {
    id: 'report',
    title: 'Analytics report',
    kind: 'Agent · Pulse',
    agent: 'pulse',
    detail: 'Pulse adds the inquiry to the weekly pipeline report and flags unusual patterns.',
    input: 'Workflow events',
    output: 'Weekly report entry',
    durationMs: 700,
  },
]

export const capabilities = [
  {
    id: 'orchestration',
    title: 'AI Agent Orchestration',
    body: 'Assign goals, not prompts. Agents hand work to each other, escalate to people when they should, and every step stays visible.',
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    body: 'Chain triggers, decisions and actions across your tools — with approvals wherever a human should have the final word.',
  },
  {
    id: 'research',
    title: 'Intelligent Research',
    body: 'Ask a question once; get a sourced brief that cites where every claim came from.',
  },
  {
    id: 'analytics',
    title: 'Business Analytics',
    body: 'Trends, comparisons and anomalies explained in plain language, next to the charts that prove them.',
  },
  {
    id: 'knowledge',
    title: 'Knowledge Management',
    body: 'Docs, decisions and conversations become one searchable memory your agents can actually use.',
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    body: 'Review agent output together, comment in context and keep ownership clear across teams.',
  },
] as const

export type CapabilityId = (typeof capabilities)[number]['id']

export const steps = [
  { title: 'Connect', body: 'Bring your tools and information into one workspace.' },
  { title: 'Coordinate', body: 'Configure agents and connect your workflows.' },
  { title: 'Advance', body: 'Review insights and manage operations through a unified intelligent environment.' },
] as const

export const useCases = [
  {
    team: 'Startups',
    problem: 'Small teams wearing every hat.',
    flow: ['Inbound lead', 'Atlas researches', 'Orbit updates CRM', 'Founder approves reply'],
    outcome: 'Founders review decisions instead of doing data entry.',
  },
  {
    team: 'Marketing teams',
    problem: 'Campaigns spread across too many tools.',
    flow: ['Campaign brief', 'Nova drafts concepts', 'Team reviews', 'Pulse tracks results'],
    outcome: 'One place from idea to weekly performance summary.',
  },
  {
    team: 'Creative agencies',
    problem: 'Briefs, feedback and deadlines that never line up.',
    flow: ['Client brief', 'Atlas gathers references', 'Nova outlines', 'Orbit schedules reviews'],
    outcome: 'Fewer status meetings, clearer handoffs.',
  },
  {
    team: 'Operations teams',
    problem: 'Repetitive requests that still need judgement.',
    flow: ['Request arrives', 'Orbit validates', 'Manager approves', 'Records updated'],
    outcome: 'Routine requests move on their own; exceptions reach a person.',
  },
  {
    team: 'Software businesses',
    problem: 'Feedback lost between support, product and engineering.',
    flow: ['Support ticket', 'Pulse clusters themes', 'Atlas summarises', 'Roadmap note created'],
    outcome: 'Customer signals arrive where product decisions are made.',
  },
  {
    team: 'Research organisations',
    problem: 'Knowledge locked in reports nobody can find.',
    flow: ['New paper', 'Atlas extracts findings', 'Knowledge base updated', 'Team notified'],
    outcome: 'Findings become searchable, citable shared memory.',
  },
] as const

export interface Plan {
  id: 'starter' | 'growth' | 'enterprise'
  name: string
  audience: string
  monthly: number | null
  highlights: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For individuals exploring intelligent workflows.',
    monthly: 19,
    highlights: ['2 AI agents', '10 active workflows', 'Core integrations', 'Community support'],
    cta: 'Start with Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    audience: 'For teams coordinating multiple agents and automations.',
    monthly: 49,
    highlights: ['8 AI agents', 'Unlimited workflows', 'Team workspaces & approvals', 'Analytics & reports', 'Priority support'],
    cta: 'Choose Growth',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For organisations requiring advanced collaboration and governance.',
    monthly: null,
    highlights: ['Custom agent limits', 'SSO & role-based access', 'Audit logs & governance', 'Dedicated success team'],
    cta: 'Contact sales',
  },
]

/** Annual billing discount used by the pricing toggle (illustrative). */
export const ANNUAL_DISCOUNT = 0.2

export const comparison: { feature: string; values: Record<Plan['id'], string | boolean> }[] = [
  { feature: 'AI agents', values: { starter: '2', growth: '8', enterprise: 'Custom' } },
  { feature: 'Active workflows', values: { starter: '10', growth: 'Unlimited', enterprise: 'Unlimited' } },
  { feature: 'Workspace members', values: { starter: '1', growth: 'Up to 25', enterprise: 'Unlimited' } },
  { feature: 'Approvals & handoffs', values: { starter: false, growth: true, enterprise: true } },
  { feature: 'Analytics & scheduled reports', values: { starter: false, growth: true, enterprise: true } },
  { feature: 'Knowledge base', values: { starter: 'Basic', growth: 'Advanced', enterprise: 'Advanced' } },
  { feature: 'SSO & role-based access', values: { starter: false, growth: false, enterprise: true } },
  { feature: 'Audit logs', values: { starter: false, growth: false, enterprise: true } },
  { feature: 'Support', values: { starter: 'Community', growth: 'Priority', enterprise: 'Dedicated' } },
]

export const faqs = [
  {
    q: 'What is NEXORA AI?',
    a: 'NEXORA AI is an intelligent workspace concept: one place where AI agents, automated workflows and business data come together, so teams can coordinate work instead of copying it between tools. It is presented here as a design showcase — the product itself is fictional.',
  },
  {
    q: 'What are AI agents?',
    a: 'In NEXORA, an agent is a specialised assistant with a clear role — research, creative, operations or analytics. You give it a goal and boundaries; it carries out the steps, reports progress and asks for approval when a decision needs a person.',
  },
  {
    q: 'How does workflow automation work?',
    a: 'A workflow is a chain of triggers, decisions and actions. Something happens (a new inquiry, a form, a schedule), agents and rules process it, and the results update your tools. The interactive workflow on this page simulates one end to end.',
  },
  {
    q: 'Can teams collaborate?',
    a: 'Yes. Shared workspaces let teams review agent output, comment in context, approve steps and see who owns what — so automation never becomes a black box.',
  },
  {
    q: 'Can workflows be customised?',
    a: 'Every step can be changed: which agent runs it, what conditions apply, where approvals are required and which tools are updated.',
  },
  {
    q: 'Is NEXORA suitable for small businesses?',
    a: 'The concept is designed to start small — a single agent and a handful of workflows — and grow with the team. The illustrative Starter plan reflects that.',
  },
  {
    q: 'Does NEXORA replace existing software?',
    a: 'No. NEXORA is designed to sit on top of the tools you already use, connecting them and coordinating the work between them rather than replacing them.',
  },
] as const

/** Ecosystem strip — generic integration categories, never real brand names or logos. */
export const ecosystem = [
  'CRM',
  'Email',
  'Calendar',
  'Docs',
  'Team chat',
  'Data warehouse',
  'Cloud storage',
  'Help desk',
  'Payments',
  'Project boards',
] as const
