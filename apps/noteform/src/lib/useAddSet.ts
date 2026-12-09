import { defaultConfig, productById, sets } from '../data/catalog.ts'
import { useShop } from './shop.tsx'

/** Adds every item of a curated set (default configuration each) as separate bag lines. */
export function useAddSet() {
  const { add, announce } = useShop()
  return (setId: string) => {
    const set = sets.find((s) => s.id === setId)
    if (!set) return
    set.items.forEach((id) => {
      const p = productById(id)
      if (p) add(p, defaultConfig(p), 1, true)
    })
    announce(`Added ${set.items.length} items from ${set.name} to your bag.`)
  }
}
