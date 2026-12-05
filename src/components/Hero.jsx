import { HERO, IMAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

// Animated contour rings — the measurement motif from the brand mark,
// drawn large in the hero. Strokes draw in via CSS keyframes (the paths
// are fully visible if animation is disabled or reduced-motion is set).
function ContourRings() {
  const rings = [196, 158, 120, 84, 50]
  return (
    <svg className="hero-rings" viewBox="0 0 440 440" fill="none" aria-hidden="true" focusable="false">
      {rings.map((r, i) => (
        <circle
          key={r}
          className="hero-ring"
          cx="220"
          cy="220"
          r={r}
          pathLength="1"
          style={{ animationDelay: `${0.15 * i + 0.2}s` }}
        />
      ))}
      <path className="hero-ring hero-ring--contour" d="M60 300c50-70 95-100 140-100s80 25 105 65" pathLength="1" style={{ animationDelay: '1s' }} />
      <path className="hero-ring hero-ring--contour" d="M95 345c38-48 70-68 105-68s58 16 78 44" pathLength="1" style={{ animationDelay: '1.15s' }} />
      <circle className="hero-ring-dot" cx="220" cy="120" r="5" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <img src={IMAGES.hero.src} alt="" fetchPriority="high" />
        <div className="hero-shade" />
      </div>
      <ContourRings />
      <div className="wrap hero-inner">
        <p className="eyebrow eyebrow--light reveal">{HERO.eyebrow}</p>
        <h1 className="reveal">{HERO.headline}</h1>
        <p className="hero-sub reveal">{HERO.sub}</p>
        <div className="hero-ctas reveal">
          <a className="btn btn--lime" href="#contact" onClick={openCalendly}>
            {HERO.primaryCta}
          </a>
          <a className="btn btn--ghost-light" href="#estimator">
            {HERO.secondaryCta}
          </a>
        </div>
        <p className="hero-note reveal">{HERO.note}</p>
      </div>
      <a className="hero-scroll" href="#problem">
        <span>Where the numbers fail</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
