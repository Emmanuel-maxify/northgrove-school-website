import { ARTS_ATHLETICS, IMAGES } from '../data/content'

function Block({ data, img, alt }) {
  return (
    <article className="aa-block">
      <figure className="aa-photo">
        <img src={img} alt={alt} loading="lazy" decoding="async" />
      </figure>
      <h3>{data.title}</h3>
      <p>{data.text}</p>
      <ul className="check-list">
        {data.points.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </article>
  )
}

export default function ArtsAthletics() {
  return (
    <section id="arts-athletics" className="section section-alt" aria-labelledby="aa-heading">
      <div className="wrap reveal">
        <p className="eyebrow">Arts &amp; Athletics</p>
        <h2 id="aa-heading">Not extras. Part of the education.</h2>
        <p className="section-lede">
          At Northgrove the arts and athletics are staffed, scheduled and taken as
          seriously as any classroom subject — because the habits they teach are
          the ones students describe years later.
        </p>
        <div className="aa-grid">
          <Block data={ARTS_ATHLETICS.arts} img={IMAGES.arts.src} alt={IMAGES.arts.alt} />
          <Block data={ARTS_ATHLETICS.athletics} img={IMAGES.athletics.src} alt={IMAGES.athletics.alt} />
        </div>
      </div>
    </section>
  )
}
