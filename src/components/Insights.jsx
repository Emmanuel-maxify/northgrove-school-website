import { useState } from 'react'
import { INSIGHTS } from '../data/content'

// Insights are presented as reading notes on this page — titles are not
// links, because there are no article pages to link to. No fake function.
// The filter is real: notes are grouped by the category in their meta line.
const categoryOf = (item) => item.meta.split('·')[0].trim()

export default function Insights() {
  const categories = ['All', ...new Set(INSIGHTS.items.map(categoryOf))]
  const [filter, setFilter] = useState('All')
  const shown = INSIGHTS.items.filter((a) => filter === 'All' || categoryOf(a) === filter)

  return (
    <section className="section section--dark" id="insights">
      <div className="wrap">
        <p className="eyebrow eyebrow--light reveal">{INSIGHTS.eyebrow}</p>
        <h2 className="section-title section-title--light reveal">{INSIGHTS.heading}</h2>
        <div className="insight-filters reveal" role="group" aria-label="Filter insights by topic">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${filter === c ? ' chip--active' : ''}`}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="insights-grid" aria-live="polite">
          {shown.map((a) => (
            <article className="insight" key={a.title}>
              <p className="insight-meta">{a.meta}</p>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
