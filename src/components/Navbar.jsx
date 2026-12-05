import { useEffect, useState } from 'react'
import { NAV_ITEMS, SCHOOL } from '../data/content'
import { openCalendly } from '../lib/calendly'
import BrandMark from './BrandMark'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      let current = ''
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 160) current = item.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="utility-bar">
        <div className="wrap">
          <span>
            Admissions Office: <a href={SCHOOL.admissionsPhoneHref}>{SCHOOL.admissionsPhone}</a>
            {' · '}
            <a href={`mailto:${SCHOOL.admissionsEmail}`}>{SCHOOL.admissionsEmail}</a>
          </span>
          <span className="utility-links">
            <a href="#safeguarding">Safeguarding</a>
            <a href="#dates">Term Dates</a>
            <a href="#visit">Parent Portal</a>
          </span>
        </div>
      </div>

      <div className="main-nav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Northgrove School — home">
            <BrandMark />
            <span className="brand-text">
              northgrove<small>School · Lekki, Lagos · Est. 2009</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} className={active === item.id ? 'active' : ''}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a className="btn" href="#visit" onClick={openCalendly}>Book a visit ↗</a>
            <button
              className="menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {open && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            ))}
            <a href="#visit" onClick={(e) => { setOpen(false); openCalendly(e) }}>Book a visit ↗</a>
          </nav>
        )}
      </div>
    </header>
  )
}
