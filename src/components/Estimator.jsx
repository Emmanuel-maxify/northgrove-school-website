import { useMemo, useState } from 'react'
import { ESTIMATOR } from '../data/content'
import { estimateFootprint, FIRST_STEPS } from '../lib/estimate'
import { openCalendly } from '../lib/calendly'
import { useAnimatedNumber } from '../lib/useAnimatedNumber'

const fmt = (n) => Math.round(n).toLocaleString('en-US')

// Plain-language equivalents for the central estimate (presentation only —
// the estimator arithmetic itself lives unchanged in src/lib/estimate.js).
// US EPA: a typical passenger vehicle emits ≈ 4.6 t CO₂ per year.
// One tree absorbs ≈ 21 kg CO₂ per year (commonly cited average).
const CAR_T_PER_YEAR = 4.6
const TREE_KG_PER_YEAR = 21

const PART_COLORS = {
  operations: '#c9da6b',
  electricity: '#e08a4e',
  travel: '#7fb5a3',
}

// Donut of the three emission sources. Segments are SVG circles whose
// stroke-dash values transition in CSS as inputs change. Decorative for
// assistive tech — the legend beside it carries the same figures as text.
function Donut({ parts, total, animatedTotal }) {
  const R = 80
  const C = 2 * Math.PI * R
  let acc = 0
  return (
    <div className="donut-wrap">
      <svg className="donut" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <circle className="donut-track" cx="100" cy="100" r={R} />
        {parts.map((p) => {
          const frac = total > 0 ? p.tonnes / total : 0
          const len = Math.max(0, frac * C - 3)
          const dash = `${len} ${C - len}`
          const offset = -acc * C
          acc += frac
          return (
            <circle
              key={p.id}
              className="donut-seg"
              cx="100"
              cy="100"
              r={R}
              stroke={PART_COLORS[p.id]}
              strokeDasharray={dash}
              strokeDashoffset={offset}
            />
          )
        })}
      </svg>
      <div className="donut-center" aria-hidden="true">
        <span className="donut-total">{fmt(animatedTotal)}</span>
        <span className="donut-unit">t CO₂e / year</span>
      </div>
    </div>
  )
}

function LegendRow({ part, total }) {
  const animated = useAnimatedNumber(part.tonnes)
  const share = total > 0 ? Math.round((part.tonnes / total) * 100) : 0
  return (
    <li className="legend-row">
      <span className="legend-dot" style={{ background: PART_COLORS[part.id] }} aria-hidden="true" />
      <span className="legend-label">{part.label}</span>
      <span className="legend-value" aria-hidden="true">{fmt(animated)} t · {share}%</span>
      <span className="sr-only">{fmt(part.tonnes)} tonnes, {share} percent</span>
    </li>
  )
}

// Signature interaction: a working carbon-footprint estimator.
// All inputs are native controls (keyboard + touch accessible), results
// update live, and the arithmetic lives in src/lib/estimate.js.
// Clearly labelled as an estimate throughout.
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

  const animLow = useAnimatedNumber(result.low)
  const animHigh = useAnimatedNumber(result.high)
  const animTotal = useAnimatedNumber(result.total)
  const cars = Math.max(1, Math.round(result.total / CAR_T_PER_YEAR))
  const trees = Math.round((result.total * 1000) / TREE_KG_PER_YEAR)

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

          <div className="estimator-result">
            <p className="sr-only" role="status">
              Estimated annual footprint: {fmt(result.low)} to {fmt(result.high)} tonnes CO₂e.
              Central estimate {fmt(result.total)} tonnes. Largest source: {result.parts[0].label}.
            </p>
            <div aria-hidden="true">
              <p className="result-label">Estimated annual footprint</p>
              <p className="result-range">
                {fmt(animLow)}–{fmt(animHigh)} <span>t CO₂e</span>
              </p>
              <p className="result-mid">Central estimate: {fmt(animTotal)} t CO₂e per year. This is an estimate, not a measured inventory.</p>
            </div>
            <div className="result-viz">
              <Donut parts={result.parts} total={result.total} animatedTotal={animTotal} />
              <ul className="legend">
                {result.parts.map((p) => (
                  <LegendRow key={p.id} part={p} total={result.total} />
                ))}
              </ul>
            </div>
            <p className="result-equiv">
              For scale: the central estimate is roughly the yearly emissions of{' '}
              <strong>{fmt(cars)} passenger cars</strong>, or what about{' '}
              <strong>{fmt(trees)} trees</strong> absorb in a year.
            </p>
            <h3 className="result-steps-title">Where to start: {result.parts[0].label.toLowerCase()}</h3>
            <ul className="result-steps">
              {FIRST_STEPS[result.largest].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="btn btn--dark" href="#contact" onClick={openCalendly}>
              Book a consultation
            </a>
            <p className="result-note">
              Equivalents use US EPA figures: a typical passenger vehicle emits about 4.6 t CO₂ per
              year; one tree absorbs roughly 21 kg CO₂ per year. {ESTIMATOR.factorsNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
