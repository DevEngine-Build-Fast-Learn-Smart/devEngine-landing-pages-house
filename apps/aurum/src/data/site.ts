/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * AURUM is a fictional digital banking product concept — not a bank, not a licensed service.
 */
export interface SocialLink {
  label: string
  /** Leave empty to hide. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'AURUM',
  tagline: 'Your Money. Your Momentum.',
  statement: 'A clearer view of your finances. A more confident way forward.',
  promise: 'Understand your money. Organize your priorities. Move forward with clarity.',
  edition: '006',
  /** Required product-concept disclosure (shown near the dashboard and in the footer). */
  disclaimer:
    'AURUM is a fictional digital banking product concept created for design demonstration purposes. All displayed account balances, transactions, cards, and financial insights are illustrative and do not represent real financial services.',
  socials: [
    { label: 'LinkedIn', href: '' },
    { label: 'Instagram', href: '' },
  ] satisfies SocialLink[],
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Official DevEngine purchase/licensing page (supplied by the owner). Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const

export const announcements = ['A clearer way to experience everyday banking.', 'Meet a more thoughtful approach to money.'] as const

export const navLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'banking', label: 'Banking' },
  { id: 'cards', label: 'Cards' },
  { id: 'insights', label: 'Insights' },
  { id: 'security', label: 'Security' },
] as const

/** The fictional sample period every dataset refers to. */
export const SAMPLE_MONTH = { year: 2026, month: 11, label: 'November 2026' } as const
