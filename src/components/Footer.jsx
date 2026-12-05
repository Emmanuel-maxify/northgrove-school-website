import { SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'
import BrandMark from './BrandMark'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="brand" href="#top">
              <BrandMark />
              <span className="brand-text">
                Northgrove<small>School · Lekki, Lagos · Est. 2009</small>
              </span>
            </a>
            <p style={{ marginTop: 14 }}>
              {SCHOOL.address.map((line) => (
                <span key={line}>{line}<br /></span>
              ))}
            </p>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>Admissions: {SCHOOL.admissionsPhone}</li>
              <li>{SCHOOL.admissionsEmail}</li>
              <li>Office: Mon–Fri, 8.00am–4.30pm</li>
            </ul>
          </div>
          <div>
            <h3>Quick links</h3>
            <ul>
              <li><a href="#dates">Term dates</a></li>
              <li><a href="#safeguarding">Safeguarding &amp; policies</a></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#visit" onClick={openCalendly}>Book a visit (Calendly)</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-note">
          © 2026 Northgrove School. Registered in Nigeria. This website is a concept demonstration,
          built with React and Vite.
        </div>
      </div>
    </footer>
  )
}
