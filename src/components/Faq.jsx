import { useState } from 'react'
import { FAQ } from '../data/content'

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="section section--bone" id="faq">
      <div className="wrap wrap--narrow">
        <p className="eyebrow reveal">{FAQ.eyebrow}</p>
        <h2 className="section-title reveal">{FAQ.heading}</h2>
        <div className="faq-list reveal">
          {FAQ.items.map((item, i) => {
            const open = openIdx === i
            return (
              <div className="faq-row" key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="faq-head"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIdx(open ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className={`faq-icon${open ? ' faq-icon--open' : ''}`} aria-hidden="true">+</span>
                  </button>
                </h3>
                {open && (
                  <div className="faq-panel" id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`}>
                    <p>{item.a}</p>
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
