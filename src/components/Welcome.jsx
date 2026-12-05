import { IMAGES } from '../data/content'

export default function Welcome() {
  return (
    <section id="about" className="section" aria-labelledby="welcome-heading">
      <div className="wrap welcome-grid reveal">
        <figure className="welcome-photo">
          <img src={IMAGES.head.src} alt={IMAGES.head.alt} loading="lazy" decoding="async" />
          <figcaption>Dr. Sarah Whitfield, Head of School since 2019.</figcaption>
        </figure>
        <div className="welcome-copy">
          <p className="eyebrow">About Northgrove</p>
          <h2 id="welcome-heading">A welcome from the Head of School</h2>
          <p>
            Choosing a school is one of the most consequential decisions a family makes,
            and it should be made slowly, in person, with real classrooms in front of you.
            So let me tell you plainly what you will find here.
          </p>
          <p>
            Northgrove is a school of 640 students, deliberately kept small enough that
            no child is anonymous. Our teachers are specialists who stay — the average
            tenure on this faculty is eleven years — and our program is planned as one
            course of study from PreK to Grade 12, so nothing your child learns is an
            accident of which building they happen to be in.
          </p>
          <p>
            We hold two beliefs at once: that children rise to serious expectations,
            and that they do so best in a place where they are genuinely known. Come
            and see whether we are right. Spend a morning with us, sit in our classes,
            and ask our students the hard questions.
          </p>
          <p className="signature">
            <span className="sig-name">Dr. Sarah Whitfield</span>
            <span className="sig-role">Head of School</span>
          </p>
          <div className="mission-block">
            <h3>Our mission</h3>
            <p>
              Northgrove School educates students in PreK through Grade 12 to think
              clearly, act with integrity, and contribute to their communities —
              in classrooms where every student is known well and challenged honestly.
            </p>
            <h3>Our values</h3>
            <p className="values-line">Integrity · Curiosity · Responsibility · Kindness · Courage</p>
          </div>
        </div>
      </div>
    </section>
  )
}
