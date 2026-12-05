import { COMPANY, NAV_ITEMS } from '../data/content'
import { openCalendly } from '../lib/calendly'
import BrandMark from './BrandMark'

export default function Footer() {
  return (
    <footer className="footer" id="footer-contact">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-mark">
            <BrandMark size={30} />
            <span>{COMPANY.name}</span>
          </p>
          <p className="footer-tag">{COMPANY.tagline}</p>
          <p>
            {COMPANY.address.map((line) => (
              <span key={line} className="footer-line">{line}</span>
            ))}
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <p className="footer-heading">Explore</p>
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href}>{item.label}</a>
          ))}
          <a href="#contact" onClick={openCalendly}>Book a consultation</a>
        </nav>
        <div className="footer-contact">
          <p className="footer-heading">Contact</p>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          <p>{COMPANY.location}</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {COMPANY.name}. {COMPANY.descriptor}.</p>
        <p>Carbon, measured properly.</p>
      </div>
    </footer>
  )
}
