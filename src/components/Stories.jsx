import { useState } from 'react'
import { STORIES } from '../data/content'

export default function Stories() {
  const [index, setIndex] = useState(0)
  const story = STORIES[index]
  return (
    <section className="section section-alt" aria-labelledby="stories-heading">
      <div className="wrap stories-wrap reveal">
        <p className="eyebrow">In their words</p>
        <h2 id="stories-heading" className="sr-only">Voices from the Northgrove community</h2>
        <blockquote className="story" aria-live="polite">
          <p>&ldquo;{story.quote}&rdquo;</p>
          <footer>
            <span className="story-who">{story.who}</span>
            <span className="story-role">{story.role}</span>
          </footer>
        </blockquote>
        <div className="story-nav" role="group" aria-label="Choose a story">
          {STORIES.map((s, i) => (
            <button
              key={s.who} type="button"
              className={i === index ? 'story-dot selected' : 'story-dot'}
              aria-pressed={i === index}
              aria-label={`Story from ${s.who}`}
              onClick={() => setIndex(i)}
            >
              {s.who}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
