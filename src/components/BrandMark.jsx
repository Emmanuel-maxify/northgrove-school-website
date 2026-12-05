// Northgrove mark: contour rings — the lines of a measured landscape,
// drawn as three nested arcs. Deliberately not a leaf: the brand is about
// measurement, so the mark is a contour, not a cliché. Scales to favicon
// size and works in one colour via currentColor.
export default function BrandMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.4" />
      <path d="M10 30c5-9 10-13 14-13s8 3 11 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 36c4-6 7-8 10-8s6 2 8 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      <circle cx="24" cy="17" r="2.4" fill="currentColor" />
    </svg>
  )
}
