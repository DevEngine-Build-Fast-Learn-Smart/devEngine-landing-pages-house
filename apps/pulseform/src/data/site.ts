/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md / LicenceNotice.tsx).
 *
 * PULSEFORM is a FICTIONAL fitness studio concept. There is no real studio, address, phone line,
 * scheduling system, membership system or coaching team behind it — keep every claim on the page
 * consistent with that.
 */
export const site = {
  name: 'PULSEFORM',
  edition: '008',
  tagline: 'Find Your Stronger.',
  statement: "Move with purpose. Train with intention. Discover what you're capable of.",
  philosophy: 'Strength is not a destination. It is a process.',
  announcements: [
    'Your next session starts with one decision.',
    'Find your rhythm. Build your strength.',
    'Discover the PULSEFORM training experience.',
  ],
  /**
   * Real studio inbox. Leave empty for the demo: the booking / membership previews then never
   * offer a mailto link (nothing is transmitted anywhere).
   */
  studioEmail: '',
  /** Social profiles. Empty → the footer shows no social links (never a dead link). */
  socials: [] as readonly { label: string; href: string }[],
  disclosure:
    'PULSEFORM is a fictional fitness and wellness studio concept developed for demonstration purposes. All schedules, memberships, facilities, coach profiles, and class booking interactions are illustrative.',
  healthNote:
    'Fitness content on this page is general information, not medical advice. Anyone with an injury, a health condition or concerns about exercise should seek guidance from a qualified healthcare professional before taking part.',
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Official DevEngine purchase/licensing page (supplied by the owner). Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const

export const navLinks = [
  { id: 'training', label: 'Training' },
  { id: 'schedule', label: 'Classes' },
  { id: 'coaches', label: 'Coaches' },
  { id: 'studio', label: 'Studio' },
  { id: 'membership', label: 'Membership' },
] as const

export interface Faq {
  q: string
  a: string
}

export const faqs: readonly Faq[] = [
  {
    q: 'What is PULSEFORM?',
    a: 'PULSEFORM is a fictional boutique fitness and performance studio concept created by DevEngine to demonstrate a premium studio website. The programs, schedule, coaches, memberships and studio spaces shown here are illustrative — there is no real studio to visit.',
  },
  {
    q: 'Which classes are suitable for beginners?',
    a: 'In the sample schedule, sessions marked “Beginner” or “All levels” are designed as welcoming starting points — for example FORM Foundation Strength, FLOW Mobility, BASE Functional Movement and every RESTORE session. Use the level filter in the schedule to see them together.',
  },
  {
    q: 'What should I bring to my first class?',
    a: 'Comfortable training clothes, footwear suited to the activity (trainers for most sessions; many people go barefoot or wear grip socks for FLOW and RESTORE), a water bottle, and a few minutes to spare so you can arrive a little early and ask any questions.',
  },
  {
    q: 'How long are the sessions?',
    a: 'Sample sessions run between 40 and 55 minutes depending on the format: RESTORE 40, DRIVE and RIDE 45, BASE and FLOW 50, FORM 55. Each class card in the schedule shows its own start and end time.',
  },
  {
    q: 'Do I need previous training experience?',
    a: 'No. The concept is built around moving at your own pace. Coaches in this illustration offer alternatives for each movement, and you are always encouraged to choose an intensity that feels right for you on the day.',
  },
  {
    q: 'What is included in each membership?',
    a: 'The Starter, Core and Unlimited plans show how a studio might structure its offer — from an introductory experience to flexible access. Every price and feature on this page is a demonstration value, not a real offer, and no payment, account or membership can be created here.',
  },
  {
    q: 'Can I explore a class before joining?',
    a: 'Yes, in this demonstration you can open any class in the schedule to read what to expect, see the equipment and meet the coach, then prepare a booking inquiry preview. The preview is not sent anywhere and does not reserve a place.',
  },
  {
    q: 'What should I do if I have an injury or health concern?',
    a: 'Please speak to a doctor, physiotherapist or other qualified healthcare professional before starting a new exercise routine. PULSEFORM’s sessions — including RESTORE — are general fitness concepts and are not medical treatment, rehabilitation or a substitute for professional care.',
  },
  {
    q: 'Can I switch between training programs?',
    a: 'In the concept, yes — the six programs are designed to complement each other, and many routines combine strength, conditioning and mobility across a week. Use the Training section to compare programs and jump to their sessions in the schedule.',
  },
  {
    q: 'Is the class schedule real-time?',
    a: 'No. The timetable is a fictional sample schedule for demonstration purposes. It does not show live availability or remaining places, and the booking flow only prepares an inquiry preview on your device — no reservation is created or sent.',
  },
]
