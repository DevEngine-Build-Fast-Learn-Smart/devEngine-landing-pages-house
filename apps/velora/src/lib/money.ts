import { site } from '../data/site.ts'

const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: site.currency, maximumFractionDigits: 0 })

/** Illustrative demo prices — whole units, one display currency. */
export const formatPrice = (amount: number) => formatter.format(amount)
