import { CALENDLY_URL, SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Visit() {
  return (
    <section id="visit" className="section" aria-labelledby="visit-heading">
      <div className="wrap visit-grid reveal">
        <div className="visit-copy">
          <p className="eyebrow">Visit</p>
          <h2 id="visit-heading">See Northgrove on a school morning</h2>
          <p>
            The most useful visit is an ordinary one: classes in session, students
            moving between them, lunch in the dining hall. Tours run on school
            mornings throughout the fall and winter and are led by a member of the
            admission team with two student ambassadors.
          </p>
          <ul className="check-list">
            <li>Private family tours, about 45 minutes, on school mornings</li>
            <li>Fall Open House — Sunday, October 18, 2026, 1:00–4:00 p.m.</li>
            <li>Winter Open House — Sunday, December 6, 2026, 1:00–4:00 p.m.</li>
            <li>Student visit days for applicants to Grades 6–12, arranged after you inquire</li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-accent btn-lg" href={CALENDLY_URL} onClick={openCalendly}>Schedule a Tour</a>
            <a className="btn btn-outline btn-lg" href={`mailto:${SCHOOL.admissionsEmail}`}>Email Admissions</a>
          </div>
        </div>
        <div className="visit-card">
          <h3>The Admission Office</h3>
          <address>
            {SCHOOL.address.map((line) => <span key={line}>{line}<br /></span>)}
          </address>
          <p>
            <a href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a><br />
            <a href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a>
          </p>
          <p>{SCHOOL.officeHours}</p>
          <p className="visit-person">{SCHOOL.directorOfAdmissions}</p>
        </div>
      </div>
    </section>
  )
}
