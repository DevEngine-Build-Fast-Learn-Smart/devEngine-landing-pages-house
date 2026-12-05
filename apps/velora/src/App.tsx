import { useEffect } from 'react'
import { BagDrawer } from './components/commerce/BagDrawer.tsx'
import { FilterDrawer } from './components/commerce/FilterDrawer.tsx'
import { QuickView } from './components/commerce/QuickView.tsx'
import { Toast } from './components/commerce/Toast.tsx'
import { WishlistDrawer } from './components/commerce/WishlistDrawer.tsx'
import { BackToTop } from './components/layout/BackToTop.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { AccountNotice } from './components/navigation/AccountNotice.tsx'
import { AnnouncementBar } from './components/navigation/AnnouncementBar.tsx'
import { Header } from './components/navigation/Header.tsx'
import { MobileMenu } from './components/navigation/MobileMenu.tsx'
import { useReveal } from './hooks/useReveal.ts'
import { BrandIntro } from './sections/BrandIntro.tsx'
import { CampaignSection } from './sections/CampaignSection.tsx'
import { CategorySection } from './sections/CategorySection.tsx'
import { ClientCareSection } from './sections/ClientCareSection.tsx'
import { CraftSection } from './sections/CraftSection.tsx'
import { EditSection } from './sections/EditSection.tsx'
import { HeroSection } from './sections/HeroSection.tsx'
import { JournalSection } from './sections/JournalSection.tsx'
import { LookbookSection } from './sections/LookbookSection.tsx'
import { NewSeasonSection } from './sections/NewSeasonSection.tsx'
import { NewsletterSection } from './sections/NewsletterSection.tsx'
import { PhilosophySection } from './sections/PhilosophySection.tsx'
import { ShopSection } from './sections/ShopSection.tsx'
import { StoreProvider } from './state/store.tsx'

/** Honour a shared URL hash (e.g. …/velora/#shop) once sections exist. */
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
    <StoreProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <BrandIntro />
        <CategorySection />
        <NewSeasonSection />
        <ShopSection />
        <CampaignSection />
        <CraftSection />
        <LookbookSection />
        <EditSection />
        <JournalSection />
        <PhilosophySection />
        <ClientCareSection />
        <NewsletterSection />
      </main>
      <Footer />

      {/* Overlays */}
      <MobileMenu />
      <QuickView />
      <BagDrawer />
      <WishlistDrawer />
      <FilterDrawer />
      <AccountNotice />
      <Toast />
      <BackToTop />
    </StoreProvider>
  )
}
