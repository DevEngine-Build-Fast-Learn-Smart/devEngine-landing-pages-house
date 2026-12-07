import type { Category } from './catalog.ts'
import type { images } from './images.ts'

/** Home-page editorial content. Every claim here is about the demo itself, never a real service. */

export const lifestyles: Array<{ title: string; text: string; category: Category; image: keyof typeof images }> = [
  { title: 'Work smarter', text: 'Laptops, displays and keyboards for long, focused days.', category: 'Computing', image: 'studio' },
  { title: 'Create more', text: 'Sound and capture for making things you are proud of.', category: 'Audio', image: 'desk' },
  { title: 'Play harder', text: 'Low-latency controls tuned for precision.', category: 'Gaming', image: 'play' },
  { title: 'Live connected', text: 'Wearables that read the day without demanding it.', category: 'Wearables', image: 'watch' },
]

export const budgets = [
  { id: 'any', label: 'Any budget', min: 0, max: Infinity },
  { id: 'under-20', label: 'Under BDT 20,000', min: 0, max: 20000 },
  { id: '20-100', label: 'BDT 20,000–100,000', min: 20000, max: 100000 },
  { id: 'over-100', label: 'Over BDT 100,000', min: 100000, max: Infinity },
] as const

export type BudgetId = (typeof budgets)[number]['id']

export const promises = [
  { icon: 'compare', title: 'Honest comparison', text: 'Up to three products side by side, with a differences-only view.' },
  { icon: 'heart', title: 'Saved in your browser', text: 'Bag, saved items and comparisons stay on this device only.' },
  { icon: 'truck', title: 'Clear demo delivery', text: 'One flat, illustrative delivery fee shown before checkout.' },
  { icon: 'shield', title: 'Nothing is charged', text: 'The checkout collects no card details and creates no order.' },
] as const

export const faq = [
  ['How do I compare products?', 'Use the compare button on any product card or product page. Up to three products can be compared, and “Show differences only” hides the specifications they share.'],
  ['Can I save products for later?', 'Yes. Saved products, your bag and your comparison are stored in this browser’s local storage for the demo only. Nothing is sent anywhere.'],
  ['How does the bag work?', 'Quantities, finishes and totals update instantly. The codes VOLTE10 (10% off) and WELCOME5 (BDT 500 off) are simulations that show the interaction.'],
  ['Is this a live shopping website?', 'No. VOLTÉ is a design concept. Products, prices, ratings, availability, delivery and checkout are illustrative, and no order, payment or shipment is ever created.'],
  ['Are the products real?', 'No. Every VOLTÉ product, name and specification is fictional, and the product renderings are original illustrations rather than photographs of real devices.'],
] as const
