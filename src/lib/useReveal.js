import { useEffect } from 'react'

// Adds .in to .reveal elements as they enter the viewport.
// Content is visible by default in CSS when JS/IO is unavailable:
// the hidden state is only applied after this hook marks <html> as .js-reveal.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('js-reveal')
    const els = document.querySelectorAll('.reveal')
    // Stagger siblings that share a parent (grids, hero copy, lists) so a
    // section arrives as a sequence rather than a single block.
    const seen = new Map()
    els.forEach((el) => {
      const parent = el.parentElement
      const idx = seen.get(parent) || 0
      seen.set(parent, idx + 1)
      el.style.transitionDelay = `${Math.min(idx, 4) * 90}ms`
    })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => { io.disconnect(); document.documentElement.classList.remove('js-reveal') }
  }, [])
}
