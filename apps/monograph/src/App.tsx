import { useEffect, useState } from 'react'
import { ArticleDialog } from './components/ArticleDialog.tsx'
import { CaseStudyDialog } from './components/CaseStudyDialog.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/navigation/Header.tsx'
import { RegCursor } from './components/ui/RegCursor.tsx'
import type { ArtKey } from './data/projects.ts'
import { useReveal } from './hooks/useReveal.ts'
import { About } from './sections/About.tsx'
import { Capabilities } from './sections/Capabilities.tsx'
import { Experiments } from './sections/Experiments.tsx'
import { FeaturedCase } from './sections/FeaturedCase.tsx'
import { Hero } from './sections/Hero.tsx'
import { Inquiry } from './sections/Inquiry.tsx'
import { Journal } from './sections/Journal.tsx'
import { Manifesto } from './sections/Manifesto.tsx'
import { Process } from './sections/Process.tsx'
import { VisualSystems } from './sections/VisualSystems.tsx'
import { WorkArchive } from './sections/WorkArchive.tsx'

/** Honour a shared URL hash (e.g. …/monograph/#work) once sections exist. */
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
  const [project, setProject] = useState<ArtKey | null>(null)
  const [article, setArticle] = useState<string | null>(null)

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Manifesto />
        <WorkArchive onOpen={setProject} />
        <FeaturedCase onOpen={setProject} />
        <Capabilities onOpen={setProject} />
        <Process />
        <VisualSystems />
        <Experiments />
        <About />
        <Journal onOpen={setArticle} />
        <Inquiry />
      </main>
      <Footer />

      <CaseStudyDialog id={project} onClose={() => setProject(null)} onNavigate={setProject} />
      <ArticleDialog id={article} onClose={() => setArticle(null)} onNavigate={setArticle} />
      <RegCursor />
    </>
  )
}
