import { useState } from 'react'

export function useLatest<T>(value: T | null | undefined): T | null {
  const [prev, setPrev] = useState<T | null>(value ?? null)
  if (value != null && value !== prev) {
    setPrev(value)
  }
  return value ?? prev
}
