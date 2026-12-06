import { useEffect } from 'react'
import { QuickActionDialog, Toast } from './components/dashboard/Flows.tsx'
import { TxDialog } from './components/dashboard/Transactions.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { AnnouncementBar } from './components/navigation/AnnouncementBar.tsx'
import { Header } from './components/navigation/Header.tsx'
import { MobileMenu, SignInDialog } from './components/navigation/Overlays.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { BudgetsSection, CardsSection, Faq, GoalsSection, HistorySection, InsightsSection, MobileSection, MovementSection, OverviewSection, SecuritySection } from './sections/Product.tsx'
import { Features, FinalCta, Hero, HowItWorks, Philosophy } from './sections/Story.tsx'
import { StoreProvider } from './state/store.tsx'

/** Honour shared links such as `#insights`: jump straight to the section once it has rendered. */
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
        <OverviewSection />
        <CardsSection />
        <InsightsSection />
        <BudgetsSection />
        <GoalsSection />
        <MovementSection />
        <HistorySection />
        <Features />
        <SecuritySection />
        <MobileSection />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />

      <TxDialog />
      <QuickActionDialog />
      <MobileMenu />
      <SignInDialog />
      <Toast />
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
