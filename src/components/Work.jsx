import { WORK, IMAGES } from '../data/content'

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <p className="eyebrow reveal">{WORK.eyebrow}</p>
        <h2 className="section-title reveal">{WORK.heading}</h2>
        <p className="section-intro reveal">{WORK.intro}</p>
        <div className="work-list">
          {WORK.items.map((w, i) => (
            <article className={`work-row reveal${i % 2 ? ' work-row--flip' : ''}`} key={w.scope}>
              <figure className="work-figure">
                <img src={IMAGES[w.image].src} alt={IMAGES[w.image].alt} loading="lazy" decoding="async" />
              </figure>
              <div className="work-body">
                <p className="work-sector">{w.sector}</p>
                <h3>{w.scope}</h3>
                <p>{w.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
