/* eslint-disable react-refresh/only-export-components -- provider and hook belong together */
/**
 * Page-level UI state shared across sections: the catalog filters (so categories, instructors,
 * the hero chips and the mega-menu can all drive the catalog) and the single active dialog.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CategoryId } from '../data/categories.ts'
import type { InstructorId } from '../data/instructors.ts'
import type { PathId } from '../data/learning-paths.ts'
import type { PlanId } from '../data/plans.ts'
import type { ProjectId } from '../data/projects.ts'
import { emptyFilters, type CatalogFilters } from './catalog.ts'
import { scrollToSection } from './scroll.ts'

export type DialogState =
  | { kind: 'course'; id: string }
  | { kind: 'path'; id: PathId }
  | { kind: 'project'; id: ProjectId }
  | { kind: 'article'; id: string }
  | { kind: 'signin' }
  | { kind: 'plan'; id: PlanId }
  | { kind: 'teams' }
  | null

interface UiApi {
  filters: CatalogFilters
  setFilters: (update: CatalogFilters | ((f: CatalogFilters) => CatalogFilters)) => void
  /** Replace the filters with a single category / instructor and scroll to the catalog. */
  exploreCategory: (id: CategoryId | null) => void
  exploreInstructor: (id: InstructorId) => void
  dialog: DialogState
  open: (d: Exclude<DialogState, null>) => void
  close: () => void
}

const UiContext = createContext<UiApi | null>(null)

export function UiProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<CatalogFilters>(emptyFilters)
  const [dialog, setDialog] = useState<DialogState>(null)

  const goCatalog = useCallback(() => window.setTimeout(() => scrollToSection('explore'), 30), [])

  const api = useMemo<UiApi>(
    () => ({
      filters,
      setFilters,
      exploreCategory: (id) => {
        setFilters({ ...emptyFilters, categories: id ? [id] : [] })
        goCatalog()
      },
      exploreInstructor: (id) => {
        setFilters({ ...emptyFilters, instructor: id })
        goCatalog()
      },
      dialog,
      open: setDialog,
      close: () => setDialog(null),
    }),
    [filters, dialog, goCatalog],
  )

  return <UiContext.Provider value={api}>{children}</UiContext.Provider>
}

export function useUi() {
  const ctx = useContext(UiContext)
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>')
  return ctx
}
