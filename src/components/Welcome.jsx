import { IMAGES } from '../data/content'

const VALUES = [
  {
    title: 'Our Vision',
    text: 'To raise confident, compassionate and capable young people who contribute meaningfully to Nigeria and the wider world.',
  },
  {
    title: 'Our Mission',
    text: 'To provide an excellent, well-rounded education in a safe and caring environment, where every child is known and every talent is nurtured.',
  },
  {
    title: 'Our Values',
    text: 'Integrity, curiosity, kindness, perseverance and service — practised daily, not just displayed on a wall.',
  },
]

export default function Welcome() {
  return (
    <section className="welcome" id="welcome">
      <div className="wrap">
        <p className="eyebrow">From the Head of School</p>
        <h2>A welcome from Mrs Okonkwo</h2>
        <div className="welcome-grid">
          <div className="arch-frame">
            <img src={IMAGES.head.src} alt={IMAGES.head.alt} loading="lazy" decoding="async" />
          </div>
          <div>
            <p>Choosing a school is one of the most important decisions a family makes, and I am glad you are taking the time to learn about ours.</p>
            <p>
              At Northgrove, we believe children learn best when they feel <b>known, safe and stretched</b>.
              Our teachers know every child in their care — their strengths, their worries, and what makes
              them light up. From that knowledge comes teaching that is personal, expectations that are high,
              and a community that feels like family.
            </p>
            <p>
              We are proud of our examination results, and prouder still of the young people who earn them:
              courteous, curious and ready for the world beyond our gates. The best way to understand
              Northgrove is to visit us on an ordinary school day. You will be very welcome.
            </p>
            <p className="sig">Mrs Adaeze Okonkwo<br /><span>Head of School</span></p>
          </div>
        </div>
        <div className="values">
          {VALUES.map((v) => (
            <div className="value" key={v.title}>
              <span className="value-arch" aria-hidden="true" />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
