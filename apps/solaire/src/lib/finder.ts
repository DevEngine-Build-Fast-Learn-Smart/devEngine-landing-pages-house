import { products, styleById, type Family, type Look, type Product, type StyleId } from '../data/catalog.ts'

export type Answers = { style: StyleId | null; finish: Family | null; look: Look | null }
export type Match = { product: Product; frame: string; score: number; reasons: string[] }

/**
 * Deterministic frame matching — a plain scoring rule, not AI and not face analysis.
 * Silhouette +3, finish available +2, look +1. Ties keep catalogue order. Top three with score > 0.
 */
export function match(a: Answers): Match[] {
  return products
    .map((product, index) => {
      const reasons: string[] = []
      let score = 0
      if (a.style && product.style === a.style) {
        score += 3
        reasons.push(`${styleById(a.style).name} silhouette`)
      }
      const frame = a.finish ? product.frames.find((f) => f.family === a.finish) : undefined
      if (frame) {
        score += 2
        reasons.push(`Available in ${frame.name}`)
      }
      if (a.look && product.looks.includes(a.look)) {
        score += 1
        reasons.push(`${a.look} look`)
      }
      return { product, frame: frame?.name ?? product.frames[0].name, score, reasons, index }
    })
    .filter((m) => m.score > 0)
    .sort((x, y) => y.score - x.score || x.index - y.index)
    .slice(0, 3)
    .map(({ product, frame, score, reasons }) => ({ product, frame, score, reasons }))
}
