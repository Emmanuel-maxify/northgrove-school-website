import { PROBLEM } from '../data/content'

export default function Problem() {
  return (
    <section className="section" id="problem">
      <div className="wrap">
        <p className="eyebrow reveal">{PROBLEM.eyebrow}</p>
        <h2 className="section-title reveal">{PROBLEM.heading}</h2>
        <p className="section-intro reveal">{PROBLEM.intro}</p>
        <div className="problem-grid">
          {PROBLEM.points.map((p, i) => (
            <article className="problem-card reveal" key={p.title}>
              <p className="problem-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
