import type { DestinationId } from '../data/destinations.ts'
import type { Action, InquiryPrefill } from '../state/store.tsx'
import { scrollToSection } from './scroll.ts'

type Dispatch = (action: Action) => void

/** Wait for an open <dialog> to finish closing (and release scroll lock) before scrolling. */
const AFTER_CLOSE_MS = 380

/** Pre-fill the inquiry and bring it into view. */
export function requestStay(dispatch: Dispatch, prefill: InquiryPrefill, closeOverlays = false) {
  dispatch({ type: 'prefill', prefill })
  if (closeOverlays) {
    dispatch({ type: 'open-property', id: null })
    dispatch({ type: 'search', open: false })
    dispatch({ type: 'menu', open: false })
    window.setTimeout(() => scrollToSection('inquiry'), AFTER_CLOSE_MS)
  } else {
    scrollToSection('inquiry')
  }
}

/** Select a destination and show its stays. */
export function exploreDestination(dispatch: Dispatch, id: DestinationId, target: 'destinations' | 'stays' = 'stays', delay = 0) {
  dispatch({ type: 'filter', patch: { destination: id } })
  window.setTimeout(() => scrollToSection(target), delay)
}

export const closeDelay = AFTER_CLOSE_MS
