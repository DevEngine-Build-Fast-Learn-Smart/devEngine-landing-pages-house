import { useEffect } from 'react'
import { AnnouncementBar, Header, MobileActionBar, MobileMenu } from './components/layout/Chrome.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { ArticleDialog, Faq, FinalCta, Journal } from './sections/Closing.tsx'
import { Ingredients, Kitchen, Pairings } from './sections/Craft.tsx'
import { Hero, Philosophy, TastingJourney } from './sections/Intro.tsx'
import { DishDialog, MenuSection, Signature } from './sections/Menu.tsx'
import { Reservation } from './sections/Reserve.tsx'
import { Gallery, GuestExperience, Lightbox, PrivateDining, Space } from './sections/Venue.tsx'
import { StoreProvider } from './state/store.tsx'

/** Honour shared links such as `#menu`: jump straight to the section once it has rendered. */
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
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Philosophy />
        <TastingJourney />
        <MenuSection />
        <Signature />
        <Ingredients />
        <Kitchen />
        <Pairings />
        <Space />
        <PrivateDining />
        <GuestExperience />
        <Gallery />
        <Reservation />
        <Journal />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />

      <MobileMenu />
      <DishDialog />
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
