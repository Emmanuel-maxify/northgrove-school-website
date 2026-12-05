import { NAV_ITEMS, PORTALS, SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'
import { Crest } from './Navbar'

export default function Footer() {
  return (
    <footer id="footer-contact" className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-logo"><Crest /> Northgrove School</p>
          <address>
            {SCHOOL.address.map((line) => <span key={line}>{line}<br /></span>)}
          </address>
          <p>
            <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a><br />
            <a href={`mailto:${SCHOOL.officeEmail}`}>{SCHOOL.officeEmail}</a>
          </p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Community">
          <h3>Community</h3>
          <ul>
            {PORTALS.map((p) => (
              <li key={p.label}><a href={p.href}>{p.label}</a></li>
            ))}
            <li><a href="#student-life">Counseling &amp; Wellness</a></li>
            <li><a href="#academics">College Counseling</a></li>
          </ul>
        </nav>
        <div>
          <h3>Admissions</h3>
          <p>
            <a href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a><br />
            <a href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a>
          </p>
          <p>{SCHOOL.officeHours}</p>
          <a className="btn btn-light" href="#visit" onClick={openCalendly}>Schedule a Tour</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 Northgrove School. Northgrove admits students of any race, color, national and ethnic origin to all the rights, privileges, programs and activities generally accorded or made available to students at the school.</p>
      </div>
    </footer>
  )
}
