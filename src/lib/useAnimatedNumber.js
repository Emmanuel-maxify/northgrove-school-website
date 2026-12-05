import { useEffect, useRef, useState } from 'react'

// Tweens a numeric value toward its target with an ease-out curve whenever
// the target changes (spring-feel count-up for the estimator results).
// Honours prefers-reduced-motion: the value snaps straight to the target.
// The first render shows the target immediately — numbers are never hidden
// or wrong if animation is unavailable.
export function useAnimatedNumber(target, duration = 550) {
  const [display, setDisplay] = useState(target)
  const fromRef = useRef(target)
  const rafRef = useRef(0)

  useEffect(() => {
    const from = fromRef.current
    if (from === target) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fromRef.current = target
      setDisplay(target)
      return
    }
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 4)
      const value = from + (target - from) * eased
      fromRef.current = value
      setDisplay(value)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return display
}
