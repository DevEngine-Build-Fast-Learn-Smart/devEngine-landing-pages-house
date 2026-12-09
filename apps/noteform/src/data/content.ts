import type { CategoryId } from './catalog.ts'

export const navLinks: Array<{ label: string; filter: CategoryId | 'all' }> = [
  { label: 'Shop', filter: 'all' },
  { label: 'Notebooks', filter: 'notebooks' },
  { label: 'Planners', filter: 'planners' },
  { label: 'Writing Tools', filter: 'writing' },
  { label: 'Desk Essentials', filter: 'desk' },
]

export const principles = [
  { title: 'Thoughtful Design', body: 'Every format, ruling and colour is there for a reason — and nothing is added just to fill a shelf.' },
  { title: 'Everyday Creativity', body: 'Good ideas rarely wait for a special notebook. Ours are made to be used on ordinary days.' },
  { title: 'Room for Ideas', body: 'Plain pages, calm colours and a tidy desk leave space for the thinking that matters.' },
]

export const faqs = [
  { q: 'Is NOTEFORM a real shop?', a: 'No. NOTEFORM is a fictional stationery storefront concept by DevEngine. Products, specifications, prices and availability are illustrative, and nothing on this page creates a real order, payment or delivery.' },
  { q: 'Which ruling should I choose?', a: 'Lined suits handwriting and journaling, dot grid suits lists and layouts, grid suits diagrams and numbers, and blank suits sketching. The quick view shows a page preview for each.' },
  { q: 'How does personalisation work?', a: 'On selected notebooks and planners you can preview up to 14 characters on the cover. It is a visual demonstration only — no personalised item is made.' },
  { q: 'Are the photos of NOTEFORM products?', a: 'No. They are licensed stationery photographs used to represent each item. Cover colours you choose are shown in the swatch and the personalisation preview.' },
  { q: 'Do my bag and wishlist stay saved?', a: 'Yes, in this browser only. They are stored locally on your device and never sent anywhere.' },
]
