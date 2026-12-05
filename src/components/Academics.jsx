import { ACADEMICS, IMAGES } from '../data/content'

export default function Academics() {
  return (
    <section id="academics" className="section" aria-labelledby="academics-heading">
      <div className="wrap reveal">
        <p className="eyebrow">Academics</p>
        <h2 id="academics-heading">A curriculum planned as one course of study</h2>
        <p className="section-lede">{ACADEMICS.intro}</p>
        <div className="dept-grid">
          {ACADEMICS.departments.map((dept) => (
            <article className="dept" key={dept.name}>
              <h3>{dept.name}</h3>
              <p>{dept.text}</p>
            </article>
          ))}
        </div>
        <div className="college-block">
          <figure className="college-photo">
            <img src={IMAGES.graduation.src} alt={IMAGES.graduation.alt} loading="lazy" decoding="async" />
          </figure>
          <div className="college-copy">
            <h3>College Counseling &amp; Matriculation</h3>
            <p>{ACADEMICS.collegeCounseling}</p>
            <p className="matric-label">College matriculation, Classes of 2021–2025 (selected)</p>
            <ul className="matric-list">
              {ACADEMICS.matriculation.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
