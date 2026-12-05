import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Services from './components/Services'
import Process from './components/Process'
import Estimator from './components/Estimator'
import Approach from './components/Approach'
import Work from './components/Work'
import Insights from './components/Insights'
import Team from './components/Team'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import { useReveal } from './lib/useReveal'
import { useScrollFx } from './lib/useScrollFx'

// Page assembly only — all content lives in src/data/content.js
// and each section is its own component under src/components/.
export default function App() {
  useReveal()
  useScrollFx()
  return (
    <>
      <a className="skip-link" href="#top">Skip to main content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Estimator />
        <Approach />
        <Work />
        <Insights />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
