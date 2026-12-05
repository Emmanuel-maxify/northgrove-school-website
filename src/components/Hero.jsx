import { IMAGES, STAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

// Hero — "Open Doors": the school presented as a building full of doors,
// one for every age. The photograph sits in an arch mask, the device
// that recurs across the whole site.
export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="reveal">
          <p className="eyebrow">Northgrove School · Lekki, Lagos</p>
          <h1>Every child arrives at a door. Ours are open.</h1>
          <p className="lede">
            Northgrove is a co-educational day school in Lekki, Lagos, founded in 2009.
            Behind each of our doors is a stage of school life built for one age group —
            and teachers who know every child who walks through.
          </p>
          <div className="hero-cta">
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit</a>
            <a className="btn ghost" href="#doors">Open your child&rsquo;s door</a>
          </div>
          <p className="hero-facts">
            <b>Est. 2009</b> · Early Years, Primary &amp; Secondary · School day 7.45am – 4.00pm
          </p>
        </div>
        <figure className="hero-photo reveal">
          <div className="arch-frame">
            <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" decoding="async" />
          </div>
          <figcaption>An ordinary morning at Northgrove — pupils known by name, from their first day to their last.</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <ol className="hero-doors" aria-label="Our three stages">
          {Object.entries(STAGES).map(([key, s]) => (
            <li key={key} className={`mini-door door-${key}`}>
              <a href="#doors">
                <span className="mini-door-arch" aria-hidden="true" />
                <b>{s.title}</b>
                <span>Ages {s.label.split('·')[1].trim()} · {s.door}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
