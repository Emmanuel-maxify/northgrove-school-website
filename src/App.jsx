import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import JourneyFinder from './components/JourneyFinder'
import Academics from './components/Academics'
import Admissions from './components/Admissions'
import { TermDates, Safeguarding, News, Faq } from './components/InfoSections'
import Stories from './components/Stories'
import Visit from './components/Visit'
import Footer from './components/Footer'
import { useReveal } from './lib/useReveal'

// Page assembly only — all content lives in src/data/content.js
// and each section is its own component under src/components/.
export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#top">Skip to main content</a>
      <Navbar />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Welcome />
        <JourneyFinder />
        <Academics />
        <Admissions />
        <TermDates />
        <Safeguarding />
        <News />
        <Stories />
        <Faq />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
