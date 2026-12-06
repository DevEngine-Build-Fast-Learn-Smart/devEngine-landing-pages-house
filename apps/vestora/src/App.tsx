import { useEffect, useState } from 'react'
import { AnnouncementBar, Header, LiveStatus, MobileMenu, ShortlistDock } from './components/layout/Chrome.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { ArticleDialog, Faq, FinalCta, Journal, Sell } from './sections/Closing.tsx'
import { Discover } from './sections/Discover.tsx'
import { InquiryDialog } from './sections/Inquiry.tsx'
import { CuratedResidences, Hero, NewDevelopments } from './sections/Intro.tsx'
import { Approach, Architecture, Locations, Process } from './sections/Places.tsx'
import { FloorPlans, Lightbox, PropertyDialog } from './sections/Property.tsx'
import { Shortlist } from './sections/Shortlist.tsx'
import { MAX_COMPARE, StoreProvider } from './state/store.tsx'

/** Honour shared links such as `#search`: jump straight to the section once it has rendered. */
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
        <CuratedResidences />
        <NewDevelopments />
        <Discover />
        <FloorPlans />
        <Shortlist />
        <Locations />
        <Approach />
        <Process />
        <Architecture />
        <Sell />
        <Journal />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ShortlistDock />
      <LiveStatus />
      <p id="compare-full-hint" hidden>
        Comparison holds up to {MAX_COMPARE} residences. Remove one to add another.
      </p>

      <MobileMenu />
      <PropertyDialog />
      <Lightbox />
      <InquiryDialog />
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
