import { useState } from 'react'
import { STAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Academics() {
  const [stage, setStage] = useState('early')
  const s = STAGES[stage]

  return (
    <section id="academics">
      <div className="wrap">
        <p className="eyebrow">Academics</p>
        <h2>One school, <em>three stages</em></h2>
        <p className="lede">
          Children join us at three and leave us at eighteen. Each stage has its own head, its own
          part of the school — our Seedling, Canopy and Summit Groves — and a curriculum designed
          for that age.
        </p>

        <div className="tabs" role="tablist" aria-label="School stages">
          {Object.entries(STAGES).map(([key, value]) => (
            <button
              key={key}
              className="tab"
              role="tab"
              aria-selected={stage === key}
              onClick={() => setStage(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="panel">
          <img src={s.img} alt={s.alt} loading="lazy" decoding="async" />
          <div className="panel-body">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>{s.list.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit ↗</a>
          </div>
        </div>

        <div className="results">
          <h3 style={{ marginBottom: 8 }}>Examination results</h3>
          <p>
            In 2026, <b>94% of our WAEC entries were graded A1–C6</b>, and all Secondary pupils who
            sat Cambridge Checkpoint assessments achieved scores at or above the international
            average. Full results by subject, with cohort sizes, are published in the Academics
            section of our prospectus and are available from the school office.
          </p>
        </div>
      </div>
    </section>
  )
}
