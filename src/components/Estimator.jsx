import { useMemo, useState } from 'react'
import { ESTIMATOR } from '../data/content'
import { estimateFootprint, FIRST_STEPS } from '../lib/estimate'
import { openCalendly } from '../lib/calendly'

const fmt = (n) => Math.round(n).toLocaleString('en-US')

// Signature interaction: a working carbon-footprint estimator.
// All inputs are native controls (keyboard + touch accessible), results
// update live in an aria-live region, and the arithmetic lives in
// src/lib/estimate.js. Clearly labelled as an estimate throughout.
export default function Estimator() {
  const [sectorId, setSectorId] = useState(ESTIMATOR.sectors[0].id)
  const [employees, setEmployees] = useState(60)
  const [kwh, setKwh] = useState(180000)
  const [flights, setFlights] = useState(90)

  const sector = ESTIMATOR.sectors.find((s) => s.id === sectorId) || ESTIMATOR.sectors[0]
  const result = useMemo(
    () => estimateFootprint({ perEmployee: sector.perEmployee, employees, kwh, flights }),
    [sector, employees, kwh, flights]
  )
  const maxPart = Math.max(...result.parts.map((p) => p.tonnes), 1)

  return (
    <section className="section" id="estimator">
      <div className="wrap">
        <p className="eyebrow reveal">{ESTIMATOR.eyebrow}</p>
        <h2 className="section-title reveal">{ESTIMATOR.heading}</h2>
        <p className="section-intro reveal">{ESTIMATOR.intro}</p>

        <div className="estimator reveal">
          <form className="estimator-inputs" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="est-sector">Sector</label>
              <select
                id="est-sector"
                value={sectorId}
                onChange={(e) => setSectorId(e.target.value)}
              >
                {ESTIMATOR.sectors.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="est-employees">
                Employees <span className="field-value">{fmt(employees)}</span>
              </label>
              <input
                id="est-employees"
                type="range"
                min="5"
                max="500"
                step="5"
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
              />
            </div>
            <div className="field">
              <label htmlFor="est-kwh">
                Electricity per year <span className="field-value">{fmt(kwh)} kWh</span>
              </label>
              <input
                id="est-kwh"
                type="range"
                min="10000"
                max="2000000"
                step="10000"
                value={kwh}
                onChange={(e) => setKwh(Number(e.target.value))}
              />
              <p className="field-hint">On your utility bills. A 60-person office is often 150,000–250,000 kWh.</p>
            </div>
            <div className="field">
              <label htmlFor="est-flights">
                Round-trip flights per year <span className="field-value">{fmt(flights)}</span>
              </label>
              <input
                id="est-flights"
                type="range"
                min="0"
                max="600"
                step="5"
                value={flights}
                onChange={(e) => setFlights(Number(e.target.value))}
              />
            </div>
          </form>

          <div className="estimator-result" aria-live="polite">
            <p className="result-label">Estimated annual footprint</p>
            <p className="result-range">
              {fmt(result.low)}–{fmt(result.high)} <span>t CO₂e</span>
            </p>
            <p className="result-mid">Central estimate: {fmt(result.total)} t CO₂e per year. This is an estimate, not a measured inventory.</p>
            <div className="result-bars">
              {result.parts.map((p) => (
                <div className="result-bar" key={p.id}>
                  <div className="result-bar-head">
                    <span>{p.label}</span>
                    <span>{fmt(p.tonnes)} t</span>
                  </div>
                  <div className="bar-track" aria-hidden="true">
                    <div className="bar-fill" style={{ width: `${Math.max(3, (p.tonnes / maxPart) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <h3 className="result-steps-title">Where to start: {result.parts[0].label.toLowerCase()}</h3>
            <ul className="result-steps">
              {FIRST_STEPS[result.largest].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="btn btn--dark" href="#contact" onClick={openCalendly}>
              Book a consultation
            </a>
            <p className="result-note">{ESTIMATOR.factorsNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
