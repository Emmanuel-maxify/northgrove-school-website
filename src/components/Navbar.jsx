import { useState } from 'react'
import { NAV_ITEMS, PORTALS, SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'

export function Crest() {
  return (
    <svg className="crest" viewBox="0 0 44 52" aria-hidden="true" focusable="false">
      <path d="M22 1 41 8v18c0 12-8 20-19 25C11 46 3 38 3 26V8Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M22 11v29M12 23h20" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 23c4-1 7-4 8-8M32 23c-4-1-7-4-8-8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="wrap utility-in">
          <p className="utility-school">{SCHOOL.tagline} · {SCHOOL.location}</p>
          <nav aria-label="Quick links">
            <ul className="utility-links">
              {PORTALS.map((p) => (
                <li key={p.label}><a href={p.href}>{p.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="main-bar">
        <div className="wrap main-in">
          <a className="brand" href="#top" onClick={close} aria-label="Northgrove School — home">
            <Crest />
            <span className="brand-text">
              <span className="brand-name">Northgrove</span>
              <span className="brand-sub">School · Est. 1964</span>
            </span>
          </a>
          <button
            className="menu-btn" type="button" aria-expanded={open}
            aria-controls="primary-nav" onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="primary-nav" className={open ? 'primary-nav open' : 'primary-nav'} aria-label="Primary">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}><a href={item.href} onClick={close}>{item.label}</a></li>
              ))}
            </ul>
            <div className="nav-actions">
              <a className="btn btn-ghost" href="#admissions" onClick={close}>Inquire</a>
              <a className="btn btn-solid" href="#visit" onClick={(e) => { close(); openCalendly(e) }}>Schedule a Tour</a>
              <a className="btn btn-accent" href="#admissions" onClick={close}>Apply</a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
