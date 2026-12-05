import type { CSSProperties } from 'react'

/** Type-safe helper for passing CSS custom properties through `style`. */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties
