import { useMemo, useState } from 'react'
import { AGE_GUIDE, STAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

// Signature interaction: "One journey, known at every step."
// A parent picks their child's age and immediately sees the right stage,
// the usual entry point, what to bring, and the next step — then books
// a visit for that stage through Calendly. Works with keyboard (slider
// and buttons are native controls), touch, and screen readers (aria-live).
export default function JourneyFinder() {
  const [age, setAge] = useState(7)
  const guide = useMemo(() => AGE_GUIDE.find((g) => g.ages.includes(age)) || AGE_GUIDE[1], [age])
  const stage = STAGES[guide.stage]

  return (
    <section id="journey" className="journey">
      <div className="wrap">
        <div className="journey-head reveal">
          <p className="eyebrow">Find a place</p>
          <h2>One journey, <em>known at every step</em></h2>
          <p className="lede">
            Northgrove is one school from age three to eighteen. Tell us how old your child is,
            and we will show you exactly where they would join us — and what happens next.
          </p>
        </div>

        <div className="journey-card reveal">
          <div className="journey-controls">
            <label htmlFor="child-age" className="age-label">
              My child is <output aria-live="polite">{age} years old</output>
            </label>
            <input
              id="child-age" type="range" min="3" max="18" step="1" value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              aria-describedby="age-scale"
            />
            <p id="age-scale" className="age-scale"><span>Age 3</span><span>Age 11</span><span>Age 18</span></p>
            <div className="age-chips" role="group" aria-label="Choose a stage">
              {AGE_GUIDE.map((g) => (
                <button key={g.stage} type="button" className={`chip chip-${g.stage}`}
                  aria-pressed={guide.stage === g.stage}
                  onClick={() => setAge(g.ages[0])}>
                  {STAGES[g.stage].label}
                </button>
              ))}
            </div>
            <ol className="journey-path" aria-hidden="true">
              {Object.keys(STAGES).map((k) => (
                <li key={k} className={guide.stage === k ? 'on' : ''}><span /></li>
              ))}
            </ol>
          </div>

          <div className="journey-result" data-stage={guide.stage} aria-live="polite">
            <img src={stage.img} alt={stage.alt} loading="lazy" decoding="async" />
            <div className="journey-result-body">
              <h3>{stage.title}</h3>
              <p className="journey-year">{guide.year}</p>
              <p>{stage.text}</p>
              <dl>
                <div><dt>Joining</dt><dd>{guide.entry}</dd></div>
                <div><dt>Please bring</dt><dd>{guide.bring}</dd></div>
                <div><dt>Your next step</dt><dd>{guide.next}</dd></div>
              </dl>
              <div className="journey-cta">
                <a className="btn" href="#visit" onClick={openCalendly}>Book a visit for this stage</a>
                <a className="btn ghost light" href="#admissions">How admissions works</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
