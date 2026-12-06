import { useEffect, useState } from 'react'
import { AnnouncementBar, Header, MobileActionBar, MobileMenu } from './components/layout/Chrome.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { ArticleDialog, Faq, FinalCta, Gallery, Journal, Lightbox } from './sections/Closing.tsx'
import { FeaturedSessions, Hero, Manifesto, TrainingSystem } from './sections/Intro.tsx'
import { FirstVisit, InquiryDialog, Membership } from './sections/Membership.tsx'
import { Coaches, Community, PersonalTraining, Recovery, Studio } from './sections/People.tsx'
import { BookingDialog, ClassDialog, Schedule } from './sections/Schedule.tsx'
import { StoreProvider } from './state/store.tsx'

/** Honour shared links such as `#schedule`: jump straight to the section once it has rendered. */
function useInitialHash() {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (!hash) return
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant', block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [])
}

function Page() {
  useReveal()
  useInitialHash()
  // Dismissal lasts for this page view only — nothing is persisted.
  const [announce, setAnnounce] = useState(true)
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {announce && <AnnouncementBar onDismiss={() => setAnnounce(false)} />}
      <Header announce={announce} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Manifesto />
        <TrainingSystem />
        <FeaturedSessions />
        <Schedule />
        <Coaches />
        <Studio />
        <Membership />
        <FirstVisit />
        <PersonalTraining />
        <Community />
        <Recovery />
        <Gallery />
        <Journal />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />

      <MobileMenu />
      <ClassDialog />
      <BookingDialog />
      <InquiryDialog />
      <Lightbox />
      <ArticleDialog />
    </>
  )
}

export function App() {
  return (
    <StoreProvider>
      <Page />
    </StoreProvider>
  )
}
