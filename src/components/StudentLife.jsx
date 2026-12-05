import { STUDENT_LIFE } from '../data/content'

export default function StudentLife() {
  return (
    <section id="student-life" className="section" aria-labelledby="life-heading">
      <div className="wrap reveal">
        <p className="eyebrow">Student Life</p>
        <h2 id="life-heading">Advisory, counseling and student safety</h2>
        <p className="section-lede">{STUDENT_LIFE.intro}</p>
        <div className="life-grid">
          {STUDENT_LIFE.items.map((item) => (
            <article className="life-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
