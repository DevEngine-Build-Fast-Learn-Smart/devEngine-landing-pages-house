import { useReveal } from './hooks/useReveal.ts'
import { StoreProvider } from './hooks/useStore.tsx'
import { Header } from './components/navigation/Header.tsx'
import { StoreOverlays } from './components/overlays/StoreOverlays.tsx'
import { Benefits } from './sections/Benefits.tsx'
import { Collections } from './sections/Collections.tsx'
import { EditorialCampaign } from './sections/EditorialCampaign.tsx'
import { FeaturedGrid } from './sections/FeaturedGrid.tsx'
import { Hero } from './sections/Hero.tsx'
import { NewsletterFooter } from './sections/NewsletterFooter.tsx'

function StrideStorefront() {
  useReveal()

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-stride-black focus:px-4 focus:py-2 focus:text-pure-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <Hero />
        <Collections />
        <FeaturedGrid />
        <EditorialCampaign />
        <Benefits />
      </main>
      <NewsletterFooter />
      <StoreOverlays />
    </>
  )
}

export function App() {
  return (
    <StoreProvider>
      <StrideStorefront />
    </StoreProvider>
  )
}

export default App
