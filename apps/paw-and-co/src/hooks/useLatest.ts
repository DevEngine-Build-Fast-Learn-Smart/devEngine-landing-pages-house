import { useState } from 'react'

/** Keeps the latest non-null value across closing animations. */
export function useLatest<T>(value: T | null): T | null {
  const [latest, setLatest] = useState<T | null>(value)
  if (value !== null && value !== latest) setLatest(value)
  return latest
}
