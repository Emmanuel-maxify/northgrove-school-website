import { IMAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Northgrove School · Lekki, Lagos</p>
          <h1>Welcome to<br />Northgrove School</h1>
          <p className="lede">
            A co-educational day school for children aged 3 to 18, founded in 2009. We are a close
            community where every child is known well, taught well, and encouraged to grow in
            confidence, character and scholarship.
          </p>
          <div className="hero-cta">
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit ↗</a>
            <a className="btn ghost" href="#admissions">Admissions</a>
          </div>
          <p className="hero-facts">
            <b>Est. 2009</b> · 840 pupils · Early Years, Primary &amp; Secondary · School day 7.45am – 4.00pm
          </p>
        </div>
        <div className="hero-photo">
          <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" decoding="async" />
        </div>
      </div>
    </section>
  )
}
