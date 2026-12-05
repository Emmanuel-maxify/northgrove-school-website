import { useState } from 'react'
import { STORIES } from '../data/content'

export default function Stories() {
  const [index, setIndex] = useState(0)
  const story = STORIES[index]

  return (
    <section className="stories" id="stories">
      <div className="wrap">
        <p className="eyebrow">Parent Voices</p>
        <h2>What our parents <em style={{ color: '#f2c078' }}>say</em></h2>
        <div className="tabs" role="tablist" aria-label="Parent stories">
          {STORIES.map((s, i) => (
            <button
              key={s.label}
              className="tab"
              role="tab"
              aria-selected={index === i}
              onClick={() => setIndex(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="story-card">
          <blockquote>{story.quote}</blockquote>
          <p className="who"><b>{story.who}</b> · {story.role}</p>
        </div>
      </div>
    </section>
  )
}
