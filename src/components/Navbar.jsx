import { useEffect, useState } from 'react'
import { COMPANY, NAV_ITEMS } from '../data/content'
import { openCalendly } from '../lib/calendly'
import BrandMark from './BrandMark'

// Minimal single-row navbar — the deliberate opposite of the previous
// version's stacked utility bar + crowded multi-row nav.
// One row: wordmark left, five links, one CTA. Transparent over the hero;
// on scroll it gains a solid paper background, blur and a hairline border.
// Active section is tracked with IntersectionObserver. Mobile gets a
// simple full-width menu panel under the same single row.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(Boolean)
    if (!('IntersectionObserver' in window) || sections.length === 0) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className={`nav${scrolled || open ? ' nav--solid' : ''}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top" aria-label={`${COMPANY.name} — home`}>
          <BrandMark size={32} />
          <span className="nav-wordmark">{COMPANY.name}</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={active === item.id ? 'is-active' : ''}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn--nav" href="#contact" onClick={openCalendly}>
            Book a consultation
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="nav-mobile" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={(e) => { setOpen(false); openCalendly(e) }}>
            Book a consultation
          </a>
        </nav>
      )}
    </header>
  )
}
