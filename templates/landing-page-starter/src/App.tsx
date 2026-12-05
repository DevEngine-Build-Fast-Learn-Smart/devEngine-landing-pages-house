import { SiteFooter } from './components/SiteFooter.tsx'
import { SiteHeader } from './components/SiteHeader.tsx'
import { Hero } from './sections/Hero.tsx'
import { Principles } from './sections/Principles.tsx'
import { Questions } from './sections/Questions.tsx'

export function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Principles />
        <Questions />
      </main>
      <SiteFooter />
    </>
  )
}
