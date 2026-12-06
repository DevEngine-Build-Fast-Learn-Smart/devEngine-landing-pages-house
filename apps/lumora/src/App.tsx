import { useEffect, useState } from 'react'
import { ArticleDialog, InfoDialog, ProjectDialog } from './components/dialogs/SmallDialogs.tsx'
import { CourseDialog } from './components/dialogs/CourseDialog.tsx'
import { PathDialog } from './components/dialogs/PathDialog.tsx'
import { Icon } from './components/art/Icon.tsx'
import { AnnouncementBar } from './components/layout/AnnouncementBar.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { Catalog } from './components/sections/Catalog.tsx'
import { Categories } from './components/sections/Categories.tsx'
import { Community } from './components/sections/Community.tsx'
import { Dashboard } from './components/sections/Dashboard.tsx'
import { Faq } from './components/sections/Faq.tsx'
import { Featured } from './components/sections/Featured.tsx'
import { FinalCta } from './components/sections/FinalCta.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { HowItWorks } from './components/sections/HowItWorks.tsx'
import { Instructors } from './components/sections/Instructors.tsx'
import { Journal } from './components/sections/Journal.tsx'
import { Lesson } from './components/sections/Lesson.tsx'
import { Paths } from './components/sections/Paths.tsx'
import { Philosophy } from './components/sections/Philosophy.tsx'
import { Pricing } from './components/sections/Pricing.tsx'
import { Progress } from './components/sections/Progress.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { Quiz } from './components/sections/Quiz.tsx'
import { Stories } from './components/sections/Stories.tsx'
import { Why } from './components/sections/Why.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { ProgressProvider } from './lib/store.tsx'
import { UiProvider } from './lib/ui.tsx'

/** Visual celebration when a demo achievement unlocks (the live region announces it too). */
function AchievementToast() {
  const [items, setItems] = useState<string[]>([])
  useEffect(() => {
    let timer = 0
    const on = (e: Event) => {
      setItems((e as CustomEvent<string[]>).detail)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setItems([]), 4200)
    }
    window.addEventListener('lumora:achievement', on)
    return () => {
      window.removeEventListener('lumora:achievement', on)
      window.clearTimeout(timer)
    }
  }, [])
  if (!items.length) return null
  return (
    <div className="toast-in fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-4 rounded-2xl bg-ink p-4 pr-5 text-white shadow-[var(--shadow-lift)]" aria-hidden="true">
      <span className="pop grid size-12 shrink-0 place-items-center rounded-xl bg-sky text-ink">
        <Icon name="trophy" className="size-6" />
      </span>
      <div>
        <p className="text-xs font-semibold text-sky">Achievement unlocked · demo</p>
        <p className="font-semibold">{items.join(', ')}</p>
      </div>
    </div>
  )
}

export function App() {
  useReveal()
  return (
    <ProgressProvider>
      <UiProvider>
        <AnnouncementBar />
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Philosophy />
          <Categories />
          <Paths />
          <Catalog />
          <Featured />
          <Lesson />
          <Quiz />
          <Dashboard />
          <Progress />
          <Instructors />
          <Projects />
          <HowItWorks />
          <Why />
          <Pricing />
          <Community />
          <Stories />
          <Journal />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <CourseDialog />
        <PathDialog />
        <ProjectDialog />
        <ArticleDialog />
        <InfoDialog />
        <AchievementToast />
      </UiProvider>
    </ProgressProvider>
  )
}
