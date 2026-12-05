import { useEffect } from 'react'
import { BackToTop } from './components/layout/BackToTop.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { AnnouncementBar } from './components/navigation/AnnouncementBar.tsx'
import { Header } from './components/navigation/Header.tsx'
import { MobileMenu } from './components/navigation/MobileMenu.tsx'
import { SearchDialog } from './components/navigation/SearchDialog.tsx'
import { PropertyPanel } from './components/properties/PropertyPanel.tsx'
import { propertyById } from './data/properties.ts'
import { useReveal } from './hooks/useReveal.ts'
import { Chapters } from './sections/Chapters.tsx'
import { Concierge } from './sections/Concierge.tsx'
import { Destinations } from './sections/Destinations.tsx'
import { Experiences } from './sections/Experiences.tsx'
import { FeaturedProperty } from './sections/FeaturedProperty.tsx'
import { FinalCta } from './sections/FinalCta.tsx'
import { Hero } from './sections/Hero.tsx'
import { Inquiry } from './sections/Inquiry.tsx'
import { Intro } from './sections/Intro.tsx'
import { Journal } from './sections/Journal.tsx'
import { Newsletter } from './sections/Newsletter.tsx'
import { Stays } from './sections/Stays.tsx'
import { TravelNotes } from './sections/TravelNotes.tsx'
import { WhyAerolux } from './sections/WhyAerolux.tsx'
import { StoreProvider, useStore } from './state/store.tsx'

/** Honour shared links: `#stays` scrolls to a section, `#stay/<id>` opens that property's detail panel. */
function useInitialHash() {
  const { dispatch } = useStore()
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (!hash) return
    if (hash.startsWith('stay/')) {
      const id = hash.slice(5)
      if (propertyById(id)) dispatch({ type: 'open-property', id })
      return
    }
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant', block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [dispatch])
}

function Page() {
  useReveal()
  useInitialHash()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Intro />
        <Destinations />
        <Stays />
        <FeaturedProperty />
        <Experiences />
        <Concierge />
        <WhyAerolux />
        <Chapters />
        <Journal />
        <TravelNotes />
        <Inquiry />
        <Newsletter />
        <FinalCta />
      </main>
      <Footer />

      <PropertyPanel />
      <SearchDialog />
      <MobileMenu />
      <BackToTop />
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
