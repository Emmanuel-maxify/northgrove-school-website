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
      <div className="wrap footer-big reveal" aria-hidden="true">
        <svg className="footer-rings" viewBox="0 0 440 440" fill="none" focusable="false">
          {[196, 158, 120, 84, 50].map((r) => (
            <circle key={r} cx="220" cy="220" r={r} />
          ))}
          <path d="M60 300c50-70 95-100 140-100s80 25 105 65" />
        </svg>
        <p className="footer-word">Northgrove</p>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {COMPANY.name}. {COMPANY.descriptor}.</p>
        <p>Carbon, measured properly.</p>
        <p>Created by <a href="https://mirellix.vercel.app">Mirellix</a></p>
        <a className="footer-top" href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
