import { useState } from 'react'
import { CALENDAR, FAQS, GIVING, NEWS, POLICIES } from '../data/content'

export function NewsCalendar() {
  return (
    <section id="news" className="section" aria-labelledby="news-heading">
      <div className="wrap reveal">
        <p className="eyebrow">News &amp; Calendar</p>
        <h2 id="news-heading">Life at Northgrove, dated and plain</h2>
        <div className="news-grid">
          <div>
            <h3 className="subhead">School news</h3>
            <ul className="news-list">
              {NEWS.map((n) => (
                <li className="news-item" key={n.title}>
                  <p className="news-date">{n.date}</p>
                  <h4>{n.title}</h4>
                  <p>{n.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="subhead">2026–27 academic calendar</h3>
            <table className="dates-table dates-light">
              <tbody>
                {CALENDAR.map((c) => (
                  <tr key={c.event}><th scope="row">{c.event}</th><td>{c.date}</td></tr>
                ))}
              </tbody>
            </table>
            <h3 className="subhead">Policies &amp; documents</h3>
            <ul className="policy-list">
              {POLICIES.map((p) => (
                <li key={p.name}><span>{p.name}</span><span className="policy-note">{p.note}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Giving() {
  return (
    <section id="giving" className="section giving" aria-labelledby="giving-heading">
      <div className="wrap giving-in reveal">
        <div>
          <p className="eyebrow">Giving</p>
          <h2 id="giving-heading">The Northgrove Fund</h2>
        </div>
        <div>
          <p>{GIVING.text}</p>
          <a className="btn btn-solid" href="#footer-contact">Contact the Advancement Office</a>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section-alt" aria-labelledby="faq-heading">
      <div className="wrap faq-wrap reveal">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div className="faq-list">
          {FAQS.map((f, i) => {
            const isOpen = i === open
            return (
              <div className="faq-item" key={f.q}>
                <h3>
                  <button
                    type="button" className="faq-btn" aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`} id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-mark" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="faq-panel">
                    <p>{f.a}</p>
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
