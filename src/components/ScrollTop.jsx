import { useEffect, useState } from 'react'

// Back-to-top control: appears once the reader is well into the page.
// It is a plain anchor to #top, so it works with CSS smooth scrolling,
// keyboard focus, and no JavaScript state beyond its visibility.
export default function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={`scroll-top${visible ? ' scroll-top--visible' : ''}`}
      href="#top"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : 'true'}
    >
      <span aria-hidden="true">↑</span>
    </a>
  )
}
