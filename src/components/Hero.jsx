import { IMAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="reveal">
          <p className="eyebrow">Northgrove School · Lekki, Lagos</p>
          <h1>One journey,<br /><em>from three to eighteen.</em></h1>
          <p className="lede">
            Northgrove is a co-educational day school in Lekki, Lagos, founded in 2009.
            One school, one path — where every child is known well, taught well, and
            encouraged to grow in confidence, character and scholarship at every step.
          </p>
          <div className="hero-cta">
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit</a>
            <a className="btn ghost" href="#journey">Find your child&rsquo;s stage</a>
          </div>
          <p className="hero-facts">
            <b>Est. 2009</b> · Early Years, Primary &amp; Secondary · School day 7.45am – 4.00pm
          </p>
        </div>
        <figure className="hero-photo reveal">
          <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" decoding="async" />
          <figcaption>An ordinary morning at Northgrove — pupils known by name, from their first day to their last.</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <ol className="hero-path" aria-label="The Northgrove journey">
          <li><b>Seedling Grove</b><span>Early Years · 3–5</span></li>
          <li><b>Canopy Grove</b><span>Primary · 6–11</span></li>
          <li><b>Summit Grove</b><span>Secondary · 12–18</span></li>
        </ol>
      </div>
    </section>
  )
}
