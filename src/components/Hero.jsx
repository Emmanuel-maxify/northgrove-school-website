import { IMAGES, FAST_FACTS } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">PreK – Grade 12 · Nashville, Tennessee</p>
          <h1 id="hero-heading">Known well.<br />Taught well.<br />Ready for what&rsquo;s next.</h1>
          <p className="hero-lede">
            Northgrove is an independent day school where every student is known by name
            and by strength — and where a careful, ambitious education runs in one
            unbroken line from a four-year-old&rsquo;s first classroom to Commencement.
          </p>
          <div className="hero-actions">
            <a className="btn btn-accent btn-lg" href="#visit" onClick={openCalendly}>Schedule a Tour</a>
            <a className="btn btn-outline btn-lg" href="#admissions">Inquire</a>
          </div>
          <p className="hero-note">Applications for 2027–28 are open. Deadline: January 15, 2027.</p>
        </div>
        <figure className="hero-photo reveal">
          <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" decoding="async" />
          <figcaption>Students on the Upper School quad, between classes.</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <dl className="facts-strip" aria-label="Northgrove at a glance">
          {FAST_FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
