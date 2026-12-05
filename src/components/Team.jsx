import { TEAM, IMAGES } from '../data/content'

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="wrap">
        <p className="eyebrow reveal">{TEAM.eyebrow}</p>
        <h2 className="section-title reveal">{TEAM.heading}</h2>
        <p className="section-intro reveal">{TEAM.intro}</p>
        <figure className="team-figure reveal">
          <img src={IMAGES.team.src} alt={IMAGES.team.alt} loading="lazy" decoding="async" />
        </figure>
        <div className="team-grid">
          {TEAM.members.map((m) => (
            <article className="member reveal" key={m.name}>
              <h3>{m.name}</h3>
              <p className="member-role">{m.role}</p>
              <p>{m.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
