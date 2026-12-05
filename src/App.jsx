import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import Divisions from './components/Divisions'
import Academics from './components/Academics'
import ArtsAthletics from './components/ArtsAthletics'
import StudentLife from './components/StudentLife'
import Admissions from './components/Admissions'
import Visit from './components/Visit'
import Stories from './components/Stories'
import { NewsCalendar, Giving, Faq } from './components/InfoSections'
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
        <Divisions />
        <Academics />
        <ArtsAthletics />
        <StudentLife />
        <Admissions />
        <Visit />
        <Stories />
        <NewsCalendar />
        <Giving />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
