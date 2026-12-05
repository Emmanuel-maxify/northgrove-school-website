import { useRef, useState } from 'react'
import { DIVISIONS } from '../data/content'
import { openCalendly } from '../lib/calendly'

const KEYS = Object.keys(DIVISIONS)

// Signature interaction: the Division Explorer. Built to the researched US
// professional pattern — families exploring a PreK–12 school think in
// divisions first. Full tab semantics: roving tabindex, arrow/Home/End keys.
export default function Divisions() {
  const [active, setActive] = useState('lower')
  const tabRefs = useRef({})

  const onKeyDown = (e) => {
    const i = KEYS.indexOf(active)
    let next = null
    if (e.key === 'ArrowRight') next = KEYS[(i + 1) % KEYS.length]
    if (e.key === 'ArrowLeft') next = KEYS[(i - 1 + KEYS.length) % KEYS.length]
    if (e.key === 'Home') next = KEYS[0]
    if (e.key === 'End') next = KEYS[KEYS.length - 1]
    if (next) {
      e.preventDefault()
      setActive(next)
      tabRefs.current[next]?.focus()
    }
  }

  const d = DIVISIONS[active]
  return (
    <section id="divisions" className="section section-alt" aria-labelledby="divisions-heading">
      <div className="wrap reveal">
        <p className="eyebrow">Divisions</p>
        <h2 id="divisions-heading">Three schools, one Northgrove</h2>
        <p className="section-lede">
          Each division has its own head, its own faculty and its own daily life —
          planned together, so the move from one to the next is a step, not a leap.
          Choose a division to see its program and how admission works.
        </p>
        <div className="tabs" role="tablist" aria-label="School divisions" onKeyDown={onKeyDown}>
          {KEYS.map((key) => {
            const div = DIVISIONS[key]
            const selected = key === active
            return (
              <button
                key={key} role="tab" id={`tab-${key}`}
                ref={(el) => { tabRefs.current[key] = el }}
                aria-selected={selected} aria-controls={`panel-${key}`}
                tabIndex={selected ? 0 : -1}
                className={selected ? 'tab selected' : 'tab'}
                onClick={() => setActive(key)}
              >
                <span className="tab-label">{div.label}</span>
                <span className="tab-grades">{div.grades}</span>
              </button>
            )
          })}
        </div>
        <div
          className="division-panel" role="tabpanel" id={`panel-${d.id}`}
          aria-labelledby={`tab-${d.id}`}
        >
          <figure className="division-photo">
            <img src={d.img} alt={d.alt} loading="lazy" decoding="async" />
          </figure>
          <div className="division-copy">
            <h3>{d.label} <span className="division-grades">{d.grades}</span></h3>
            <p className="division-head">{d.head}</p>
            <p>{d.intro}</p>
            <ul className="check-list">
              {d.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="division-next"><strong>Visiting:</strong> {d.next}</p>
            <div className="panel-actions">
              <a className="btn btn-accent" href="#visit" onClick={openCalendly}>Schedule a Tour</a>
              <a className="btn btn-outline" href="#admissions">Admission to {d.label}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
