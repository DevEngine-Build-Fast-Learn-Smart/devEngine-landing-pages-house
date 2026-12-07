import { useState } from 'react'

/** Keeps the last non-null value so closing dialogs continue rendering content smoothly. */
export function useLatest<T>(value: T | null | undefined): T | null {
  const [last, setLast] = useState<T | null>(value ?? null)
  if (value != null && value !== last) setLast(value)
  return value ?? last
}
