import { CALENDLY_URL, SCHOOL } from '../data/content'

export default function Visit() {
  return (
    <section id="visit" style={{ background: 'var(--paper2)' }}>
      <div className="wrap">
        <p className="eyebrow">Visit Us</p>
        <h2>Book a visit on <em>Calendly</em></h2>
        <p className="lede">
          Choose a date and time that suits your family. Visits last about 45 minutes, children are
          welcome, and the Admissions Office receives your booking immediately.
        </p>
        <div className="calendly-box">
          <div
            className="calendly-inline-widget"
            data-url={CALENDLY_URL}
            style={{ minWidth: 320, height: 660 }}
          />
        </div>
        <p className="visit-alt">
          Prefer email? Write to <a href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a> or
          call <a href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a>. Note: the Calendly page
          used here is the school's booking page placeholder for this concept site — connect the
          school's real Calendly account before launch.
        </p>
      </div>
    </section>
  )
}
