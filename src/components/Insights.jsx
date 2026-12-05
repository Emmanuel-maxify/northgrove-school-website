import { INSIGHTS } from '../data/content'

// Insights are presented as reading notes on this page — titles are not
// links, because there are no article pages to link to. No fake function.
export default function Insights() {
  return (
    <section className="section section--dark" id="insights">
      <div className="wrap">
        <p className="eyebrow eyebrow--light reveal">{INSIGHTS.eyebrow}</p>
        <h2 className="section-title section-title--light reveal">{INSIGHTS.heading}</h2>
        <div className="insights-grid">
          {INSIGHTS.items.map((a) => (
            <article className="insight reveal" key={a.title}>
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
