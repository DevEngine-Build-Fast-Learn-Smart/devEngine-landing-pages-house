import { useState } from 'react'

/**
 * Keeps the last non-null value — lets a dialog keep rendering its content during the exit
 * animation after the app state has already moved on.
 */
export function useLatest<T>(value: T | null | undefined): T | null {
  const [last, setLast] = useState<T | null>(value ?? null)
  if (value != null && value !== last) setLast(value)
  return value ?? last
}
