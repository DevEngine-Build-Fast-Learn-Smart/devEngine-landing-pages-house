/**
 * Site-wide configuration — edit to adapt the template.
 * NEXORA AI is a fictional product; nothing on this page connects to a real service.
 */

export interface SocialLink {
  label: string
  /** Leave empty to hide. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'NEXORA AI',
  tagline: 'Make Intelligence Work for You.',
  supporting: 'One intelligent workspace. Infinite possibilities.',
  description:
    'The intelligent workspace that connects AI agents, automates workflows and turns complex operations into effortless progress.',

  /**
   * Destination for "Book a demo", pricing CTAs and contact links.
   * `.example` is a reserved, non-deliverable domain — replace before publishing a real product site.
   */
  contactEmail: 'hello@nexora-ai.example',

  socials: [
    { label: 'X', href: '' },
    { label: 'LinkedIn', href: '' },
    { label: 'GitHub', href: '' },
  ] satisfies SocialLink[],

  /** Standard DevEngine licence notice (identical wording across every DevEngine design). */
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Optional official DevEngine purchase/licensing URL. Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const

export const navLinks = [
  { id: 'platform', label: 'Platform' },
  { id: 'agents', label: 'AI Agents' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'resources', label: 'Resources' },
  { id: 'pricing', label: 'Pricing' },
] as const

/** Builds a mailto link for demo/plan enquiries. The page itself never sends anything. */
export function mailtoLink(subject: string, body = '') {
  const params = new URLSearchParams({ subject, ...(body ? { body } : {}) })
  return `mailto:${site.contactEmail}?${params.toString().replace(/\+/g, '%20')}`
}
