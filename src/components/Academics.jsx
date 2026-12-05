import { useRef, useState } from 'react'
import { STAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

const KEYS = Object.keys(STAGES)

export default function Academics() {
  const [stage, setStage] = useState('early')
  const tabRefs = useRef({})
  const s = STAGES[stage]

  const onKeyDown = (e) => {
    const i = KEYS.indexOf(stage)
    let next = null
    if (e.key === 'ArrowRight') next = KEYS[(i + 1) % KEYS.length]
    if (e.key === 'ArrowLeft') next = KEYS[(i - 1 + KEYS.length) % KEYS.length]
    if (e.key === 'Home') next = KEYS[0]
    if (e.key === 'End') next = KEYS[KEYS.length - 1]
    if (next) { e.preventDefault(); setStage(next); tabRefs.current[next]?.focus() }
  }

  return (
    <section id="academics" className="academics">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Academics</p>
          <h2>What happens behind each door</h2>
          <p className="lede">
            Children join us at three and leave us at eighteen. Each stage has its own head,
            its own classrooms and its own door — Clay for Early Years, Teal for Primary,
            Violet for Secondary — and a curriculum designed for that age, building on the
            stage before.
          </p>
        </div>

        <div className="tabs" role="tablist" aria-label="School stages" onKeyDown={onKeyDown}>
          {KEYS.map((key) => (
            <button
              key={key}
              ref={(el) => { tabRefs.current[key] = el }}
              className="tab" data-stage={key} role="tab" id={`tab-${key}`}
              aria-selected={stage === key} aria-controls={`panel-${key}`}
              tabIndex={stage === key ? 0 : -1}
              onClick={() => setStage(key)}
            >
              {STAGES[key].label}
            </button>
          ))}
        </div>

        <div className="panel" data-stage={stage} role="tabpanel" id={`panel-${stage}`} aria-labelledby={`tab-${stage}`}>
          <div className="arch-frame">
            <img src={s.img} alt={s.alt} loading="lazy" decoding="async" />
          </div>
          <div className="panel-body">
            <h3>{s.title} <span className="panel-door">· {s.door}</span></h3>
            <p>{s.text}</p>
            <ul>{s.list.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit</a>
          </div>
        </div>

        <div className="results reveal">
          <h3>Examination results, in context</h3>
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
