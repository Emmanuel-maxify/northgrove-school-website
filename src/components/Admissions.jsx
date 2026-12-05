import { KEY_DATES, SCHOOL } from '../data/content'

const STEPS = [
  {
    title: 'Visit the school',
    text: 'Join an open morning or book a private tour during term time — visits are booked through Calendly below. Children are welcome at every visit.',
  },
  {
    title: 'Apply and assess',
    text: 'Complete the application form. Your child spends a taster day with us and completes an age-appropriate assessment.',
  },
  {
    title: 'Offer of a place',
    text: 'Offers are made within five school days of assessment. Places are accepted by completing the acceptance form and paying the enrolment deposit.',
  },
]

export default function Admissions() {
  return (
    <section id="admissions" style={{ background: 'var(--paper2)' }}>
      <div className="wrap">
        <p className="eyebrow">Admissions</p>
        <h2>Joining <em>Northgrove</em></h2>
        <div className="two">
          <div>
            <ol className="steps">
              {STEPS.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="contact-card">
              <h3>Admissions Office</h3>
              <p>
                {SCHOOL.admissionsOfficer}<br />
                Telephone: <a href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a><br />
                Email: <a href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a><br />
                Office hours: {SCHOOL.officeHours}
              </p>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: 12 }}>Fees</h3>
            <p style={{ color: 'var(--grey)' }}>
              Northgrove is a fee-paying school. Fees are reviewed annually by the Board of Governors
              and cover tuition, lunch, textbooks and standard co-curricular activities. The current
              fee schedule, payment plans and our sibling and scholarship policies are provided with
              the prospectus and are available on request from the Admissions Office. Bursaries are
              awarded on a means-tested basis.
            </p>
            <h3 style={{ margin: '26px 0 12px' }}>Key dates — 2027 entry</h3>
            <table aria-label="Admissions key dates">
              <tbody>
                <tr><th>Event</th><th>Date</th></tr>
                {KEY_DATES.map((d) => (
                  <tr key={d.event}><td>{d.event}</td><td>{d.date}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
