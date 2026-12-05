import { IMAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Hero() {
  return (
    <section className="hero">
      {/* Playful doodles borrowed in spirit from kids-school references —
          concentrated here and in Early Years, fading as stages mature. */}
      <svg className="doodle doodle-sun" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <circle cx="50" cy="50" r="17" fill="#f1a112" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4, x1 = 50 + 24 * Math.cos(a), y1 = 50 + 24 * Math.sin(a)
          const x2 = 50 + 33 * Math.cos(a), y2 = 50 + 33 * Math.sin(a)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f1a112" strokeWidth="6" strokeLinecap="round" />
        })}
      </svg>
      <svg className="doodle doodle-squiggle" viewBox="0 0 220 24" aria-hidden="true" focusable="false">
        <path d="M4 14 Q 22 2, 40 14 T 76 14 T 112 14 T 148 14 T 184 14 T 216 14" fill="none" stroke="#e13f18" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <svg className="doodle doodle-star" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z" fill="#359b4f" />
      </svg>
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
          <li className="stage-card stage-early"><b>Seedling Grove</b><span>Early Years · 3–5</span></li>
          <li className="stage-card stage-primary"><b>Canopy Grove</b><span>Primary · 6–11</span></li>
          <li className="stage-card stage-secondary"><b>Summit Grove</b><span>Secondary · 12–18</span></li>
        </ol>
      </div>
      <svg className="hero-wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 32 Q 120 6, 260 22 T 520 26 T 780 18 T 1040 28 T 1300 20 T 1440 26 L1440 56 L0 56 Z" fill="#fffdf6" />
      </svg>
    </section>
  )
}
