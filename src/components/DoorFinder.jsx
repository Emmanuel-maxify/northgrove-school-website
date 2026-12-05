import { useMemo, useState } from 'react'
import { AGE_GUIDE, STAGES } from '../data/content'
import { openCalendly } from '../lib/calendly'

// Signature interaction: "Open Doors."
// A parent picks their child's age and the matching door — Clay (Early
// Years), Teal (Primary) or Violet (Secondary) — swings open to reveal
// the stage inside. The full details panel below the doors always
// carries the same information, so nothing depends on the animation:
// keyboard, touch and screen-reader users get everything through the
// native slider, the door buttons and the aria-live result panel.
// The swing is disabled under prefers-reduced-motion.
export default function DoorFinder() {
  const [age, setAge] = useState(7)
  const guide = useMemo(() => AGE_GUIDE.find((g) => g.ages.includes(age)) || AGE_GUIDE[1], [age])
  const stage = STAGES[guide.stage]

  return (
    <section id="doors" className="doors">
      <div className="wrap">
        <div className="doors-head reveal">
          <p className="eyebrow">Admissions · Where would my child fit?</p>
          <h2>Three doors. One of them is your child&rsquo;s.</h2>
          <p className="lede">
            Tell us how old your child is, and their door opens — showing the stage they
            would join, when they would start, what to bring, and what happens next.
          </p>
        </div>

        <div className="doors-card reveal">
          <div className="doors-controls">
            <label htmlFor="child-age" className="age-label">
              My child is <output aria-live="polite">{age} years old</output>
            </label>
            <input
              id="child-age" type="range" min="3" max="18" step="1" value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              aria-describedby="age-scale"
            />
            <p id="age-scale" className="age-scale"><span>Age 3</span><span>Age 11</span><span>Age 18</span></p>
          </div>

          <div className="doors-row" role="group" aria-label="Choose a stage door">
            {AGE_GUIDE.map((g) => {
              const s = STAGES[g.stage]
              const isOpen = guide.stage === g.stage
              return (
                <button
                  key={g.stage} type="button"
                  className={`door door-${g.stage}${isOpen ? ' open' : ''}`}
                  aria-pressed={isOpen}
                  aria-label={`${s.door} — ${s.label}. ${isOpen ? 'Open.' : 'Select to open.'}`}
                  onClick={() => setAge(g.ages[0])}
                >
                  <span className="door-interior" aria-hidden="true">
                    <b>{g.year}</b>
                    <span>Ages {g.ages[0]}–{g.ages[g.ages.length - 1]}</span>
                  </span>
                  <span className="door-leaf" aria-hidden="true">
                    <b>{s.title}</b>
                    <span>{s.door}</span>
                    <span className="door-knob" />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="doors-result" data-stage={guide.stage} aria-live="polite">
            <div className="arch-frame small">
              <img src={stage.img} alt={stage.alt} loading="lazy" decoding="async" />
            </div>
            <div className="doors-result-body">
              <h3>{stage.title} — {guide.year}</h3>
              <p>{stage.text}</p>
              <dl>
                <div><dt>Joining</dt><dd>{guide.entry}</dd></div>
                <div><dt>Please bring</dt><dd>{guide.bring}</dd></div>
                <div><dt>Your next step</dt><dd>{guide.next}</dd></div>
              </dl>
              <div className="doors-cta">
                <a className="btn" href="#visit" onClick={openCalendly}>Book a visit for this stage</a>
                <a className="btn ghost" href="#admissions">How admissions works</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
