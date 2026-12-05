import { HERO, IMAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <img src={IMAGES.hero.src} alt="" fetchPriority="high" />
        <div className="hero-shade" />
      </div>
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
    </section>
  )
}
