import { PROCESS } from '../data/content'

export default function Process() {
  return (
    <section className="section section--dark" id="process">
      <div className="wrap">
        <p className="eyebrow eyebrow--light reveal">{PROCESS.eyebrow}</p>
        <h2 className="section-title section-title--light reveal">{PROCESS.heading}</h2>
        <ol className="process-grid">
          {PROCESS.steps.map((s, i) => (
            <li className="process-step reveal" key={s.title}>
              <p className="process-num" aria-hidden="true">{i + 1}</p>
              <h3>{s.title}</h3>
              <p className="process-weeks">{s.weeks}</p>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
