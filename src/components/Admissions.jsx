import { ADMISSIONS, SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Admissions() {
  const { steps, keyDates, tuition, aid } = ADMISSIONS
  return (
    <section id="admissions" className="section section-dark" aria-labelledby="admissions-heading">
      <div className="wrap reveal">
        <p className="eyebrow eyebrow-light">Admissions</p>
        <h2 id="admissions-heading">Inquire. Visit. Apply.</h2>
        <p className="section-lede lede-light">
          Three steps, in that order — and a team whose job is to make each one
          clear. Questions at any point: {SCHOOL.directorOfAdmissions}, at{' '}
          <a className="dark-link" href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a>{' '}
          or <a className="dark-link" href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a>.
        </p>
        <ol className="steps">
          {steps.map((s) => (
            <li className="step" key={s.n}>
              <span className="step-n" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.n === '2'
                ? <a className="btn btn-light" href="#visit" onClick={openCalendly}>{s.action}</a>
                : <a className="btn btn-light" href="#visit">{s.action}</a>}
            </li>
          ))}
        </ol>
        <div className="adm-grid">
          <div className="adm-block">
            <h3>Key dates, 2027–28 admission</h3>
            <table className="dates-table">
              <tbody>
                {keyDates.map((d) => (
                  <tr key={d.event}><th scope="row">{d.event}</th><td>{d.date}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="adm-note">{ADMISSIONS.entryPoints}</p>
          </div>
          <div className="adm-block">
            <h3>Tuition, 2026–27</h3>
            <table className="dates-table">
              <tbody>
                {tuition.map((t) => (
                  <tr key={t.band}><th scope="row">{t.band}</th><td>{t.amount}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="adm-note">{ADMISSIONS.tuitionNote}</p>
          </div>
        </div>
        <div className="aid-block">
          <div className="aid-copy">
            <h3>Financial aid</h3>
            <p>{aid.text}</p>
            <p className="adm-note">{aid.note}</p>
          </div>
          <dl className="aid-facts">
            {aid.facts.map((f) => (
              <div className="aid-fact" key={f.label}>
                <dd>{f.value}</dd>
                <dt>{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
