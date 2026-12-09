import type { CategoryId } from './catalog.ts'

export const navLinks: Array<{ label: string; filter?: CategoryId | 'all'; target?: string }> = [
  { label: 'Shop Plants', filter: 'plants' },
  { label: 'Planters', filter: 'planters' },
  { label: 'Care Essentials', filter: 'care' },
  { label: 'Find Your Plant', target: 'finder' },
]

/** Short care primers. Each line is general guidance from the cited RHS pages, not species-specific advice. */
export const primers = [
  { title: 'Understanding light', body: 'Bright light that doesn’t cast a sharp shadow suits many houseplants; strong sun through glass can scorch some. A north-facing sill can be tricky, a south-facing one too hot.', source: 'RHS growing guide · choosing the best' },
  { title: 'Knowing when to water', body: 'Don’t water routinely. Check first, and water when the surface of the compost has dried. A drier pot feels lighter in the hand.', source: 'RHS growing guide' },
  { title: 'Choosing the right pot', body: 'Containers should always have a drainage hole — roots can suffer if a plant sits in water. Use a cover pot only if you empty it after watering.', source: 'RHS growing guide' },
  { title: 'Giving plants room', body: 'Pot on every two to three years, into a pot about 5–10 cm wider than the last.', source: 'RHS growing guide' },
]

export const faqs = [
  { q: 'Is ROOTED a real shop?', a: 'No. ROOTED is a fictional indoor-plant storefront concept by DevEngine. Products, sizes, prices and availability are illustrative, and nothing on this page creates a real order, payment or delivery.' },
  { q: 'Where does the care information come from?', a: 'Species notes are summarised from the RHS plant pages and RHS houseplant guides linked in each quick view. Where we could not confirm a species-level source, the page says “not verified” rather than guessing.' },
  { q: 'How do you decide whether a plant is pet-safe?', a: 'We only show a status listed for that exact plant in the ASPCA toxic and non-toxic plants database, which says it is not all-inclusive. Otherwise we show “Pet suitability not verified”. This is not veterinary advice — if you are worried, contact a vet.' },
  { q: 'What do the plant sizes mean?', a: 'Plant height is measured from the soil line and excludes the pot. Nursery pot sizes are inner diameters. A decorative ceramic pot adds its own height on top.' },
  { q: 'Do my bag and wishlist stay saved?', a: 'Yes, in this browser only. They are stored locally on your device and never sent anywhere.' },
]
