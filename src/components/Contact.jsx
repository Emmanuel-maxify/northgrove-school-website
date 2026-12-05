import { CONTACT, COMPANY } from '../data/content'
import { openCalendly } from '../lib/calendly'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap wrap--narrow">
        <p className="eyebrow reveal">{CONTACT.eyebrow}</p>
        <h2 className="section-title reveal">{CONTACT.heading}</h2>
        <p className="section-intro reveal">{CONTACT.body}</p>
        <div className="contact-actions reveal">
          <a className="btn btn--dark" href="#contact" onClick={openCalendly}>
            {CONTACT.cta}
          </a>
          <a className="btn btn--outline" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
        </div>
        <p className="contact-meta reveal">
          Prefer the phone? <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> · {COMPANY.location}
        </p>
      </div>
    </section>
  )
}
