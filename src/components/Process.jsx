import { useEffect, useRef, useState } from 'react'
import { PROCESS } from '../data/content'

// Process as a progression: the heading stays in view while the stages
// advance down a rail. Scrolling activates each stage as it reaches the
// middle of the viewport; selecting a stage activates it directly.
// Every stage's text is always present — activation is emphasis only.
export default function Process() {
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  useEffect(() => {
    const items = listRef.current?.querySelectorAll('.process-step')
    if (!items || items.length === 0 || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.idx)) }),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const progress = PROCESS.steps.length > 1 ? (active / (PROCESS.steps.length - 1)) * 100 : 100

  return (
    <section className="section section--dark" id="process">
      <div className="wrap process-layout">
        <div className="process-side">
          <p className="eyebrow eyebrow--light reveal">{PROCESS.eyebrow}</p>
          <h2 className="section-title section-title--light reveal">{PROCESS.heading}</h2>
          <p className="section-intro reveal">{PROCESS.note}</p>
          <p className="process-counter reveal" aria-hidden="true">
            <span className="process-counter-now">{String(active + 1).padStart(2, '0')}</span>
            <span className="process-counter-of"> / {String(PROCESS.steps.length).padStart(2, '0')}</span>
          </p>
        </div>
        <div className="process-steps-wrap">
          <span className="process-rail" aria-hidden="true">
            <span className="process-rail-fill" style={{ height: `${progress}%` }} />
          </span>
          <ol className="process-steps" ref={listRef}>
          {PROCESS.steps.map((s, i) => (
            <li
              className={`process-step reveal${i === active ? ' is-active' : ''}`}
              key={s.title}
              data-idx={i}
            >
              <button
                type="button"
                className="process-head"
                aria-current={i === active ? 'step' : undefined}
                onClick={() => setActive(i)}
              >
                <span className="process-num" aria-hidden="true">{i + 1}</span>
                <span className="process-head-text">
                  <span className="process-name">{s.title}</span>
                  <span className="process-weeks">{s.weeks}</span>
                </span>
              </button>
              <p className="process-body">{s.body}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
