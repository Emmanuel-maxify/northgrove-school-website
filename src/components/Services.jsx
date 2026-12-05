import { useState } from 'react'
import { SERVICES } from '../data/content'

// Services as an expandable editorial list — one service open at a time,
// native buttons, full keyboard support, no hover-only content.
export default function Services() {
  const [openId, setOpenId] = useState(SERVICES.items[0].id)
  return (
    <section className="section section--bone" id="services">
      <div className="wrap">
        <p className="eyebrow reveal">{SERVICES.eyebrow}</p>
        <h2 className="section-title reveal">{SERVICES.heading}</h2>
        <div className="service-list reveal">
          {SERVICES.items.map((s, i) => {
            const open = openId === s.id
            return (
              <div className="service-row" key={s.id}>
                <h3>
                  <button
                    type="button"
                    className="service-head"
                    aria-expanded={open}
                    aria-controls={`service-panel-${s.id}`}
                    id={`service-button-${s.id}`}
                    onClick={() => setOpenId(open ? '' : s.id)}
                  >
                    <span className="service-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="service-titles">
                      <span className="service-name">{s.title}</span>
                      <span className="service-summary">{s.summary}</span>
                    </span>
                    <span className="service-icon" aria-hidden="true">{open ? '−' : '+'}</span>
                  </button>
                </h3>
                {open && (
                  <div
                    className="service-panel"
                    id={`service-panel-${s.id}`}
                    role="region"
                    aria-labelledby={`service-button-${s.id}`}
                  >
                    <p>{s.detail}</p>
                    <ul className="deliverables">
                      {s.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
