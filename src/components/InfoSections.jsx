import { FAQS, NEWS, POLICIES, SCHOOL, TERM_DATES } from '../data/content'

export function TermDates() {
  return (
    <section id="dates">
      <div className="wrap">
        <p className="eyebrow">Term Dates</p>
        <h2>Term dates <em>2026/27</em></h2>
        <table aria-label="Term dates 2026/27" style={{ maxWidth: 760 }}>
          <tbody>
            <tr><th>Term</th><th>Begins</th><th>Ends</th></tr>
            {TERM_DATES.map((t) => (
              <tr key={t.term}><td>{t.term}</td><td>{t.begins}</td><td>{t.ends}</td></tr>
            ))}
          </tbody>
        </table>
        <p style={{ color: 'var(--grey)', marginTop: 14 }}>
          Half-term and public holidays are listed in the full school calendar, shared with parents
          through the parent portal at the start of each term.
        </p>
      </div>
    </section>
  )
}

export function Safeguarding() {
  return (
    <section
      id="safeguarding"
      style={{ background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="wrap">
        <p className="eyebrow">Safeguarding</p>
        <h2>Keeping every child <em>safe</em></h2>
        <div className="two">
          <div>
            <p style={{ color: 'var(--grey)' }}>
              The safety and wellbeing of our pupils is our first responsibility. All staff receive
              safeguarding training every year, our recruitment follows safer-recruitment practice,
              and pupils are taught how to keep themselves safe, in school and online.
            </p>
            <p style={{ color: 'var(--grey)', marginTop: 14 }}>
              If you have a concern about a child, please contact our Designated Safeguarding Lead
              directly. Concerns are always taken seriously and handled promptly.
            </p>
          </div>
          <div>
            <h3 style={{ marginBottom: 10 }}>Safeguarding team</h3>
            <p style={{ color: 'var(--grey)' }}>
              <b style={{ color: 'var(--ink)' }}>Designated Safeguarding Lead:</b> Mr Daniel Eze, Deputy Head (Pastoral)<br />
              <b style={{ color: 'var(--ink)' }}>Deputy DSL:</b> Mrs Ruth Bello, Head of Primary<br />
              <b style={{ color: 'var(--ink)' }}>Email:</b> {SCHOOL.safeguardingEmail}
            </p>
            <h3 style={{ margin: '24px 0 6px' }}>Policies</h3>
            <ul className="policy-list">
              {POLICIES.map((p) => (
                <li key={p.name}>{p.name} <span>{p.note}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function News() {
  return (
    <section id="news">
      <div className="wrap">
        <p className="eyebrow">News &amp; Events</p>
        <h2>Life at <em>Northgrove</em></h2>
        <div className="news-grid">
          {NEWS.map((n) => (
            <article className="news" key={n.title}>
              <p className="date">{n.date}</p>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <p className="eyebrow">Questions</p>
        <h2>Frequently asked <em>questions</em></h2>
        <div style={{ marginTop: 28 }}>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
