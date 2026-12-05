import { APPROACH, IMAGES } from '../data/content'

export default function Approach() {
  return (
    <section className="section section--bone" id="approach">
      <div className="wrap">
        <div className="approach-head">
          <div>
            <p className="eyebrow reveal">{APPROACH.eyebrow}</p>
            <h2 className="section-title reveal">{APPROACH.heading}</h2>
            <p className="section-intro reveal">{APPROACH.intro}</p>
          </div>
          <figure className="approach-figure reveal">
            <img src={IMAGES.approach.src} alt={IMAGES.approach.alt} loading="lazy" decoding="async" />
          </figure>
        </div>
        <div className="principles">
          {APPROACH.principles.map((p) => (
            <article className="principle reveal" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
