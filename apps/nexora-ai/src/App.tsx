import { useEffect } from 'react'
import { AgentsSection } from './components/agents/AgentsSection.tsx'
import { AnalyticsSection } from './components/analytics/AnalyticsSection.tsx'
import { DashboardShowcase } from './components/dashboard/DashboardShowcase.tsx'
import { HeroSection } from './components/hero/HeroSection.tsx'
import { BackToTop } from './components/layout/BackToTop.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { MainNavigation } from './components/navigation/MainNavigation.tsx'
import { PricingSection } from './components/pricing/PricingSection.tsx'
import { SignalCursor } from './components/ui/SignalCursor.tsx'
import { WorkflowSection } from './components/workflow/WorkflowSection.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { CapabilitiesSection } from './sections/CapabilitiesSection.tsx'
import { EcosystemSection } from './sections/EcosystemSection.tsx'
import { FaqSection } from './sections/FaqSection.tsx'
import { FinalCtaSection } from './sections/FinalCtaSection.tsx'
import { HowItWorksSection } from './sections/HowItWorksSection.tsx'
import { UseCasesSection } from './sections/UseCasesSection.tsx'

/** Honour a shared URL hash (e.g. …/nexora-ai/#pricing) once sections exist. */
function useInitialHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [])
}

export function App() {
  useReveal()
  useInitialHashScroll()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MainNavigation />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <EcosystemSection />
        <DashboardShowcase />
        <AgentsSection />
        <WorkflowSection />
        <CapabilitiesSection />
        <AnalyticsSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <BackToTop />
      <SignalCursor />
    </>
  )
}
