import { useCallback, useEffect, useState } from 'react'
import { BackToTop } from './components/layout/BackToTop.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { MainNavigation } from './components/navigation/MainNavigation.tsx'
import type { ContactPrefill } from './components/ui/ContactForm.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { ClientExperience } from './sections/ClientExperience.tsx'
import { ContactSection } from './sections/ContactSection.tsx'
import { ExpertiseSection } from './sections/ExpertiseSection.tsx'
import { FeaturedProject } from './sections/FeaturedProject.tsx'
import { HeroSection } from './sections/HeroSection.tsx'
import { PhilosophySection } from './sections/PhilosophySection.tsx'
import { ProcessTimeline } from './sections/ProcessTimeline.tsx'
import { SelectedProjects, type EnquiryPrefill } from './sections/SelectedProjects.tsx'
import { StudioIntro } from './sections/StudioIntro.tsx'
import { ValuesSection } from './sections/ValuesSection.tsx'

/** On first load, honour a URL hash (e.g. a shared …/forma-atelier/#contact link) once the sections exist. */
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
  const [prefill, setPrefill] = useState<ContactPrefill | null>(null)
  const enquire = useCallback((next: EnquiryPrefill) => setPrefill({ ...next, nonce: Date.now() }), [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MainNavigation />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <StudioIntro />
        <SelectedProjects onEnquire={enquire} />
        <FeaturedProject />
        <PhilosophySection />
        <ExpertiseSection onEnquire={enquire} />
        <ProcessTimeline />
        <ValuesSection />
        <ClientExperience />
        <ContactSection prefill={prefill} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
