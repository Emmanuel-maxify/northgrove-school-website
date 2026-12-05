import { useEffect } from 'react'

// Scroll-linked page effects, all driven by CSS custom properties so the
// visual work stays in the stylesheet:
//   --scroll-progress  0..1 through the page  (reading progress bar)
//   --hero-shift       px offset for the hero image parallax layer
// A single rAF-throttled passive scroll listener; disabled entirely under
// prefers-reduced-motion (properties stay at their CSS defaults).
export function useScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    let ticking = false
    const update = () => {
      ticking = false
      const max = root.scrollHeight - window.innerHeight
      const y = window.scrollY
      root.style.setProperty('--scroll-progress', max > 0 ? String(Math.min(1, y / max)) : '0')
      root.style.setProperty('--hero-shift', `${Math.min(90, y * 0.22)}px`)
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.style.removeProperty('--scroll-progress')
      root.style.removeProperty('--hero-shift')
    }
  }, [])
}
